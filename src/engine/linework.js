// เอนจินลายเส้น: เส้นเวกเตอร์จริงบน GPU
// - เส้นขอบนอก (เห็นผิวด้านเดียว) หนา / สันใน (เห็นผิวทั้งสองด้าน) บาง ตามหลักภาพเทคนิค
// - ผิวโค้งหาเส้นขอบใหม่ทุกเฟรมตามมุมกล้อง / รอยตัดระหว่างชิ้นคำนวณจากสามเหลี่ยมจริง
import * as THREE from 'three';
import { clamp } from './shapes.js';

export const EDGE_STRIDE = 18; // a b n0 n1 (12) kind len0 len1 u0 u1 weight

const edgeCache = new WeakMap();

function weldVertices(pos) {
  const n = pos.count, cap = 1 << Math.ceil(Math.log2(n * 2 + 16)), mask = cap - 1;
  const table = new Int32Array(cap).fill(-1), ids = new Int32Array(n);
  const qx = new Int32Array(n), qy = new Int32Array(n), qz = new Int32Array(n), first = [];
  for (let i = 0; i < n; i++) {
    const x = Math.round(pos.getX(i) * 260), y = Math.round(pos.getY(i) * 260), z = Math.round(pos.getZ(i) * 260);
    let h = (Math.imul(x, 73856093) ^ Math.imul(y, 19349663) ^ Math.imul(z, 83492791)) & mask;
    for (;;) {
      const t = table[h];
      if (t < 0) {
        const id = first.length;
        table[h] = id;
        ids[i] = id;
        qx[id] = x; qy[id] = y; qz[id] = z;
        first.push(i);
        break;
      }
      if (qx[t] === x && qy[t] === y && qz[t] === z) {
        ids[i] = t;
        break;
      }
      h = (h + 1) & mask;
    }
  }
  return { ids, first };
}

// ดึงเส้นจากผิว: 0 = สันคม, 1 = ผิวโค้ง (วาดเฉพาะตอนเป็นขอบ), 2 = ขอบเปิด (วาดเสมอ)
export function extractEdges(geo, angle = 27) {
  const hit = edgeCache.get(geo);
  if (hit) return hit;
  const pos = geo.attributes.position, { ids, first } = weldVertices(pos), V = first.length;
  const edges = new Map(), normals = [];
  const A = new THREE.Vector3(), B = new THREE.Vector3(), C = new THREE.Vector3();
  for (let t = 0; t < pos.count; t += 3) {
    const a = ids[t], b = ids[t + 1], c = ids[t + 2];
    if (a === b || b === c || a === c) continue;
    A.fromBufferAttribute(pos, t);
    B.fromBufferAttribute(pos, t + 1).sub(A);
    C.fromBufferAttribute(pos, t + 2).sub(A);
    const n = B.cross(C).clone();
    if (n.lengthSq() < 1e-14) continue;
    const id = normals.push(n.normalize()) - 1;
    for (const [p, q] of [[a, b], [b, c], [c, a]]) {
      const key = p < q ? p * V + q : q * V + p, e = edges.get(key);
      if (!e) edges.set(key, { p, q, n0: id, n1: -1, count: 1 });
      else {
        if (e.count === 1) e.n1 = id;
        e.count++;
      }
    }
  }
  const limit = Math.cos((angle * Math.PI) / 180), feature = [], smooth = [];
  for (const e of edges.values()) {
    if (e.count === 1) {
      e.kind = 2;
      feature.push(e);
      continue;
    }
    const d = normals[e.n0].dot(normals[e.n1]);
    if (d > 0.99985) continue;
    e.kind = d < limit || e.count > 2 ? 0 : 1;
    (e.kind === 1 ? smooth : feature).push(e);
  }
  // ร้อยสันที่ต่อกันเป็นเส้นปากกาเส้นเดียว เพื่อให้ลากต่อเนื่องและทำเส้นประได้
  const at = new Map();
  feature.forEach((e, i) => {
    for (const v of [e.p, e.q]) {
      if (!at.has(v)) at.set(v, []);
      at.get(v).push(i);
    }
  });
  const usedEdge = new Uint8Array(feature.length), chains = [];
  const walk = (i, from) => {
    const chain = [];
    let v = from;
    for (;;) {
      usedEdge[i] = 1;
      const e = feature[i], next = e.p === v ? e.q : e.p;
      chain.push([e, v, next]);
      const around = at.get(next);
      if (around.length !== 2) break;
      const j = around[0] === i ? around[1] : around[0];
      if (usedEdge[j]) break;
      i = j;
      v = next;
    }
    chains.push(chain);
  };
  feature.forEach((e, i) => {
    for (const v of [e.p, e.q]) if (!usedEdge[i] && at.get(v).length !== 2) walk(i, v);
  });
  feature.forEach((e, i) => { if (!usedEdge[i]) walk(i, e.p); });

  const data = new Float32Array((feature.length + smooth.length) * EDGE_STRIDE);
  const zero = new THREE.Vector3();
  let o = 0;
  const write = (p, q, e, l0, l1, u0, u1) => {
    A.fromBufferAttribute(pos, first[p]);
    B.fromBufferAttribute(pos, first[q]);
    const n0 = e.kind === 2 ? zero : normals[e.n0], n1 = e.kind === 2 ? zero : normals[e.n1];
    data.set([A.x, A.y, A.z, B.x, B.y, B.z, n0.x, n0.y, n0.z, n1.x, n1.y, n1.z, e.kind, l0, l1, u0, u1, 1], o);
    o += EDGE_STRIDE;
  };
  chains.forEach((chain, c) => {
    const len = [0];
    chain.forEach(([, p, q]) => {
      A.fromBufferAttribute(pos, first[p]);
      B.fromBufferAttribute(pos, first[q]);
      len.push(len[len.length - 1] + A.distanceTo(B));
    });
    const L = len[len.length - 1] || 1, k = chains.length;
    chain.forEach(([e, p, q], i) => write(p, q, e, len[i], len[i + 1], (c + len[i] / L) / k, (c + len[i + 1] / L) / k));
  });
  smooth.forEach((e, i) => {
    const u = i / smooth.length;
    write(e.p, e.q, e, 0, 0, u * 0.8, u * 0.8 + 0.2);
  });
  const out = { n: feature.length + smooth.length, data };
  edgeCache.set(geo, out);
  return out;
}

