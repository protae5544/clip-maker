// คลังชิ้นส่วนวิศวกรรม: AI ระบุแค่ชนิดกับขนาด รายละเอียดฝีมือทั้งหมดเติมให้ที่นี่
import * as THREE from 'three';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import {
  DEG, clamp, lerp, arcPoints, bareGeometry, bladePair, boxPair, circleHole, extrudeFlat, filletProfile,
  gearOutline, Path, polygonShape, prismGeometry, revolve, roundRectShape, sweepSection, sweepTube
} from './shapes.js';

export const MATERIALS = {
  aluminium: { color: '#c2cad3', metalness: 0.9, roughness: 0.36 },
  steel: { color: '#98a2ae', metalness: 0.95, roughness: 0.3 },
  darksteel: { color: '#434b56', metalness: 0.85, roughness: 0.42 },
  iron: { color: '#6d757f', metalness: 0.6, roughness: 0.62 },
  copper: { color: '#cb7640', metalness: 1, roughness: 0.25 },
  brass: { color: '#cda552', metalness: 1, roughness: 0.28 },
  paint: { color: '#5a7088', metalness: 0.1, roughness: 0.44, clearcoat: 0.5 },
  plastic: { color: '#2a303a', metalness: 0, roughness: 0.48 },
  rubber: { color: '#202328', metalness: 0, roughness: 0.92 },
  ceramic: { color: '#dcd8cf', metalness: 0, roughness: 0.4 },
  pcb: { color: '#1b4a38', metalness: 0.1, roughness: 0.55 },
  glass: { color: '#a9c6da', metalness: 0, roughness: 0.08, opacity: 0.08 },
  water: { color: '#3b92d4', metalness: 0, roughness: 0.12, opacity: 0.45 },
  heat: { color: '#f2552c', metalness: 0, roughness: 0.5, emissive: 0.85 },
  section: { color: '#a8371f', metalness: 0, roughness: 1, env: 0.35 }
};

const MATERIAL_ALIASES = {
  standard: 'paint', metallic: 'steel', metal: 'steel', glossy: 'plastic', emissive: 'heat', aluminum: 'aluminium',
  stainless: 'steel', castiron: 'iron', cast_iron: 'iron', bronze: 'brass', gold: 'brass', wood: 'ceramic',
  concrete: 'ceramic', hot: 'heat', liquid: 'water', silicon: 'darksteel', nickel: 'aluminium'
};

export function materialName(name, fallback) {
  const key = String(name || '').trim().toLowerCase();
  if (MATERIALS[key]) return key;
  return MATERIAL_ALIASES[key] || fallback;
}

const inMat = (mat, color, extra) => ({
  mat,
  color: color || MATERIALS[mat].color,
  opacity: MATERIALS[mat].opacity ?? 1,
  w: 1,
  ...extra
});

const SMALL = { w: 0.7, small: true };

export function axisQuaternion(axis, native = 'y') {
  const dirs = {
    x: [1, 0, 0], '-x': [-1, 0, 0], y: [0, 1, 0], '-y': [0, -1, 0], z: [0, 0, 1], '-z': [0, 0, -1]
  };
  const from = new THREE.Vector3(...dirs[native]);
  const to = new THREE.Vector3(...(dirs[String(axis || native).toLowerCase()] || dirs[native]));
  // ชิ้นที่แกนนอนต้องหมุนรอบแกนตั้งเท่านั้น ขาตั้งจะได้ชี้ลงเสมอ
  if (native === 'x' && to.y === 0) {
    return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(0, 1, 0), Math.atan2(-to.z, to.x));
  }
  if (from.dot(to) < -0.99) return new THREE.Quaternion().setFromAxisAngle(new THREE.Vector3(1, 0, 0), Math.PI);
  return new THREE.Quaternion().setFromUnitVectors(from, to);
}

export class Kit {
  constructor(view) {
    this.view = view || new THREE.Vector3(0.58, 0.41, 0.7);
    this.items = [];
    this.movers = [];
    this.strokes = [];
    this.axes = [];
    this.extent = null;
    this.g = -1;
    this.base = new THREE.Matrix4();
  }

  matrix(o = {}) {
    const q = axisQuaternion(o.axis);
    if (o.rot) q.premultiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(o.rot[0] * DEG, o.rot[1] * DEG, o.rot[2] * DEG)));
    const m = new THREE.Matrix4().compose(new THREE.Vector3(...(o.at || [0, 0, 0])), q, new THREE.Vector3(1, 1, 1));
    return m.premultiply(this.base);
  }

  within(o, fn) {
    const prev = this.base;
    this.base = this.matrix(o);
    fn();
    this.base = prev;
  }

  style(p, mat = 'paint', extra) {
    const name = materialName(p.material, mat);
    return inMat(name, p.color, { opacity: p.opacity ?? MATERIALS[name].opacity ?? 1, ...extra });
  }

  mesh(geo, lineGeo, style, o) {
    this.items.push({ geo, lineGeo: lineGeo || geo, style, m: this.matrix(o), g: this.g });
  }

  box(w, h, d, style, o = {}) {
    const pair = boxPair(w, h, d, o.round || 0);
    this.mesh(pair.geo, pair.lineGeo, style, o);
  }

  lathe(profile, style, o = {}) {
    const maxR = Math.max(...profile.map((q) => q[0]));
    const segs = o.segs || clamp(Math.round(18 + maxR * 1.7), 18, 72);
    const cut = o.cut || 0;
    let start = 0;
    if (cut) {
      const q = new THREE.Quaternion().setFromRotationMatrix(this.matrix(o)).invert();
      const v = this.view.clone().applyQuaternion(q);
      start = Math.atan2(v.z, v.x) / DEG + cut / 2;
    }
    const opt = { segs, closed: o.closed, arc: 360 - cut, start };
    const line = revolve(profile, opt);
    const f = o.fillet ?? 0.45;
    const solid = f > 0 ? revolve(filletProfile(profile, f, o.closed), opt) : line;
    this.mesh(solid.geo, line.geo, style, o);
    if (cut) this.mesh(solid.caps, line.caps, inMat('section', undefined, { section: true }), o);
  }

  cyl(r, h, style, o = {}) {
    this.lathe([[0, -h / 2], [r, -h / 2], [o.r2 ?? r, h / 2], [0, h / 2]], style, o);
  }

  ring(rOut, rIn, h, style, o = {}) {
    this.lathe([[rIn, -h / 2], [rOut, -h / 2], [rOut, h / 2], [rIn, h / 2]], style, { ...o, closed: true });
  }

  extrude(shape, depth, style, o = {}) {
    const bevel = o.bevel || 0;
    const lineGeo = extrudeFlat(shape, depth, 0, o.curve || 12);
    this.mesh(bevel ? extrudeFlat(shape, depth, bevel, o.curve || 12) : lineGeo, lineGeo, style, o);
  }

  prism(sides, r, h, style, o) {
    this.mesh(prismGeometry(sides, r, h), null, style, o);
  }

  stroke(points, o = {}) {
    const m = this.matrix(o);
    const pts = points.map((p) => new THREE.Vector3(p[0], p[1], p[2]).applyMatrix4(m));
    if (o.closed) pts.push(pts[0].clone());
    this.strokes.push({ pts, w: o.w ?? 0.7, g: this.g });
  }

  circle(r, o = {}) {
    const n = clamp(Math.round(16 + r * 1.4), 16, 60);
    this.stroke(Array.from({ length: n }, (_, i) => {
      const a = (i / n) * Math.PI * 2;
      return [Math.cos(a) * r, 0, Math.sin(a) * r];
    }), { ...o, closed: true });
  }

  spin(o, fn) {
    this.movers.push({ axis: o.axis || 'y', speed: o.speed ?? 5, phase: o.phase || 0 });
    this.enter(fn);
  }

  move(update, fn) {
    this.movers.push({ update });
    this.enter(fn);
  }

  enter(fn) {
    const prev = this.g;
    this.g = this.movers.length - 1;
    fn();
    this.g = prev;
  }

  axisLine(a, b) {
    this.axes.push([new THREE.Vector3(...a).applyMatrix4(this.base), new THREE.Vector3(...b).applyMatrix4(this.base)]);
  }

  // seat = เฉพาะผิวที่ใช้วางของได้จริง ไม่นับหัวน็อตหรืออุปกรณ์เล็กที่โผล่พ้นผิว
  bounds(seat = false) {
    if (this.extent) return this.extent.clone();
    const box = new THREE.Box3();
    for (const it of this.items) {
      if (seat && it.style.small) continue;
      if (!it.geo.boundingBox) it.geo.computeBoundingBox();
      const frame = it.g >= 0 && this.movers[it.g].frame;
      box.union(it.geo.boundingBox.clone().applyMatrix4(frame ? frame.clone().multiply(it.m) : it.m));
    }
    for (const s of this.strokes) for (const p of s.pts) box.expandByPoint(p);
    if (seat && box.isEmpty()) return this.bounds();
    if (box.isEmpty()) box.set(new THREE.Vector3(-1, -1, -1), new THREE.Vector3(1, 1, 1));
    return box;
  }
}

