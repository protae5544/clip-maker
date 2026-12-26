// เอนจินหลัก: ฉากเดียววาดได้ทั้งเนื้อวัสดุและลายเส้นล้วน ใช้ทั้งในสตูดิโอและไฟล์ HTML ที่ส่งออก
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { clamp, lerp, revolve } from './shapes.js';
import { MATERIALS } from './parts.js';
import { DEFAULT_VIEW, prepareBlueprint } from './blueprint.js';
import { batchEdges, intersectionEdges, Linework, PAPERS, StrokeSet, VectorTracer } from './linework.js';
import { Callouts, OVERLAY_CSS, TitleBlock } from './labels.js';

const smoothstep = (a, b, x) => {
  const t = clamp((x - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};

function mergeItems(items, key) {
  let n = 0;
  for (const it of items) n += it[key].attributes.position.count;
  const P = new Float32Array(n * 3), N = new Float32Array(n * 3), v = new THREE.Vector3(), rot = new THREE.Matrix3();
  let o = 0;
  for (const it of items) {
    const p = it[key].attributes.position, q = it[key].attributes.normal;
    rot.setFromMatrix4(it.m);
    for (let i = 0; i < p.count; i++, o += 3) {
      v.fromBufferAttribute(p, i).applyMatrix4(it.m).toArray(P, o);
      v.fromBufferAttribute(q, i).applyMatrix3(rot).normalize().toArray(N, o);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(P, 3));
  g.setAttribute('normal', new THREE.BufferAttribute(N, 3));
  return g;
}

function solidMaterial(style) {
  const d = MATERIALS[style.mat] || MATERIALS.paint;
  const Type = d.clearcoat ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Type({
    color: style.color, metalness: d.metalness, roughness: d.roughness, side: THREE.DoubleSide,
    transparent: style.opacity < 0.995, opacity: style.opacity, depthWrite: style.opacity > 0.6
  });
  if (d.clearcoat) Object.assign(m, { clearcoat: d.clearcoat, clearcoatRoughness: 0.3 });
  if (d.emissive) {
    m.emissive.set(style.color);
    m.emissiveIntensity = d.emissive;
  }
  m.envMapIntensity = d.env ?? 1;
  m.userData = { color: m.color.clone(), opacity: m.opacity, glow: d.emissive || 0, transparent: m.transparent, env: m.envMapIntensity };
  return m;
}

// ห้องไฟจำลองสำหรับสะท้อนบนโลหะ: ซอฟต์บ็อกซ์ใหญ่ด้านบนกับแถบไฟข้าง
function studioLight(renderer) {
  const room = new THREE.Scene();
  room.add(new THREE.Mesh(new THREE.SphereGeometry(60, 24, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide,
    vertexShader: 'varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
    fragmentShader: 'varying vec3 v; void main(){ vec3 c=mix(vec3(.07,.075,.09),vec3(.42,.46,.53),smoothstep(-.35,.85,v.y)); gl_FragColor=vec4(c,1.); }'
  })));
  const lamp = (w, h, x, y, z, i) => {
    const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(i, i, i), side: THREE.DoubleSide }));
    m.position.set(x, y, z);
    m.lookAt(0, 0, 0);
    room.add(m);
  };
  lamp(34, 20, -14, 34, 16, 7.5);
  lamp(9, 40, 38, 10, 14, 5);
  lamp(9, 36, -40, 8, -6, 3.4);
  lamp(44, 6, 0, 10, -40, 4.2);
  const gen = new THREE.PMREMGenerator(renderer), rt = gen.fromScene(room, 0.03);
  gen.dispose();
  room.traverse((o) => { o.geometry?.dispose(); o.material?.dispose(); });
  return rt.texture;
}

const warmth = (c) => clamp(0.5 + (c.r - c.b) * 0.9, 0, 1);

class FlowStream {
  constructor(flow, work, radius) {
    this.f = flow;
    const n = flow.count;
    const lanes = flow.spread > 0 ? clamp(Math.round(n / 3), 3, 8) : 1;
    this.per = Math.max(1, Math.ceil(n / lanes));
    this.lanes = Array.from({ length: lanes }, (_, j) => {
      const r = lanes === 1 ? 0 : flow.spread * Math.sqrt((j + 0.4) / lanes), a = j * 2.39996 + 0.6;
      return { a: Math.cos(a) * r, b: Math.sin(a) * r, ph: (j * 0.381966) % 1 };
    });
    this.count = lanes * this.per;
    this.cs = new THREE.Color(flow.colorStart);
    this.ce = new THREE.Color(flow.colorEnd);
    this.is = new THREE.Color();
    this.ie = new THREE.Color();
    this.active = 1;
    this.fr = { p: new THREE.Vector3(), t: new THREE.Vector3(), n: new THREE.Vector3(), b: new THREE.Vector3() };

    const s = flow.size;
    const geo = flow.arrow
      ? revolve([[0, -3.6 * s], [0.2 * s, -0.35 * s], [0.62 * s, -0.35 * s], [0, 1.25 * s]], { segs: 12, smooth: 20 }).geo
      : new THREE.SphereGeometry(s * 0.72, 14, 10);
    const mat = new THREE.MeshLambertMaterial({ transparent: true, toneMapped: false });
    mat.onBeforeCompile = (sh) => {
      sh.fragmentShader = sh.fragmentShader.replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n diffuseColor.rgb *= .3; totalEmissiveRadiance += vColor * .55;');
    };
    this.solid = new THREE.InstancedMesh(geo, mat, this.count);
    this.solid.setColorAt(0, this.cs);
    this.solid.frustumCulled = false;
    this.solid.renderOrder = 3;

    const seg = clamp(Math.round(flow.path.total / 4), 16, 64);
    this.seg = seg;
    this.guide = flow.tube ? null : new StrokeSet(work, lanes * seg);
    this.heads = new StrokeSet(work, this.count * (flow.arrow ? 2 : 9));
    if (this.guide) this.guide.mesh.renderOrder = 3;
    this.radius = radius;
  }

  objects() {
    return [this.solid, this.heads.mesh, ...(this.guide ? [this.guide.mesh] : [])];
  }

  recolor(P, spot, pure) {
    if (!pure) {
      this.is.copy(this.cs);
      this.ie.copy(this.ce);
    } else if (!spot) {
      this.is.set(P.ink);
      this.ie.set(P.ink);
    } else {
      const cold = new THREE.Color(P.cold), hot = new THREE.Color(P.hot);
      this.is.copy(cold).lerp(hot, smoothstep(0.3, 0.7, warmth(this.cs)));
      this.ie.copy(cold).lerp(hot, smoothstep(0.3, 0.7, warmth(this.ce)));
    }
    if (!this.guide) return;
    const g = this.guide, col = new THREE.Color(), fr = this.fr, L = this.f.path.total;
    g.begin();
    for (const lane of this.lanes) {
      let px, py, pz;
      for (let i = 0; i <= this.seg; i++) {
        const u = i / this.seg;
        this.point(u, lane);
        if (i) g.add(px, py, pz, fr.p.x, fr.p.y, fr.p.z, col.copy(this.is).lerp(this.ie, u), ((i - 1) / this.seg) * L, u * L, 1.25, lane.ph);
        px = fr.p.x; py = fr.p.y; pz = fr.p.z;
      }
    }
    g.end();
  }

  point(u, lane) {
    const fr = this.f.path.at(u, this.fr);
    if (lane.a || lane.b) fr.p.addScaledVector(fr.n, lane.a).addScaledVector(fr.b, lane.b);
    return fr;
  }