// รวมเส้นของหลายชิ้นย่อยเป็นก้อนเดียว พร้อมช่วงเวลาที่ปากกาจะลากถึง
export function batchEdges(items, strokes, t0, t1) {
  const sets = items.map((it) => ({ set: extractEdges(it.lineGeo, it.style.crease), it }));
  const extra = strokes.reduce((s, q) => s + q.pts.length - 1, 0);
  const out = new Float32Array((sets.reduce((s, q) => s + q.set.n, 0) + extra) * EDGE_STRIDE);
  const v = new THREE.Vector3(), count = sets.length + strokes.length, span = t1 - t0;
  let o = 0;
  sets.forEach(({ set, it }, k) => {
    const w0 = t0 + (span * 0.68 * k) / count, w1 = w0 + span * 0.32;
    const rot = new THREE.Matrix3().setFromMatrix4(it.m), src = set.data;
    for (let i = 0; i < set.n; i++) {
      const s = i * EDGE_STRIDE;
      for (let c = 0; c < 4; c++) {
        v.set(src[s + c * 3], src[s + c * 3 + 1], src[s + c * 3 + 2]);
        if (c < 2) v.applyMatrix4(it.m);
        else v.applyMatrix3(rot);
        out[o + c * 3] = v.x;
        out[o + c * 3 + 1] = v.y;
        out[o + c * 3 + 2] = v.z;
      }
      out[o + 12] = src[s + 12];
      out[o + 13] = src[s + 13];
      out[o + 14] = src[s + 14];
      out[o + 15] = w0 + src[s + 15] * (w1 - w0);
      out[o + 16] = w0 + src[s + 16] * (w1 - w0);
      out[o + 17] = it.style.w ?? 1;
      o += EDGE_STRIDE;
    }
  });
  strokes.forEach((s, k) => {
    const w0 = t0 + (span * 0.68 * (sets.length + k)) / count, n = s.pts.length - 1;
    let len = 0;
    for (let i = 0; i < n; i++) {
      const a = s.pts[i], b = s.pts[i + 1], l = a.distanceTo(b);
      out.set([a.x, a.y, a.z, b.x, b.y, b.z, 0, 0, 0, 0, 0, 0, 2, len, len + l, w0 + (span * 0.3 * i) / n, w0 + (span * 0.3 * (i + 1)) / n, s.w], o);
      len += l;
      o += EDGE_STRIDE;
    }
  });
  return out;
}

// ---- รอยตัดระหว่างผิวของสองชิ้นที่เสียบทะลุกัน ----
function planeCut(T, o, d0, d1, d2, out) {
  const d = [d0, d1, d2];
  let n = 0;
  for (let e = 0; e < 3 && n < 2; e++) {
    const f = (e + 1) % 3;
    if (d[e] > 0 === d[f] > 0) continue;
    const s = d[e] / (d[e] - d[f]);
    for (let c = 0; c < 3; c++) out[n * 3 + c] = T[o + e * 3 + c] + (T[o + f * 3 + c] - T[o + e * 3 + c]) * s;
    n++;
  }
  return n === 2;
}

const cutA = new Float64Array(6), cutB = new Float64Array(6);