function hexBolt(k, r, o) {
  k.within(o, () => {
    k.cyl(r * 1.4, r * 0.3, inMat('steel', undefined, SMALL), { at: [0, r * 0.15, 0], segs: 16, fillet: 0 });
    k.prism(6, r, r * 0.8, inMat('darksteel', '#59626d', SMALL), { at: [0, r * 0.7, 0] });
  });
}

function boltCircle(k, n, radius, r, o) {
  k.within(o, () => {
    for (let i = 0; i < n; i++) {
      const a = ((i + 0.5) / n) * Math.PI * 2;
      hexBolt(k, r, { at: [Math.cos(a) * radius, 0, Math.sin(a) * radius] });
    }
  });
}

// หน้าแปลนท่อพร้อมสลัก: หน้าประกบอยู่ที่ y = 0 ตัวแปลนยื่นไปด้าน -y
function pipeFlange(k, r, style, o) {
  const R = r * 1.75, t = clamp(r * 0.34, 0.7, 2.6);
  k.within(o, () => {
    k.ring(R, r * 0.82, t, style, { at: [0, -t / 2, 0], fillet: 0.25 });
    boltCircle(k, r > 4 ? 8 : 6, (R + r) / 2, clamp(r * 0.15, 0.42, 1.2), { at: [0, -t, 0], axis: '-y' });
  });
}

function seededRandom(text) {
  let h = 2166136261;
  for (const c of String(text)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    h ^= h >>> 16;
    return (h >>> 0) / 4294967296;
  };
}

function flameProfile(r, h) {
  return Array.from({ length: 15 }, (_, i) => {
    const s = i / 14;
    return [r * Math.sin(Math.PI * Math.pow(s, 0.62)) * (1 - s * 0.35), h * s];
  });
}

function impellerBody(k, r, h, blades, style) {
  const disc = h * 0.18;
  k.cyl(r, disc, style, { at: [0, -h / 2 + disc / 2, 0] });
  k.lathe([[0, -h / 2], [r * 0.3, -h / 2], [r * 0.26, h * 0.1], [r * 0.12, h * 0.42], [0, h * 0.46]], style, { smooth: 40 });
  const steps = 9, wrap = 1.35, t = Math.max(0.35, r * 0.022);
  const left = [], right = [];
  for (let i = 0; i <= steps; i++) {
    const s = i / steps, rad = lerp(r * 0.28, r * 0.97, s), a = -wrap * Math.pow(s, 0.85);
    left.push([Math.cos(a + t / rad) * rad, Math.sin(a + t / rad) * rad]);
    right.push([Math.cos(a - t / rad) * rad, Math.sin(a - t / rad) * rad]);
  }
  const shape = polygonShape([...left, ...right.reverse()]);
  const hv = h * 0.6;
  for (let i = 0; i < blades; i++) {
    k.extrude(shape, hv, style, { at: [0, -h / 2 + disc + hv / 2, 0], rot: [0, (360 / blades) * i, 0], curve: 1 });
  }
}

