// รูปทรงพื้นฐานของเอนจิน
// ทุกฟังก์ชันคืนค่าเป็นคู่เมื่อจำเป็น: geo = ผิวสำหรับโหมดเนื้อวัสดุ (ลบเหลี่ยมมน)
// lineGeo = โครงคมสำหรับโหมดลายเส้น (เส้นเดียวต่อหนึ่งสัน ไม่ซ้อนกันเป็นปื้น)
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

export const DEG = Math.PI / 180;
export const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
export const lerp = (a, b, t) => a + (b - a) * t;

export function bareGeometry(geo) {
  const g = geo.index ? geo.toNonIndexed() : geo;
  for (const name of Object.keys(g.attributes)) {
    if (name !== 'position' && name !== 'normal') g.deleteAttribute(name);
  }
  g.clearGroups();
  return g;
}

function geometryFromArrays(pos, nor) {
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  if (nor) g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
  else g.computeVertexNormals();
  return g;
}

export function boxPair(w, h, d, round = 0) {
  const lineGeo = bareGeometry(new THREE.BoxGeometry(w, h, d));
  const r = Math.min(round, Math.min(w, h, d) * 0.45);
  if (!(r >= 0.12)) return { geo: lineGeo, lineGeo };
  return { geo: bareGeometry(new RoundedBoxGeometry(w, h, d, 2, r)), lineGeo };
}

export function prismGeometry(sides, r, h) {
  const g = bareGeometry(new THREE.CylinderGeometry(r, r, h, sides, 1));
  g.computeVertexNormals();
  return g;
}

// ลบมุมของโปรไฟล์ [r, y] ให้เกิดประกายที่ขอบ (ใช้เฉพาะโหมดเนื้อวัสดุ)
export function filletProfile(profile, r, closed) {
  const n = profile.length;
  if (r <= 0.05 || n < 3) return profile;
  const out = [];
  for (let i = 0; i < n; i++) {
    const p = profile[i];
    if ((!closed && (i === 0 || i === n - 1)) || p[0] < 1e-3) {
      out.push(p);
      continue;
    }
    const a = profile[(i - 1 + n) % n];
    const b = profile[(i + 1) % n];
    const ux = a[0] - p[0], uy = a[1] - p[1], vx = b[0] - p[0], vy = b[1] - p[1];
    const lu = Math.hypot(ux, uy), lv = Math.hypot(vx, vy);
    if (lu < 1e-4 || lv < 1e-4 || (ux * vx + uy * vy) / (lu * lv) < -0.8) {
      out.push(p);
      continue;
    }
    const t = Math.min(r, lu * 0.4, lv * 0.4);
    const A = [p[0] + (ux / lu) * t, p[1] + (uy / lu) * t];
    const B = [p[0] + (vx / lv) * t, p[1] + (vy / lv) * t];
    out.push(A, [A[0] * 0.25 + p[0] * 0.5 + B[0] * 0.25, A[1] * 0.25 + p[1] * 0.5 + B[1] * 0.25], B);
  }
  return out;
}

export function arcPoints(cx, cy, rx, ry, a0, a1, n) {
  const out = [];
  for (let i = 0; i <= n; i++) {
    const a = lerp(a0, a1, i / n) * DEG;
    out.push([cx + Math.cos(a) * rx, cy + Math.sin(a) * ry]);
  }
  return out;
}