function triangleCut(TA, a, NA, na, TB, b, NB, nb, emit) {
  const side = (T, o, N, k, P, q) => {
    const d = N[k] * (T[o] - P[q]) + N[k + 1] * (T[o + 1] - P[q + 1]) + N[k + 2] * (T[o + 2] - P[q + 2]);
    return Math.abs(d) < 2e-3 ? 0 : d;
  };
  const a0 = side(TA, a, NB, nb, TB, b), a1 = side(TA, a + 3, NB, nb, TB, b), a2 = side(TA, a + 6, NB, nb, TB, b);
  if ((a0 > 0 && a1 > 0 && a2 > 0) || (a0 <= 0 && a1 <= 0 && a2 <= 0)) return;
  const b0 = side(TB, b, NA, na, TA, a), b1 = side(TB, b + 3, NA, na, TA, a), b2 = side(TB, b + 6, NA, na, TA, a);
  if ((b0 > 0 && b1 > 0 && b2 > 0) || (b0 <= 0 && b1 <= 0 && b2 <= 0)) return;
  if (!planeCut(TA, a, a0, a1, a2, cutA) || !planeCut(TB, b, b0, b1, b2, cutB)) return;
  const dx = NA[na + 1] * NB[nb + 2] - NA[na + 2] * NB[nb + 1];
  const dy = NA[na + 2] * NB[nb] - NA[na] * NB[nb + 2];
  const dz = NA[na] * NB[nb + 1] - NA[na + 1] * NB[nb];
  const l = Math.hypot(dx, dy, dz);
  if (l < 0.03) return;
  const on = (P, i) => (P[i] * dx + P[i + 1] * dy + P[i + 2] * dz) / l;
  const p0 = on(cutA, 0), p1 = on(cutA, 3), q0 = on(cutB, 0), q1 = on(cutB, 3);
  const lo = Math.max(Math.min(p0, p1), Math.min(q0, q1)), hi = Math.min(Math.max(p0, p1), Math.max(q0, q1));
  if (hi - lo < 4e-3 || Math.abs(p1 - p0) < 1e-6) return;
  const f = (s, c) => cutA[c] + ((cutA[3 + c] - cutA[c]) * (s - p0)) / (p1 - p0);
  emit(f(lo, 0), f(lo, 1), f(lo, 2), f(hi, 0), f(hi, 1), f(hi, 2), hi - lo);
}

export function intersectionEdges(bodies, t0, t1, limit = 16000) {
  const list = bodies.map(({ geo, m, part }) => {
    const src = geo.attributes.position, n = src.count, T = new Float32Array(n * 3), N = new Float32Array(n), box = new THREE.Box3();
    const v = new THREE.Vector3(), a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = 0; i < n; i++) {
      v.fromBufferAttribute(src, i).applyMatrix4(m);
      T[i * 3] = v.x; T[i * 3 + 1] = v.y; T[i * 3 + 2] = v.z;
      box.expandByPoint(v);
    }
    for (let t = 0; t < n; t += 3) {
      a.fromArray(T, t * 3); b.fromArray(T, t * 3 + 3).sub(a); c.fromArray(T, t * 3 + 6).sub(a);
      b.cross(c).normalize();
      N[t] = b.x; N[t + 1] = b.y; N[t + 2] = b.z;
    }
    return { T, N, box, part, tris: n / 3 };
  }).sort((a, b) => a.box.min.x - b.box.min.x);
  const pairs = new Map();
  let made = 0;
  const pick = (s, box) => {
    const ids = [];
    for (let t = 0; t < s.tris; t++) {
      const o = t * 9, T = s.T;
      if (Math.max(T[o], T[o + 3], T[o + 6]) < box.min.x || Math.min(T[o], T[o + 3], T[o + 6]) > box.max.x) continue;
      if (Math.max(T[o + 1], T[o + 4], T[o + 7]) < box.min.y || Math.min(T[o + 1], T[o + 4], T[o + 7]) > box.max.y) continue;
      if (Math.max(T[o + 2], T[o + 5], T[o + 8]) < box.min.z || Math.min(T[o + 2], T[o + 5], T[o + 8]) > box.max.z) continue;
      ids.push(t);
    }
    return ids;
  };
  const region = new THREE.Box3(), grow = new THREE.Vector3(0.01, 0.01, 0.01);
  for (let i = 0; i < list.length; i++) {
    for (let j = i + 1; j < list.length && list[j].box.min.x <= list[i].box.max.x; j++) {
      const A = list[i], B = list[j];
      if (!A.box.intersectsBox(B.box)) continue;
      region.copy(A.box).intersect(B.box).expandByVector(grow);
      const ia = pick(A, region), ib = pick(B, region);
      if (!ia.length || !ib.length || ia.length * ib.length > 90000) continue;
      const key = A.part.id < B.part.id ? `${A.part.id}|${B.part.id}` : `${B.part.id}|${A.part.id}`;
      if (!pairs.has(key)) pairs.set(key, { a: A.part, b: B.part, rows: [] });
      const { rows } = pairs.get(key);
      for (const x of ia) {
        for (const y of ib) {
          triangleCut(A.T, x * 9, A.N, x * 3, B.T, y * 9, B.N, y * 3, (ax, ay, az, bx, by, bz, l) => {
            const u = t0 + (t1 - t0) * 0.8 * ((made++ % 97) / 97);
            rows.push([ax, ay, az, bx, by, bz, 0, 0, 0, 0, 0, 0, 2, 0, l, u, u + (t1 - t0) * 0.2, 0.85]);
          });
        }
      }
      if (made > limit) i = j = list.length;
    }
  }
  return [...pairs.values()].filter((q) => q.rows.length).map(({ a, b, rows }) => ({ a, b, data: new Float32Array(rows.flat()) }));
}

// ---- GLSL ----
const GLSL_NOISE = `
float ldHash(vec3 p){ p=fract(p*.3183099+vec3(.11,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ldNoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(ldHash(i),ldHash(i+vec3(1.,0.,0.)),f.x),mix(ldHash(i+vec3(0.,1.,0.)),ldHash(i+vec3(1.,1.,0.)),f.x),f.y),
             mix(mix(ldHash(i+vec3(0.,0.,1.)),ldHash(i+vec3(1.,0.,1.)),f.x),mix(ldHash(i+vec3(0.,1.,1.)),ldHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z); }
`;