const LIBRARY = {
  box(k, p) {
    const [w, h, d] = p.size;
    const s = k.style(p, 'paint');
    k.box(w, h, d, s, { round: p.round ?? clamp(Math.min(w, h, d) * 0.1, 0.2, 2) });
    if (p.bolts) {
      const r = clamp(Math.min(w, d) * 0.03, 0.7, 2), ix = w / 2 - r * 2.8, iz = d / 2 - r * 2.8;
      for (const [x, z] of [[-ix, -iz], [ix, -iz], [ix, iz], [-ix, iz]]) hexBolt(k, r, { at: [x, h / 2, z] });
    }
    if (p.vents) {
      const n = clamp(Math.round(p.vents === true ? 6 : p.vents), 2, 14), vw = w * 0.56, gap = (h * 0.56) / n;
      for (let i = 0; i < n; i++) {
        const y = (i - (n - 1) / 2) * gap;
        k.stroke([[-vw / 2, y, d / 2 + 0.04], [vw / 2, y, d / 2 + 0.04]], { w: 1.1 });
      }
    }
  },

  cylinder(k, p) {
    const r = p.radius, h = p.height, rt = p.radiusTop ?? r, ri = p.inner || 0;
    const prof = ri > 0
      ? [[ri, -h / 2], [r, -h / 2], [rt, h / 2], [Math.min(ri, rt * 0.94), h / 2]]
      : [[0, -h / 2], [r, -h / 2], [rt, h / 2], [0, h / 2]];
    k.lathe(prof, k.style(p, 'steel'), { closed: ri > 0, cut: p.cut, fillet: clamp(r * 0.06, 0.15, 0.9) });
    if (p.bolts) boltCircle(k, clamp(p.bolts === true ? 6 : p.bolts, 3, 16), lerp(ri || r * 0.4, r, 0.72), clamp(r * 0.06, 0.6, 1.8), { at: [0, h / 2, 0] });
    if (r > 5) k.axisLine([0, -h / 2 - r * 0.35, 0], [0, h / 2 + r * 0.35, 0]);
  },

  sphere(k, p) {
    const r = p.radius, arc = arcPoints(0, 0, r, r, -90, 90, 20);
    if (p.cut) {
      const ri = r - (p.wall || r * 0.1);
      k.lathe([...arc, ...arcPoints(0, 0, ri, ri, 90, -90, 18)], k.style(p, 'steel'), { closed: true, cut: p.cut, fillet: 0 });
    } else k.lathe(arc, k.style(p, 'steel'), { fillet: 0 });
  },

  dome(k, p) {
    const r = p.radius, h = p.height;
    k.lathe([[0, -h / 2], ...arcPoints(0, -h / 2, r, h, 0, 90, 14)], k.style(p, 'steel'), { cut: p.cut, fillet: 0 });
  },

  torus(k, p) {
    const t = p.tube;
    k.lathe(arcPoints(p.radius, 0, t, t, 0, 337.5, 15), k.style(p, 'steel'), { closed: true, cut: p.cut, fillet: 0, smooth: 40 });
  },

  tank(k, p) {
    const r = p.radius, h = p.height, w = p.wall || clamp(r * 0.07, 0.8, 2.2), cap = Math.min(r * 0.45, h * 0.3);
    const s = k.style(p, 'steel');
    const outer = [...arcPoints(0, -h / 2 + cap, r, cap, -90, 0, 9), ...arcPoints(0, h / 2 - cap, r, cap, 0, 90, 9)];
    if (p.cut) {
      const ri = r - w, ci = cap - w;
      const inner = [...arcPoints(0, h / 2 - cap, ri, ci, 90, 0, 9), ...arcPoints(0, -h / 2 + cap, ri, ci, 0, -90, 9)];
      k.lathe([...outer, ...inner], s, { closed: true, cut: p.cut, fillet: 0 });
    } else k.lathe(outer, s, { fillet: 0 });
    if (p.level) {
      const ri = (r - w) * 0.985, y0 = -h / 2 + w, y1 = lerp(-h / 2 + cap, h / 2 - cap, clamp(p.level, 0.05, 1));
      k.lathe([...arcPoints(0, -h / 2 + cap, ri, cap - w, -90, 0, 7), [ri, y1], [0, y1]], inMat('water', p.fluidColor, { ghost: true }), { fillet: 0 });
      k.circle(ri, { at: [0, Math.max(y0, y1), 0], w: 0.8 });
    }
    if (!p.cut) for (const y of [-h / 2 + cap, h / 2 - cap]) k.circle(r + 0.05, { at: [0, y, 0], w: 0.8 });
    const nr = clamp(r * 0.16, 1.1, 4);
    k.cyl(nr, nr * 2.4, s, { at: [0, h / 2 + nr * 0.8, 0] });
    pipeFlange(k, nr, inMat('steel'), { at: [0, h / 2 + nr * 2.1, 0] });
    if (p.legs) {
      const n = 4, lh = r * 0.55 + cap;
      for (let i = 0; i < n; i++) {
        const a = ((i + 0.5) / n) * 360;
        k.within({ rot: [0, a, 0] }, () => {
          k.box(r * 0.14, lh, r * 0.2, inMat('darksteel'), { at: [r * 0.88, -h / 2 + cap - lh / 2, 0] });
          k.box(r * 0.34, r * 0.06, r * 0.34, inMat('darksteel'), { at: [r * 0.88, -h / 2 + cap - lh, 0] });
        });
      }
    }
    k.axisLine([0, -h / 2 - r * 0.4, 0], [0, h / 2 + r * 0.7, 0]);
  },

  lathe(k, p) {
    k.lathe(p.profile, k.style(p, 'steel'), { closed: p.closed, cut: p.cut, fillet: p.round ?? 0.4 });
    const ys = p.profile.map((q) => q[1]);
    k.axisLine([0, Math.min(...ys) - 6, 0], [0, Math.max(...ys) + 6, 0]);
  },

  extrude(k, p) {
    const stand = p.plane === 'xy' || p.plane === 'front';
    const flip = stand ? 1 : -1;
    const shape = polygonShape(p.outline.map((q) => [q[0], q[1] * flip]));
    for (const h of p.holes || []) shape.holes.push(circleHole(h[0], h[1] * flip, h[2]));
    for (const c of p.cutouts || []) shape.holes.push(new THREE.Path(c.map((q) => new THREE.Vector2(q[0], q[1] * flip))));
    k.extrude(shape, p.depth, k.style(p, 'paint'), { bevel: p.round ?? 0.4, rot: stand ? [90, 0, 0] : undefined });
  },

  gear(k, p) {
    const r = p.radius, n = p.teeth, h = p.height, bore = p.bore || clamp(r * 0.18, 1, 7), s = k.style(p, 'steel');
    k.spin({ speed: p.speed, phase: p.phase }, () => {
      const shape = polygonShape(gearOutline(r, n));
      shape.holes.push(circleHole(0, 0, bore));
      const hub = bore * 1.8, root = r - ((2 * r) / n) * 1.12, half = (root - hub) / 2;
      if (half > 2.4) {
        const mid = (root + hub) / 2, hr = half * 0.6, c = clamp(Math.floor((Math.PI * 2 * mid) / (hr * 2.9)), 4, 8);
        for (let i = 0; i < c; i++) {
          const a = (i / c) * Math.PI * 2;
          shape.holes.push(circleHole(Math.cos(a) * mid, Math.sin(a) * mid, hr));
        }
      }
      k.extrude(shape, h, s, { bevel: Math.min(0.35, h * 0.08), curve: 10 });
      k.ring(hub, bore, h * 1.45, s, { fillet: 0.3 });
      if (p.shaft) k.cyl(bore * 0.99, p.shaft, inMat('steel', '#b7bfc8'), { fillet: 0.4 });
    });
    const l = Math.max(h, p.shaft || 0) / 2 + r * 0.25;
    k.axisLine([0, -l, 0], [0, l, 0]);
  },

  fan(k, p) {
    const r = p.radius, n = p.blades, h = p.height, thin = Boolean(p.chord && p.chord < 0.25), hub = r * (thin ? 0.075 : 0.3);
    const frame = inMat('plastic', p.frameColor || '#2b323d');
    if (p.frame === 'square') {
      const side = r * 2.2, t = h * 0.16;
      const shape = roundRectShape(side, side, r * 0.17);
      shape.holes.push(circleHole(0, 0, r * 1.03));
      const c = side / 2 - r * 0.15;
      for (const [x, y] of [[-c, -c], [c, -c], [c, c], [-c, c]]) shape.holes.push(circleHole(x, y, r * 0.06));
      for (const y of [h / 2 - t / 2, -h / 2 + t / 2]) k.extrude(shape, t, frame, { at: [0, y, 0], bevel: 0.25, curve: 20 });
      k.ring(r * 1.08, r * 1.03, h - t * 2, { ...frame, w: 0.8 }, { fillet: 0 });
    } else if (p.frame === 'ring') {
      k.lathe(
        [[r * 1.03, -h / 2], [r * 1.09, -h / 2], [r * 1.09, h * 0.3], [r * 1.15, h / 2], [r * 1.1, h / 2], [r * 1.03, h * 0.28]],
        frame, { closed: true, fillet: 0.2, segs: 64 }
      );
    }
    if (p.frame !== 'none') {
      const y = -h / 2 + h * 0.07;
      k.cyl(hub * 0.95, h * 0.14, frame, { at: [0, y, 0] });
      for (let i = 0; i < 4; i++) {
        k.within({ rot: [0, 45 + i * 90, 0] }, () => {
          k.box(r * 0.78, h * 0.12, r * 0.07, { ...frame, w: 0.8 }, { at: [r * 0.66, y, 0], rot: [0, 0, 0] });
        });
      }
    }
    const mid = (r * 0.68 * Math.PI * 2) / n;
    const chord = p.chord ? p.chord * r : Math.min(mid * 0.98, r * 0.5);
    const blade = bladePair({
      r0: hub * 0.94, r1: r * 0.975, chord0: thin ? chord * 1.3 : chord * 0.72, chord1: thin ? chord * 0.45 : chord * 1.18,
      pitch0: thin ? 32 : 44, pitch1: thin ? 8 : 25, sweep: thin ? 0 : 20, thick: 0.05
    });
    const s = k.style(p, 'plastic');
    k.spin({ speed: p.speed }, () => {
      if (thin) k.lathe([[0, -h * 0.5], [hub, -h * 0.5], [hub * 1.02, h * 0.1], [hub * 0.86, h * 0.55], [hub * 0.5, h * 0.88], [0, h]], s, { fillet: 0.2, smooth: 44 });
      else {
        k.lathe([[0, -h * 0.3], [hub, -h * 0.3], [hub, h * 0.2], [hub * 0.9, h * 0.33], [0, h * 0.37]], { ...s, color: p.hubColor || '#39414d', mat: 'plastic', opacity: 1 }, { fillet: 0.5 });
        k.circle(hub * 0.56, { at: [0, h * 0.365, 0], w: 0.6 });
      }
      for (let i = 0; i < n; i++) k.mesh(blade.geo, blade.lineGeo, s, { rot: [0, (360 / n) * i, 0] });
    });
    k.axisLine([0, -h * 1.1, 0], [0, h * 1.1, 0]);
  },

  rotor(k, p) {
    const r = p.radius, n = p.blades, h = p.height, hub = p.hub || r * 0.45, s = k.style(p, 'steel');
    const pit = p.pitch || 52, c = (h * 0.96) / Math.sin(pit * DEG);
    const blade = bladePair({
      r0: hub * 0.97, r1: r, chord0: c, chord1: c * 0.92, pitch0: pit, pitch1: pit - 12, camber: 0.1, thick: 0.07, ns: 4, nc: 5
    });
    const body = () => {
      k.lathe([[0, -h / 2], [hub, -h / 2], [hub, h / 2], [0, h / 2]], s, { fillet: 0.3 });
      for (let i = 0; i < n; i++) k.mesh(blade.geo, blade.lineGeo, s, { rot: [0, (360 / n) * i, 0] });
    };
    if (p.speed) k.spin({ speed: p.speed }, body);
    else body();
    if (p.shroud) k.ring(r * 1.07, r * 1.01, h * 1.1, inMat('steel'), { cut: p.cut });
  },

  impeller(k, p) {
    const s = k.style(p, 'brass');
    k.spin({ speed: p.speed }, () => impellerBody(k, p.radius, p.height, p.blades, s));
    k.axisLine([0, -p.height, 0], [0, p.height, 0]);
  },

  finStack(k, p) {
    const [w, h, d] = p.size, n = p.count, alongZ = p.dir === 'z';
    const span = alongZ ? d : w, face = alongZ ? w : d;
    const t = clamp((span / n) * 0.2, 0.22, 1.4), s = k.style(p, 'aluminium', { w: 0.62, fine: true });
    const solid = bareGeometry(alongZ ? new THREE.BoxGeometry(face, h, t) : new THREE.BoxGeometry(t, h, face));
    const flat = new THREE.PlaneGeometry(face, h);
    if (!alongZ) flat.rotateY(Math.PI / 2);
    const plane = bareGeometry(flat);
    const base = p.base ? h * 0.14 : 0;
    k.within({ at: [0, base / 2, 0] }, () => {
      for (let i = 0; i < n; i++) {
        const v = -span / 2 + (i / (n - 1)) * span;
        k.mesh(solid, plane, s, { at: alongZ ? [0, 0, v] : [v, 0, 0] });
      }
    });
    if (base) k.box(w, base, d, k.style(p, 'aluminium'), { at: [0, -h / 2, 0], round: 0.3 });
  },

  heatBlock(k, p) {
    const [w, h, d] = p.size;
    k.box(w, h, d, inMat('heat', p.color, { pulse: p.pulseHeat !== false, hot: true }), { round: clamp(h * 0.15, 0.15, 0.8) });
  },

  chip(k, p) {
    const [w, h, d] = p.size, sub = h * 0.4;
    k.box(w, sub, d, inMat('pcb', p.color || '#20543f'), { at: [0, -h / 2 + sub / 2, 0], round: 0.2 });
    const dw = w * 0.6, dd = d * 0.56, dh = h - sub;
    k.box(dw, dh, dd, p.hot ? inMat('heat', undefined, { pulse: true, hot: true }) : inMat('aluminium', '#aeb7c1'), { at: [0, sub / 2, 0], round: 0.25 });
    const c = clamp(Math.min(w, d) * 0.045, 0.45, 1.3);
    for (let i = 0; i < 6; i++) {
      const u = (i - 2.5) * (w * 0.135);
      for (const z of [-1, 1]) k.box(c, c * 0.6, c * 1.7, inMat('ceramic', '#b79a70', SMALL), { at: [u, -h / 2 + sub + c * 0.3, z * d * 0.38] });
    }
    k.stroke([[-w * 0.44, -h / 2 + sub + 0.04, d * 0.36], [-w * 0.44, -h / 2 + sub + 0.04, d * 0.44], [-w * 0.36, -h / 2 + sub + 0.04, d * 0.44]], { closed: true, w: 0.6 });
  },

  pcb(k, p) {
    const [w, h, d] = p.size, top = h / 2, rnd = seededRandom(p.id), avoid = p.avoid || [];
    const shape = roundRectShape(w, d, Math.min(w, d) * 0.04);
    const mh = clamp(Math.min(w, d) * 0.022, 0.8, 1.8), cx = w / 2 - mh * 2.6, cz = d / 2 - mh * 2.6;
    const corners = [[-cx, -cz], [cx, -cz], [cx, cz], [-cx, cz]];
    corners.forEach(([x, z]) => shape.holes.push(circleHole(x, z, mh)));
    k.extrude(shape, h, k.style(p, 'pcb'), { bevel: 0.15 });
    corners.forEach(([x, z]) => k.circle(mh * 1.7, { at: [x, top + 0.04, -z], w: 0.55 }));
    const free = (x, z, a, b) => Math.abs(x) + a < w / 2 - 1.2 && Math.abs(z) + b < d / 2 - 1.2
      && !corners.some(([u, v]) => Math.abs(u - x) < a + mh * 2 && Math.abs(-v - z) < b + mh * 2)
      && !avoid.some((q) => x + a > q[0] - 0.6 && x - a < q[1] + 0.6 && z + b > q[2] - 0.6 && z - b < q[3] + 0.6);
    const cell = clamp(Math.sqrt((w * d) / 64), 7, 13), chip = inMat('plastic', '#20242b', { w: 0.8, small: true });
    for (let x = -w / 2 + cell * 0.7; x < w / 2; x += cell) {
      for (let z = -d / 2 + cell * 0.7; z < d / 2; z += cell) {
        const roll = rnd(), jx = x + (rnd() - 0.5) * cell * 0.2, jz = z + (rnd() - 0.5) * cell * 0.2, u = cell * 0.36;
        if (roll < 0.2 && free(jx, jz, u, u * 0.7)) {
          k.box(u * 2, 1.5, u * 1.3, chip, { at: [jx, top + 0.75, jz], round: 0.15 });
          k.circle(u * 0.12, { at: [jx - u * 0.7, top + 1.54, jz + u * 0.35], w: 0.5 });
        } else if (roll < 0.36 && free(jx, jz, u * 0.72, u * 0.72)) {
          k.box(u * 1.35, 2.7, u * 1.35, inMat('iron', '#5a616b', { ...SMALL, w: 0.8 }), { at: [jx, top + 1.35, jz], round: 0.4 });
        } else if (roll < 0.52 && free(jx, jz, u * 0.5, u * 0.5)) {
          k.cyl(u * 0.42, 3.4, inMat('aluminium', undefined, SMALL), { at: [jx, top + 1.7, jz], segs: 18, fillet: 0.3 });
        } else if (roll < 0.82) {
          for (let i = 0; i < 3; i++) {
            const sx = jx + (i - 1) * u * 0.62;
            if (free(sx, jz, 0.7, 1.1)) k.box(0.9, 0.7, 1.7, inMat('ceramic', i % 2 ? '#8d9298' : '#b79a70', SMALL), { at: [sx, top + 0.35, jz] });
          }
        }
      }
    }
    for (let i = 0; i < 9; i++) {
      const z = (rnd() - 0.5) * d * 0.86, x0 = (rnd() - 0.5) * w * 0.8, run = w * (0.12 + rnd() * 0.16), j = (rnd() - 0.5) * 9;
      const pts = [[x0, z], [x0 + run, z], [x0 + run + Math.abs(j), z + j], [x0 + run * 1.7, z + j]];
      if (pts.every(([x, y]) => free(x, y, 0.4, 0.4))) k.stroke(pts.map(([x, y]) => [x, top + 0.04, y]), { w: 0.5 });
    }
    if (p.fingers) {
      const n = 22, fw = (w * 0.5) / n;
      for (let i = 0; i < n; i++) k.box(fw * 0.62, h * 1.06, d * 0.055, inMat('brass', undefined, SMALL), { at: [-w * 0.16 + (i - n / 2) * fw, 0, d / 2 - d * 0.02] });
    }
  },

  coil(k, p) {
    const n = Math.round(p.turns * 22), pts = [];
    for (let i = 0; i <= n; i++) {
      const a = (i / n) * p.turns * Math.PI * 2;
      pts.push(new THREE.Vector3(Math.cos(a) * p.radius, -p.height / 2 + (i / n) * p.height, Math.sin(a) * p.radius));
    }
    k.mesh(sweepTube(new Path(pts), p.tube, 10), null, k.style(p, 'copper'));
    k.axisLine([0, -p.height * 0.6, 0], [0, p.height * 0.6, 0]);
  },

  glassBox(k, p) {
    const [w, h, d] = p.size;
    k.box(w, h, d, inMat('glass', p.color, { opacity: Math.min(p.opacity ?? 0.07, 0.24), ghost: true, w: 0.85 }), { round: clamp(Math.min(w, h, d) * 0.08, 0.3, 2) });
  },

  bolt(k, p) {
    const l = p.height;
    k.within({ at: [0, 0, 0] }, () => {
      if (l > 0) k.cyl(p.radius * 0.6, l, inMat('steel'), { at: [0, -l / 2, 0], segs: 18 });
      hexBolt(k, p.radius, {});
    });
  },

  bearing(k, p) {
    const r = p.radius, b = p.bore, h = p.height, s = k.style(p, 'steel'), t = (r - b) * 0.26, mid = (r + b) / 2;
    k.ring(r, r - t, h, s, { fillet: 0.3, cut: p.cut });
    k.ring(b + t, b, h, s, { fillet: 0.3 });
    const br = Math.min((r - b) * 0.27, h * 0.42), n = clamp(Math.floor((Math.PI * 2 * mid) / (br * 2.5)), 6, 16);
    const arc = arcPoints(0, 0, br, br, -90, 90, 10);
    k.spin({ speed: p.speed || 0 }, () => {
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2;
        k.lathe(arc, inMat('steel', '#c9d0d8', { w: 0.8 }), { at: [Math.cos(a) * mid, 0, Math.sin(a) * mid], segs: 18, fillet: 0 });
      }
    });
    k.axisLine([0, -h * 1.3, 0], [0, h * 1.3, 0]);
  },

  motor(k, p) {
    const r = p.radius, L = p.length, s = k.style(p, 'paint'), dark = inMat('darksteel');
    const body = L * 0.6, x0 = -L * 0.05, R = r * 0.9;
    k.cyl(R, body, s, { axis: 'x', at: [x0, 0, 0], fillet: 0.3 });
    const ribs = 26;
    for (let i = 0; i < ribs; i++) {
      const a = (i / ribs) * 360;
      if (p.feet && Math.abs(a - 180) < 28) continue;
      if (Math.min(a, 360 - a) < 26) continue;
      k.box(body * 0.92, r * 0.13, r * 0.035, { ...s, w: 0.6, fine: true }, { at: [x0, Math.cos(a * DEG) * (R + r * 0.05), Math.sin(a * DEG) * (R + r * 0.05)], rot: [a, 0, 0] });
    }
    const f = x0 + body / 2, b = x0 - body / 2;
    k.lathe([[0, 0], [r, 0], [r, L * 0.05], [r * 0.82, L * 0.08], [r * 0.4, L * 0.095], [r * 0.34, L * 0.13], [0, L * 0.13]], s, { axis: 'x', at: [f, 0, 0] });
    boltCircle(k, 4, r * 0.88, r * 0.055, { axis: 'x', at: [f + L * 0.05, 0, 0] });
    k.lathe([[0, 0], [r * 1.02, 0], [r * 1.02, L * 0.13], [r * 0.9, L * 0.16], [0, L * 0.16]], dark, { axis: '-x', at: [b, 0, 0], fillet: 0.8 });
    for (const q of [0.28, 0.46, 0.64]) k.circle(r * q, { axis: '-x', at: [b - L * 0.16 - 0.05, 0, 0], w: 0.8 });
    k.spin({ axis: 'x', speed: p.speed }, () => {
      const l = L * 0.24, sr = r * 0.17;
      k.cyl(sr, l, inMat('steel', '#c0c8d0'), { axis: 'x', at: [f + L * 0.13 + l / 2 - 0.5, 0, 0], fillet: 0.3 });
      k.box(l * 0.55, sr * 0.36, sr * 0.42, dark, { at: [f + L * 0.13 + l * 0.6, sr, 0] });
    });
    k.box(L * 0.24, r * 0.36, r * 0.72, s, { at: [x0 + L * 0.06, r * 1.04, 0], round: 0.8 });
    k.box(L * 0.26, r * 0.08, r * 0.78, dark, { at: [x0 + L * 0.06, r * 1.25, 0], round: 0.3 });
    if (p.feet) {
      for (const z of [-1, 1]) {
        k.box(body * 0.78, r * 0.44, r * 0.18, s, { at: [x0, -r * 0.84, z * r * 0.52], round: 0.3 });
        k.box(body * 0.86, r * 0.13, r * 0.5, s, { at: [x0, -r * 1.05, z * r * 0.72], round: 0.3 });
        for (const x of [-1, 1]) hexBolt(k, r * 0.07, { at: [x0 + x * body * 0.34, -r * 0.985, z * r * 0.84] });
      }
    }
    k.axisLine([b - L * 0.26, 0, 0], [f + L * 0.46, 0, 0]);
  },

  pump(k, p) {
    const r = p.radius, open = p.cut !== 0, s = k.style(p, 'paint'), steel = inMat('steel');
    const c0 = r * 0.2, c1 = r * 0.44, wall = Math.max(0.7, r * 0.06), a0 = 24, N = 46;
    const C = [], NR = [], BI = [], RC = [];
    const Rc = (rc) => r * 1.02 + rc * 0.86;
    for (let i = 0; i <= N; i++) {
      const t = i / N, a = lerp(a0, 360, t) * DEG, rc = lerp(c0, c1, t);
      C.push(new THREE.Vector3(0, Rc(rc) * Math.sin(a), Rc(rc) * Math.cos(a)));
      NR.push(new THREE.Vector3(0, Math.sin(a), Math.cos(a)));
      BI.push(new THREE.Vector3(1, 0, 0));
      RC.push(rc);
    }
    const top = r * 2, zOut = Rc(c1);
    for (let i = 1; i <= 4; i++) {
      C.push(new THREE.Vector3(0, (top * i) / 4, zOut));
      NR.push(new THREE.Vector3(0, 0, 1));
      BI.push(new THREE.Vector3(1, 0, 0));
      RC.push(c1);
    }
    const n = 14, ring = (rad, a, b) => arcPoints(0, 0, rad, rad, a, b, n);
    if (open) {
      const sec = (i) => [...ring(RC[i], 180, 360), ...ring(RC[i] - wall, 360, 180)];
      const e = [], q = 2 * (n + 1);
      for (let j = 0; j < q; j++) if (j !== n && j !== q - 1) e.push([j, j + 1]);
      k.mesh(sweepSection(C, NR, BI, sec, e), null, s);
      k.mesh(sweepSection(C, NR, BI, sec, [[n, n + 1], [q - 1, 0]]), null, inMat('section', undefined, { section: true }));
    } else {
      const sec = (i) => ring(RC[i], 0, 360);
      k.mesh(sweepSection(C, NR, BI, sec, Array.from({ length: n }, (_, j) => [j, j + 1])), null, s);
      const face = [[r * 0.5, 0], [r * 1.04, 0], [r * 1.0, r * 0.2], [r * 0.52, r * 0.34], [r * 0.5, r * 0.95], [r * 0.38, r * 0.95], [r * 0.38, 0]];
      k.lathe(face, s, { closed: true, axis: 'x', at: [r * 0.05, 0, 0] });
      pipeFlange(k, r * 0.5, steel, { axis: 'x', at: [r * 1.05, 0, 0] });
    }
    k.cyl(r * 1.1, r * 0.08, s, { axis: 'x', at: [-r * 0.24, 0, 0] });
    k.ring(c1 * 1.7, c1 - wall, r * 0.12, steel, { at: [0, top, zOut], fillet: 0.3 });
    boltCircle(k, 8, c1 * 1.36, r * 0.055, { at: [0, top + r * 0.06, zOut] });
    k.lathe([[0, 0], [r * 0.62, 0], [r * 0.62, r * 0.14], [r * 0.4, r * 0.3], [r * 0.36, r * 1.0], [r * 0.46, r * 1.04], [r * 0.46, r * 1.22], [0, r * 1.22]], s, { axis: '-x', at: [-r * 0.27, 0, 0] });
    boltCircle(k, 8, r * 0.53, r * 0.045, { axis: '-x', at: [-r * 0.41, 0, 0] });
    k.box(r * 0.5, r * 1.34, r * 0.34, s, { at: [-r * 1.0, -r * 1.0, 0], round: 0.6 });
    k.box(r * 0.78, r * 0.14, r * 1.1, s, { at: [-r * 1.0, -r * 1.7, 0], round: 0.4 });
    for (const z of [-0.42, 0.42]) hexBolt(k, r * 0.06, { at: [-r * 0.78, -r * 1.63, r * z] });
    k.spin({ axis: 'x', speed: -p.speed }, () => {
      k.within({ axis: 'x', at: [r * 0.02, 0, 0] }, () => impellerBody(k, r * 0.96, r * 0.44, p.blades, inMat('brass')));
      k.cyl(r * 0.13, r * 0.9, inMat('steel', '#c0c8d0'), { axis: 'x', at: [-r * 1.75, 0, 0] });
    });
    k.axisLine([-r * 2.5, 0, 0], [r * 1.3, 0, 0]);
  },

  pistonCrank(k, p) {
    const r = p.radius, a = p.stroke / 2, l = p.rod, ph = p.phase || 0, w = r * 0.32, steel = inMat('steel');
    const angle = (t) => ph + p.speed * t;
    const pinY = (th) => a * Math.cos(th) + Math.sqrt(Math.max(1, l * l - a * a * Math.sin(th) ** 2));
    k.move((o, t) => o.position.set(0, pinY(angle(t)), 0), () => {
      const h = r * 1.2, y = r * 0.62, g = r * 0.05, prof = [[0, y - h], [r * 0.97, y - h], [r * 0.97, y - h * 0.42]];
      for (let i = 0; i < 3; i++) {
        const gy = y - h * 0.38 + i * h * 0.13;
        prof.push([r * 0.97, gy], [r * 0.9, gy], [r * 0.9, gy + g], [r * 0.97, gy + g]);
      }
      prof.push([r * 0.97, y], [r * 0.7, y], [r * 0.62, y - r * 0.06], [0, y - r * 0.06]);
      k.lathe(prof, inMat('aluminium', p.color), { fillet: 0.12 });
      k.cyl(r * 0.2, r * 1.5, steel, { axis: 'x' });
    });
    k.move((o, t) => {
      const th = angle(t);
      o.position.set(0, pinY(th), 0);
      o.rotation.x = -Math.asin(clamp((a * Math.sin(th)) / l, -1, 1));
    }, () => {
      const e0 = r * 0.34, e1 = r * 0.52, n0 = r * 0.17, n1 = r * 0.25;
      const shape = polygonShape([...arcPoints(0, 0, e0, e0, 30, 330, 14), [l * 0.3, -n0], [l * 0.7, -n1], ...arcPoints(l, 0, e1, e1, 210, 510, 16), [l * 0.7, n1], [l * 0.3, n0]]);
      shape.holes.push(circleHole(0, 0, r * 0.19), circleHole(l, 0, r * 0.3));
      k.extrude(shape, w, inMat('steel', '#a9b3be'), { axis: 'x', bevel: 0.25 });
    });
    k.move((o, t) => { o.rotation.x = angle(t); }, () => {
      const web = polygonShape([...arcPoints(-a, 0, r * 0.46, r * 0.46, 120, 240, 10), ...arcPoints(a * 0.35, 0, r * 0.95, r * 0.95, -62, 62, 14)]);
      for (const x of [-1, 1]) {
        k.extrude(web, w * 0.62, inMat('iron'), { axis: 'x', at: [x * w * 0.9, 0, 0], bevel: 0.3 });
        k.cyl(r * 0.34, r * 0.8, steel, { axis: 'x', at: [x * (w * 1.2 + r * 0.4), 0, 0] });
      }
      k.cyl(r * 0.3, w * 1.8, steel, { axis: 'x', at: [0, a, 0] });
    });
    k.axisLine([-r * 1.9, 0, 0], [r * 1.9, 0, 0]);
    k.extent = new THREE.Box3(new THREE.Vector3(-r * 1.1, -a - r, -r), new THREE.Vector3(r * 1.1, a + l + r * 0.62, r));
  },

  valve(k, p) {
    const r = p.radius, s = k.style(p, 'paint'), dark = inMat('darksteel');
    k.lathe(arcPoints(0, 0, r * 1.55, r * 1.55, -90, 90, 14), s, { fillet: 0 });
    k.cyl(r * 1.02, r * 5, s, { axis: 'x' });
    pipeFlange(k, r, inMat('steel'), { axis: 'x', at: [r * 2.6, 0, 0] });
    pipeFlange(k, r, inMat('steel'), { axis: '-x', at: [-r * 2.6, 0, 0] });
    k.lathe([[0, 0], [r * 0.95, 0], [r * 0.95, r * 0.9], [r * 1.3, r * 0.9], [r * 1.3, r * 1.25], [r * 0.6, r * 1.3], [r * 0.45, r * 2.3], [0, r * 2.3]], s, { at: [0, r * 1.05, 0] });
    boltCircle(k, 6, r * 1.1, r * 0.1, { at: [0, r * 2.3, 0] });
    k.cyl(r * 0.16, r * 1.8, inMat('steel'), { at: [0, r * 4.0, 0], segs: 18 });
    k.within({ at: [0, r * 4.5, 0] }, () => {
      k.lathe(arcPoints(r * 1.45, 0, r * 0.15, r * 0.15, 0, 330, 11), inMat('paint', p.wheelColor || '#b8382a'), { closed: true, fillet: 0, smooth: 40 });
      for (let i = 0; i < 4; i++) k.box(r * 1.4, r * 0.12, r * 0.16, dark, { at: [0, 0, 0], rot: [0, i * 45, 0] });
      k.cyl(r * 0.3, r * 0.3, dark, { segs: 18 });
    });
  },

  airfoil(k, p) {
    const [c, , span] = p.size, t = clamp(p.thickness || 0.14, 0.05, 0.3), m = p.camber ?? 0.03, up = [], lo = [];
    for (let i = 0; i <= 26; i++) {
      const x = (1 - Math.cos((i / 26) * Math.PI)) / 2;
      const yt = 5 * t * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x ** 3 - 0.1036 * x ** 4);
      const yc = m * 4 * x * (1 - x);
      up.push([(x - 0.5) * c, (yc + yt) * c]);
      lo.push([(x - 0.5) * c, (yc - yt) * c]);
    }
    k.extrude(polygonShape([...up, ...lo.reverse().slice(1, -1)]), span, k.style(p, 'aluminium'), { rot: [90, 0, 0], curve: 1 });
  },

  radiator(k, p) {
    const [w, h, d] = p.size, s = k.style(p, 'darksteel'), tw = clamp(w * 0.06, 2, 6), core = w - tw * 2;
    for (const x of [-1, 1]) k.box(tw, h, d * 1.15, s, { at: [(x * (w - tw)) / 2, 0, 0], round: 0.8 });
    for (const y of [-1, 1]) k.box(core, h * 0.04, d, s, { at: [0, (y * h * 0.96) / 2, 0] });
    const n = clamp(Math.round(h / 5), 5, 14), gap = (h * 0.92) / n;
    for (let i = 1; i < n; i++) k.box(core, 0.7, d * 0.86, inMat('aluminium', undefined, { w: 0.7, fine: true }), { at: [0, -h * 0.46 + i * gap, 0] });
    const zig = clamp(Math.round(core / 2.6), 10, 44);
    for (let i = 0; i < n; i++) {
      const y = -h * 0.46 + (i + 0.5) * gap, pts = [];
      for (let j = 0; j <= zig; j++) pts.push([-core / 2 + (j / zig) * core, y + (j % 2 ? 1 : -1) * (gap / 2 - 0.4), d * 0.4]);
      k.stroke(pts, { w: 0.5 });
    }
    k.box(core, h * 0.92, d * 0.3, inMat('plastic', '#15181d', { fine: true }), {});
  },

  flame(k, p) {
    const r = p.radius, h = p.height;
    [[1, '#ff6a1f', 0.55], [0.62, '#ffb02e', 0.75], [0.32, '#fff0b8', 0.95]].forEach(([q, color, opacity], i) => {
      k.move((o, t) => o.scale.set(1 + Math.sin(t * 9 + i * 2) * 0.06, 1 + Math.sin(t * 13 + i) * 0.12, 1), () => {
        k.lathe(flameProfile(r * q, h * q), inMat('heat', color, { opacity, hot: true, ghost: true, crease: 178, noLine: i > 0 }), { at: [0, -h / 2, 0], fillet: 0, segs: 28 });
      });
    });
  },

  pipe(k, p) {
    const s = k.style(p, 'copper');
    k.mesh(sweepTube(p.path, p.radius, 18, true), null, s);
    const n = p.path.pts.length - 1, ends = [[0, -1], [n, 1]];
    if (p.ends === 'none') return;
    for (const [i, sgn] of ends) {
      const dir = p.path.tan[i].clone().multiplyScalar(sgn), q = new THREE.Quaternion().setFromUnitVectors(new THREE.Vector3(0, 1, 0), dir);
      const prev = k.base;
      k.base = prev.clone().multiply(new THREE.Matrix4().compose(p.path.pts[i], q, new THREE.Vector3(1, 1, 1)));
      if (p.ends === 'flange') pipeFlange(k, p.radius, inMat('steel'), {});
      else k.ring(p.radius * 1.22, p.radius * 0.7, p.radius * 0.8, { ...s, opacity: Math.max(s.opacity, 0.9) }, { at: [0, -p.radius * 0.4, 0], fillet: 0.15 });
      k.base = prev;
    }
  },

  svgPart(k, p) {
    if (typeof DOMParser === 'undefined') return;
    const mat = materialName(p.material, 'steel');
    traceSvg(p.text).forEach(({ outline, cutouts, color }, i) => {
      const shape = polygonShape(outline);
      cutouts.forEach((h) => shape.holes.push(new THREE.Path(h.map((v) => new THREE.Vector2(v[0], v[1])))));
      k.extrude(shape, p.depth, inMat(mat, color, { opacity: MATERIALS[mat].opacity ? 0.4 : 1 }), { rot: [90, 0, 0], at: [0, 0, i * 0.06], bevel: 0.5, curve: 1 });
    });
  },

  // วัตถุจากคลังวัตถุดิบ: ตัวแปลแบบเป็นผู้ประกอบชิ้นย่อยให้
  object() {},

  // ชิ้นจากไฟล์ OBJ ที่นำเข้า: ผิวเป็นสามเหลี่ยมสำเร็จรูป วางรอบจุดหมุน (pivot) ของตัวเอง
  meshPart(k, p) {
    const m = p.mesh;
    const style = k.style(p, p.material || 'steel');
    if (!m || !Array.isArray(m.positions) || m.positions.length < 9) {
      k.box(12, 12, 12, style, { round: 1 });
      return;
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.Float32BufferAttribute(m.positions, 3));
    if (Array.isArray(m.normals) && m.normals.length === m.positions.length) geo.setAttribute('normal', new THREE.Float32BufferAttribute(m.normals, 3));
    else geo.computeVertexNormals();
    if (Array.isArray(m.indices) && m.indices.length) geo.setIndex(m.indices);
    const solid = bareGeometry(geo);
    const lineGeo = bareGeometry(geo.clone());
    const draw = () => k.mesh(solid, lineGeo, style, {});
    const speed = p.spinSpeed || 0;
    if (speed) k.spin({ axis: p.spinAxis || 'y', speed, phase: p.phase || 0 }, draw);
    else draw();
  }
};