// กลึงโปรไฟล์ [r, y] รอบแกน Y; arc < 360 จะได้ภาพผ่า พร้อมหน้าตัดแยกออกมาเป็น caps
export function revolve(profile, opt = {}) {
  const { segs = 48, arc = 360, start = 0, closed = false, smooth = 34 } = opt;
  let pts = [];
  for (const q of profile) {
    const r = Math.max(0, q[0]);
    const last = pts[pts.length - 1];
    if (!last || Math.hypot(last[0] - r, last[1] - q[1]) > 1e-4) pts.push([r, q[1]]);
  }
  if (closed && pts.length > 2) {
    const a = pts[0], b = pts[pts.length - 1];
    if (Math.hypot(a[0] - b[0], a[1] - b[1]) < 1e-4) pts.pop();
  }
  const loopOf = () => {
    if (closed) return pts;
    const loop = [...pts];
    const z = pts[pts.length - 1], s = pts[0];
    if (z[0] > 1e-4) loop.push([0, z[1]]);
    if (s[0] > 1e-4) loop.push([0, s[1]]);
    return loop;
  };
  let area = 0;
  const l0 = loopOf();
  l0.forEach((p, i) => {
    const q = l0[(i + 1) % l0.length];
    area += p[0] * q[1] - q[0] * p[1];
  });
  if (area < 0) pts = pts.reverse();

  const m = closed ? pts.length : pts.length - 1;
  const segN = [];
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
    segN.push([(b[1] - a[1]) / l, -(b[0] - a[0]) / l]);
  }
  const cosS = Math.cos(smooth * DEG);
  const cornerN = (i, end) => {
    let j = end ? i + 1 : i - 1;
    if (closed) j = (j + m) % m;
    const n = segN[i], o = segN[j];
    if (!o || n[0] * o[0] + n[1] * o[1] < cosS) return n;
    const x = n[0] + o[0], y = n[1] + o[1], l = Math.hypot(x, y) || 1;
    return [x / l, y / l];
  };
  const full = arc >= 359.5;
  const sweep = Math.min(arc, 360);
  const steps = Math.max(3, Math.round((segs * sweep) / 360));
  const cs = [], sn = [];
  for (let j = 0; j <= steps; j++) {
    const t = (start + (full && j === steps ? 0 : (sweep * j) / steps)) * DEG;
    cs.push(Math.cos(t));
    sn.push(Math.sin(t));
  }
  const P = [], N = [];
  const put = (p, n, j) => {
    P.push(p[0] * cs[j], p[1], p[0] * sn[j]);
    N.push(n[0] * cs[j], n[1], n[0] * sn[j]);
  };
  for (let i = 0; i < m; i++) {
    const a = pts[i], b = pts[(i + 1) % pts.length];
    const na = cornerN(i, 0), nb = cornerN(i, 1);
    for (let j = 0; j < steps; j++) {
      if (a[0] > 1e-5) { put(a, na, j); put(b, nb, j); put(a, na, j + 1); }
      if (b[0] > 1e-5) { put(b, nb, j); put(b, nb, j + 1); put(a, na, j + 1); }
    }
  }
  let caps = null;
  if (!full) {
    const v2 = loopOf().map((p) => new THREE.Vector2(p[0], p[1]));
    const faces = THREE.ShapeUtils.triangulateShape(v2, []);
    const CP = [], CN = [];
    for (const side of [0, 1]) {
      const j = side ? steps : 0;
      const nx = side ? -sn[j] : sn[j], nz = side ? cs[j] : -cs[j];
      for (const f of faces) {
        let [x, y, z] = f;
        const A = v2[x], B = v2[y], C = v2[z];
        const ccw = (B.x - A.x) * (C.y - A.y) - (B.y - A.y) * (C.x - A.x) > 0;
        if (ccw !== Boolean(side)) [y, z] = [z, y];
        for (const id of [x, y, z]) {
          CP.push(v2[id].x * cs[j], v2[id].y, v2[id].x * sn[j]);
          CN.push(nx, 0, nz);
        }
      }
    }
    caps = geometryFromArrays(CP, CN);
  }
  return { geo: geometryFromArrays(P, N), caps };
}

// อัดรูปร่าง 2 มิติให้นอนบนระนาบ XZ ความหนาอยู่บนแกน Y
export function extrudeFlat(shape, depth, bevel = 0, curveSegs = 12) {
  const b = Math.min(bevel, depth * 0.35);
  const g = new THREE.ExtrudeGeometry(shape, {
    depth: Math.max(0.01, depth - b * 2),
    steps: 1,
    curveSegments: curveSegs,
    bevelEnabled: b > 0.02,
    bevelThickness: b,
    bevelSize: b,
    bevelOffset: -b,
    bevelSegments: 1
  });
  g.translate(0, 0, -(depth - b * 2) / 2);
  g.rotateX(-Math.PI / 2);
  return toCreasedNormals(bareGeometry(g), 0.55);
}

export function polygonShape(points) {
  return new THREE.Shape(points.map((p) => new THREE.Vector2(p[0], p[1])));
}

export function circleHole(x, y, r) {
  const h = new THREE.Path();
  h.absarc(x, y, r, 0, Math.PI * 2, true);
  return h;
}