  update(time, camera, pure, weight, alpha) {
    const { f, fr } = this, L = f.path.total, col = new THREE.Color();
    const a = alpha * lerp(0.16, 1, this.active);
    this.solid.visible = !pure;
    this.heads.mesh.visible = pure && a > 0.02;
    if (this.guide) {
      const g = this.guide;
      g.mesh.visible = a > 0.02;
      g.u.uAlpha.value = pure ? a : 0.3 * a;
      g.u.uScale.value = weight;
      g.u.uDash.value.set(L / this.per, pure ? 0.74 : 1, time * f.speed * L, pure ? 1 : 0);
    }
    if (!pure) {
      const m = new THREE.Matrix4(), q = new THREE.Quaternion(), s = new THREE.Vector3(), up = new THREE.Vector3(0, 1, 0);
      this.solid.material.opacity = a;
      let i = 0;
      for (const lane of this.lanes) {
        for (let k = 0; k < this.per; k++, i++) {
          const u = ((((k + lane.ph) / this.per + time * f.speed) % 1) + 1) % 1;
          this.point(u, lane);
          const e = clamp(Math.min(u, 1 - u) * 9, 0.05, 1);
          m.compose(fr.p, q.setFromUnitVectors(up, fr.t), s.set(e, f.arrow ? e : e * 1.25, e));
          this.solid.setMatrixAt(i, m);
          this.solid.setColorAt(i, col.copy(this.cs).lerp(this.ce, u));
        }
      }
      this.solid.instanceMatrix.needsUpdate = true;
      this.solid.instanceColor.needsUpdate = true;
      return;
    }
    const h = this.heads, side = new THREE.Vector3(), eye = new THREE.Vector3();
    const rx = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 0), ry = new THREE.Vector3().setFromMatrixColumn(camera.matrixWorld, 1);
    h.u.uAlpha.value = a;
    h.u.uScale.value = weight;
    h.begin();
    for (const lane of this.lanes) {
      for (let k = 0; k < this.per; k++) {
        const u = ((((k + lane.ph) / this.per + time * f.speed) % 1) + 1) % 1;
        this.point(u, lane);
        const e = clamp(Math.min(u, 1 - u) * 12, 0, 1);
        if (e < 0.08) continue;
        col.copy(this.is).lerp(this.ie, u);
        const p = fr.p, t = fr.t;
        if (f.tube) {
          eye.subVectors(camera.position, p);
          const far = eye.length(), across = side.crossVectors(t, eye.divideScalar(far)).length();
          p.addScaledVector(eye, Math.min(far * 0.5, (f.tube * 1.08) / Math.max(0.2, across) + 0.4));
        }
        if (f.arrow) {
          const s = f.size * 1.15 * e;
          eye.subVectors(camera.position, p);
          side.crossVectors(t, eye).normalize();
          for (const sg of [-1, 1]) {
            h.add(p.x, p.y, p.z, p.x - t.x * s * 1.75 + side.x * s * 0.68 * sg, p.y - t.y * s * 1.75 + side.y * s * 0.68 * sg, p.z - t.z * s * 1.75 + side.z * s * 0.68 * sg, col, 0, 0, 1.7);
          }
        } else {
          const r = f.size * 0.62 * e;
          for (let c = 0; c < 9; c++) {
            const a0 = (c / 9) * Math.PI * 2, a1 = ((c + 1) / 9) * Math.PI * 2;
            const x0 = Math.cos(a0) * r, y0 = Math.sin(a0) * r, x1 = Math.cos(a1) * r, y1 = Math.sin(a1) * r;
            h.add(p.x + rx.x * x0 + ry.x * y0, p.y + rx.y * x0 + ry.y * y0, p.z + rx.z * x0 + ry.z * y0,
              p.x + rx.x * x1 + ry.x * y1, p.y + rx.y * x1 + ry.y * y1, p.z + rx.z * x1 + ry.z * y1, col, 0, 0, 1.35);
          }
        }
      }
    }
    h.end();
  }

  dispose() {
    this.solid.geometry.dispose();
    this.solid.material.dispose();
    this.solid.dispose();
    this.heads.dispose();
    this.guide?.dispose();
  }
}