// ค่าเริ่มต้นและชนิดของพารามิเตอร์: native = แกนหลักตามธรรมชาติของชิ้น
export const PART_DEFAULTS = {
  box: { size: [30, 12, 30] },
  cylinder: { radius: 12, height: 30, native: 'y' },
  sphere: { radius: 14, native: 'y' },
  dome: { radius: 16, height: 12, native: 'y' },
  torus: { radius: 18, tube: 2.6, native: 'y' },
  tank: { radius: 18, height: 52, legs: true, native: 'y' },
  lathe: { native: 'y' },
  extrude: { depth: 6 },
  gear: { radius: 20, teeth: 24, height: 7, speed: 1.2, native: 'y' },
  fan: { radius: 26, blades: 9, speed: 7, frame: 'ring', native: 'y' },
  rotor: { radius: 24, blades: 20, height: 9, speed: 5, native: 'y' },
  impeller: { radius: 20, blades: 6, height: 9, speed: 4, native: 'y' },
  finStack: { size: [40, 16, 40], count: 18 },
  heatBlock: { size: [24, 4, 24] },
  chip: { size: [24, 4, 24] },
  pcb: { size: [100, 2.4, 64] },
  coil: { radius: 10, height: 30, turns: 8, tube: 1.3, native: 'y' },
  glassBox: { size: [60, 30, 50] },
  bolt: { radius: 2, height: 0, native: 'y' },
  bearing: { radius: 12, bore: 6, height: 6, speed: 0, native: 'y' },
  motor: { radius: 17, length: 58, speed: 6, feet: true, native: 'x' },
  pump: { radius: 20, blades: 6, speed: 4, native: 'x' },
  pistonCrank: { radius: 12, stroke: 22, speed: 2.4, native: 'x' },
  valve: { radius: 5, native: 'x' },
  airfoil: { size: [60, 8, 40] },
  radiator: { size: [70, 46, 8] },
  flame: { radius: 7, height: 22, native: 'y' },
  pipe: { radius: 2.2 },
  svgPart: { depth: 10 },
  object: {},
  meshPart: { native: 'y' }
};