const GLSL_SEGMENT = `
uniform vec2 uRes; uniform float uDpr, uBias, uWobble, uBoil;
varying vec4 vS;
void ldPlace(vec3 a, vec3 b, float hw, float over, vec3 na, vec3 nb, out float s){
  a*=1.-uBias; b*=1.-uBias;
  vec4 ca=projectionMatrix*vec4(a,1.), cb=projectionMatrix*vec4(b,1.);
  vec3 pa=ca.xyz/ca.w, pb=cb.xyz/cb.w;
  vec2 sa=(pa.xy*.5+.5)*uRes, sb=(pb.xy*.5+.5)*uRes;
  vec2 d=sb-sa; float L=length(d); vec2 t=L>1e-3?d/L:vec2(1.,0.); vec2 n=vec2(-t.y,t.x);
  float pad=hw+1.;
  float al=mix(-pad-over,L+pad+over,position.y);
  s=clamp(al/max(L,1e-3),0.,1.);
  vec2 p=sa+t*al+n*position.x*pad;
  if(uWobble>0.){ vec3 q=mix(na,nb,s)*.12+uBoil; p+=(vec2(ldNoise(q),ldNoise(q+31.7))-.5)*2.4*uWobble*uDpr; }
  gl_Position=vec4(p/uRes*2.-1.,mix(pa.z,pb.z,s),1.);
  vS=vec4(al+over,position.x*pad,L+2.*over,hw);
}
bool ldClip(inout vec3 a, inout vec3 b){
  float nz=-.6;
  if(a.z>nz&&b.z>nz) return false;
  if(a.z>nz) a=mix(b,a,(nz-b.z)/(a.z-b.z));
  if(b.z>nz) b=mix(a,b,(nz-a.z)/(b.z-a.z));
  return true;
}
void ldHide(){ gl_Position=vec4(0.,0.,2.,1.); vS=vec4(0.); }
`;

const GLSL_COVER = `
varying vec4 vS;
float ldCover(){
  float o=max(max(-vS.x,vS.x-vS.z),0.);
  return clamp(vS.w+.5-length(vec2(o,vS.y)),0.,1.);
}
`;

const EDGE_VERT = `
attribute vec3 iA; attribute vec3 iB; attribute vec3 iN0; attribute vec3 iN1; attribute vec4 iMeta; attribute vec2 iTime;
uniform vec3 uWidth; uniform float uReveal, uOver, uPass, uDim, uPhantom;
varying float vDash;
${GLSL_NOISE}${GLSL_SEGMENT}
void main(){
  vec3 a=(modelViewMatrix*vec4(iA,1.)).xyz, b=(modelViewMatrix*vec4(iB,1.)).xyz;
  bool f0=dot(normalMatrix*iN0,a)<0., f1=dot(normalMatrix*iN1,a)<0.;
  float kind=iMeta.x; bool sil=f0!=f1; vDash=0.;
  bool show=kind>1.5||(kind>.5?sil:(f0||f1));
  if(uPass>.5) show=kind<.5&&iMeta.w>.95;
  if(uReveal<=iTime.x) show=false;
  if(!show||!ldClip(a,b)){ ldHide(); return; }
  b=mix(a,b,clamp((uReveal-iTime.x)/max(iTime.y-iTime.x,1e-4),0.,1.));
  float w=uPass>.5||uPhantom>.5?uWidth.z:(kind<1.5&&sil?uWidth.x:uWidth.y);
  w*=iMeta.w*uDpr*mix(1.,.7,uDim);
  float over=kind<.5&&distance(iA,iB)>7.?uOver*uDpr:0.;
  float s; ldPlace(a,b,max(.5*w,.34),over,iA,iB,s);
  vDash=mix(iMeta.y,iMeta.z,s);
}`;

const EDGE_FRAG = `
uniform vec3 uInk, uPaper, uHot; uniform float uSpot, uSpotOn, uDim, uPass, uGrain, uInkA, uUnit, uPhantom;
varying float vDash;
${GLSL_COVER}${GLSL_NOISE}
void main(){
  float a=ldCover();
  if(uPass>.5) a*=step(fract(vDash*uUnit/7.),.56)*.8;
  else if(uPhantom>.5){ float q=fract(vDash*uUnit/26.); a*=(q<.66||(q>.74&&q<.81)||(q>.88&&q<.95))?.75:0.; }
  if(uGrain>0.) a*=1.-uGrain*ldNoise(vec3(gl_FragCoord.xy*.62,1.7));
  if(a<.02) discard;
  vec3 c=mix(uInk,uHot,uSpot*uSpotOn);
  gl_FragColor=vec4(mix(c,uPaper,uDim*.68),a*uInkA);
  #include <colorspace_fragment>
}`;

