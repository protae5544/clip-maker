// ป้ายกำกับแบบหนังสือคู่มือช่าง: เรียงเป็นคอลัมน์ข้างภาพ มีเส้นนำ ไม่ทับตัวชิ้นงานและไม่ทับกันเอง
import * as THREE from 'three';
import { clamp, lerp } from './shapes.js';

const SVG_NS = 'http://www.w3.org/2000/svg';

export const OVERLAY_CSS = `
.ld-root{position:absolute;inset:0;overflow:hidden;--ld-ink:#e9eef5;--ld-soft:#a9b7c9;--ld-bg:#0d131d;--ld-line:#7f90a6}
.ld-root canvas{display:block;outline:none;touch-action:none;cursor:grab}
.ld-root canvas:active{cursor:grabbing}
.ld-over{position:absolute;inset:0;pointer-events:none;color:var(--ld-ink)}
.ld-over>svg{position:absolute;inset:0;width:100%;height:100%;overflow:visible}
.ld-over path{fill:none;stroke:var(--ld-line);stroke-width:1}
.ld-over circle{fill:var(--ld-ink);stroke:var(--ld-bg);stroke-width:1.5}
.ld-label{position:absolute;left:0;top:0;width:max-content;max-width:var(--ld-col,190px);padding:2px 6px;background:color-mix(in srgb,var(--ld-bg) 70%,transparent);will-change:transform}
.ld-label b{display:block;font-size:13px;line-height:18px;font-weight:600}
.ld-label span{display:block;font-size:12px;line-height:17px;color:var(--ld-soft)}
.ld-label[data-side=l]{text-align:right}
.ld-dense .ld-label span{display:none}
.ld-num{position:absolute;left:-12px;top:-12px;width:24px;height:24px;border-radius:50%;display:grid;place-items:center;font-size:12px;font-weight:600;background:var(--ld-bg);border:1.5px solid var(--ld-ink);will-change:transform}
.ld-frame{position:absolute;inset:10px;border:1px solid var(--ld-line);pointer-events:none}
.ld-sheet{position:absolute;right:10px;bottom:10px;width:290px;display:grid;grid-template-columns:1.7fr .8fr 1fr;border:1px solid var(--ld-line);background:var(--ld-bg);color:var(--ld-ink);pointer-events:none}
.ld-sheet div{padding:4px 8px 5px;border-left:1px solid var(--ld-line);min-width:0}
.ld-sheet div:first-child{grid-column:1/-1;border-left:0;border-bottom:1px solid var(--ld-line);padding:6px 8px}
.ld-sheet div:nth-child(2){border-left:0}
.ld-sheet i{display:block;font-style:normal;font-size:11px;line-height:15px;color:var(--ld-soft)}
.ld-sheet b{display:block;font-size:12px;line-height:17px;font-weight:600;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.ld-sheet div:first-child b{font-size:13px;line-height:19px;white-space:normal}
`;

// หาตำแหน่งตัดบรรทัดจริงที่เบราว์เซอร์ใช้ (ภาษาไทยไม่มีช่องว่างให้ตัดเอง)
function brokenLines(node) {
  const t = node.firstChild;
  if (!t || t.nodeType !== 3) return [];
  const range = document.createRange(), out = [];
  let last = null, buf = '';
  for (let i = 0; i < t.length; i++) {
    range.setStart(t, i);
    range.setEnd(t, i + 1);
    const r = range.getClientRects()[0];
    if (r && r.height) {
      if (last !== null && r.top - last > 6) {
        out.push(buf.trim());
        buf = '';
      }
      last = r.top;
    }
    buf += t.data[i];
  }
  out.push(buf.trim());
  return out.filter(Boolean);
}

export class Callouts {
  constructor(root) {
    this.el = document.createElement('div');
    this.el.className = 'ld-over';
    this.svg = document.createElementNS(SVG_NS, 'svg');
    this.svg.setAttribute('aria-hidden', 'true');
    this.el.appendChild(this.svg);
    root.appendChild(this.el);
    this.items = [];
    this.col = 0;
    this.compact = false;
    this.v = new THREE.Vector3();
  }

  static column(W) {
    return Math.round(clamp(W * 0.17, 142, 208));
  }