export function roundRectShape(w, d, r) {
  const x = w / 2, y = d / 2, q = Math.min(r, x * 0.95, y * 0.95);
  const s = new THREE.Shape();
  s.moveTo(-x + q, -y);
  s.lineTo(x - q, -y);
  s.absarc(x - q, -y + q, q, -Math.PI / 2, 0, false);
  s.lineTo(x, y - q);
  s.absarc(x - q, y - q, q, 0, Math.PI / 2, false);
  s.lineTo(-x + q, y);
  s.absarc(-x + q, y - q, q, Math.PI / 2, Math.PI, false);
  s.lineTo(-x, -y + q);
  s.absarc(-x + q, -y + q, q, Math.PI, Math.PI * 1.5, false);
  return s;
}

// ฟันเฟืองแบบใกล้เคียงอินโวลูต: ความหนาฟันที่วงพิตช์เท่ากับครึ่งช่วงพอดี จึงขบกันได้จริง
export function gearOutline(r, teeth) {
  const m = (2 * r) / teeth, ra = r + m * 0.95, rf = r - m * 1.12, step = (Math.PI * 2) / teeth;
  const pts = [];
  const put = (rad, a) => pts.push([Math.cos(a) * rad, Math.sin(a) * rad]);
  for (let i = 0; i < teeth; i++) {
    const c = i * step;
    put(rf, c - step * 0.35);
    put(r - m * 0.4, c - step * 0.29);
    put(r, c - step * 0.245);
    put(ra, c - step * 0.12);
    put(ra, c + step * 0.12);
    put(r, c + step * 0.245);
    put(r - m * 0.4, c + step * 0.29);
    put(rf, c + step * 0.35);
  }
  return pts;
}

function gridTriangles(P, grid, flip) {
  for (let i = 0; i < grid.length - 1; i++) {
    for (let j = 0; j < grid[0].length - 1; j++) {
      const a = grid[i][j], b = grid[i + 1][j], c = grid[i][j + 1], d = grid[i + 1][j + 1];
      const tris = flip ? [a, c, b, b, c, d] : [a, b, c, b, d, c];
      for (const v of tris) P.push(v.x, v.y, v.z);
    }
  }
}

// ใบพัดบิดตัวแบบแอร์ฟอยล์ ขอบนำอยู่สูงกว่าขอบท้ายจึงผลักลมลงด้านล่าง
export function bladePair(o) {
  const { r0, r1, chord0, chord1, pitch0, pitch1, sweep = 0, camber = 0.07, thick = 0.05, ns = 8, nc = 6 } = o;
  const grid = [];
  for (let i = 0; i <= ns; i++) {
    const s = i / ns, r = lerp(r0, r1, s), c = lerp(chord0, chord1, s), pit = lerp(pitch0, pitch1, s) * DEG;
    const row = [];
    for (let j = 0; j <= nc; j++) {
      const u = j / nc - 0.5;
      const q = u * c * Math.cos(pit);
      const y = -u * c * Math.sin(pit) + camber * c * (1 - 4 * u * u);
      const ang = sweep * DEG * Math.pow(s, 1.3) + q / r;
      row.push(new THREE.Vector3(Math.cos(ang) * r, y, Math.sin(ang) * r));
    }
    grid.push(row);
  }
  const top = [], bot = [];
  const du = new THREE.Vector3(), dv = new THREE.Vector3();
  for (let i = 0; i <= ns; i++) {
    top.push([]);
    bot.push([]);
    const c = lerp(chord0, chord1, i / ns);
    for (let j = 0; j <= nc; j++) {
      du.subVectors(grid[Math.min(ns, i + 1)][j], grid[Math.max(0, i - 1)][j]);
      dv.subVectors(grid[i][Math.min(nc, j + 1)], grid[i][Math.max(0, j - 1)]);
      const n = du.clone().cross(dv).normalize();
      const u = (j / nc) * 2 - 1;
      const t = thick * c * 0.5 * Math.sqrt(Math.max(0, 1 - u * u * 0.96)) + 0.06;
      top[i].push(grid[i][j].clone().addScaledVector(n, t));
      bot[i].push(grid[i][j].clone().addScaledVector(n, -t));
    }
  }
  const P = [];
  gridTriangles(P, top, false);
  gridTriangles(P, bot, true);
  const rim = [];
  for (let j = 0; j <= nc; j++) rim.push([0, j]);
  for (let i = 1; i <= ns; i++) rim.push([i, nc]);
  for (let j = nc - 1; j >= 0; j--) rim.push([ns, j]);
  for (let i = ns - 1; i >= 0; i--) rim.push([i, 0]);
  gridTriangles(P, [rim.map(([i, j]) => bot[i][j]), rim.map(([i, j]) => top[i][j])], true);
  const L = [];
  gridTriangles(L, grid, false);
  return {
    geo: toCreasedNormals(geometryFromArrays(P), 0.8),
    lineGeo: toCreasedNormals(geometryFromArrays(L), 0.8)
  };
}