const STROKE_VERT = `
attribute vec3 iA; attribute vec3 iB; attribute vec3 iCol; attribute vec4 iMeta;
uniform float uScale, uLift;
varying vec3 vC; varying float vL; varying float vP;
${GLSL_NOISE}${GLSL_SEGMENT}
void main(){
  vec3 a=(modelViewMatrix*vec4(iA,1.)).xyz, b=(modelViewMatrix*vec4(iB,1.)).xyz;
  vC=iCol; vL=0.; vP=iMeta.w;
  if(uScale<=0.||!ldClip(a,b)){ ldHide(); return; }
  a-=normalize(a)*uLift; b-=normalize(b)*uLift;
  float s; ldPlace(a,b,max(.5*iMeta.z*uScale*uDpr,.34),0.,iA,iB,s);
  vL=mix(iMeta.x,iMeta.y,s);
}`;

const STROKE_FRAG = `
uniform vec4 uDash; uniform float uAlpha, uGrain;
varying vec3 vC; varying float vL; varying float vP;
${GLSL_COVER}${GLSL_NOISE}
void main(){
  float a=ldCover();
  float q=fract((vL-uDash.z)/max(uDash.x,1e-3)-vP);
  if(uDash.w>2.5) a*=step(q,uDash.y);
  else if(uDash.w>1.5) a*=(q<.64||(q>.77&&q<.87))?1.:0.;
  else if(uDash.w>.5) a*=smoothstep(1.-uDash.y,1.-uDash.y*.5,q);
  if(uGrain>0.) a*=1.-uGrain*ldNoise(vec3(gl_FragCoord.xy*.62,4.1));
  if(a<.02) discard;
  gl_FragColor=vec4(vC,a*uAlpha);
  #include <colorspace_fragment>
}`;

// ผิวกระดาษ: บังเส้นที่อยู่ด้านหลัง และแรเงาด้วยเส้นขนานล้วน ไม่มีการระบายสีพื้น
const PAPER_HEAD = `
varying vec3 vPo; varying vec3 vNo; varying vec3 vNw;
`;
const PAPER_FRAG = `
uniform vec3 uPaper, uShadeInk, uHot, uSun; uniform float uHatch, uGap, uTone, uDim, uInvert, uSpot, uSpotOn, uProbe, uShade, uHatchW;
${PAPER_HEAD}
float ldBand(float c, float px, float halfW){
  float fw=max(fwidth(c),1e-5), lod=log2(px*fw), f=fract(lod), s=exp2(floor(lod));
  float k=c/s, id=floor(k+.5), dist=abs(k-id)*s/fw;
  float odd=step(.5,abs(mod(id,2.)));
  float w=halfW*mix(1.,1.-smoothstep(.3,1.,f),odd);
  return clamp(w+.5-dist,0.,1.)*smoothstep(.0,.16,w);
}
vec2 ldPlane(vec3 p, vec3 n){
  vec3 a=abs(n);
  if(a.y>a.x&&a.y>a.z) return p.xz;
  return a.x>a.z?p.zy:p.xy;
}
vec4 ldPaper(float shadow){
#ifdef GROUND
  float sh=smoothstep(.12,.95,shadow);
  if(uProbe>.5) return vec4(sh*.6,0.,0.,1.);
  float g=ldBand((vPo.x+vPo.y)*.7071,uGap*1.5,uHatchW*.44*sh)*uHatch*step(.02,sh);
  return vec4(uShadeInk,g*.5);
#else
  vec3 nw=normalize(vNw)*(gl_FrontFacing?1.:-1.);
  float ndl=dot(nw,uSun), shade=1.-(ndl*.5+.5)+uTone;
  shade=max(shade,shadow*uShade*step(0.,ndl));
  vec2 q=ldPlane(vPo,vNo);
  float g;
  #ifdef SECTION
    if(uProbe>.5) return vec4(.62,1.,0.,1.);
    g=ldBand((q.x+q.y)*.7071,uGap*1.15,uHatchW*.62);
  #else
    if(uProbe>.5) return vec4(clamp(shade,0.,1.)*step(uDim,.5),0.,0.,1.);
    float lit=uInvert>.5?1.-shade:shade;
    float w1=smoothstep(.46,.92,lit)*.78, w2=smoothstep(.8,1.05,lit)*.62;
    g=ldBand((q.x+q.y)*.7071,uGap,uHatchW*w1);
    if(w2>.01) g=max(g,ldBand((q.x-q.y)*.7071,uGap,uHatchW*w2));
    g*=1.-uDim;
  #endif
  vec3 c=mix(uShadeInk,uHot,uSpot*uSpotOn);
  return vec4(mix(uPaper,c,g*uHatch*.86),1.);
#endif
}
`;

function installPaper(material, shared, own) {
  material.onBeforeCompile = (shader) => {
    Object.assign(shader.uniforms, shared, own);
    shader.vertexShader = shader.vertexShader.replace(
      'void main() {',
      `${PAPER_HEAD} void main() { vPo = position; vNo = normal; vNw = mat3(modelMatrix) * normal;`
    );
    shader.fragmentShader = shader.fragmentShader
      .replace('void main() {', `${PAPER_FRAG} void main() {`)
      .replace('gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );', 'gl_FragColor = ldPaper( 1.0 - getShadowMask() );');
  };
}

