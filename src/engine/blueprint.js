// ตัวแปลแบบ: รับ JSON จาก AI แล้วจัดวางให้แตะกันจริง เส้นไหลตรงท่อ และรายงานสิ่งที่แก้ให้
import * as THREE from 'three';
import { clamp, DEG, Path, roundCorners, smoothCurve } from './shapes.js';
import { axisQuaternion, buildPart, Kit, PART_DEFAULTS } from './parts.js';

export const DEFAULT_VIEW = new THREE.Vector3(135, 95, 165).normalize();

export const TYPE_ALIASES = {
  heatsink: 'finStack', fins: 'finStack', fin: 'finStack', finarray: 'finStack', heater: 'heatBlock', heatsource: 'heatBlock',
  glass: 'glassBox', shroud: 'glassBox', enclosure: 'glassBox', housing: 'glassBox', casing: 'glassBox', cube: 'box',
  block: 'box', plate: 'box', slab: 'box', base: 'box', panel: 'box', bracket: 'box', roundedbox: 'box', rod: 'cylinder',
  shaft: 'cylinder', disc: 'cylinder', disk: 'cylinder', drum: 'cylinder', tube: 'cylinder', cone: 'cylinder', ring: 'cylinder',
  ball: 'sphere', hemisphere: 'dome', donut: 'torus', oring: 'torus', vessel: 'tank', boiler: 'tank', revolve: 'lathe',
  nozzle: 'lathe', extrusion: 'extrude', gearwheel: 'gear', cog: 'gear', propeller: 'fan', axialfan: 'fan', turbine: 'rotor',
  compressor: 'rotor', bladedisk: 'rotor', spring: 'coil', helix: 'coil', cpu: 'chip', gpu: 'chip', ic: 'chip', circuitboard: 'pcb',
  board: 'pcb', screw: 'bolt', nut: 'bolt', electricmotor: 'motor', centrifugalpump: 'pump', piston: 'pistonCrank', crank: 'pistonCrank',
  crankshaft: 'pistonCrank', wing: 'airfoil', fire: 'flame', burner: 'flame', generator: 'motor', alternator: 'motor', dynamo: 'motor',
  condenser: 'tank', heatexchanger: 'tank', reservoir: 'tank', evaporator: 'radiator', wheel: 'cylinder', pulley: 'cylinder', flywheel: 'cylinder',
  saved: 'object', savedobject: 'object', asset: 'object', propellor: 'fan', blower: 'fan', windturbine: 'fan', transistor: 'chip', plug: 'cylinder', pedestal: 'box', stand: 'box', support: 'box', foundation: 'box',
  mesh: 'meshPart', meshpart: 'meshPart', obj: 'meshPart', importedmesh: 'meshPart', modelmesh: 'meshPart'
};

const TYPES = Object.fromEntries(Object.keys(PART_DEFAULTS).map((k) => [k.toLowerCase(), k]));

const NUMERIC = [
  'radius', 'radiusTop', 'inner', 'height', 'length', 'blades', 'teeth', 'count', 'turns', 'tube', 'bore', 'hub', 'shaft', 'stroke',
  'rod', 'depth', 'level', 'wall', 'speed', 'phase', 'chord', 'pitch', 'thickness', 'camber', 'opacity', 'round'
];
const FLAGS = ['bolts', 'vents', 'legs', 'feet', 'base', 'hot', 'closed', 'shroud', 'fingers', 'pulseHeat'];
const SPATIAL = new Set([
  'pos', 'size', 'radius', 'radiusTop', 'inner', 'height', 'length', 'tube', 'bore', 'hub', 'shaft', 'stroke', 'rod', 'depth', 'wall',
  'outline', 'holes', 'cutouts', 'profile', 'points', 'at', 'step', 'camPos', 'target', 'defaultCam', 'spread', 'round'
]);

const num = (v, d) => {
  const n = typeof v === 'string' ? parseFloat(v) : v;
  return typeof n === 'number' && Number.isFinite(n) ? n : d;
};
const triple = (v, d) => {
  if (Array.isArray(v) && v.length && !v.some((q) => typeof q === 'string' && Number.isNaN(parseFloat(q)))) return [0, 1, 2].map((i) => num(v[i], d ? d[i] : 0));
  if (v && typeof v === 'object' && !Array.isArray(v) && ('x' in v || 'y' in v)) return [num(v.x, 0), num(v.y, 0), num(v.z, 0)];
  return d;
};
const list = (v) => (Array.isArray(v) ? v.filter((q) => q && typeof q === 'object') : []);
const text = (v, max) => {
  const s = String(v ?? '').trim().replace(/\s+/g, ' ');
  return s.length > max ? s.slice(0, max - 1).trimEnd() + '…' : s;
};
const hex = (v) => {
  const s = String(v || '').trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(s)) return s;
  const named = THREE.Color.NAMES[s.toLowerCase()];
  return named === undefined ? undefined : '#' + named.toString(16).padStart(6, '0');
};

function rescale(node, s) {
  const mul = (v) => (Array.isArray(v) ? v.map(mul) : typeof v === 'number' ? v * s : v);
  for (const key of Object.keys(node || {})) {
    if (SPATIAL.has(key)) node[key] = mul(node[key]);
    else if (Array.isArray(node[key])) node[key].forEach((q) => q && typeof q === 'object' && rescale(q, s));
    else if (node[key] && typeof node[key] === 'object') rescale(node[key], s);
  }
}

// ขนาดของแบบโดยไม่ให้ตัวเลขผิดปกติเพียงค่าเดียวมาดึงสเกลทั้งฉาก
function typicalReach(src) {
  const peak = (vals) => {
    let m = 0;
    const see = (v) => (Array.isArray(v) ? v.forEach(see) : typeof v === 'number' && Number.isFinite(v) && (m = Math.max(m, Math.abs(v))));
    see(vals);
    return m;
  };
  const all = [
    ...list(src.parts).map((p) => peak([p.pos, Array.isArray(p.size) ? p.size.map((v) => v / 2) : p.size, p.radius, p.outline, p.profile])),
    ...[...list(src.tubes), ...list(src.flows)].map((t) => peak(t.points))
  ].filter((v) => v > 0).sort((x, y) => x - y);
  if (!all.length) return 0;
  const top = all[all.length - 1], usual = all[Math.floor((all.length - 1) * 0.8)];
  return top > usual * 6 ? usual : top;
}