function distinctPoints(points) {
  const out = [];
  for (const p of points) {
    if (!out.length || out[out.length - 1].distanceTo(p) > 1e-3) out.push(p.clone());
  }
  return out;
}

// เส้นทางท่อ: วิ่งตรงแล้วดัดโค้งที่มุม เหมือนท่อที่ดัดจริง ไม่ใช่เส้นคดไปมา
export function roundCorners(points, bend, arcSegs = 13) {
  const src = distinctPoints(points);
  if (src.length < 3 || bend <= 0.01) return src;
  const out = [src[0].clone()];
  for (let i = 1; i < src.length - 1; i++) {
    const p = src[i];
    const u = src[i - 1].clone().sub(p), v = src[i + 1].clone().sub(p);
    const lu = u.length(), lv = v.length();
    u.divideScalar(lu);
    v.divideScalar(lv);
    const turn = Math.PI - Math.acos(clamp(u.dot(v), -1, 1));
    if (turn < 0.05) {
      out.push(p.clone());
      continue;
    }
    const t = Math.min(bend, lu * 0.48, lv * 0.48);
    const A = p.clone().addScaledVector(u, t), B = p.clone().addScaledVector(v, t);
    const n = Math.max(3, Math.round((arcSegs * turn) / (Math.PI / 2)));
    for (let k = 0; k <= n; k++) {
      const s = k / n;
      out.push(
        A.clone().multiplyScalar((1 - s) * (1 - s)).addScaledVector(p, 2 * s * (1 - s)).addScaledVector(B, s * s)
      );
    }
  }
  out.push(src[src.length - 1].clone());
  return distinctPoints(out);
}

export function smoothCurve(points, samples = 14) {
  const src = distinctPoints(points);
  if (src.length < 2) return src;
  if (src.length === 2) {
    return Array.from({ length: samples + 1 }, (_, i) => src[0].clone().lerp(src[1], i / samples));
  }
  return distinctPoints(new THREE.CatmullRomCurve3(src, false, 'centripetal').getPoints((src.length - 1) * samples));
}

// เส้นทางที่รู้ความยาวและกรอบอ้างอิงตั้งฉาก ใช้ร่วมกันทั้งท่อและอนุภาคไหล จึงตรงกันเสมอ
export class Path {
  constructor(points) {
    this.pts = distinctPoints(points);
    if (this.pts.length === 1) this.pts.push(this.pts[0].clone().add(new THREE.Vector3(0, 0.1, 0)));
    const n = this.pts.length;
    this.len = [0];
    for (let i = 1; i < n; i++) this.len.push(this.len[i - 1] + this.pts[i].distanceTo(this.pts[i - 1]));
    this.total = this.len[n - 1] || 1;
    this.tan = [];
    this.nor = [];
    this.bin = [];
    for (let i = 0; i < n; i++) {
      this.tan.push(this.pts[Math.min(n - 1, i + 1)].clone().sub(this.pts[Math.max(0, i - 1)]).normalize());
    }
    const t0 = this.tan[0];
    const seed = Math.abs(t0.y) < 0.8 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
    let nrm = seed.sub(t0.clone().multiplyScalar(seed.dot(t0))).normalize();
    const q = new THREE.Quaternion();
    for (let i = 0; i < n; i++) {
      if (i > 0) nrm = nrm.clone().applyQuaternion(q.setFromUnitVectors(this.tan[i - 1], this.tan[i])).normalize();
      this.nor.push(nrm);
      this.bin.push(this.tan[i].clone().cross(nrm).normalize());
    }
  }