export const PAPERS = {
  ink: { label: 'หมึกดำ', paper: '#f2f3f0', ink: '#14171c', hot: '#cc3a1a', cold: '#1d5bb5', invert: 0, wobble: 0, grain: 0, over: 0 },
  blueprint: { label: 'พิมพ์เขียว', paper: '#113f70', ink: '#eaf3fb', hot: '#ffb48f', cold: '#8edbff', shade: '#7fc0f2', invert: 1, tone: 0.62, wobble: 0, grain: 0, over: 0 },
  pencil: { label: 'ดินสอ', paper: '#e7e8e5', ink: '#33363b', hot: '#b2432a', cold: '#2d62a0', invert: 0, wobble: 1, grain: 0.62, over: 5 },
  night: { label: 'พื้นดำ', paper: '#0b0f15', ink: '#e2e8ef', hot: '#ff8050', cold: '#66c9f7', shade: '#8fa9c6', invert: 1, tone: 0.62, wobble: 0, grain: 0, over: 0 }
};

export class Linework {
  constructor() {
    const v = (value) => ({ value });
    this.shared = {
      uRes: v(new THREE.Vector2(1, 1)), uDpr: v(1), uBias: v(0.002), uWobble: v(0), uBoil: v(0),
      uWidth: v(new THREE.Vector3(2, 1, 0.8)), uReveal: v(1.2), uOver: v(0), uGrain: v(0), uInkA: v(1), uUnit: v(2),
      uInk: v(new THREE.Color('#111')), uPaper: v(new THREE.Color('#fff')), uHot: v(new THREE.Color('#c30')), uShadeInk: v(new THREE.Color('#111')),
      uSpotOn: v(1), uSun: v(new THREE.Vector3(-0.42, 0.78, 0.46).normalize()), uHatch: v(1), uGap: v(7), uHatchW: v(1), uInvert: v(0),
      uProbe: v(0), uShade: v(0.74)
    };
    this.quad = this.makeQuad(1);
    this.quadFine = this.makeQuad(7);
  }

  makeQuad(n) {
    const p = [], idx = [];
    for (let i = 0; i <= n; i++) {
      p.push(-1, i / n, 0, 1, i / n, 0);
      if (i < n) idx.push(i * 2, i * 2 + 1, i * 2 + 2, i * 2 + 1, i * 2 + 3, i * 2 + 2);
    }
    return { position: new THREE.Float32BufferAttribute(p, 3), index: new THREE.BufferAttribute(new Uint16Array(idx), 1) };
  }

  edgeGeometry(data) {
    const g = new THREE.InstancedBufferGeometry(), n = data.length / EDGE_STRIDE;
    const buffer = new THREE.InstancedInterleavedBuffer(data, EDGE_STRIDE, 1);
    const attr = (name, size, off) => g.setAttribute(name, new THREE.InterleavedBufferAttribute(buffer, size, off));
    attr('iA', 3, 0);
    attr('iB', 3, 3);
    attr('iN0', 3, 6);
    attr('iN1', 3, 9);
    // kind len0 len1 | u0 u1 | weight → จัดใหม่ให้พอดีกับ attribute
    const meta = new Float32Array(n * 4), time = new Float32Array(n * 2);
    for (let i = 0; i < n; i++) {
      const o = i * EDGE_STRIDE + 12;
      meta.set([data[o], data[o + 1], data[o + 2], data[o + 5]], i * 4);
      time.set([data[o + 3], data[o + 4]], i * 2);
    }
    g.setAttribute('iMeta', new THREE.InstancedBufferAttribute(meta, 4));
    g.setAttribute('iTime', new THREE.InstancedBufferAttribute(time, 2));
    g.instanceCount = n;
    g.userData.edges = data;
    this.fit(g, false);
    return g;
  }

  fit(g, fine) {
    const q = fine ? this.quadFine : this.quad;
    g.setAttribute('position', q.position);
    g.setIndex(q.index);
  }

  edgeMaterial(own, hidden) {
    return new THREE.ShaderMaterial({
      uniforms: { ...this.shared, uPass: { value: hidden ? 1 : 0 }, uPhantom: { value: 0 }, ...own },
      vertexShader: EDGE_VERT, fragmentShader: EDGE_FRAG, transparent: true, depthWrite: false, toneMapped: false,
      side: THREE.DoubleSide, depthFunc: hidden ? THREE.GreaterDepth : THREE.LessEqualDepth
    });
  }

  paperMaterial(own, kind) {
    const m = new THREE.ShadowMaterial();
    m.toneMapped = false;
    m.transparent = kind === 'ground';
    m.depthWrite = kind !== 'ground';
    m.side = kind === 'ground' ? THREE.FrontSide : THREE.DoubleSide;
    m.shadowSide = THREE.DoubleSide;
    if (kind !== 'ground') Object.assign(m, { polygonOffset: true, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2 });
    m.defines = kind === 'ground' ? { GROUND: 1 } : kind === 'section' ? { SECTION: 1 } : {};
    installPaper(m, this.shared, { uTone: { value: 0 }, uDim: { value: 0 }, uSpot: { value: 0 }, ...own });
    return m;
  }

  dispose() {
    this.quad = this.quadFine = null;
  }
}