const LIMITS = {
  round: [0, 20], tube: [0.15, 60], bore: [0.2, 120], hub: [0.3, 160], shaft: [0, 400], wall: [0.2, 40], stroke: [1, 200], rod: [1, 400], depth: [0.2, 200],
  turns: [1, 18], level: [0, 1], chord: [0.04, 1], pitch: [18, 84], thickness: [0.04, 0.4], camber: [-0.2, 0.2], radiusTop: [0, 200], inner: [0, 200], length: [1, 400], phase: [-100, 100]
};

function readPart(src, index, used, notes) {
  const key = String(src.type || 'box').replace(/[^a-z0-9]/gi, '').toLowerCase();
  let type = TYPES[key] || TYPE_ALIASES[key];
  if (!type || type === 'pipe' || type === 'svgPart') {
    if (type !== 'pipe') notes.push({ level: 'fix', text: `ไม่รู้จักชนิด "${text(src.type, 20)}" จึงวาดเป็นกล่องแทน` });
    type = 'box';
  }
  const def = PART_DEFAULTS[type];
  const p = { ...def, type, src };
  for (const k of NUMERIC) if (src[k] !== undefined) p[k] = num(src[k], p[k]);
  for (const [k, [lo, hi]] of Object.entries(LIMITS)) if (p[k] !== undefined) p[k] = Number.isFinite(p[k]) ? clamp(p[k], lo, hi) : def[k];
  for (const k of FLAGS) if (src[k] !== undefined) p[k] = src[k];
  for (const k of ['material', 'dir', 'plane', 'frame', 'axis', 'on', 'in', 'face', 'meshWith', 'sameShaft']) if (typeof src[k] === 'string') p[k] = src[k];
  for (const k of ['color', 'frameColor', 'hubColor', 'wheelColor', 'fluidColor']) p[k] = hex(src[k]);

  const size = typeof src.size === 'number' ? [src.size, src.size, src.size] : triple(src.size);
  if (def.size) {
    const r = num(src.radius);
    p.size = (size || (r ? [r * 2, num(src.height, r), r * 2] : def.size)).map((v) => clamp(Math.abs(v) || 1, 0.3, 400));
  } else if (size) {
    if (src.radius === undefined) p.radius = Math.max(size[0], size[2]) / 2 || p.radius;
    if (src.height === undefined && 'height' in def) p.height = size[1] || p.height;
    if (type === 'motor' && src.length === undefined) p.length = Math.max(...size);
  }
  if (p.radius !== undefined) p.radius = clamp(Math.abs(p.radius) || 1, 0.3, 200);
  const r = p.radius, given = (k) => src[k] !== undefined || (k === 'height' && size);
  if (type === 'cylinder') {
    if (key === 'cone' && !given('radiusTop')) p.radiusTop = r * 0.2;
    if ((key === 'ring' || key === 'tube') && !given('inner')) p.inner = r * 0.8;
    p.inner = clamp(p.inner || 0, 0, r * 0.96);
    if (!given('height')) p.height = key === 'ring' ? r * 0.4 : r * 1.6;
  }
  if (type === 'fan') {
    p.blades = clamp(Math.round(p.blades), 2, 16);
    if (!given('height')) p.height = p.chord && p.chord < 0.25 ? clamp(r * 0.13, 1.2, 9) : clamp(r * 0.36, 2.5, 16);
    if (!src.frame) p.frame = p.blades <= 4 ? 'none' : 'ring';
  }
  if (type === 'rotor') {
    p.blades = clamp(Math.round(p.blades), 6, 40);
    if (!given('height')) p.height = r * 0.34;
    if (p.hub) p.hub = clamp(p.hub, r * 0.15, r * 0.88);
  }
  if (type === 'impeller') {
    p.blades = clamp(Math.round(p.blades), 3, 12);
    if (!given('height')) p.height = r * 0.42;
  }
  if (type === 'pump') p.blades = clamp(Math.round(p.blades), 3, 10);
  if (type === 'gear') {
    p.teeth = clamp(Math.round(p.teeth), 8, 80);
    if (!given('height')) p.height = clamp(r * 0.3, 2, 14);
    if (p.shaft === 1) p.shaft = r * 2;
  }
  if (type === 'finStack') p.count = clamp(Math.round(p.count), 3, 48);
  if (type === 'coil') {
    p.turns = clamp(p.turns, 1, 18);
    if (!given('tube')) p.tube = clamp(r * 0.12, 0.4, 3);
  }
  if (type === 'torus' && !given('tube')) p.tube = clamp(r * 0.13, 0.5, 6);
  if (type === 'bearing') {
    p.bore = clamp(given('bore') ? p.bore : r * 0.5, r * 0.2, r * 0.75);
    if (!given('height')) p.height = (r - p.bore) * 0.9;
  }
  if (type === 'dome' && !given('height')) p.height = r * 0.8;
  if (type === 'tank' && !given('height')) p.height = r * 2.8;
  if (type === 'flame' && !given('height')) p.height = r * 2.7;
  if (type === 'motor' && !given('length') && !size) p.length = r * 3.3;
  if (type === 'pistonCrank') p.rod = Math.max(given('rod') ? p.rod : p.stroke * 1.75, p.stroke * 0.8);
  if (p.height !== undefined) p.height = clamp(Math.abs(p.height), type === 'bolt' ? 0 : 0.3, 400);
  if (p.speed !== undefined) p.speed = clamp(p.speed, -14, 14);
  if (p.opacity !== undefined) p.opacity = clamp(p.opacity, 0.05, 1);
  if (type === 'pump') p.cut = src.cut === false || src.cut === 0 ? 0 : 1;
  else p.cut = src.cut === true ? 100 : src.cut ? clamp(num(src.cut, 0), 0, 210) : 0;

  const pairs = (v, n) => (Array.isArray(v) ? v.filter((q) => Array.isArray(q) && q.length >= n && q.slice(0, n).every((c) => Number.isFinite(num(c)))).map((q) => q.map((c) => num(c, 0))) : []);
  if (type === 'lathe') {
    p.profile = pairs(src.profile, 2);
    if (p.profile.length < 2) return readPart({ ...src, type: 'cylinder' }, index, used, notes);
    const a = p.profile[0], b = p.profile[p.profile.length - 1];
    if (p.profile.length > 3 && Math.hypot(a[0] - b[0], a[1] - b[1]) < 0.01) p.closed = true;
  }
  if (type === 'extrude') {
    p.outline = pairs(src.outline, 2);
    p.holes = pairs(src.holes, 3);
    p.cutouts = (Array.isArray(src.cutouts) ? src.cutouts : []).map((c) => pairs(c, 2)).filter((c) => c.length > 2);
    if (p.outline.length < 3) return readPart({ ...src, type: 'box' }, index, used, notes);
  }

  let id = String(src.id || `${type}_${index + 1}`).trim();
  while (used.has(id)) id += '_b';
  used.add(id);
  p.id = id;
  if (type === 'object') p.object = String(src.object || src.ref || src.key || '').trim();
  // สถานะรายชิ้นที่ผู้ใช้/AI Director คุมได้: ซ่อน, ไฮไลต์, หมุนทดสอบ, จุดหมุนของชิ้นนำเข้า
  p.hidden = src.hidden === true;
  p.highlight = hex(src.highlight || src.highlightColor);
  p.spinAxis = ['x', 'y', 'z'].includes(String(src.spinAxis || '').toLowerCase()) ? String(src.spinAxis).toLowerCase() : undefined;
  p.spinSpeed = clamp(num(src.spinSpeed ?? src.testSpeed, 0), -14, 14);
  p.pivot = triple(src.pivot);
  if (type === 'meshPart' || src.mesh) {
    const m = src.mesh && typeof src.mesh === 'object' ? src.mesh : {};
    const clean = (v) => (Array.isArray(v) ? v.filter((q) => Number.isFinite(Number(q))).map(Number) : []);
    p.mesh = { positions: clean(m.positions), normals: clean(m.normals), indices: Array.isArray(m.indices) ? m.indices.filter((q) => Number.isInteger(Number(q))).map(Number) : undefined };
    if (!p.pivot && p.pos) p.pivot = [...p.pos];
  }
  p.label = text(src.label, 46);
  p.sub = text(src.sub, 90);
  p.at = Array.isArray(src.at) ? src.at.map((v) => clamp(num(v, 0), -420, 420)) : null;
  p.pos = triple(src.pos)?.map((v) => clamp(v, -420, 420));
  if (!p.pivot && p.pos) p.pivot = [...p.pos];
  p.angle = num(src.angle);
  p.offset = num(src.offset, 0);
  let rot = triple(src.rot, [0, 0, 0]);
  p.quat = new THREE.Quaternion().setFromEuler(new THREE.Euler(rot[0] * DEG, rot[1] * DEG, rot[2] * DEG));
  if (def.native) p.quat.multiply(axisQuaternion(p.axis, def.native));
  p.repeat = src.repeat && typeof src.repeat === 'object' ? src.repeat : null;
  p.mirror = src.mirror === 'x' || src.mirror === 'z' ? src.mirror : null;
  return p;
}