export function createEngine(host, options = {}) {
  const calm = typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
  const st = {
    mode: 'solid', paper: 'ink', weight: 1, hatch: true, spot: true, xray: false, labels: true, speed: 1, playing: true,
    stage: -1, parallel: false, author: '', explode: 0, ...options
  };
  if (!document.getElementById('ld-style')) {
    const css = document.createElement('style');
    css.id = 'ld-style';
    css.textContent = OVERLAY_CSS;
    document.head.appendChild(css);
  }
  const root = document.createElement('div');
  root.className = 'ld-root';
  host.appendChild(root);

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.02;
  root.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  scene.environment = studioLight(renderer);
  const FOV = 34, FLAT = 5;
  const camera = new THREE.PerspectiveCamera(FOV, 1, 1, 4000);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = !calm;
  controls.dampingFactor = 0.08;
  controls.zoomSpeed = 0.8;

  scene.add(new THREE.HemisphereLight('#dfe9f6', '#1d1a18', 0.42));
  const sun = new THREE.DirectionalLight('#fff6ea', 2.5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.0006;
  scene.add(sun, sun.target);
  const rim = new THREE.DirectionalLight('#8fc6ff', 0.9);
  scene.add(rim, rim.target);

  const work = new Linework(), S = work.shared;
  const world = new THREE.Group();
  scene.add(world);

  const plane = new THREE.PlaneGeometry(1, 1);
  plane.rotateX(-Math.PI / 2);
  const groundSolid = new THREE.Mesh(plane, new THREE.ShadowMaterial({ opacity: 0.42, color: '#000308' }));
  groundSolid.receiveShadow = true;
  const flatPlane = new THREE.PlaneGeometry(1, 1);
  const groundLine = new THREE.Mesh(flatPlane, work.paperMaterial({}, 'ground'));
  groundLine.rotation.x = -Math.PI / 2;
  groundLine.receiveShadow = true;
  groundLine.renderOrder = -1;
  const grid = new THREE.Mesh(plane, new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, uniforms: { uR: { value: 200 }, uC: { value: new THREE.Color('#8fa9c9') } },
    vertexShader: 'varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }',
    fragmentShader: `varying vec3 w; uniform float uR; uniform vec3 uC;
      float g(vec2 p,float s){ vec2 q=abs(fract(p/s-.5)-.5)*s/fwidth(p); return 1.-min(min(q.x,q.y),1.); }
      void main(){ float d=length(w.xz)/uR; float a=(g(w.xz,10.)*.09+g(w.xz,50.)*.15)*(1.-smoothstep(.25,1.,d)); gl_FragColor=vec4(uC,a); }`
  }));
  scene.add(groundSolid, groundLine, grid);

  const callouts = new Callouts(root), sheet = new TitleBlock(root);
  let cur = null, movers = [], streams = [], solids = [], papers = [], edgesOn = [], ghosts = [], pulses = [], extras = [], trims = [], joints = [], picked = null;
  let W = 1, H = 1, dpr = 1, time = 0, last = performance.now(), raf = 0, reveal = 1.2, tween = null, moved = 0, dirty = true, dead = false;
  // clock = เวลาไทม์ไลน์ที่ Renderer ป้อนเข้ามา (วินาที), null = เดินตามเวลาจริง
  // frozen = หยุด tick ภายในเพื่อให้อัดเฟรมทีละเฟรมแบบกำหนดเวลาเองได้ (export)
  let clock = null, frozen = false, snapCv = null, snapKey = '', snapRatio = '', snapHeld = false;
  // สถานะรายชิ้นจากผู้กำกับ (stage actions) และการทดสอบหมุนใน Workshop — คำนวณจากเวลาเดียวกัน (time/clock) จึงนิ่งแบบกำหนดเวลาได้
  const testSpins = new Map();
  let stageHidden = new Set(), stageHighlight = new Map(), stageOpacity = new Map(), stageExplodePart = new Map(), stageSpins = new Map();
  let blueprintExplode = 0, explodeDirty = false;
  const garbage = [];
  const pure = () => st.mode === 'line';

  function clear() {
    streams.forEach((s) => s.dispose());
    extras.forEach((s) => s.dispose());
    garbage.splice(0).forEach((g) => g.dispose());
    world.clear();
    movers = [];
    streams = [];
    solids = [];
    papers = [];
    edgesOn = [];
    ghosts = [];
    pulses = [];
    extras = [];
    trims = [];
    joints = [];
    callouts.set([]);
    cur = null;
  }

  function buildSolid(part) {
    const kit = part.kit;
    part.dim = { value: 0 };
    part.mats = [];
    part.sheets = [];
    part.casters = [];
    part.groups = [-1, ...kit.movers.keys()].map((g) => {
      const items = kit.items.filter((it) => it.g === g), buckets = new Map();
      for (const it of items) {
        const s = it.style, key = [s.mat, s.color, s.opacity, s.pulse ? 1 : 0].join('|');
        if (!buckets.has(key)) buckets.set(key, []);
        buckets.get(key).push(it);
      }
      const merged = [...buckets.values()].map((list) => {
        const geo = mergeItems(list, 'geo'), mat = solidMaterial(list[0].style);
        garbage.push(geo, mat);
        part.mats.push(mat);
        if (list[0].style.pulse) pulses.push(mat);
        return { geo, mat, glass: list[0].style.opacity < 0.6 };
      });
      return { g, items, merged, strokes: kit.strokes.filter((s) => s.g === g), holders: [] };
    });
    part.nodes = part.instances.map((M) => {
      const node = new THREE.Group();
      node.matrixAutoUpdate = false;
      node.matrix.copy(M);
      for (const gr of part.groups) {
        let holder = node;
        if (gr.g >= 0) {
          const mv = kit.movers[gr.g];
          holder = new THREE.Group();
          if (mv.frame) {
            const frame = new THREE.Group();
            frame.matrixAutoUpdate = false;
            frame.matrix.copy(mv.frame);
            frame.add(holder);
            node.add(frame);
          } else node.add(holder);
          movers.push({ obj: holder, ...mv });
        }
        gr.holders.push(holder);
        for (const s of gr.merged) {
          const mesh = new THREE.Mesh(s.geo, s.mat);
          mesh.castShadow = !s.glass;
          mesh.receiveShadow = !s.glass;
          mesh.userData = { part };
          holder.add(mesh);
          solids.push(mesh);
          if (!s.glass) part.casters.push(mesh);
        }
      }
      world.add(node);
      return node;
    });
    for (const gr of part.groups) {
      const clear = gr.items.filter((it) => it.style.ghost && it.style.mat === 'glass');
      if (!clear.length && !gr.strokes.length) continue;
      const geo = work.edgeGeometry(batchEdges(clear, gr.strokes, 0, 0.01));
      const mat = work.edgeMaterial({ uDim: part.dim, uSpot: { value: 0 }, uInk: { value: new THREE.Color('#c3d4e8') }, uInkA: { value: clear.length ? 0.5 : 0.34 }, uReveal: { value: 2 } }, false);
      garbage.push(geo, mat);
      for (const holder of gr.holders) {
        const mesh = new THREE.Mesh(geo, mat);
        mesh.frustumCulled = false;
        mesh.renderOrder = 2;
        holder.add(mesh);
        trims.push(mesh);
      }
    }
  }

  // สร้างข้อมูลเส้นเมื่อเข้าโหมดที่ต้องใช้ครั้งแรกเท่านั้น
  function ensureLinework() {
    if (!cur || cur.lined) return;
    cur.lined = true;
    const bodies = [], load = cur.parts.map((p) => 3 + Math.sqrt(p.kit.items.length));
    const total = load.reduce((a, b) => a + b, 0);
    let acc = 0;
    cur.parts.forEach((part, i) => {
      const t0 = (0.8 * acc) / total, t1 = t0 + Math.max(0.12, (0.8 * load[i]) / total + 0.08);
      acc += load[i];
      for (const gr of part.groups) {
        for (const kind of ['ink', 'hot', 'phantom']) {
          const hot = kind === 'hot', phantom = kind === 'phantom';
          const lined = gr.items.filter((it) => !it.style.section && !it.style.noLine && (it.style.hot ? 'hot' : it.style.ghost ? 'phantom' : 'ink') === kind);
          const strokes = kind === 'ink' ? gr.strokes : [];
          if (!lined.length && !strokes.length) continue;
          const geo = work.edgeGeometry(batchEdges(lined, strokes, t0, t1));
          const own = { uDim: part.dim, uSpot: { value: hot ? 1 : 0 }, uPhantom: { value: phantom ? 1 : 0 } };
          const mat = work.edgeMaterial(own, false), ghostMat = work.edgeMaterial(own, true);
          garbage.push(geo, mat, ghostMat);
          for (const holder of gr.holders) {
            const mesh = new THREE.Mesh(geo, mat), ghost = new THREE.Mesh(geo, ghostMat);
            for (const m of [mesh, ghost]) m.frustumCulled = false;
            mesh.renderOrder = 2;
            ghost.renderOrder = 1;
            mesh.userData = { hot, part, phantom };
            holder.add(mesh);
            edgesOn.push(mesh);
            if (phantom) continue;
            holder.add(ghost);
            ghosts.push(ghost);
          }
        }
        const sheets = new Map();
        for (const it of gr.items) {
          if (it.style.ghost) continue;
          const c = new THREE.Color(it.style.color).convertLinearToSRGB(), lum = c.r * 0.3 + c.g * 0.59 + c.b * 0.11;
          const tone = Math.round(clamp((0.6 - lum) * 0.4, -0.06, 0.18) * 20) / 20;
          const key = it.style.section ? 'section' : `${it.style.hot ? 'hot' : 'ink'}|${it.style.fine ? 'fine' : tone}`;
          if (!sheets.has(key)) sheets.set(key, { items: [], tone: it.style.fine ? -2 : tone, hot: it.style.hot });
          sheets.get(key).items.push(it);
          if (gr.g < 0 && !it.style.section && !it.style.small) part.instances.forEach((M) => bodies.push({ geo: it.lineGeo, m: M.clone().multiply(it.m), part }));
        }
        for (const [key, s] of sheets) {
          const geo = mergeItems(s.items, 'lineGeo');
          const mat = work.paperMaterial({ uDim: part.dim, uTone: { value: s.tone }, uSpot: { value: s.hot ? 1 : 0 } }, key === 'section' ? 'section' : 'paper');
          garbage.push(geo, mat);
          part.sheets.push(mat);
          for (const holder of gr.holders) {
            const mesh = new THREE.Mesh(geo, mat);
            mesh.castShadow = mesh.receiveShadow = true;
            mesh.userData = { part };
            holder.add(mesh);
            papers.push(mesh);
            part.casters.push(mesh);
          }
        }
      }
    });
    joints = intersectionEdges(bodies, 0.7, 0.98).map(({ a, b, data }) => {
      const dim = { value: 0 }, geo = work.edgeGeometry(data), mat = work.edgeMaterial({ uDim: dim, uSpot: { value: 0 } }, false);
      garbage.push(geo, mat);
      const mesh = new THREE.Mesh(geo, mat);
      mesh.frustumCulled = false;
      mesh.renderOrder = 2;
      mesh.userData = { dim };
      world.add(mesh);
      edgesOn.push(mesh);
      return { a, b, dim };
    });
    refit();
  }

  function refit() {
    const fine = pure() && PAPERS[st.paper].wobble > 0;
    const seen = new Set();
    edgesOn.forEach((m) => {
      if (!seen.has(m.geometry)) work.fit(m.geometry, fine);
      seen.add(m.geometry);
    });
  }

  function buildExtras() {
    const M = new THREE.Vector3(), axes = [];
    cur.parts.forEach((p) => p.instances.forEach((m) => p.kit.axes.forEach(([a, b]) => axes.push([a.clone().applyMatrix4(m), b.clone().applyMatrix4(m)]))));
    const kinds = new Map([['axis', axes.slice(0, 40).map((q) => ({ pts: q, w: 0.8 }))], ['line', []], ['dash', []], ['center', []]]);
    cur.strokes.forEach((s) => {
      let pts = s.pts;
      if (s.smooth && pts.length > 2) pts = new THREE.CatmullRomCurve3(pts, s.closed, 'centripetal').getPoints(pts.length * 10);
      else if (s.closed) pts = [...pts, pts[0]];
      const kind = /dash|hidden/.test(s.kind) ? 'dash' : /cent|axis/.test(s.kind) ? 'center' : 'line';
      kinds.get(kind).push({ pts, w: /bold|thick/.test(s.kind) ? 2 : 1.1, arrow: s.arrow });
    });
    kinds.forEach((lines, kind) => {
      if (!lines.length) return;
      const n = lines.reduce((q, l) => q + l.pts.length + 2, 0), set = new StrokeSet(work, n);
      set.kind = kind;
      set.lines = lines;
      set.u.uDash.value.set(kind === 'dash' ? 4 : 13, 0.6, 0, kind === 'line' ? 0 : kind === 'dash' ? 3 : 2);
      set.paint = (col) => {
        set.begin();
        lines.forEach((l) => {
          let len = 0;
          for (let i = 1; i < l.pts.length; i++) {
            const a = l.pts[i - 1], b = l.pts[i], d = a.distanceTo(b);
            set.add(a.x, a.y, a.z, b.x, b.y, b.z, col, len, len + d, l.w);
            len += d;
          }
          if (l.arrow) {
            const b = l.pts[l.pts.length - 1], t = b.clone().sub(l.pts[l.pts.length - 2]).normalize();
            const s = M.copy(t).cross(Math.abs(t.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0)).normalize();
            for (const k of [-1, 1]) set.add(b.x, b.y, b.z, b.x - t.x * 4 + s.x * 1.6 * k, b.y - t.y * 4 + s.y * 1.6 * k, b.z - t.z * 4 + s.z * 1.6 * k, col, 0, 0, l.w);
          }
        });
        set.end();
      };
      world.add(set.mesh);
      extras.push(set);
    });
  }

  function placeLights() {
    const c = cur.box.getCenter(new THREE.Vector3()), r = Math.max(20, cur.box.getSize(new THREE.Vector3()).length() / 2);
    cur.center = c;
    cur.radius = r;
    const low = Math.min(cur.box.min.y, cur.reach.min.y - 3) - 0.05;
    groundSolid.position.set(c.x, low, c.z);
    groundLine.position.set(c.x, low, c.z);
    grid.position.set(c.x, low - 0.05, c.z);
    groundSolid.scale.setScalar(r * 9);
    groundLine.scale.setScalar(r * 9);
    grid.scale.setScalar(r * 7);
    grid.material.uniforms.uR.value = r * 3;
    const span = Math.max(r, c.y - low) * 1.35;
    sun.target.position.copy(c);
    sun.position.copy(c).addScaledVector(S.uSun.value, span * 2.4);
    rim.target.position.copy(c);
    rim.position.copy(c).add(new THREE.Vector3(1.2, 0.5, -1.4).multiplyScalar(r));
    const cam = sun.shadow.camera;
    Object.assign(cam, { left: -span, right: span, top: span, bottom: -span, near: span * 0.4, far: span * 5 });
    cam.updateProjectionMatrix();
    sun.shadow.normalBias = r * 0.011;
    S.uGap.value = 7 * dpr;
    controls.minDistance = r * 0.25;
    controls.maxDistance = r * 60;
    // ระยะแรเงาพื้นอิงหน่วยโลก แต่ geometry ของพื้นถูกขยาย จึงส่งพิกัดจริงผ่าน scale
    const p = flatPlane.attributes.position, q = r * 9;
    groundLine.scale.setScalar(1);
    p.setXYZ(0, -q / 2, q / 2, 0);
    p.setXYZ(1, q / 2, q / 2, 0);
    p.setXYZ(2, -q / 2, -q / 2, 0);
    p.setXYZ(3, q / 2, -q / 2, 0);
    p.needsUpdate = true;
    flatPlane.computeBoundingSphere();
  }

  // หาจุดชี้ที่มองเห็นจริงจากมุมเปิด โดยเทียบทุกจุดบนผิวกับบัฟเฟอร์ความลึก
  function anchorLabels() {
    world.updateMatrixWorld(true);
    camera.updateMatrixWorld();
    const dw = 640, dh = Math.max(64, Math.round((640 * H) / W)), opaque = solids.filter((m) => m.castShadow);
    const depth = readDepth(opaque, dw, dh), v = new THREE.Vector3();
    const list = cur.labels.map((l) => {
      const part = cur.parts.find((p) => p.id === l.part);
      if (l.at || !part) return { ...l, anchor: l.at || new THREE.Vector3() };
      const pool = [];
      part.nodes.forEach((node) => node.traverse((o) => solids.includes(o) && pool.push(o)));
      const total = pool.reduce((n, o) => n + o.geometry.attributes.position.count, 0), step = Math.max(3, Math.floor(total / 5400) * 3);
      const seen = [], mid = new THREE.Vector3();
      for (const o of pool) {
        const pos = o.geometry.attributes.position;
        for (let i = 0; i + 2 < pos.count; i += step) {
          const w = new THREE.Vector3();
          for (let c = 0; c < 3; c++) w.add(v.fromBufferAttribute(pos, i + c));
          w.multiplyScalar(1 / 3).applyMatrix4(o.matrixWorld);
          v.copy(w).project(camera);
          const x = Math.round((v.x * 0.5 + 0.5) * dw), y = Math.round((v.y * 0.5 + 0.5) * dh);
          if (x < 1 || y < 1 || x >= dw - 1 || y >= dh - 1) continue;
          if (!o.castShadow || v.z * 0.5 + 0.5 <= depth[y * dw + x] + 2e-4) {
            seen.push(w);
            mid.add(w);
          }
        }
      }
      if (!seen.length) return { ...l, anchor: part.box.getCenter(new THREE.Vector3()), buried: true };
      mid.multiplyScalar(1 / seen.length);
      let best = seen[0], d = Infinity;
      for (const w of seen) {
        const q = w.distanceToSquared(mid);
        if (q < d) {
          d = q;
          best = w;
        }
      }
      return { ...l, anchor: best };
    });
    callouts.set(list);
  }

  // ระยะกล้องที่ทำให้กล่องทั้งใบพอดีเฟรม เผื่อคอลัมน์ป้ายสองข้างไว้แล้ว
  function fitView(boxes, dir, tight = 1) {
    const all = boxes.reduce((q, b) => q.union(b), new THREE.Box3()), t = all.getCenter(new THREE.Vector3()), d = dir.clone().normalize();
    const right = new THREE.Vector3(0, 1, 0).cross(d).normalize(), up = d.clone().cross(right);
    const tan = Math.tan((camera.fov * Math.PI) / 360), wide = st.labels && cur.labels.length > 0 && W >= 760;
    // เว้นพื้นที่ให้กรอบหัวแบบมุมขวาล่าง ภาพจะได้ไม่ถูกบัง
    const reserve = pure() && sheet.shown && W >= 760 ? sheet.height() * 0.7 : 0;
    const fx = wide ? clamp((W - 2 * Callouts.column(W) - 72) / W, 0.42, 0.84) : 0.92, fy = pure() ? 0.88 * (1 - reserve / H) : 0.88;
    const pts = [];
    for (const b of boxes) for (let i = 0; i < 8; i++) pts.push(new THREE.Vector3(i & 1 ? b.max.x : b.min.x, i & 2 ? b.max.y : b.min.y, i & 4 ? b.max.z : b.min.z));
    let dist = all.getSize(new THREE.Vector3()).length() * 2 + 1;
    const v = new THREE.Vector3();
    for (let k = 0; k < 6; k++) {
      let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
      for (const p of pts) {
        v.subVectors(p, t);
        const z = Math.max(0.5, dist - v.dot(d)), x = v.dot(right) / z, y = v.dot(up) / z;
        x0 = Math.min(x0, x); x1 = Math.max(x1, x);
        y0 = Math.min(y0, y); y1 = Math.max(y1, y);
      }
      t.addScaledVector(right, ((x0 + x1) / 2) * dist).addScaledVector(up, ((y0 + y1) / 2) * dist);
      dist *= Math.max((x1 - x0) / 2 / (tan * camera.aspect * fx), (y1 - y0) / 2 / (tan * fy));
    }
    t.addScaledVector(up, (-reserve / H) * tan * dist * tight);
    return { target: t, pos: t.clone().addScaledVector(d, dist * tight) };
  }

  function stageView(i) {
    const base = st.parallel ? new THREE.Vector3(1, 0.8165, 1).normalize() : cur.view;
    const whole = cur.parts.map((p) => p.box);
    const part = (k, f) => new THREE.Box3().setFromCenterAndSize(new THREE.Vector3(cur.center.x, lerp(cur.box[k].y, cur.reach[k].y, f), cur.center.z), new THREE.Vector3());
    whole.push(part('min', 0.7), part('max', 0.7));
    const s = cur.stages[i];
    if (!s) return fitView(whole, base);
    const full = fitView(whole, base), reachDist = full.pos.distanceTo(full.target);
    if (s.focus.length) {
      const near = cur.parts.filter((p) => s.focus.includes(p.id)).map((p) => p.box);
      let dir;
      if (s.camPos && s.target) dir = new THREE.Vector3(...s.camPos).sub(new THREE.Vector3(...s.target));
      if (!dir || dir.length() < 1) dir = base.clone().applyAxisAngle(new THREE.Vector3(0, 1, 0), [-0.3, 0.22, -0.12, 0.34][i % 4]);
      const v = fitView(near, dir, 1.16), min = reachDist * 0.42;
      if (v.pos.distanceTo(v.target) < min) v.pos.copy(v.target).addScaledVector(dir.normalize(), min);
      return v;
    }
    if (s.camPos && s.target) {
      const t = new THREE.Vector3(...s.target), o = new THREE.Vector3(...s.camPos).sub(t);
      const len = clamp(o.length() * 1.25 * (Math.tan((FOV * Math.PI) / 360) / Math.tan((camera.fov * Math.PI) / 360)), reachDist * 0.36, reachDist * 1.15);
      return { target: t, pos: t.clone().addScaledVector(o.normalize(), len) };
    }
    return full;
  }

  function goTo(view, instant) {
    if (instant || calm) {
      camera.position.copy(view.pos);
      controls.target.copy(view.target);
      controls.update();
      tween = null;
      moved = 0;
      return;
    }
    const s0 = new THREE.Spherical().setFromVector3(camera.position.clone().sub(controls.target));
    const s1 = new THREE.Spherical().setFromVector3(view.pos.clone().sub(view.target));
    let turn = (s1.theta - s0.theta) % (Math.PI * 2);
    if (turn > Math.PI) turn -= Math.PI * 2;
    if (turn < -Math.PI) turn += Math.PI * 2;
    tween = { t: 0, s0, s1, turn, a: controls.target.clone(), b: view.target.clone() };
  }

  const blend = (a, b, t) => '#' + [1, 3, 5].map((i) => Math.round(lerp(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), t)).toString(16).padStart(2, '0')).join('');
  const theme = () => {
    if (pure()) {
      const P = PAPERS[st.paper];
      return { bg: P.paper, ink: P.ink, soft: blend(P.ink, P.paper, 0.26), line: blend(P.ink, P.paper, 0.46) };
    }
    return { bg: '#0b1019', ink: '#e9eef5', soft: '#a9b7c9', line: '#7f90a6' };
  };

  function backdrop() {
    if (pure()) return { a: PAPERS[st.paper].paper, b: PAPERS[st.paper].paper };
    return { a: cur?.bg || '#1a2536', b: '#090d14' };
  }

  function computeStageFx() {
    stageHidden = new Set(); stageHighlight = new Map(); stageOpacity = new Map(); stageExplodePart = new Map(); stageSpins = new Map();
    const acts = cur?.stages?.[st.stage]?.actions || [];
    for (const a of acts) {
      if (a.action === 'hide') stageHidden.add(a.part);
      else if (a.action === 'show') stageHidden.delete(a.part);
      else if (a.action === 'highlight') stageHighlight.set(a.part, a.color || '#ffb020');
      else if (a.action === 'unhighlight') stageHighlight.delete(a.part);
      else if (a.action === 'opacity') stageOpacity.set(a.part, clamp(a.value, 0.05, 1));
      else if (a.action === 'explode') stageExplodePart.set(a.part, clamp(a.value, 0, 1));
      else if (a.action === 'spin') stageSpins.set(a.part, { axis: a.axis || 'y', speed: a.speed || a.value || 3 });
    }
  }
  const partHidden = (p) => Boolean(p.hidden || stageHidden.has(p.id));
  function effectiveSpins() {
    const m = new Map(stageSpins);
    testSpins.forEach((v, k) => m.set(k, v));
    return m;
  }
  // จัดเมทริกซ์โหนดใหม่จาก: การหมุนทดสอบ/คำสั่งผู้กำกับ (รอบจุดหมุนของชิ้น) + ระเบิดชิ้นส่วน
  function refreshNodes() {
    if (!cur) return;
    const spins = effectiveSpins();
    const globalExplode = Math.max(clamp(st.explode || 0, 0, 1), blueprintExplode);
    cur.parts.forEach((p) => {
      if (!p.nodes) return;
      const amt = Math.max(globalExplode, stageExplodePart.get(p.id) || 0);
      const sp = spins.get(p.id);
      p.nodes.forEach((node, idx) => {
        node.visible = !partHidden(p);
        const base = p.instances?.[idx] || p.instances?.[0];
        if (!base) return;
        let m = base.clone();
        if (sp && sp.speed) {
          const pv = p.pivotWorld || p.pos || [0, 0, 0];
          const axisVec = sp.axis === 'x' ? new THREE.Vector3(1, 0, 0) : sp.axis === 'z' ? new THREE.Vector3(0, 0, 1) : new THREE.Vector3(0, 1, 0);
          const rot = new THREE.Matrix4().makeRotationAxis(axisVec, sp.speed * time);
          const toP = new THREE.Matrix4().makeTranslation(pv[0], pv[1], pv[2]);
          const fromP = new THREE.Matrix4().makeTranslation(-pv[0], -pv[1], -pv[2]);
          m = toP.multiply(rot).multiply(fromP).multiply(m);
        }
        if (amt > 0 && p.explodeDir && p.explodeDist) {
          const off = new THREE.Matrix4().makeTranslation(p.explodeDir[0] * p.explodeDist * amt, p.explodeDir[1] * p.explodeDist * amt, p.explodeDir[2] * p.explodeDist * amt);
          m = off.multiply(m);
        }
        node.matrix.copy(m);
        node.matrixWorldNeedsUpdate = true;
      });
      applyOpacity(p);
    });
    dirty = true;
  }

  // ชิ้นที่ไม่อยู่ในขั้นตอนปัจจุบันจะโปร่งจริง ไม่บังชิ้นที่กำลังอธิบาย
  function applyOpacity(p) {
    if (p.nodes) p.nodes.forEach((n) => { n.visible = !partHidden(p); });
    const stageOp = stageOpacity.get(p.id);
    p.mats.forEach((m) => {
      const u = m.userData, see = st.xray && !u.glow && u.opacity > 0.3;
      const own = stageOp !== undefined ? Math.min(u.opacity, stageOp) : u.opacity;
      m.opacity = p.ghosted ? Math.min(0.1, own) : see ? 0.2 : own;
      m.depthWrite = p.ghosted || see || (stageOp !== undefined && stageOp < 0.6) ? false : own > 0.6;
      const clear = Boolean(p.ghosted || see || u.transparent || (stageOp !== undefined && stageOp < 0.995));
      if (m.transparent !== clear) {
        m.transparent = clear;
        m.needsUpdate = true;
      }
    });
    (p.sheets || []).forEach((m) => { m.colorWrite = m.depthWrite = !p.ghosted; });
    p.casters.forEach((o) => { o.castShadow = !p.ghosted; });
  }

  function applyLook() {
    const P = PAPERS[st.paper] || PAPERS.ink, line = pure(), t = theme(), b = backdrop();
    root.style.background = line ? P.paper : `radial-gradient(circle at 50% 38%, ${b.a} 0%, ${b.b} 78%)`;
    for (const [k, v] of Object.entries(t)) root.style.setProperty('--ld-' + k, v);
    S.uInk.value.set(line ? P.ink : '#05070b');
    S.uPaper.value.set(line ? P.paper : '#1a2230');
    S.uShadeInk.value.set(line ? P.shade || P.ink : '#05070b');
    S.uHot.value.set(P.hot);
    S.uSpotOn.value = line && st.spot ? 1 : 0;
    S.uInvert.value = P.invert;
    S.uWobble.value = line ? P.wobble : 0;
    S.uGrain.value = line ? P.grain : 0;
    S.uOver.value = line ? P.over : 0;
    S.uInkA.value = line ? 1 : 0.72;
    const w = st.weight * (line ? 1 : 0.8);
    S.uWidth.value.set(2.3 * w, 1.05 * w, 0.85 * w);
    S.uHatchW.value = dpr * lerp(0.8, 1.15, clamp(st.weight - 0.5, 0, 1)) * (P.tone ? 0.82 : 1);
    solids.forEach((m) => { m.visible = !line; });
    papers.forEach((m) => { m.visible = line; });
    edgesOn.forEach((m) => { m.visible = st.mode !== 'solid'; });
    ghosts.forEach((m) => { m.visible = line && st.xray; });
    trims.forEach((m) => { m.visible = st.mode === 'solid'; });
    groundSolid.visible = grid.visible = !line;
    groundLine.visible = line;
    cur?.parts.forEach(applyOpacity);
    streams.forEach((s) => s.recolor(P, st.spot, line));
    const ink = new THREE.Color(line ? P.ink : '#b9c8da');
    const pale = ink.clone().lerp(new THREE.Color(line ? P.paper : '#101722'), line ? 0.4 : 0.35);
    extras.forEach((s) => {
      s.mesh.visible = line || s.kind !== 'axis';
      s.u.uScale.value = st.weight;
      s.paint(s.kind === 'line' ? ink : pale);
    });
    callouts.el.style.display = st.labels ? '' : 'none';
    writeSheet();
    refit();
    dirty = true;
  }

  function writeSheet() {
    if (!cur) return sheet.show(false, true);
    const s = cur.stages[st.stage];
    sheet.set([['', cur.title], ['ผู้เขียนแบบ', st.author || 'ตัวอย่างในระบบ'], ['ชิ้นส่วน', String(cur.stats.parts)], ['มุมมอง', s ? `ขั้นที่ ${st.stage + 1}` : 'ภาพรวม']]);
    sheet.show(pure(), W < 760);
  }

  function resize() {
    const w = Math.max(1, host.clientWidth), h = Math.max(1, host.clientHeight);
    if (w === W && h === H) return;
    const first = W === 1;
    W = w;
    H = h;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H);
    camera.aspect = W / H;
    camera.updateProjectionMatrix();
    sizeUniforms(dpr);
    if (cur) {
      sheet.show(pure(), W < 760);
      if (first || moved === 0) goTo(stageView(st.stage), true);
    }
    dirty = true;
  }

  function sizeUniforms(ratio) {
    S.uRes.value.set(W * ratio, H * ratio);
    S.uDpr.value = ratio;
    S.uGap.value = 7 * ratio;
    S.uHatchW.value = ratio * lerp(0.8, 1.15, clamp(st.weight - 0.5, 0, 1));
  }

  function updateCamera() {
    const dist = camera.position.distanceTo(controls.target), r = cur?.radius || 100, tan = Math.tan((camera.fov * Math.PI) / 360);
    camera.near = Math.max(0.8, dist - r * 5);
    camera.far = dist + r * 9;
    camera.updateProjectionMatrix();
    S.uBias.value = (0.0011 + (S.uWidth.value.x * 1.1 * tan) / H) * (camera.fov < 10 ? 0.3 : 1);
    S.uUnit.value = H / (2 * tan * dist);
  }

  function tick(dt) {
    if (tween) {
      tween.t = Math.min(1, tween.t + dt * 1.35);
      const e = 1 - Math.pow(1 - tween.t, 3), s = new THREE.Spherical(
        lerp(tween.s0.radius, tween.s1.radius, e), lerp(tween.s0.phi, tween.s1.phi, e), tween.s0.theta + tween.turn * e
      );
      controls.target.lerpVectors(tween.a, tween.b, e);
      camera.position.setFromSpherical(s).add(controls.target);
      camera.lookAt(controls.target);
      if (tween.t >= 1) {
        tween = null;
        dirty = true;
      }
    } else controls.update();
    if (clock !== null) time = clock;
    else if (st.playing) time += dt * st.speed;
    for (const m of movers) {
      if (m.update) m.update(m.obj, time);
      else m.obj.rotation[m.axis] = (m.phase || 0) + m.speed * time;
    }
    if (testSpins.size || stageSpins.size || explodeDirty) {
      refreshNodes();
      explodeDirty = false;
    }
    for (const m of pulses) m.emissiveIntensity = m.userData.glow * (0.85 + Math.sin(time * 3.4) * 0.3);
    if (reveal < 1.15) reveal = Math.min(1.15, reveal + dt / 2.7);
    const drawn = pure() ? reveal : 1.15;
    S.uReveal.value = drawn < 1.1 ? 1.06 * (drawn < 0.5 ? 2 * drawn * drawn : 1 - Math.pow(-2 * drawn + 2, 2) / 2) + (drawn > 1 ? 0.1 : 0) : 1.2;
    S.uHatch.value = st.hatch ? smoothstep(0.66, 1.06, drawn) * (PAPERS[st.paper].tone || 1) : 0;
    S.uBoil.value = !calm && clock === null && st.playing && pure() && PAPERS[st.paper].wobble ? Math.floor(performance.now() / 260) % 4 * 9.7 : 0;
    const focus = picked || cur?.stages[st.stage]?.focus || [];
    joints.forEach((q) => { q.dim.value = Math.max(q.a.dim.value, q.b.dim.value); });
    cur?.parts.forEach((p) => {
      const goal = focus.length && !focus.includes(p.id) ? 1 : 0;
      if (Math.abs(p.dim.value - goal) < 0.004) {
        if (p.dim.value === goal) return;
        p.dim.value = goal;
      } else p.dim.value = lerp(p.dim.value, goal, 1 - Math.exp(-dt * 7));
      if (Boolean(p.ghosted) !== p.dim.value > 0.5) {
        p.ghosted = p.dim.value > 0.5;
        applyOpacity(p);
      }
      const back = new THREE.Color(cur.bg || '#141d2b').multiplyScalar(0.6);
      const hl = stageHighlight.get(p.id) || p.highlight;
      p.mats.forEach((m) => {
        m.color.copy(m.userData.color).lerp(back, p.dim.value * 0.78);
        if (hl) m.color.lerp(new THREE.Color(hl), 0.55);
        m.envMapIntensity = m.userData.env * (1 - p.dim.value * 0.72);
      });
    });
    updateCamera();
    camera.updateMatrixWorld();
    const fade = pure() ? smoothstep(0.72, 1.08, drawn) : 1;
    streams.forEach((s) => {
      s.active = lerp(s.active, s.near(focus) ? 1 : 0, 1 - Math.exp(-dt * 7));
      s.update(time, camera, pure(), st.weight, fade);
    });
    extras.forEach((s) => { s.u.uAlpha.value = fade; });
    const still = !tween && performance.now() - moved > 260;
    if (st.labels) {
      callouts.layout(camera, W, H, {
        assign: still && dirty, bottom: Math.max(24, sheet.height() + 16), dt, fade,
        dimOf: (q) => focus.length > 0 && q.part && !focus.includes(q.part)
      });
      if (still) dirty = false;
    }
  }

  function render() {
    renderer.render(scene, camera);
  }

  function loop(now) {
    if (dead) return;
    raf = requestAnimationFrame(loop);
    const dt = Math.min(0.1, Math.max(0, (now - last) / 1000));
    last = now;
    if (!cur || frozen) return;
    tick(dt);
    render();
  }

  controls.addEventListener('start', () => { tween = null; moved = performance.now(); });
  controls.addEventListener('change', () => {
    if (tween) return;
    if (moved) moved = performance.now();
    dirty = true;
  });
  // แตะเลือกชิ้นส่วน: นับเป็นการแตะเมื่อนิ้วหรือเมาส์แทบไม่ขยับ
  const press = new THREE.Vector2(), ray = new THREE.Raycaster();
  const canvas = renderer.domElement;
  canvas.addEventListener('pointerdown', (e) => press.set(e.clientX, e.clientY));
  canvas.addEventListener('pointerup', (e) => {
    if (!picked || !cur || Math.hypot(e.clientX - press.x, e.clientY - press.y) > 6) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(new THREE.Vector2(((e.clientX - r.left) / r.width) * 2 - 1, 1 - ((e.clientY - r.top) / r.height) * 2), camera);
    const hits = ray.intersectObjects(solids, false), hit = hits.find((q) => q.object.castShadow) || hits[0];
    if (hit) st.onPick?.(hit.object.userData.part.id);
  });

  const watch = new ResizeObserver(resize);
  watch.observe(host);
  const remeasure = () => { callouts.col = 0; dirty = true; };
  document.fonts?.addEventListener?.('loadingdone', remeasure);

  // ---- ส่งออกภาพ ----
  function overlayShapes() {
    return { labels: st.labels ? callouts.snapshot() : [], sheet: sheet.snapshot(root), t: theme() };
  }

  function drawOverlay(ctx) {
    const { labels, sheet: sh, t } = overlayShapes(), font = getComputedStyle(root).fontFamily;
    ctx.lineWidth = 1;
    const write = (s, x, y, size, bold, color, align) => {
      ctx.font = `${bold ? 600 : 400} ${size}px ${font}`;
      ctx.textAlign = align || 'left';
      ctx.fillStyle = color;
      ctx.fillText(s, x, y);
    };
    labels.forEach((q) => {
      ctx.globalAlpha = q.k;
      ctx.strokeStyle = t.line;
      if (q.num) {
        ctx.beginPath();
        ctx.arc(q.x, q.y, 11, 0, 7);
        ctx.fillStyle = t.bg;
        ctx.fill();
        ctx.strokeStyle = t.ink;
        ctx.stroke();
        write(String(q.num), q.x, q.y + 4, 12, true, t.ink, 'center');
        return;
      }
      ctx.stroke(new Path2D(q.d));
      ctx.beginPath();
      ctx.arc(q.ax, q.ay, 2.6, 0, 7);
      ctx.fillStyle = t.ink;
      ctx.fill();
      let y = q.y + 13;
      q.title.forEach((s) => { write(s, q.x, y, 13, true, t.ink, q.left ? 'right' : 'left'); y += 18; });
      y -= 1;
      q.sub.forEach((s) => { write(s, q.x, y, 12, false, t.soft, q.left ? 'right' : 'left'); y += 17; });
    });
    ctx.globalAlpha = 1;
    ctx.strokeStyle = t.line;
    sh.boxes.forEach((b) => {
      if (b.fill) {
        ctx.fillStyle = t.bg;
        ctx.fillRect(b.x, b.y, b.w, b.h);
      }
      ctx.strokeRect(b.x, b.y, b.w, b.h);
    });
    sh.texts.forEach((q) => write(q.s, q.x, q.y, q.size, q.bold, q.soft ? t.soft : t.ink));
  }

  // hold = คงขนาดเรนเดอร์ที่ความละเอียด export ไว้ ไม่สลับกลับทุกเฟรม (ใช้ตอนอัดวิดีโอทีละเฟรม)
  function snapshot(scale = 1, hold = false) {
    if (!cur) return null;
    const key = `${W}x${H}@${scale}`;
    if (snapRatio !== key) {
      renderer.setPixelRatio(scale);
      renderer.setSize(W, H, false);
      sizeUniforms(scale);
      snapRatio = key;
    }
    render();
    // ใช้ผืนผ้าใบเดิมซ้ำเมื่อขนาดเท่าเดิม: export ทีละเฟรมไม่ต้องจัดสรรหน่วยความจำใหม่ทุกครั้ง
    if (!snapCv || snapKey !== key) {
      snapCv = document.createElement('canvas');
      snapCv.width = Math.max(1, Math.round(W * scale));
      snapCv.height = Math.max(1, Math.round(H * scale));
      snapKey = key;
    }
    const ctx = snapCv.getContext('2d'), b = backdrop();
    ctx.setTransform(1, 0, 0, 1, 0, 0);
    ctx.clearRect(0, 0, snapCv.width, snapCv.height);
    ctx.scale(scale, scale);
    const g = ctx.createRadialGradient(W / 2, H * 0.38, 0, W / 2, H * 0.38, Math.hypot(W, H) * 0.62);
    g.addColorStop(0, b.a);
    g.addColorStop(1, b.b);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, W, H);
    ctx.drawImage(renderer.domElement, 0, 0, W, H);
    drawOverlay(ctx);
    if (hold) {
      snapHeld = true;
      return snapCv;
    }
    restoreRenderSize();
    return snapCv;
  }

  function restoreRenderSize() {
    snapHeld = false;
    snapRatio = '';
    renderer.setPixelRatio(dpr);
    renderer.setSize(W, H);
    sizeUniforms(dpr);
    render();
  }

  function toPNG(scale = 2) {
    const cv = snapshot(scale);
    return cv ? new Promise((done) => cv.toBlob(done, 'image/png')) : Promise.resolve(null);
  }

  function probe(material, dw, dh, only) {
    const rt = new THREE.WebGLRenderTarget(dw, dh), show = [...solids, ...trims, ...papers, groundSolid, grid, groundLine, ...edgesOn, ...ghosts, ...streams.flatMap((s) => s.objects()), ...extras.map((s) => s.mesh)];
    const was = show.map((o) => o.visible);
    show.forEach((o) => { o.visible = only.includes(o); });
    const clearC = renderer.getClearColor(new THREE.Color()), clearA = renderer.getClearAlpha();
    renderer.setClearColor(material ? '#ffffff' : '#000000', 1);
    scene.overrideMaterial = material;
    renderer.setRenderTarget(rt);
    renderer.clear();
    renderer.render(scene, camera);
    const px = new Uint8Array(dw * dh * 4);
    renderer.readRenderTargetPixels(rt, 0, 0, dw, dh, px);
    renderer.setRenderTarget(null);
    renderer.setClearColor(clearC, clearA);
    scene.overrideMaterial = null;
    show.forEach((o, i) => { o.visible = was[i]; });
    rt.dispose();
    return px;
  }

  function readDepth(only, dw, dh) {
    const mat = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
    const raw = probe(mat, dw, dh, only), depth = new Float32Array(dw * dh), k = 1 / 256;
    mat.dispose();
    for (let i = 0; i < depth.length; i++) depth[i] = (raw[i * 4] / 16777216 + raw[i * 4 + 1] / 65536 + raw[i * 4 + 2] / 256 + raw[i * 4 + 3]) * k;
    return depth;
  }

  function toSVG() {
    if (!cur) return '';
    const back = st.mode, seen = reveal;
    if (!pure()) {
      ensureLinework();
      st.mode = 'line';
      applyLook();
    }
    reveal = 1.15;
    tick(0);
    const q = Math.min(2, 2000 / Math.max(W, H)), dw = Math.round(W * q), dh = Math.round(H * q), P = PAPERS[st.paper];
    const depth = readDepth(papers.filter((m) => !m.userData.part.ghosted), dw, dh);
    const tr = new VectorTracer({ camera, width: W, height: H, depth, dw, dh, bias: S.uBias.value });
    if (st.hatch) {
      S.uProbe.value = 1;
      const tone = probe(null, dw, dh, [...papers.filter((m) => !m.userData.part.ghosted), groundLine]);
      S.uProbe.value = 0;
      const shade = new Float32Array(dw * dh);
      for (let i = 0; i < shade.length; i++) shade[i] = tone[i * 4] / 255;
      tr.hatch(shade, 5.5, P.invert > 0, 1);
    }
    edgesOn.forEach((m) => {
      const { hot, part, phantom, dim } = m.userData;
      tr.edges(m, { cls: (part ? part.dim : dim).value > 0.5 ? '@dim' : hot && st.spot ? '@hot' : '', hidden: st.xray, phantom });
    });
    streams.forEach((s) => {
      if (s.active < 0.5) return;
      if (s.guide) tr.strokes(s.guide, 'flow', 0);
      tr.strokes(s.heads, 'head', s.heads.u.uLift.value);
    });
    extras.forEach((s) => tr.strokes(s, 'axis', 0));

    const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    const w = st.weight, dim = '#' + new THREE.Color(P.ink).lerp(new THREE.Color(P.paper), 0.68).getHexString();
    const width = { outline: 2.3 * w, inner: 1.05 * w, fine: 0.7 * w, hidden: 0.7 * w, phantom: 0.75 * w, hatch1: 0.55, hatch2: 0.95, flow: 1.25 * w, head: 1.7 * w, axis: 0.8 * w };
    const order = ['hatch1', 'hatch2', 'hidden', 'phantom', 'axis', 'fine', 'inner', 'outline', 'flow', 'head'];
    const rank = (c) => order.indexOf(c.split(/[@|]/)[0]);
    const body = [...tr.groups.keys()].sort((a, b) => rank(a) - rank(b)).map((cls) => {
      const [name, tag] = cls.split(/[@|]/), color = tag === 'hot' ? P.hot : tag === 'dim' ? dim : tag || (name.startsWith('hatch') && P.shade) || P.ink;
      const extra = name === 'hidden' ? ' stroke-dasharray="4 3" stroke-opacity=".8"' : name === 'phantom' ? ' stroke-dasharray="17 3 2 3 2 3" stroke-opacity=".75"' : name.startsWith('hatch') ? ` stroke-opacity="${P.tone ? 0.45 : 0.8}"` : '';
      return `<path id="${esc(cls.replace(/[@|#]/g, '-'))}" d="${tr.path(cls)}" stroke="${color}" stroke-width="${(width[name] * (tag === 'dim' ? 0.7 : 1)).toFixed(2)}"${extra}/>`;
    });
    const { labels, sheet: sh, t } = overlayShapes(), put = (s, x, y, size, bold, color, end) =>
      `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${size}"${bold ? ' font-weight="600"' : ''} fill="${color}"${end ? ` text-anchor="${end}"` : ''}>${esc(s)}</text>`;
    const over = labels.map((l) => {
      if (l.num) return `<circle cx="${l.x.toFixed(1)}" cy="${l.y.toFixed(1)}" r="11" fill="${t.bg}" stroke="${t.ink}"/>${put(l.num, l.x, l.y + 4, 12, true, t.ink, 'middle')}`;
      let y = l.y + 13;
      const end = l.left ? 'end' : '';
      const rows = l.title.map((s) => { const r = put(s, l.x, y, 13, true, t.ink, end); y += 18; return r; });
      y -= 1;
      l.sub.forEach((s) => { rows.push(put(s, l.x, y, 12, false, t.soft, end)); y += 17; });
      return `<g opacity="${l.k.toFixed(2)}"><path d="${l.d}" fill="none" stroke="${t.line}"/><circle cx="${l.ax.toFixed(1)}" cy="${l.ay.toFixed(1)}" r="2.6" fill="${t.ink}"/>${rows.join('')}</g>`;
    });
    const block = sh.boxes.map((b) => `<rect x="${b.x.toFixed(1)}" y="${b.y.toFixed(1)}" width="${b.w.toFixed(1)}" height="${b.h.toFixed(1)}" fill="${b.fill ? t.bg : 'none'}" stroke="${t.line}"/>`)
      .concat(sh.texts.map((q2) => put(q2.s, q2.x, q2.y, q2.size, q2.bold, q2.soft ? t.soft : t.ink)));
    const out = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}" width="${W}" height="${H}" font-family="'IBM Plex Sans Thai','Noto Sans Thai',sans-serif">