// ชุดเส้นที่เขียนใหม่ได้ทุกเฟรม (กระแสไหล หัวลูกศร เส้นศูนย์กลาง)
export class StrokeSet {
  constructor(work, max) {
    const g = new THREE.InstancedBufferGeometry();
    this.max = max;
    this.a = new Float32Array(max * 3);
    this.b = new Float32Array(max * 3);
    this.c = new Float32Array(max * 3);
    this.m = new Float32Array(max * 4);
    [['iA', this.a, 3], ['iB', this.b, 3], ['iCol', this.c, 3], ['iMeta', this.m, 4]].forEach(([name, arr, size]) => {
      g.setAttribute(name, new THREE.InstancedBufferAttribute(arr, size).setUsage(THREE.DynamicDrawUsage));
    });
    work.fit(g, false);
    const s = work.shared;
    this.u = { uDash: { value: new THREE.Vector4(1, 1, 0, 0) }, uAlpha: { value: 1 }, uScale: { value: 1 }, uLift: { value: 0 } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({
      uniforms: { uRes: s.uRes, uDpr: s.uDpr, uBias: s.uBias, uWobble: s.uWobble, uBoil: s.uBoil, uGrain: s.uGrain, ...this.u },
      vertexShader: STROKE_VERT, fragmentShader: STROKE_FRAG, transparent: true, depthWrite: false, toneMapped: false, side: THREE.DoubleSide
    }));
    this.mesh.frustumCulled = false;
    this.mesh.renderOrder = 4;
    this.n = 0;
  }

  begin() { this.n = 0; }

  add(ax, ay, az, bx, by, bz, col, l0, l1, w, phase = 0) {
    if (this.n >= this.max) return;
    const i = this.n * 3, j = this.n * 4;
    this.a[i] = ax; this.a[i + 1] = ay; this.a[i + 2] = az;
    this.b[i] = bx; this.b[i + 1] = by; this.b[i + 2] = bz;
    this.c[i] = col.r; this.c[i + 1] = col.g; this.c[i + 2] = col.b;
    this.m[j] = l0; this.m[j + 1] = l1; this.m[j + 2] = w; this.m[j + 3] = phase;
    this.n++;
  }

  end() {
    const g = this.mesh.geometry;
    g.instanceCount = this.n;
    for (const k of ['iA', 'iB', 'iCol', 'iMeta']) g.attributes[k].needsUpdate = true;
  }

  dispose() {
    this.mesh.geometry.dispose();
    this.mesh.material.dispose();
  }
}

// ---- ส่งออกเป็นเวกเตอร์: ใช้กฎเดียวกับ shader แล้วเช็กการบังจากบัฟเฟอร์ความลึก ----
export class VectorTracer {
  constructor({ camera, width, height, depth, dw, dh, bias }) {
    Object.assign(this, { camera, W: width, H: height, depth, dw, dh, bias });
    this.groups = new Map();
    this.v = new THREE.Vector3();
  }

  depthAt(x, y) {
    const px = Math.round((x / this.W) * this.dw), py = Math.round((1 - y / this.H) * this.dh);
    let best = 0;
    for (let j = -1; j <= 1; j++) {
      for (let i = -1; i <= 1; i++) {
        const u = px + i, w = py + j;
        if (u < 0 || w < 0 || u >= this.dw || w >= this.dh) return 1;
        best = Math.max(best, this.depth[w * this.dw + u]);
      }
    }
    return best;
  }

  toScreen(p, lift = 0) {
    const v = this.v.copy(p);
    if (v.z > -0.6) return null;
    if (lift) v.addScaledVector(v.clone().normalize(), -lift);
    v.multiplyScalar(1 - this.bias).applyMatrix4(this.camera.projectionMatrix);
    return [(v.x * 0.5 + 0.5) * this.W, (0.5 - v.y * 0.5) * this.H, v.z * 0.5 + 0.5];
  }

  put(cls, seg) {
    if (!this.groups.has(cls)) this.groups.set(cls, []);
    this.groups.get(cls).push(seg);
  }