const FACES = { top: [1, 1], bottom: [1, -1], right: [0, 1], left: [0, -1], front: [2, 1], back: [2, -1] };

function instancesOf(p) {
  const T = (x, y, z) => new THREE.Matrix4().makeTranslation(x, y, z);
  const base = T(...p.pos).multiply(new THREE.Matrix4().makeRotationFromQuaternion(p.quat));
  let out = [base];
  const rep = p.repeat;
  if (rep) {
    if (Array.isArray(rep.grid)) {
      const nx = clamp(Math.round(num(rep.grid[0], 1)), 1, 12), nz = clamp(Math.round(num(rep.grid[1], 1)), 1, 12);
      const sx = num(rep.step?.[0], 10), sz = num(rep.step?.[rep.step?.length > 2 ? 2 : 1], 10);
      out = [];
      for (let i = 0; i < nx; i++) for (let j = 0; j < nz; j++) out.push(T((i - (nx - 1) / 2) * sx, 0, (j - (nz - 1) / 2) * sz).multiply(base));
    } else {
      const n = clamp(Math.round(num(rep.count, 1)), 1, 48);
      const rad = clamp(num(rep.radius, 0), 0, 300);
      if (rad > 0) {
        const ax = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[rep.axis] || [0, 1, 0];
        const off = ax[0] ? [0, rad, 0] : [rad, 0, 0];
        const rotOnly = new THREE.Matrix4().makeRotationFromQuaternion(p.quat);
        out = Array.from({ length: n }, (_, i) => T(...p.pos)
          .multiply(new THREE.Matrix4().makeRotationAxis(new THREE.Vector3(...ax), ((num(rep.start, 0) + (i * num(rep.arc, 360)) / n) * DEG)))
          .multiply(T(...off)).multiply(rotOnly));
      } else {
        const st = triple(rep.step, [12, 0, 0]).map((v) => clamp(v, -200, 200));
        out = Array.from({ length: n }, (_, i) => T(st[0] * i, st[1] * i, st[2] * i).multiply(base));
      }
    }
  }
  if (p.mirror) {
    const s = p.mirror === 'x' ? [-1, 1, 1] : [1, 1, -1];
    out = out.concat(out.map((m) => new THREE.Matrix4().makeScale(...s).multiply(m)));
  }
  return out;
}