  at(u, out) {
    const d = clamp(u, 0, 1) * this.total;
    let lo = 0, hi = this.len.length - 1;
    while (hi - lo > 1) {
      const mid = (lo + hi) >> 1;
      if (this.len[mid] <= d) lo = mid;
      else hi = mid;
    }
    const f = (d - this.len[lo]) / (this.len[hi] - this.len[lo] || 1);
    out.p.lerpVectors(this.pts[lo], this.pts[hi], f);
    out.t.lerpVectors(this.tan[lo], this.tan[hi], f).normalize();
    out.n.lerpVectors(this.nor[lo], this.nor[hi], f).normalize();
    out.b.lerpVectors(this.bin[lo], this.bin[hi], f).normalize();
    return out;
  }

  nearest(p) {
    let best = Infinity, bu = 0;
    const ab = new THREE.Vector3(), ap = new THREE.Vector3();
    for (let i = 0; i < this.pts.length - 1; i++) {
      ab.subVectors(this.pts[i + 1], this.pts[i]);
      ap.subVectors(p, this.pts[i]);
      const s = clamp(ap.dot(ab) / (ab.lengthSq() || 1), 0, 1);
      const d = ap.addScaledVector(ab, -s).length();
      if (d < best) {
        best = d;
        bu = (this.len[i] + s * (this.len[i + 1] - this.len[i])) / this.total;
      }
    }
    return { u: bu, d: best };
  }

  slice(u0, u1) {
    const rev = u1 < u0;
    const a = Math.min(u0, u1), b = Math.max(u0, u1);
    const f = { p: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(), b: new THREE.Vector3() };
    const pts = [this.at(a, f).p.clone()];
    this.pts.forEach((p, i) => {
      const u = this.len[i] / this.total;
      if (u > a + 1e-4 && u < b - 1e-4) pts.push(p.clone());
    });
    pts.push(this.at(b, f).p.clone());
    return new Path(rev ? pts.reverse() : pts);
  }
}

export function sweepTube(path, radius, radial = 16, capped = true) {
  const rf = typeof radius === 'function' ? radius : () => radius;
  const n = path.pts.length, P = [], N = [];
  const rings = [];
  for (let i = 0; i < n; i++) {
    const r = rf(i / (n - 1)), ring = [];
    for (let k = 0; k <= radial; k++) {
      const a = ((k % radial) / radial) * Math.PI * 2, c = Math.cos(a), s = Math.sin(a);
      const d = path.nor[i].clone().multiplyScalar(c).addScaledVector(path.bin[i], s);
      ring.push([path.pts[i].clone().addScaledVector(d, r), d]);
    }
    rings.push(ring);
  }
  const put = (v) => { P.push(v[0].x, v[0].y, v[0].z); N.push(v[1].x, v[1].y, v[1].z); };
  for (let i = 0; i < n - 1; i++) {
    for (let k = 0; k < radial; k++) {
      const a0 = rings[i][k], a1 = rings[i][k + 1], b0 = rings[i + 1][k], b1 = rings[i + 1][k + 1];
      put(a0); put(a1); put(b0);
      put(a1); put(b1); put(b0);
    }
  }
  if (capped) {
    for (const [i, sgn] of [[0, -1], [n - 1, 1]]) {
      const c = path.pts[i], t = path.tan[i].clone().multiplyScalar(sgn);
      for (let k = 0; k < radial; k++) {
        const a = rings[i][k][0], b = rings[i][k + 1][0];
        for (const v of sgn > 0 ? [c, a, b] : [c, b, a]) {
          P.push(v.x, v.y, v.z);
          N.push(t.x, t.y, t.z);
        }
      }
    }
  }
  return geometryFromArrays(P, N);
}

// กวาดหน้าตัดใด ๆ ไปตามแนวแกน (ใช้กับเปลือกหอยโข่งของปั๊มที่หน้าตัดโตขึ้นเรื่อย ๆ)
export function sweepSection(centers, nors, bins, section, edges) {
  const P = [];
  const at = (i, q) => centers[i].clone().addScaledVector(nors[i], q[0]).addScaledVector(bins[i], q[1]);
  for (let i = 0; i < centers.length - 1; i++) {
    const s0 = section(i), s1 = section(i + 1);
    for (const [j, k] of edges) {
      const a0 = at(i, s0[j]), a1 = at(i, s0[k]), b0 = at(i + 1, s1[j]), b1 = at(i + 1, s1[k]);
      for (const v of [a0, a1, b0, a1, b1, b0]) P.push(v.x, v.y, v.z);
    }
  }
  return toCreasedNormals(geometryFromArrays(P), 0.6);
}