<title>${esc(cur.title)}</title>
<style>@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600&amp;display=swap');</style>
<rect width="100%" height="100%" fill="${P.paper}"/>
<g id="drawing" fill="none" stroke-linecap="round" stroke-linejoin="round">
${body.join('\n')}
</g>
<g id="callouts">${over.join('\n')}</g>
<g id="title-block">${block.join('')}</g>
</svg>`;
    if (back !== 'line') {
      st.mode = back;
      applyLook();
    }
    reveal = seen;
    return out;
  }

  const api = {
    load(raw, opt = {}) {
      clear();
      const next = prepareBlueprint(raw, DEFAULT_VIEW);
      if (!next.parts.length && !next.flows.length && !next.strokes.length) {
        render();
        root.style.visibility = 'hidden';
        return next;
      }
      root.style.visibility = '';
      cur = next;
      blueprintExplode = clamp(next.explode || 0, 0, 1);
      if (opt.author !== undefined) st.author = opt.author;
      st.stage = -1;
      computeStageFx();
      explodeDirty = true;
      cur.parts.forEach(buildSolid);
      cur.flows.forEach((f) => {
        const s = new FlowStream(f, work);
        s.near = (focus) => !focus.length || f.path.pts.some((q, i) => i % 3 === 0 && cur.parts.some((p) => focus.includes(p.id) && p.box.distanceToPoint(q) < 3));
        s.objects().forEach((o) => world.add(o));
        streams.push(s);
      });
      buildExtras();
      placeLights();
      if (st.mode !== 'solid') ensureLinework();
      const home = { pos: camera.position.clone(), target: controls.target.clone() };
      writeSheet();
      goTo(stageView(-1), true);
      updateCamera();
      anchorLabels();
      // refit = คงทิศที่ผู้ใช้หมุนไว้ แต่ขยับระยะให้เห็นชิ้นงานครบ (ชิ้นงานอาจโตขึ้นหลังแก้)
      if (opt.refit) goTo(fitView(cur.parts.map((p) => p.box), home.pos.sub(home.target)), true);
      else if (opt.keepView) goTo(home, true);
      moved = 0;
      applyLook();
      if (!opt.keepTime) time = 0;
      api.redraw();
      return next;
    },
    set(patch) {
      const before = { ...st };
      Object.assign(st, patch);
      if (patch.explode !== undefined) explodeDirty = true;
      if (st.mode !== 'solid') ensureLinework();
      if (patch.parallel !== undefined && patch.parallel !== before.parallel) {
        const f0 = Math.tan((camera.fov * Math.PI) / 360);
        camera.fov = st.parallel ? FLAT : FOV;
        const k = f0 / Math.tan((camera.fov * Math.PI) / 360);
        camera.position.sub(controls.target).multiplyScalar(k).add(controls.target);
        if (cur) {
          updateCamera();
          goTo(stageView(st.stage), true);
        }
      }
      applyLook();
      if (patch.mode && patch.mode !== before.mode && pure()) api.redraw();
    },
    // immediate = ตัดสลับขั้นตอนทันทีโดยไม่ขยับกล้อง (ผู้กำกับภายนอกคุมกล้องเองผ่าน setCamera)
    setStage(i, immediate = false) {
      if (!cur) return;
      st.stage = i;
      moved = 0;
      computeStageFx();
      explodeDirty = true;
      refreshNodes();
      writeSheet();
      if (immediate) {
        tween = null;
        dirty = true;
        return;
      }
      goTo(stageView(i));
      dirty = true;
    },
    /** ทดสอบหมุนชิ้นเดียวรอบจุดหมุนของตัวเอง (Workshop) — ใช้เวลา time/clock เดียวกับเอนจิน จึงหยุด/กรอได้ตรงกัน */
    setTestSpin(partId, spec) {
      if (spec && Number(spec.speed)) testSpins.set(partId, { axis: spec.axis || 'y', speed: Number(spec.speed) });
      else testSpins.delete(partId);
      explodeDirty = true;
      refreshNodes();
    },
    // ตรึงนาฬิกาของเอนจินไว้ที่เวลาไทม์ไลน์: ชิ้นส่วนที่หมุนได้จะอยู่นิ่งตามเวลาที่กำหนด
    // ทำให้ scrubbing และการอัดวิดีโอทีละเฟรมได้ภาพตรงกันเป๊ะ
    setClock(seconds) {
      clock = seconds === null || seconds === undefined ? null : Number(seconds);
      if (clock !== null) time = clock;
    },
    // ตั้งกล้องจากภายนอก (ผู้กำกับเส้นทางกล้อง) พร้อมยกเลิก tween เดิม
    setCamera(pos, target) {
      if (!cur || !pos || !target) return;
      tween = null;
      camera.position.set(pos[0], pos[1], pos[2]);
      controls.target.set(target[0], target[1], target[2]);
      camera.lookAt(controls.target);
    },
    // กรอบภาพมาตรฐานของขั้นตอน ใช้เป็นจุดตั้งต้นให้เส้นทางกล้องของคลิป
    viewForStage(i = -1) {
      if (!cur) return null;
      const v = stageView(i);
      return { pos: [v.pos.x, v.pos.y, v.pos.z], target: [v.target.x, v.target.y, v.target.z] };
    },
    // ความสูงของกรอบชื่อแบบ (px) — Renderer ใช้จัดที่ว่างให้คำบรรยายไม่ทับกรอบชื่อ
    sheetHeight() {
      return sheet.height();
    },
    // ระงับการเดินเวลาภายใน (ยังวาดจอตามปกติ) เพื่อให้ Renderer เดินเฟรมเองทีละเฟรม
    freeze(on = true) {
      frozen = Boolean(on);
      last = performance.now();
      if (!frozen && snapHeld) restoreRenderSize();
    },
    step(dt) {
      if (!cur || !(dt > 0)) return;
      tick(dt);
    },
    resetCamera() {
      if (!cur) return;
      moved = 0;
      goTo(stageView(st.stage));
    },
    redraw() {
      reveal = calm || !pure() ? 1.15 : 0;
    },
    finishDrawing() {
      reveal = 1.15;
    },
    // null = ปิดโหมดเลือก, [] = เปิดแต่ยังไม่เลือก
    pick(ids) {
      picked = ids;
      canvas.style.cursor = ids ? 'pointer' : '';
    },
    retitle(name) {
      if (!cur) return;
      cur.title = name;
      writeSheet();
    },
    // ถ่ายภาพชิ้นงานจากหลายมุมลงผืนเดียว ใช้ทำภาพย่อและให้ AI ตรวจรูปทรงด้วยตา
    capture({ size = 360, aspect = 1, angles = [[38, 20]], mode = 'mixed', paper = 'ink' } = {}) {
      if (!cur) return null;
      const was = { ...st }, seen = reveal, hold = picked, w0 = W, h0 = H, tw = tween;
      const cam = { pos: camera.position.clone(), target: controls.target.clone(), fov: camera.fov };
      const dims = cur.parts.map((p) => [p, p.dim.value, p.ghosted]);
      dims.forEach(([p]) => { p.dim.value = 0; p.ghosted = false; });
      picked = null;
      tween = null;
      Object.assign(st, { mode, paper, labels: false, xray: false });
      if (mode !== 'solid') ensureLinework();
      applyLook();
      W = size;
      H = Math.round(size / aspect);
      renderer.setPixelRatio(1);
      renderer.setSize(W, H, false);
      sizeUniforms(1);
      camera.fov = FOV;
      camera.aspect = aspect;
      grid.visible = groundSolid.visible = groundLine.visible = false;
      extras.forEach((s) => { s.mesh.visible = false; });
      S.uReveal.value = 1.2;
      S.uHatch.value = 1;
      const out = document.createElement('canvas'), ctx = out.getContext('2d'), rad = Math.PI / 180;
      out.width = W * angles.length;
      out.height = H;
      ctx.fillStyle = mode === 'line' ? PAPERS[paper].paper : '#dfe3e8';
      ctx.fillRect(0, 0, out.width, out.height);
      angles.forEach(([yaw, pitch], i) => {
        const dir = new THREE.Vector3(Math.sin(yaw * rad) * Math.cos(pitch * rad), Math.sin(pitch * rad), Math.cos(yaw * rad) * Math.cos(pitch * rad));
        const v = fitView(cur.parts.map((p) => p.box), dir);
        camera.position.copy(v.pos);
        controls.target.copy(v.target);
        camera.lookAt(v.target);
        updateCamera();
        camera.updateMatrixWorld();
        render();
        ctx.drawImage(renderer.domElement, i * W, 0);
      });
      dims.forEach(([p, d, g]) => { p.dim.value = d; p.ghosted = g; });
      Object.assign(st, was);
      picked = hold;
      tween = tw;
      reveal = seen;
      W = w0;
      H = h0;
      renderer.setPixelRatio(dpr);
      renderer.setSize(W, H);
      sizeUniforms(dpr);
      camera.fov = cam.fov;
      camera.aspect = W / H;
      camera.position.copy(cam.pos);
      controls.target.copy(cam.target);
      camera.lookAt(cam.target);
      applyLook();
      tick(0);
      render();
      return out;
    },
    stats: () => ({ ...cur?.stats, edges: edgesOn.reduce((s, m) => s + m.geometry.instanceCount, 0), calls: renderer.info.render.calls, tris: renderer.info.render.triangles }),
    snapshot,
    toPNG,
    toSVG,
    dispose() {
      dead = true;
      cancelAnimationFrame(raf);
      watch.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', remeasure);
      clear();
      controls.dispose();
      callouts.dispose();
      sheet.dispose();
      scene.environment?.dispose();
      renderer.dispose();
      root.remove();
    }
  };
  resize();
  raf = requestAnimationFrame(loop);
  return api;
}