function worldBox(p, seat) {
  const b = p.kit.bounds(seat), box = new THREE.Box3();
  for (const m of p.instances) box.union(b.clone().applyMatrix4(m));
  return box;
}

const axisGap = (a, b, k) => Math.max(a.min[k] - b.max[k], b.min[k] - a.max[k]);

// ประกอบวัตถุจากคลังเป็นชิ้นเดียว: ค่าเริ่มต้นล็อกสัดส่วนทุกแกน
// ถ้าวัตถุกำหนด stretch/scaleMode=stretch จะยืดแกนหลักได้ (เช่น ท่อ/เพลา) โดยคงสัดส่วนหน้าตัด
function objectKit(def, p, view, depth) {
  const inner = prepareBlueprint({ parts: def.parts, tubes: def.tubes, strokes: def.strokes, objects: def.objects }, view, depth + 1);
  const size = inner.box.getSize(new THREE.Vector3()), c = inner.box.getCenter(new THREE.Vector3());
  const wantH = p.src.height ?? (Array.isArray(p.src.size) ? p.src.size[1] : undefined);
  const base = clamp(wantH !== undefined ? num(wantH, size.y) / (size.y || 1) : num(p.src.scale, 1), 0.04, 12);
  let sx = base, sy = base, sz = base;
  const stretch = def.stretch === true || def.scaleMode === 'stretch' || def.stretch === 'y' || def.stretch === 'x' || def.stretch === 'z';
  if (stretch) {
    const axis = typeof def.stretch === 'string' && ['x', 'y', 'z'].includes(def.stretch) ? def.stretch : (def.stretchAxis || 'y');
    const dims = { x: size.x || 1, y: size.y || 1, z: size.z || 1 };
    const rawSize = Array.isArray(p.src.size) ? p.src.size : [];
    const want = {
      x: p.src.width ?? rawSize[0],
      y: p.src.height ?? rawSize[1],
      z: p.src.depth ?? p.src.length ?? rawSize[2],
    };
    // แกนยืด (เช่น ความยาวท่อ/เพลา) ปรับได้อิสระ หน้าตัดล็อกสัดส่วนตามฐาน
    const axisWant = axis === 'x' ? want.x : axis === 'z' ? (p.src.length ?? want.z) : (p.src.length ?? want.y);
    const cross = clamp(base, 0.04, 12);
    const along = clamp(num(axisWant, dims[axis] * cross) / dims[axis], 0.04, 12);
    sx = axis === 'x' ? along : cross;
    sy = axis === 'y' ? along : cross;
    sz = axis === 'z' ? along : cross;
  }
  const fit = new THREE.Matrix4().makeScale(sx, sy, sz).multiply(new THREE.Matrix4().makeTranslation(-c.x, -c.y, -c.z));
  const kit = new Kit(view);
  for (const q of inner.parts) {
    for (const M of q.instances) {
      const F = fit.clone().multiply(M), baseN = kit.movers.length;
      q.kit.movers.forEach((mv) => kit.movers.push({ ...mv, frame: mv.frame ? F.clone().multiply(mv.frame) : F }));
      q.kit.items.forEach((it) => kit.items.push({ ...it, m: it.g < 0 ? F.clone().multiply(it.m) : it.m, g: it.g < 0 ? -1 : baseN + it.g }));
      q.kit.strokes.forEach((l) => kit.strokes.push({ ...l, pts: l.g < 0 ? l.pts.map((v) => v.clone().applyMatrix4(F)) : l.pts, g: l.g < 0 ? -1 : baseN + l.g }));
      q.kit.axes.forEach(([a, b]) => kit.axes.push([a.clone().applyMatrix4(F), b.clone().applyMatrix4(F)]));
    }
  }
  inner.strokes.forEach((l) => kit.strokes.push({ pts: l.pts.map((v) => v.clone().applyMatrix4(fit)), w: 0.8, g: -1 }));
  const ext = size.clone();
  ext.x *= sx / 2; ext.y *= sy / 2; ext.z *= sz / 2;
  kit.extent = new THREE.Box3(ext.clone().negate(), ext);
  return kit;
}