export function buildPart(kit, p) {
  LIBRARY[p.type](kit, p);
  return kit;
}

export function traceSvg(text) {
  const data = new SVGLoader().parse(text), found = [], box = new THREE.Box2();
  data.paths.forEach((path) => {
    if (path.userData?.style?.fill === 'none') return;
    SVGLoader.createShapes(path).forEach((shape) => {
      const e = shape.extractPoints(12);
      e.shape.forEach((v) => box.expandByPoint(v));
      found.push({ e, color: '#' + path.color.getHexString() });
    });
  });
  if (!found.length) return [];
  const c = box.getCenter(new THREE.Vector2()), size = box.getSize(new THREE.Vector2());
  const sc = 65 / (Math.max(size.x, size.y) || 1), map = (v) => [(v.x - c.x) * sc, -(v.y - c.y) * sc];
  return found.map(({ e, color }) => ({ color, outline: e.shape.map(map), cutouts: e.holes.map((h) => h.map(map)) }));
}

// ลดจำนวนจุดโดยคงรูปทรงไว้ (Ramer–Douglas–Peucker)
function thinLine(pts, tol) {
  if (pts.length < 4) return pts;
  const a = pts[0], b = pts[pts.length - 1], dx = b[0] - a[0], dy = b[1] - a[1], l = Math.hypot(dx, dy);
  let far = 0, at = 0;
  for (let i = 1; i < pts.length - 1; i++) {
    const q = pts[i];
    const d = l < 1e-6 ? Math.hypot(q[0] - a[0], q[1] - a[1]) : Math.abs((q[0] - a[0]) * dy - (q[1] - a[1]) * dx) / l;
    if (d > far) { far = d; at = i; }
  }
  if (far <= tol) return [a, b];
  return [...thinLine(pts.slice(0, at + 1), tol).slice(0, -1), ...thinLine(pts.slice(at), tol)];
}

export function svgToParts(text, depth, material) {
  const tidy = (loop) => {
    const half = Math.floor(loop.length / 2);
    const slim = loop.length < 8 ? loop : [...thinLine(loop.slice(0, half + 1), 0.16).slice(0, -1), ...thinLine([...loop.slice(half), loop[0]], 0.16).slice(0, -1)];
    return slim.map((q) => q.map((v) => Math.round(v * 100) / 100));
  };
  return traceSvg(text).slice(0, 24).map((s, i) => ({
    id: `outline_${i + 1}`, type: 'extrude', plane: 'xy', material, color: s.color, depth, outline: tidy(s.outline),
    ...(s.cutouts.length ? { cutouts: s.cutouts.map(tidy) } : {}), pos: [0, 0, Math.round(i * 6) / 100]
  }));
}