  set(list) {
    this.items.forEach((q) => { q.node.remove(); q.num.remove(); q.path.remove(); q.dot.remove(); });
    this.items = list.map((l, i) => {
      const node = document.createElement('div');
      node.className = 'ld-label';
      const b = document.createElement('b');
      b.textContent = l.title;
      node.appendChild(b);
      if (l.sub) {
        const s = document.createElement('span');
        s.textContent = l.sub;
        node.appendChild(s);
      }
      const num = document.createElement('div');
      num.className = 'ld-num';
      num.textContent = String(i + 1);
      const path = document.createElementNS(SVG_NS, 'path'), dot = document.createElementNS(SVG_NS, 'circle');
      dot.setAttribute('r', '3');
      this.svg.append(path, dot);
      this.el.append(node, num);
      return { ...l, node, num, path, dot, side: 0, x: 0, y: 0, w: 0, h: 0, ax: 0, ay: 0, k: 1, fresh: true };
    });
    this.col = 0;
  }

  measure() {
    for (const q of this.items) {
      q.w = q.node.offsetWidth;
      q.h = q.node.offsetHeight;
    }
  }

  // assign = true เมื่อกล้องนิ่ง จึงค่อยสลับฝั่งป้าย ป้ายจะไม่กระโดดระหว่างหมุนดู
  layout(camera, W, H, { assign, bottom, dt, fade, dimOf }) {
    const n = this.items.length;
    this.el.style.opacity = fade;
    if (!n) return;
    const compact = W < 760, col = Callouts.column(W);
    if (compact !== this.compact || col !== this.col) {
      this.compact = compact;
      this.col = col;
      this.el.style.setProperty('--ld-col', col + 'px');
      this.items.forEach((q) => {
        q.node.style.display = compact ? 'none' : '';
        q.num.style.display = compact ? '' : 'none';
        q.path.style.display = compact ? 'none' : '';
        q.dot.style.display = compact ? 'none' : '';
        q.fresh = true;
      });
      this.el.classList.remove('ld-dense');
      this.measure();
      if (this.items.reduce((s, q) => s + q.h + 10, 0) > (H - 60) * 1.7) {
        this.el.classList.add('ld-dense');
        this.measure();
      }
      assign = true;
    }
    for (const q of this.items) {
      this.v.copy(q.anchor).project(camera);
      q.ax = (this.v.x * 0.5 + 0.5) * W;
      q.ay = (0.5 - this.v.y * 0.5) * H;
      q.k = lerp(q.k, dimOf(q) ? 0.32 : 1, 1 - Math.exp(-dt * 9));
    }
    if (compact) {
      const pts = this.items.map((q) => ({ q, x: clamp(q.ax, 16, W - 16), y: clamp(q.ay, 16, H - 16) }));
      for (let r = 0; r < 6; r++) {
        for (let i = 0; i < n; i++) {
          for (let j = i + 1; j < n; j++) {
            const dx = pts[j].x - pts[i].x, dy = pts[j].y - pts[i].y, d = Math.hypot(dx, dy) || 0.01;
            if (d < 26) {
              const s = (26 - d) / 2 / d;
              pts[i].x -= dx * s; pts[i].y -= dy * s;
              pts[j].x += dx * s; pts[j].y += dy * s;
            }
          }
        }
      }
      pts.forEach(({ q, x, y }) => {
        q.x = q.fresh ? x : lerp(q.x, x, 0.35);
        q.y = q.fresh ? y : lerp(q.y, y, 0.35);
        q.fresh = false;
        q.num.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`;
        q.num.style.opacity = q.k;
      });
      return;
    }
    if (assign) {
      const sorted = [...this.items].sort((a, b) => a.ax - b.ax), mid = W / 2;
      let cut = sorted.filter((q) => q.ax < mid).length;
      cut = clamp(cut, Math.floor(n / 2) - 1, Math.ceil(n / 2) + 1);
      sorted.forEach((q, i) => {
        const side = i < cut ? -1 : 1;
        if (q.side !== side) q.node.dataset.side = side < 0 ? 'l' : 'r';
        q.side = side;
      });
    }
    for (const side of [-1, 1]) {
      const set = this.items.filter((q) => q.side === side).sort((a, b) => a.ay - b.ay);
      const lo = 24, hi = H - (side > 0 ? bottom : 24), gap = 10;
      let y = lo;
      set.forEach((q) => {
        q.ty = Math.max(y, q.ay - q.h / 2);
        y = q.ty + q.h + gap;
      });
      let edge = hi;
      for (let i = set.length - 1; i >= 0; i--) {
        set[i].ty = Math.max(lo, Math.min(set[i].ty, edge - set[i].h));
        edge = set[i].ty - gap;
      }
    }
    const ease = 1 - Math.exp(-dt * 11);
    for (const q of this.items) {
      const tx = q.side < 0 ? 22 + this.col - q.w : W - 22 - this.col;
      q.x = q.fresh ? tx : lerp(q.x, tx, ease);
      q.y = q.fresh ? q.ty : lerp(q.y, q.ty, ease);
      q.fresh = false;
      q.node.style.transform = `translate(${q.x.toFixed(1)}px,${q.y.toFixed(1)}px)`;
      q.node.style.opacity = q.k;
      q.path.style.opacity = q.dot.style.opacity = q.k;
      q.d = this.leader(q);
      q.path.setAttribute('d', q.d);
      q.dot.setAttribute('cx', q.ax.toFixed(1));
      q.dot.setAttribute('cy', q.ay.toFixed(1));
    }
  }

  leader(q) {
    const sx = q.side < 0 ? q.x + q.w : q.x, sy = q.y + 11, ex = sx - q.side * 16;
    return `M${sx.toFixed(1)} ${sy.toFixed(1)}L${ex.toFixed(1)} ${sy.toFixed(1)}L${q.ax.toFixed(1)} ${q.ay.toFixed(1)}`;
  }

  // ข้อมูลสำหรับวาดซ้ำลง SVG หรือ PNG
  snapshot() {
    if (this.compact) return this.items.map((q, i) => ({ num: i + 1, x: q.x, y: q.y, k: q.k }));
    return this.items.map((q) => {
      const [b, s] = q.node.children;
      const dense = this.el.classList.contains('ld-dense');
      return {
        k: q.k, d: q.d, ax: q.ax, ay: q.ay, left: q.side < 0, x: q.side < 0 ? q.x + q.w - 6 : q.x + 6, y: q.y + 2,
        title: brokenLines(b), sub: s && !dense ? brokenLines(s) : []
      };
    });
  }

  dispose() {
    this.set([]);
    this.el.remove();
  }
}

export class TitleBlock {
  constructor(root) {
    this.frame = document.createElement('div');
    this.frame.className = 'ld-frame';
    this.el = document.createElement('div');
    this.el.className = 'ld-sheet';
    root.append(this.frame, this.el);
    this.shown = false;
  }

  set(cells) {
    this.el.textContent = '';
    cells.forEach(([k, v], i) => {
      const cell = document.createElement('div'), b = document.createElement('b');
      if (i) {
        const label = document.createElement('i');
        label.textContent = k;
        cell.appendChild(label);
      }
      b.textContent = v;
      cell.appendChild(b);
      this.el.appendChild(cell);
    });
  }

  show(on, compact) {
    this.shown = on && !compact;
    this.el.style.display = this.shown ? '' : 'none';
    this.frame.style.display = on ? '' : 'none';
  }

  height() {
    return this.shown ? this.el.offsetHeight + 10 : 0;
  }

  snapshot(root) {
    const o = root.getBoundingClientRect(), boxes = [], texts = [];
    const rel = (el) => {
      const r = el.getBoundingClientRect();
      return { x: r.left - o.left, y: r.top - o.top, w: r.width, h: r.height };
    };
    if (this.frame.style.display !== 'none') boxes.push(rel(this.frame));
    if (this.shown) {
      boxes.push({ ...rel(this.el), fill: true });
      [...this.el.children].forEach((cell) => {
        boxes.push(rel(cell));
        [...cell.children].forEach((t) => {
          const r = rel(t), big = !cell.previousElementSibling, soft = t.tagName === 'I';
          const lh = soft ? 15 : big ? 19 : 17;
          let lines = brokenLines(t);
          if (!big && !soft && lines[0] && t.scrollWidth > t.clientWidth) lines = [lines[0].slice(0, Math.max(3, Math.floor((lines[0].length * t.clientWidth) / t.scrollWidth) - 1)) + '…'];
          lines.forEach((s, i) => texts.push({ s, x: r.x, y: r.y + lh * i + lh * 0.74, size: soft ? 11 : big ? 13 : 12, bold: !soft, soft }));
        });
      });
    }
    return { boxes, texts };
  }

  dispose() {
    this.el.remove();
    this.frame.remove();
  }
}