export function prepareBlueprint(raw, viewDir = DEFAULT_VIEW, depth = 0) {
  const notes = [];
  const src = JSON.parse(JSON.stringify(raw && typeof raw === 'object' ? raw : {}));
  const biggest = typicalReach(src);
  if (biggest > 0 && (biggest < 14 || biggest > 360)) {
    rescale(src, 95 / biggest);
    notes.push({ level: 'fix', text: 'ปรับสเกลทั้งแบบให้พอดีกับพื้นที่วาด' });
  }
  const cam = triple(src.defaultCam);
  const view = cam && Math.hypot(...cam) > 1 ? new THREE.Vector3(...cam).normalize() : viewDir.clone();
  if (view.y < 0.12) view.setY(0.35).normalize();

  // บางโมเดลใส่ท่อไว้ใน parts ย้ายไปรวมกับท่ออื่นให้
  const pipes = list(src.parts).filter((q) => Array.isArray(q.points) && q.points.length > 1 && /pipe|tube|hose|cable|wire/i.test(String(q.type)));
  if (pipes.length) {
    src.parts = src.parts.filter((q) => !pipes.includes(q));
    src.tubes = [...list(src.tubes), ...pipes];
  }

  const used = new Set();
  const parts = list(src.parts).slice(0, 90).map((q, i) => readPart(q, i, used, notes));
  const byId = new Map(parts.map((p) => [p.id, p]));

  const library = new Map();
  const stock = src.objects && typeof src.objects === 'object' ? src.objects : {};
  for (const [key, def] of Object.entries(stock)) {
    if (!def || typeof def !== 'object') continue;
    for (const k of [key, def.key, def.name]) if (k) library.set(String(k).trim().toLowerCase(), def);
  }
  let righted = 0;
  const placed = new Set();

  const assemble = (p) => {
    const def = p.type === 'object' && depth < 3 ? library.get(p.object.toLowerCase()) : null;
    if (def) {
      if (def.upright !== false) {
        const e = new THREE.Euler().setFromQuaternion(p.quat, 'YXZ');
        if (Math.abs(e.x) + Math.abs(e.z) > 0.02) righted++;
        p.quat.setFromEuler(new THREE.Euler(0, e.y, 0));
      }
      p.kit = objectKit(def, p, view.clone().applyQuaternion(p.quat.clone().invert()), depth);
      placed.add(def.name || p.object);
      return;
    }
    if (p.type === 'object') {
      notes.push({ level: 'warn', text: `ไม่พบวัตถุ "${text(p.object, 30)}" ในคลัง จึงวาดกล่องแทนไว้ก่อน` });
      const h = clamp(num(p.src.height, 16), 2, 120);
      Object.assign(p, { type: 'box', size: [h * 0.8, h, h * 0.8] });
    }
    p.kit = buildPart(new Kit(view.clone().applyQuaternion(p.quat.clone().invert())), p);
  };

  // ตาข่ายชั้นสุดท้าย: ชิ้นที่ค่าเสียจนสร้างรูปไม่ได้ จะกลายเป็นกล่องแทนการหายไปจากแบบ
  const sound = (kit) => kit.items.every((it) => {
    const a = it.geo.attributes.position.array;
    for (let i = 0; i < a.length; i += 31) if (!Number.isFinite(a[i])) return false;
    return it.m.elements.every(Number.isFinite);
  });
  const make = (p) => {
    try {
      assemble(p);
      if (sound(p.kit) && p.kit.items.length) return;
    } catch {
      // ใช้กล่องแทนด้านล่าง
    }
    const r = clamp(num(p.radius, 8), 1, 60);
    notes.push({ level: 'fix', text: `ค่าของ ${text(p.label || p.id, 30)} ใช้สร้างรูปไม่ได้ จึงวาดเป็นกล่องแทน` });
    Object.assign(p, { type: 'box', size: [r * 2, r * 1.2, r * 2], round: undefined, bolts: false, vents: false });
    assemble(p);
  };

  let snapped = 0;
  const settle = (p) => {
    if (p.settled) return;
    if (p.busy) {
      p.pos = p.pos || [0, 0, 0];
      return;
    }
    p.busy = true;
    const host = byId.get(p.on) || byId.get(p.in);
    const mate = p.type === 'gear' && p.meshWith ? byId.get(p.meshWith) : null;
    if (mate && mate !== p && mate.type === 'gear') {
      settle(mate);
      const module = (2 * mate.radius) / mate.teeth;
      p.radius = (module * p.teeth) / 2;
      p.quat = mate.quat.clone();
      p.axis = mate.axis;
      const inv = mate.quat.clone().invert();
      const mc = new THREE.Vector3(...mate.pos);
      let a = p.angle === undefined ? 0 : -p.angle * DEG, lift = 0;
      if (p.pos) {
        const d = new THREE.Vector3(...p.pos).sub(mc).applyQuaternion(inv);
        lift = Math.abs(d.y) < 0.6 * p.height ? 0 : d.y;
        if (p.angle === undefined && Math.hypot(d.x, d.z) > 0.5) a = Math.atan2(-d.z, d.x);
      }
      const dist = mate.radius + p.radius;
      p.pos = new THREE.Vector3(Math.cos(a) * dist, lift, -Math.sin(a) * dist).applyQuaternion(mate.quat).add(mc).toArray();
      p.speed = (-mate.speed * mate.teeth) / p.teeth;
      const sA = (Math.PI * 2) / mate.teeth, sB = (Math.PI * 2) / p.teeth;
      const psi = ((((a - (mate.phase || 0)) / sA) % 1) + 1) % 1;
      p.phase = a + Math.PI - sB * (0.5 - psi);
      p.fixed = true;
    }
    const axle = p.sameShaft ? byId.get(p.sameShaft) : null;
    if (axle && axle !== p && !mate) {
      settle(axle);
      p.quat = axle.quat.clone();
      p.axis = axle.axis;
      p.speed = axle.speed ?? p.speed;
      const native = PART_DEFAULTS[axle.type].native === 'x' ? new THREE.Vector3(1, 0, 0) : new THREE.Vector3(0, 1, 0);
      p.pos = native.applyQuaternion(axle.quat).multiplyScalar(p.offset).add(new THREE.Vector3(...axle.pos)).toArray();
      p.fixed = true;
    }
    make(p);
    const turned = p.kit.bounds(true).applyMatrix4(new THREE.Matrix4().makeRotationFromQuaternion(p.quat));
    if (host && host !== p && !mate && !axle) {
      settle(host);
      const c = host.seat.getCenter(new THREE.Vector3()).toArray();
      const at = p.at || [];
      if (byId.get(p.on) === host) {
        const [k, sgn] = FACES[String(p.face || 'top').toLowerCase()] || FACES.top;
        const pos = p.pos ? [...p.pos] : [...c];
        if (at.length >= 3) at.forEach((v, i) => { if (i < 3) pos[i] += v; });
        else {
          const free = [0, 1, 2].filter((i) => i !== k);
          free.forEach((axis, i) => { pos[axis] += at[i] || 0; });
        }
        const lo = turned.min.toArray()[k], hi = turned.max.toArray()[k];
        pos[k] = (sgn > 0 ? host.seat.max.toArray()[k] - lo : host.seat.min.toArray()[k] - hi) + (at.length >= 3 ? at[k] : 0);
        p.pos = pos;
      } else p.pos = c.map((v, i) => v + (at[i] || 0));
      p.fixed = true;
      snapped++;
    }
    if (!p.pos) p.pos = [0, 0, 0];
    p.instances = instancesOf(p);
    p.box = worldBox(p);
    p.seat = worldBox(p, true);
    p.settled = true;
    p.busy = false;
  };
  parts.forEach(settle);
  if (placed.size) notes.push({ level: 'info', text: `ใช้รูปทรงจากคลังวัตถุดิบ: ${[...placed].join(', ')}` });
  if (righted) notes.push({ level: 'fix', text: `ตั้งวัตถุจากคลังให้ตรงตามกติกา ${righted} ชิ้น` });
  if (snapped) notes.push({ level: 'info', text: `คำนวณจุดสัมผัสให้ชิ้นส่วนแตะกันพอดี ${snapped} จุด` });

  // ปิดช่องว่างเล็ก ๆ ที่เกิดจาก AI บวกเลขพลาด โดยไล่จากล่างขึ้นบน
  const airy = new Set(['fan', 'rotor', 'impeller', 'glassBox', 'flame', 'gear', 'pistonCrank', 'airfoil']);
  const moves = [];
  let closed = 0;
  [...parts].sort((a, b) => a.box.min.y - b.box.min.y).forEach((p) => {
    if (p.fixed || airy.has(p.type) || p.repeat || p.mirror) return;
    let gap = Infinity;
    for (const q of parts) {
      if (q === p || q.type === 'glassBox' || axisGap(p.seat, q.seat, 'x') > -0.5 || axisGap(p.seat, q.seat, 'z') > -0.5) continue;
      const g = p.seat.min.y - q.seat.max.y;
      if (g < 0.08) {
        if (axisGap(p.seat, q.seat, 'y') < 0.08) gap = 0;
      } else gap = Math.min(gap, g);
    }
    if (gap > 0.08 && gap <= 4) {
      p.pos = [p.pos[0], p.pos[1] - gap, p.pos[2]];
      p.instances = instancesOf(p);
      p.box = worldBox(p);
    p.seat = worldBox(p, true);
      closed++;
      moves.push({ id: p.id, by: Math.round(gap * 100) / 100 });
    }
  });
  if (closed) notes.push({ level: 'fix', text: `ปิดช่องว่างระหว่างชิ้นส่วนที่ลอยอยู่ ${closed} จุด` });
  if (moves.length) notes.push({ level: 'info', text: `ขยับชิ้นส่วนที่ลอยให้ลงมาแตะชิ้นอื่น: ${moves.map((m) => `${m.id} ${m.by}`).join(', ')}` });

  // แผงวงจรต้องรู้ก่อนว่ามีอะไรวางทับอยู่ จึงลงอุปกรณ์เป็นลำดับสุดท้าย
  parts.filter((p) => p.type === 'pcb').forEach((p) => {
    const inv = p.instances[0].clone().invert(), top = p.size[1] / 2;
    p.avoid = parts.filter((q) => q !== p).map((q) => q.box.clone().applyMatrix4(inv))
      .filter((b) => b.min.y < top + 4.5 && b.max.y > top)
      .map((b) => [b.min.x, b.max.x, b.min.z, b.max.z]);
    make(p);
  });

  // ---- จุดอ้างอิงด้วยชื่อ: "fan1", "fan1.top", ["fan1.top", dx, dy, dz] ----
  const anchor = (ref) => {
    const [id, face] = String(ref).split('.');
    const p = byId.get(id);
    if (!p) return null;
    const b = p.seat, c = b.getCenter(new THREE.Vector3());
    const f = FACES[face];
    if (f) c.setComponent(f[0], f[1] > 0 ? b.max.getComponent(f[0]) : b.min.getComponent(f[0]));
    return c;
  };
  let lost = 0;
  const readPoints = (pts) => (Array.isArray(pts) ? pts : []).map((q) => {
    if (typeof q === 'string') return anchor(q) || (lost++, null);
    if (Array.isArray(q) && typeof q[0] === 'string' && Number.isNaN(parseFloat(q[0]))) {
      const a = anchor(q[0]);
      if (!a) return lost++, null;
      return a.add(new THREE.Vector3(num(q[1], 0), num(q[2], 0), num(q[3], 0)));
    }
    if (q && typeof q === 'object' && !Array.isArray(q) && q.at) {
      const a = anchor(q.at), o = triple(q.off, [0, 0, 0]);
      return a ? a.add(new THREE.Vector3(...o)) : null;
    }
    const v = triple(q);
    return v ? new THREE.Vector3(...v.map((c) => clamp(c, -520, 520))) : null;
  }).filter(Boolean);

  // ---- ท่อ ----
  const flowsRaw = list(src.flows).slice(0, 24);
  const tubes = [];
  list(src.tubes).slice(0, 40).forEach((t, i) => {
    const pts = readPoints(t.points);
    if (pts.length < 2) return;
    let id = String(t.id || `tube_${i + 1}`);
    while (used.has(id)) id += '_b';
    used.add(id);
    const radius = clamp(num(t.radius, 2.2), 0.3, 30);
    const path = new Path(t.smooth ? smoothCurve(pts, 12) : roundCorners(pts, num(t.bend, radius * 3.4)));
    const carries = flowsRaw.some((f) => String(f.along || '') === id);
    const p = {
      id, type: 'pipe', src: t, radius, path, raw: pts, color: hex(t.color), material: t.material || 'copper',
      ends: t.ends || (t.flange ? 'flange' : 'collar'), opacity: num(t.opacity, carries ? 0.4 : 1),
      label: text(t.label, 46), sub: text(t.sub, 90), quat: new THREE.Quaternion(), pos: [0, 0, 0]
    };
    p.kit = buildPart(new Kit(view), p);
    p.instances = [new THREE.Matrix4()];
    p.box = worldBox(p);
    p.seat = worldBox(p, true);
    tubes.push(p);
    byId.set(id, p);
  });

  // ---- เส้นไหล ----
  let aligned = 0;
  const flows = [];
  const fans = parts.filter((p) => p.type === 'fan' || p.type === 'rotor');
  flowsRaw.forEach((f) => {
    const arrow = !/drop|liquid|bubble|particle|fluid/i.test(String(f.style || (num(f.spread, 0) > 0 ? 'arrow' : 'droplet')));
    let host = tubes.find((t) => t.id === f.along);
    let path = null;
    if (host) path = f.reverse ? host.path.slice(1, 0) : host.path;
    else {
      const pts = readPoints(f.points);
      if (pts.length < 2) return;
      if (!arrow || !num(f.spread, 0)) {
        let best = null;
        for (const t of tubes) {
          const hit = pts.map((q) => t.path.nearest(q));
          const avg = hit.reduce((s, h) => s + h.d, 0) / hit.length;
          const span = Math.abs(hit[hit.length - 1].u - hit[0].u);
          if (avg < Math.max(4.5, t.radius * 2.2) && span > 0.25 && (!best || avg < best.avg)) best = { t, avg, hit };
        }
        if (best) {
          host = best.t;
          path = host.path.slice(best.hit[0].u, best.hit[best.hit.length - 1].u);
          if (best.avg > 0.4) aligned++;
        }
      }
      if (!path) {
        for (const q of pts) {
          for (const fan of fans) {
            const c = fan.box.getCenter(new THREE.Vector3());
            if (fan.instances.length === 1 && q.distanceTo(c) < fan.radius * 0.35) q.copy(c);
          }
        }
        path = new Path(arrow ? smoothCurve(pts) : roundCorners(pts, 6));
      }
    }
    if (path.total < 2) return;
    const a = hex(f.colorStart) || '#38bdf8', b = hex(f.colorEnd) || a;
    const size = clamp(num(f.size, 2), 0.5, 6);
    flows.push({
      name: text(f.name, 60), arrow, path, tube: host ? host.radius : 0,
      count: clamp(Math.round(num(f.count, 16)), 2, 48),
      size: host ? Math.min(size, host.radius * 0.7) : size,
      speed: clamp(num(f.speed, 0.4), 0.02, 1.8),
      spread: host ? 0 : clamp(num(f.spread, 0), 0, 70),
      colorStart: a, colorEnd: b
    });
  });
  if (aligned) notes.push({ level: 'fix', text: `จัดเส้นไหลให้วิ่งตรงกลางท่อ ${aligned} เส้น` });
  if (lost) notes.push({ level: 'warn', text: `มีจุดอ้างอิงถึงชิ้นส่วนที่ไม่มีอยู่ ${lost} จุด (ข้ามให้แล้ว)` });

  const svg = src.svgPart;
  if (svg && String(svg.text || '').includes('<svg')) {
    const all = new THREE.Box3();
    [...parts, ...tubes].forEach((p) => all.union(p.box));
    const p = {
      id: 'svg_part', type: 'svgPart', src: {}, text: svg.text, depth: clamp(num(svg.depth, 10), 1, 60), material: svg.material,
      quat: new THREE.Quaternion(), pos: [0, all.isEmpty() ? 0 : all.max.y + 38, 0]
    };
    try {
      p.kit = buildPart(new Kit(view), p);
      p.instances = instancesOf(p);
      p.box = worldBox(p);
    p.seat = worldBox(p, true);
      if (p.kit.items.length) parts.push(p);
      else notes.push({ level: 'warn', text: 'ไฟล์ SVG ไม่มีรูปทรงทึบให้ขึ้นรูป' });
    } catch (err) {
      notes.push({ level: 'warn', text: 'แปลง SVG ไม่สำเร็จ: ' + err.message });
    }
  }

  const all = [...parts, ...tubes];
  const box = new THREE.Box3();
  all.forEach((p) => box.union(p.box));
  const reach = box.clone();
  flows.forEach((f) => f.path.pts.forEach((q) => reach.expandByPoint(q)));
  if (box.isEmpty()) {
    if (reach.isEmpty()) reach.set(new THREE.Vector3(-20, -20, -20), new THREE.Vector3(20, 20, 20));
    box.copy(reach);
  }

  // ทิศระเบิดชิ้นส่วน: จากจุดกึ่งกลางแบบออกไปทางตำแหน่งของชิ้นนั้น (ใช้กับ Exploded View และคำสั่งผู้กำกับ)
  const modelCenter = box.getCenter(new THREE.Vector3());
  const modelReach = Math.max(20, box.getSize(new THREE.Vector3()).length());
  all.forEach((p) => {
    const c = p.box.getCenter(new THREE.Vector3());
    const dir = c.clone().sub(modelCenter);
    if (dir.length() < 0.5) dir.set(0, 1, 0);
    dir.normalize();
    p.explodeDir = dir.toArray();
    p.explodeDist = modelReach * 0.42;
    p.pivotWorld = (p.pivot || p.pos || c.toArray()).map((v) => num(v, 0));
  });

  const labels = [];
  const seen = new Set();
  const addLabel = (title, sub, at, part) => {
    if (!title || seen.has(title)) return;
    seen.add(title);
    labels.push({ title, sub, at, part });
  };
  all.forEach((p) => p.label && addLabel(p.label, p.sub, null, p.id));
  list(src.extraLabels).forEach((l) => {
    const at = readPoints([l.pos])[0];
    if (at) addLabel(text(l.title, 46), text(l.sub, 90), at, null);
  });
  if (labels.length > 10) {
    notes.push({ level: 'fix', text: `ลดป้ายจาก ${labels.length} เหลือ 10 ป้าย ให้แบบอ่านง่าย` });
    labels.length = 10;
  }

  const strokes = list(src.strokes).slice(0, 40).map((s) => ({
    pts: readPoints(s.points), kind: String(s.kind || 'thin'), closed: Boolean(s.closed), arrow: Boolean(s.arrow), smooth: Boolean(s.smooth)
  })).filter((s) => s.pts.length > 1);

  const ACTION_KINDS = new Set(['spin', 'hide', 'show', 'highlight', 'unhighlight', 'explode', 'opacity', 'focus']);
  const stages = list(src.stages).slice(0, 8).map((s, i) => ({
    name: text(s.name || `ขั้นตอนที่ ${i + 1}`, 70), desc: text(s.desc, 600),
    focus: (Array.isArray(s.focus) ? s.focus : s.focus ? [s.focus] : []).map(String).filter((id) => byId.has(id)),
    camPos: triple(s.camPos), target: triple(s.target),
    // คำสั่งรายชิ้นตามจังหวะบทพากย์: หมุน/ซ่อน/ไฮไลต์/ระเบิดเฉพาะชิ้น (เวลาใน renderer คุมด้วย setClock อยู่แล้ว)
    actions: list(s.actions).map((a) => ({
      part: String(a.part || a.id || ''),
      action: String(a.action || ''),
      axis: ['x', 'y', 'z'].includes(String(a.axis || '').toLowerCase()) ? String(a.axis).toLowerCase() : 'y',
      speed: clamp(num(a.speed, 0), -14, 14),
      value: num(a.value, a.opacity !== undefined ? num(a.opacity, 1) : a.amount !== undefined ? num(a.amount, 0) : 1),
      color: hex(a.color || a.highlight),
    })).filter((a) => byId.has(a.part) && ACTION_KINDS.has(a.action)),
  }));

  // ---- ตรวจแบบ ----
  const issues = [];
  const floor = box.min.y;
  parts.forEach((p) => {
    if (p.type === 'svgPart' || p.type === 'flame' || p.type === 'glassBox') return;
    const near = all.some((q) => q !== p && ['x', 'y', 'z'].every((k) => axisGap(p.box, q.box, k) < 1.2));
    if (!near && p.box.min.y > floor + 1.5 && all.length > 1) issues.push({ id: p.id, code: 'float', en: `part "${p.id}" floats: it touches nothing` });
    const hidden = parts.some((q) => q !== p && !q.cut && q.type === 'box' && (q.opacity ?? 1) > 0.6 && q.box.containsBox(p.box));
    if (hidden) issues.push({ id: p.id, code: 'buried', en: `part "${p.id}" is completely buried inside a solid box; use a glassBox or a cut shell` });
  });
  flows.forEach((f, i) => {
    const near = f.path.pts.some((q) => all.some((p) => p.box.distanceToPoint(q) < 6));
    if (!near) issues.push({ id: f.name || `flow ${i + 1}`, code: 'stray', en: `flow "${f.name || i + 1}" does not pass through any part` });
  });
  const floats = issues.filter((q) => q.code === 'float').length;
  const buried = issues.filter((q) => q.code === 'buried').length;
  const stray = issues.filter((q) => q.code === 'stray').length;
  if (floats) notes.push({ level: 'warn', text: `มีชิ้นส่วนลอยไม่แตะอะไรเลย ${floats} ชิ้น` });
  if (buried) notes.push({ level: 'warn', text: `มีชิ้นส่วนถูกฝังในกล่องทึบจนมองไม่เห็น ${buried} ชิ้น` });
  if (stray) notes.push({ level: 'warn', text: `มีเส้นไหลที่ไม่ผ่านชิ้นส่วนใดเลย ${stray} เส้น` });
  if (all.length && all.length < 7) issues.push({ id: '', code: 'sparse', en: 'too few parts; add secondary structure (brackets, bolts, bearings, casings)' });
  if (all.length && !labels.length) issues.push({ id: '', code: 'labels', en: 'no labels at all' });

  return {
    explode: clamp(num(src.explode, 0), 0, 1),
    title: text(src.title, 160) || 'แบบจำลองวิศวกรรม 3D', bg: hex(src.bg), view, parts: all, flows, labels, strokes, stages, box, reach, issues,
    notes: notes.filter((n, i) => notes.findIndex((m) => m.text === n.text) === i),
    moves,
    stats: { parts: all.length, pieces: all.reduce((s, p) => s + p.kit.items.length * p.instances.length, 0), flows: flows.length, stages: stages.length }
  };
}