  segment(a, b, cls, hiddenCls, keep) {
    const L = Math.hypot(b[0] - a[0], b[1] - a[1]);
    if (L < 0.05) return;
    const n = Math.max(1, Math.ceil(L / 2)), at = (t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    let from = 0, mode = null;
    const flush = (t) => {
      if (mode && t > from) this.put(mode, [...at(from), ...at(t)]);
    };
    for (let i = 0; i < n; i++) {
      const t = (i + 0.5) / n, x = at(t);
      const inside = x[0] > -2 && x[1] > -2 && x[0] < this.W + 2 && x[1] < this.H + 2;
      const seen = inside && a[2] + (b[2] - a[2]) * t <= this.depthAt(x[0], x[1]) + 2e-6;
      const m = !inside || (keep && !keep(t)) ? null : seen ? cls : hiddenCls || null;
      if (m !== mode) {
        flush(i / n);
        from = i / n;
        mode = m;
      }
    }
    flush(1);
  }

  edges(mesh, { cls = '', hidden = false, reveal = 2, phantom = false } = {}) {
    const d = mesh.geometry.userData.edges, mv = new THREE.Matrix4().multiplyMatrices(this.camera.matrixWorldInverse, mesh.matrixWorld);
    const nm = new THREE.Matrix3().getNormalMatrix(mv), a = new THREE.Vector3(), b = new THREE.Vector3(), n = new THREE.Vector3();
    for (let o = 0; o < d.length; o += EDGE_STRIDE) {
      if (d[o + 15] >= reveal) continue;
      a.set(d[o], d[o + 1], d[o + 2]).applyMatrix4(mv);
      b.set(d[o + 3], d[o + 4], d[o + 5]).applyMatrix4(mv);
      const kind = d[o + 12];
      const f0 = n.set(d[o + 6], d[o + 7], d[o + 8]).applyMatrix3(nm).dot(a) < 0;
      const f1 = n.set(d[o + 9], d[o + 10], d[o + 11]).applyMatrix3(nm).dot(a) < 0;
      const show = kind === 2 || (kind === 1 ? f0 !== f1 : f0 || f1), ghost = hidden && kind === 0 && d[o + 17] > 0.95;
      if (!show && !ghost) continue;
      const pa = this.toScreen(a), pb = this.toScreen(b);
      if (!pa || !pb) continue;
      const w = d[o + 17];
      if (phantom) {
        this.segment(pa, pb, 'phantom' + cls, null);
        continue;
      }
      const name = kind !== 2 && f0 !== f1 ? (w < 0.8 ? 'inner' : 'outline') : w < 0.8 ? 'fine' : 'inner';
      this.segment(pa, pb, show ? name + cls : null, ghost ? 'hidden' : null);
    }
  }

  strokes(set, cls, lift) {
    const mv = this.camera.matrixWorldInverse, a = new THREE.Vector3(), b = new THREE.Vector3(), col = new THREE.Color();
    const [period, on, off, mode] = set.u.uDash.value.toArray();
    for (let i = 0; i < set.n; i++) {
      const pa = this.toScreen(a.fromArray(set.a, i * 3).applyMatrix4(mv), lift), pb = this.toScreen(b.fromArray(set.b, i * 3).applyMatrix4(mv), lift);
      if (!pa || !pb) continue;
      const l0 = set.m[i * 4], l1 = set.m[i * 4 + 1], ph = set.m[i * 4 + 3];
      const keep = mode < 0.5 ? null : (t) => {
        const q = ((((l0 + (l1 - l0) * t - off) / period - ph) % 1) + 1) % 1;
        return mode > 2.5 ? q < on : mode > 1.5 ? q < 0.64 || (q > 0.77 && q < 0.87) : q > 1 - on * 0.75;
      };
      this.segment(pa, pb, `${cls}|#${col.fromArray(set.c, i * 3).getHexString()}`, null, keep);
    }
  }

  hatch(shade, gap, invert, strength) {
    const read = (x, y) => {
      const px = Math.round((x / this.W) * this.dw), py = Math.round((1 - y / this.H) * this.dh);
      return px < 0 || py < 0 || px >= this.dw || py >= this.dh ? 0 : shade[py * this.dw + px];
    };
    const run = (dir, lo) => {
      for (let c = -this.H; c < this.W + this.H; c += gap * 1.414) {
        let start = null, cls = null;
        const steps = Math.ceil(this.H / 1.5);
        for (let i = 0; i <= steps; i++) {
          const y = (i / steps) * this.H, x = c + dir * y;
          let s = read(x, y);
          if (invert && s > 0) s = 1 - s;
          const k = i === steps || s < lo ? null : s > lo + 0.2 ? 'hatch2' : 'hatch1';
          if (k !== cls) {
            if (cls) this.put(cls, [start[0], start[1], x, y]);
            start = [x, y];
            cls = k;
          }
        }
      }
    };
    if (strength <= 0) return;
    run(-1, 0.58);
    run(1, 0.88);
  }

  // ต่อส่วนที่ปลายชนกันให้เป็นเส้นเดียว ไฟล์จะเล็กลงและแก้ต่อในโปรแกรมเวกเตอร์ได้ง่าย
  path(cls) {
    const segs = this.groups.get(cls) || [], key = (x, y) => Math.round(x * 5) + ',' + Math.round(y * 5);
    const ends = new Map();
    segs.forEach((s, i) => {
      for (const k of [key(s[0], s[1]), key(s[2], s[3])]) {
        if (!ends.has(k)) ends.set(k, []);
        ends.get(k).push(i);
      }
    });
    const done = new Uint8Array(segs.length), f = (v) => +v.toFixed(1);
    let d = '';
    const follow = (i, tail) => {
      const pts = [];
      let [x, y] = tail;
      for (;;) {
        const next = (ends.get(key(x, y)) || []).find((j) => !done[j]);
        if (next === undefined) break;
        const s = segs[next];
        done[next] = 1;
        [x, y] = key(s[0], s[1]) === key(x, y) ? [s[2], s[3]] : [s[0], s[1]];
        pts.push([x, y]);
      }
      return pts;
    };
    segs.forEach((s, i) => {
      if (done[i]) return;
      done[i] = 1;
      const line = [...follow(i, [s[0], s[1]]).reverse(), [s[0], s[1]], [s[2], s[3]], ...follow(i, [s[2], s[3]])];
      const slim = line.filter((p, k) => {
        if (k === 0 || k === line.length - 1) return true;
        const a = line[k - 1], b = line[k + 1];
        const area = Math.abs((p[0] - a[0]) * (b[1] - a[1]) - (p[1] - a[1]) * (b[0] - a[0]));
        return area > 0.04 * clamp(Math.hypot(b[0] - a[0], b[1] - a[1]), 1, 40);
      });
      d += 'M' + slim.map((p) => `${f(p[0])} ${f(p[1])}`).join('L');
    });
    return d;
  }
}