// ดึงชิ้นที่เลือกออกมาเป็นวัตถุเดี่ยว: ตำแหน่งที่เคยอ้างชิ้นอื่นจะถูกแทนด้วยพิกัดจริง
export function extractParts(prepared, ids) {
  const pick = new Set(ids), near = (v) => Math.round(v * 100) / 100, out = { parts: [], tubes: [] };
  prepared.parts.filter((p) => pick.has(p.id) && p.type !== 'svgPart').forEach((p) => {
    const raw = JSON.parse(JSON.stringify(p.src));
    raw.id = p.id;
    if (p.type === 'pipe') {
      raw.points = p.raw.map((v) => v.toArray().map(near));
      out.tubes.push(raw);
      return;
    }
    const hosts = ['on', 'in', 'meshWith', 'sameShaft'].filter((k) => raw[k]);
    if (!hosts.length || hosts.some((k) => !pick.has(raw[k]))) {
      if (raw.meshWith || raw.sameShaft) Object.assign(raw, { axis: p.axis, radius: near(p.radius), speed: near(p.speed || 0) });
      for (const k of ['on', 'in', 'at', 'face', 'meshWith', 'sameShaft', 'angle', 'offset']) delete raw[k];
      raw.pos = p.pos.map(near);
    }
    out.parts.push(raw);
  });
  return out;
}

// สรุปแบบย่อสำหรับให้ AI ตรวจงานตัวเอง
export function describeForReview(prepared) {
  const r = (v) => Math.round(v);
  const lines = prepared.parts.slice(0, 48).map((p) => {
    const a = p.box.min, b = p.box.max;
    return `${p.id}:${p.type} x${r(a.x)}..${r(b.x)} y${r(a.y)}..${r(b.y)} z${r(a.z)}..${r(b.z)}`;
  });
  const bad = prepared.issues.map((q) => '- ' + q.en);
  return `MEASURED BOUNDS\n${lines.join('\n')}\n\nDETECTED PROBLEMS\n${bad.length ? bad.join('\n') : '- none detected; focus on adding craft detail'}`;
}
