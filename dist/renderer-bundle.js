const xi = { ROTATE: 0, DOLLY: 1, PAN: 2 }, _i = { ROTATE: 0, PAN: 1, DOLLY_PAN: 2, DOLLY_ROTATE: 3 }, kc = 0, Yo = 1, Gc = 2, Bl = 1, kl = 2, En = 3, Pn = 0, Xe = 1, ke = 2, Wn = 0, Gi = 1, jo = 2, $o = 3, Zo = 4, Hc = 5, ri = 100, Vc = 101, Wc = 102, Ko = 103, Jo = 104, Xc = 200, qc = 201, Yc = 202, jc = 203, ro = 204, oo = 205, $c = 206, Zc = 207, Kc = 208, Jc = 209, Qc = 210, th = 211, eh = 212, nh = 213, ih = 214, sh = 0, rh = 1, oh = 2, us = 3, ah = 4, lh = 5, Gl = 6, ch = 7, Ao = 0, hh = 1, uh = 2, Xn = 0, fh = 1, dh = 2, ph = 3, Hl = 4, mh = 5, gh = 6, Vl = 300, Vi = 301, Wi = 302, ao = 303, lo = 304, lr = 306, co = 1e3, hn = 1001, ho = 1002, We = 1003, Qo = 1004, _r = 1005, en = 1006, xh = 1007, fs = 1008, qn = 1009, _h = 1010, vh = 1011, Ro = 1012, Wl = 1013, Gn = 1014, Hn = 1015, ds = 1016, Xl = 1017, ql = 1018, li = 1020, yh = 1021, un = 1023, Mh = 1024, Sh = 1025, ci = 1026, Xi = 1027, bh = 1028, Yl = 1029, Eh = 1030, jl = 1031, $l = 1033, vr = 33776, yr = 33777, Mr = 33778, Sr = 33779, ta = 35840, ea = 35841, na = 35842, ia = 35843, Zl = 36196, sa = 37492, ra = 37496, oa = 37808, aa = 37809, la = 37810, ca = 37811, ha = 37812, ua = 37813, fa = 37814, da = 37815, pa = 37816, ma = 37817, ga = 37818, xa = 37819, _a = 37820, va = 37821, br = 36492, ya = 36494, Ma = 36495, wh = 36283, Sa = 36284, ba = 36285, Ea = 36286, Kl = 3e3, hi = 3001, Th = 3200, Jl = 3201, Co = 0, Ah = 1, sn = "", Pe = "srgb", Ln = "srgb-linear", Po = "display-p3", cr = "display-p3-linear", Qs = "linear", ge = "srgb", tr = "rec709", er = "p3", vi = 7680, wa = 519, Rh = 512, Ch = 513, Ph = 514, Ql = 515, Lh = 516, Ih = 517, Dh = 518, Uh = 519, uo = 35044, Nh = 35048, Ta = "300 es", fo = 1035, An = 2e3, nr = 2001;
class mi {
  addEventListener(t, e) {
    this._listeners === void 0 && (this._listeners = {});
    const n = this._listeners;
    n[t] === void 0 && (n[t] = []), n[t].indexOf(e) === -1 && n[t].push(e);
  }
  hasEventListener(t, e) {
    if (this._listeners === void 0) return !1;
    const n = this._listeners;
    return n[t] !== void 0 && n[t].indexOf(e) !== -1;
  }
  removeEventListener(t, e) {
    if (this._listeners === void 0) return;
    const s = this._listeners[t];
    if (s !== void 0) {
      const r = s.indexOf(e);
      r !== -1 && s.splice(r, 1);
    }
  }
  dispatchEvent(t) {
    if (this._listeners === void 0) return;
    const n = this._listeners[t.type];
    if (n !== void 0) {
      t.target = this;
      const s = n.slice(0);
      for (let r = 0, a = s.length; r < a; r++)
        s[r].call(this, t);
      t.target = null;
    }
  }
}
const ze = ["00", "01", "02", "03", "04", "05", "06", "07", "08", "09", "0a", "0b", "0c", "0d", "0e", "0f", "10", "11", "12", "13", "14", "15", "16", "17", "18", "19", "1a", "1b", "1c", "1d", "1e", "1f", "20", "21", "22", "23", "24", "25", "26", "27", "28", "29", "2a", "2b", "2c", "2d", "2e", "2f", "30", "31", "32", "33", "34", "35", "36", "37", "38", "39", "3a", "3b", "3c", "3d", "3e", "3f", "40", "41", "42", "43", "44", "45", "46", "47", "48", "49", "4a", "4b", "4c", "4d", "4e", "4f", "50", "51", "52", "53", "54", "55", "56", "57", "58", "59", "5a", "5b", "5c", "5d", "5e", "5f", "60", "61", "62", "63", "64", "65", "66", "67", "68", "69", "6a", "6b", "6c", "6d", "6e", "6f", "70", "71", "72", "73", "74", "75", "76", "77", "78", "79", "7a", "7b", "7c", "7d", "7e", "7f", "80", "81", "82", "83", "84", "85", "86", "87", "88", "89", "8a", "8b", "8c", "8d", "8e", "8f", "90", "91", "92", "93", "94", "95", "96", "97", "98", "99", "9a", "9b", "9c", "9d", "9e", "9f", "a0", "a1", "a2", "a3", "a4", "a5", "a6", "a7", "a8", "a9", "aa", "ab", "ac", "ad", "ae", "af", "b0", "b1", "b2", "b3", "b4", "b5", "b6", "b7", "b8", "b9", "ba", "bb", "bc", "bd", "be", "bf", "c0", "c1", "c2", "c3", "c4", "c5", "c6", "c7", "c8", "c9", "ca", "cb", "cc", "cd", "ce", "cf", "d0", "d1", "d2", "d3", "d4", "d5", "d6", "d7", "d8", "d9", "da", "db", "dc", "dd", "de", "df", "e0", "e1", "e2", "e3", "e4", "e5", "e6", "e7", "e8", "e9", "ea", "eb", "ec", "ed", "ee", "ef", "f0", "f1", "f2", "f3", "f4", "f5", "f6", "f7", "f8", "f9", "fa", "fb", "fc", "fd", "fe", "ff"], Zs = Math.PI / 180, po = 180 / Math.PI;
function Rn() {
  const i = Math.random() * 4294967295 | 0, t = Math.random() * 4294967295 | 0, e = Math.random() * 4294967295 | 0, n = Math.random() * 4294967295 | 0;
  return (ze[i & 255] + ze[i >> 8 & 255] + ze[i >> 16 & 255] + ze[i >> 24 & 255] + "-" + ze[t & 255] + ze[t >> 8 & 255] + "-" + ze[t >> 16 & 15 | 64] + ze[t >> 24 & 255] + "-" + ze[e & 63 | 128] + ze[e >> 8 & 255] + "-" + ze[e >> 16 & 255] + ze[e >> 24 & 255] + ze[n & 255] + ze[n >> 8 & 255] + ze[n >> 16 & 255] + ze[n >> 24 & 255]).toLowerCase();
}
function Le(i, t, e) {
  return Math.max(t, Math.min(e, i));
}
function Oh(i, t) {
  return (i % t + t) % t;
}
function Er(i, t, e) {
  return (1 - e) * i + e * t;
}
function Aa(i) {
  return (i & i - 1) === 0 && i !== 0;
}
function mo(i) {
  return Math.pow(2, Math.floor(Math.log(i) / Math.LN2));
}
function wn(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return i / 4294967295;
    case Uint16Array:
      return i / 65535;
    case Uint8Array:
      return i / 255;
    case Int32Array:
      return Math.max(i / 2147483647, -1);
    case Int16Array:
      return Math.max(i / 32767, -1);
    case Int8Array:
      return Math.max(i / 127, -1);
    default:
      throw new Error("Invalid component type.");
  }
}
function pe(i, t) {
  switch (t.constructor) {
    case Float32Array:
      return i;
    case Uint32Array:
      return Math.round(i * 4294967295);
    case Uint16Array:
      return Math.round(i * 65535);
    case Uint8Array:
      return Math.round(i * 255);
    case Int32Array:
      return Math.round(i * 2147483647);
    case Int16Array:
      return Math.round(i * 32767);
    case Int8Array:
      return Math.round(i * 127);
    default:
      throw new Error("Invalid component type.");
  }
}
const Fh = {
  DEG2RAD: Zs
};
class xt {
  constructor(t = 0, e = 0) {
    xt.prototype.isVector2 = !0, this.x = t, this.y = e;
  }
  get width() {
    return this.x;
  }
  set width(t) {
    this.x = t;
  }
  get height() {
    return this.y;
  }
  set height(t) {
    this.y = t;
  }
  set(t, e) {
    return this.x = t, this.y = e, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this;
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = t.elements;
    return this.x = s[0] * e + s[3] * n + s[6], this.y = s[1] * e + s[4] * n + s[7], this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y;
  }
  cross(t) {
    return this.x * t.y - this.y * t.x;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  angle() {
    return Math.atan2(-this.y, -this.x) + Math.PI;
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Le(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y;
    return e * e + n * n;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this;
  }
  rotateAround(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = this.x - t.x, a = this.y - t.y;
    return this.x = r * n - a * s + t.x, this.y = r * s + a * n + t.y, this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y;
  }
}
class Kt {
  constructor(t, e, n, s, r, a, o, c, l) {
    Kt.prototype.isMatrix3 = !0, this.elements = [
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, a, o, c, l);
  }
  set(t, e, n, s, r, a, o, c, l) {
    const h = this.elements;
    return h[0] = t, h[1] = s, h[2] = o, h[3] = e, h[4] = r, h[5] = c, h[6] = n, h[7] = a, h[8] = l, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      1
    ), this;
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrix3Column(this, 0), e.setFromMatrix3Column(this, 1), n.setFromMatrix3Column(this, 2), this;
  }
  setFromMatrix4(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[4],
      e[8],
      e[1],
      e[5],
      e[9],
      e[2],
      e[6],
      e[10]
    ), this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[3], c = n[6], l = n[1], h = n[4], u = n[7], f = n[2], p = n[5], g = n[8], x = s[0], m = s[3], d = s[6], w = s[1], y = s[4], v = s[7], L = s[2], T = s[5], b = s[8];
    return r[0] = a * x + o * w + c * L, r[3] = a * m + o * y + c * T, r[6] = a * d + o * v + c * b, r[1] = l * x + h * w + u * L, r[4] = l * m + h * y + u * T, r[7] = l * d + h * v + u * b, r[2] = f * x + p * w + g * L, r[5] = f * m + p * y + g * T, r[8] = f * d + p * v + g * b, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[3] *= t, e[6] *= t, e[1] *= t, e[4] *= t, e[7] *= t, e[2] *= t, e[5] *= t, e[8] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8];
    return e * a * h - e * o * l - n * r * h + n * o * c + s * r * l - s * a * c;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], u = h * a - o * l, f = o * c - h * r, p = l * r - a * c, g = e * u + n * f + s * p;
    if (g === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0);
    const x = 1 / g;
    return t[0] = u * x, t[1] = (s * l - h * n) * x, t[2] = (o * n - s * a) * x, t[3] = f * x, t[4] = (h * e - s * c) * x, t[5] = (s * r - o * e) * x, t[6] = p * x, t[7] = (n * c - l * e) * x, t[8] = (a * e - n * r) * x, this;
  }
  transpose() {
    let t;
    const e = this.elements;
    return t = e[1], e[1] = e[3], e[3] = t, t = e[2], e[2] = e[6], e[6] = t, t = e[5], e[5] = e[7], e[7] = t, this;
  }
  getNormalMatrix(t) {
    return this.setFromMatrix4(t).invert().transpose();
  }
  transposeIntoArray(t) {
    const e = this.elements;
    return t[0] = e[0], t[1] = e[3], t[2] = e[6], t[3] = e[1], t[4] = e[4], t[5] = e[7], t[6] = e[2], t[7] = e[5], t[8] = e[8], this;
  }
  setUvTransform(t, e, n, s, r, a, o) {
    const c = Math.cos(r), l = Math.sin(r);
    return this.set(
      n * c,
      n * l,
      -n * (c * a + l * o) + a + t,
      -s * l,
      s * c,
      -s * (-l * a + c * o) + o + e,
      0,
      0,
      1
    ), this;
  }
  //
  scale(t, e) {
    return this.premultiply(wr.makeScale(t, e)), this;
  }
  rotate(t) {
    return this.premultiply(wr.makeRotation(-t)), this;
  }
  translate(t, e) {
    return this.premultiply(wr.makeTranslation(t, e)), this;
  }
  // for 2D Transforms
  makeTranslation(t, e) {
    return t.isVector2 ? this.set(
      1,
      0,
      t.x,
      0,
      1,
      t.y,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      t,
      0,
      1,
      e,
      0,
      0,
      1
    ), this;
  }
  makeRotation(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      n,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e) {
    return this.set(
      t,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      1
    ), this;
  }
  //
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 9; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 9; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t;
  }
  clone() {
    return new this.constructor().fromArray(this.elements);
  }
}
const wr = /* @__PURE__ */ new Kt();
function tc(i) {
  for (let t = i.length - 1; t >= 0; --t)
    if (i[t] >= 65535) return !0;
  return !1;
}
function ir(i) {
  return document.createElementNS("http://www.w3.org/1999/xhtml", i);
}
function zh() {
  const i = ir("canvas");
  return i.style.display = "block", i;
}
const Ra = {};
function as(i) {
  i in Ra || (Ra[i] = !0, console.warn(i));
}
const Ca = /* @__PURE__ */ new Kt().set(
  0.8224621,
  0.177538,
  0,
  0.0331941,
  0.9668058,
  0,
  0.0170827,
  0.0723974,
  0.9105199
), Pa = /* @__PURE__ */ new Kt().set(
  1.2249401,
  -0.2249404,
  0,
  -0.0420569,
  1.0420571,
  0,
  -0.0196376,
  -0.0786361,
  1.0982735
), Ms = {
  [Ln]: {
    transfer: Qs,
    primaries: tr,
    toReference: (i) => i,
    fromReference: (i) => i
  },
  [Pe]: {
    transfer: ge,
    primaries: tr,
    toReference: (i) => i.convertSRGBToLinear(),
    fromReference: (i) => i.convertLinearToSRGB()
  },
  [cr]: {
    transfer: Qs,
    primaries: er,
    toReference: (i) => i.applyMatrix3(Pa),
    fromReference: (i) => i.applyMatrix3(Ca)
  },
  [Po]: {
    transfer: ge,
    primaries: er,
    toReference: (i) => i.convertSRGBToLinear().applyMatrix3(Pa),
    fromReference: (i) => i.applyMatrix3(Ca).convertLinearToSRGB()
  }
}, Bh = /* @__PURE__ */ new Set([Ln, cr]), de = {
  enabled: !0,
  _workingColorSpace: Ln,
  get workingColorSpace() {
    return this._workingColorSpace;
  },
  set workingColorSpace(i) {
    if (!Bh.has(i))
      throw new Error(`Unsupported working color space, "${i}".`);
    this._workingColorSpace = i;
  },
  convert: function(i, t, e) {
    if (this.enabled === !1 || t === e || !t || !e)
      return i;
    const n = Ms[t].toReference, s = Ms[e].fromReference;
    return s(n(i));
  },
  fromWorkingColorSpace: function(i, t) {
    return this.convert(i, this._workingColorSpace, t);
  },
  toWorkingColorSpace: function(i, t) {
    return this.convert(i, t, this._workingColorSpace);
  },
  getPrimaries: function(i) {
    return Ms[i].primaries;
  },
  getTransfer: function(i) {
    return i === sn ? Qs : Ms[i].transfer;
  }
};
function Hi(i) {
  return i < 0.04045 ? i * 0.0773993808 : Math.pow(i * 0.9478672986 + 0.0521327014, 2.4);
}
function Tr(i) {
  return i < 31308e-7 ? i * 12.92 : 1.055 * Math.pow(i, 0.41666) - 0.055;
}
let yi;
class ec {
  static getDataURL(t) {
    if (/^data:/i.test(t.src) || typeof HTMLCanvasElement > "u")
      return t.src;
    let e;
    if (t instanceof HTMLCanvasElement)
      e = t;
    else {
      yi === void 0 && (yi = ir("canvas")), yi.width = t.width, yi.height = t.height;
      const n = yi.getContext("2d");
      t instanceof ImageData ? n.putImageData(t, 0, 0) : n.drawImage(t, 0, 0, t.width, t.height), e = yi;
    }
    return e.width > 2048 || e.height > 2048 ? (console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons", t), e.toDataURL("image/jpeg", 0.6)) : e.toDataURL("image/png");
  }
  static sRGBToLinear(t) {
    if (typeof HTMLImageElement < "u" && t instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && t instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && t instanceof ImageBitmap) {
      const e = ir("canvas");
      e.width = t.width, e.height = t.height;
      const n = e.getContext("2d");
      n.drawImage(t, 0, 0, t.width, t.height);
      const s = n.getImageData(0, 0, t.width, t.height), r = s.data;
      for (let a = 0; a < r.length; a++)
        r[a] = Hi(r[a] / 255) * 255;
      return n.putImageData(s, 0, 0), e;
    } else if (t.data) {
      const e = t.data.slice(0);
      for (let n = 0; n < e.length; n++)
        e instanceof Uint8Array || e instanceof Uint8ClampedArray ? e[n] = Math.floor(Hi(e[n] / 255) * 255) : e[n] = Hi(e[n]);
      return {
        data: e,
        width: t.width,
        height: t.height
      };
    } else
      return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."), t;
  }
}
let kh = 0;
class nc {
  constructor(t = null) {
    this.isSource = !0, Object.defineProperty(this, "id", { value: kh++ }), this.uuid = Rn(), this.data = t, this.version = 0;
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.images[this.uuid] !== void 0)
      return t.images[this.uuid];
    const n = {
      uuid: this.uuid,
      url: ""
    }, s = this.data;
    if (s !== null) {
      let r;
      if (Array.isArray(s)) {
        r = [];
        for (let a = 0, o = s.length; a < o; a++)
          s[a].isDataTexture ? r.push(Ar(s[a].image)) : r.push(Ar(s[a]));
      } else
        r = Ar(s);
      n.url = r;
    }
    return e || (t.images[this.uuid] = n), n;
  }
}
function Ar(i) {
  return typeof HTMLImageElement < "u" && i instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && i instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && i instanceof ImageBitmap ? ec.getDataURL(i) : i.data ? {
    data: Array.from(i.data),
    width: i.width,
    height: i.height,
    type: i.data.constructor.name
  } : (console.warn("THREE.Texture: Unable to serialize Texture."), {});
}
let Gh = 0;
class Ke extends mi {
  constructor(t = Ke.DEFAULT_IMAGE, e = Ke.DEFAULT_MAPPING, n = hn, s = hn, r = en, a = fs, o = un, c = qn, l = Ke.DEFAULT_ANISOTROPY, h = sn) {
    super(), this.isTexture = !0, Object.defineProperty(this, "id", { value: Gh++ }), this.uuid = Rn(), this.name = "", this.source = new nc(t), this.mipmaps = [], this.mapping = e, this.channel = 0, this.wrapS = n, this.wrapT = s, this.magFilter = r, this.minFilter = a, this.anisotropy = l, this.format = o, this.internalFormat = null, this.type = c, this.offset = new xt(0, 0), this.repeat = new xt(1, 1), this.center = new xt(0, 0), this.rotation = 0, this.matrixAutoUpdate = !0, this.matrix = new Kt(), this.generateMipmaps = !0, this.premultiplyAlpha = !1, this.flipY = !0, this.unpackAlignment = 4, typeof h == "string" ? this.colorSpace = h : (as("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace = h === hi ? Pe : sn), this.userData = {}, this.version = 0, this.onUpdate = null, this.isRenderTargetTexture = !1, this.needsPMREMUpdate = !1;
  }
  get image() {
    return this.source.data;
  }
  set image(t = null) {
    this.source.data = t;
  }
  updateMatrix() {
    this.matrix.setUvTransform(this.offset.x, this.offset.y, this.repeat.x, this.repeat.y, this.rotation, this.center.x, this.center.y);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.name = t.name, this.source = t.source, this.mipmaps = t.mipmaps.slice(0), this.mapping = t.mapping, this.channel = t.channel, this.wrapS = t.wrapS, this.wrapT = t.wrapT, this.magFilter = t.magFilter, this.minFilter = t.minFilter, this.anisotropy = t.anisotropy, this.format = t.format, this.internalFormat = t.internalFormat, this.type = t.type, this.offset.copy(t.offset), this.repeat.copy(t.repeat), this.center.copy(t.center), this.rotation = t.rotation, this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrix.copy(t.matrix), this.generateMipmaps = t.generateMipmaps, this.premultiplyAlpha = t.premultiplyAlpha, this.flipY = t.flipY, this.unpackAlignment = t.unpackAlignment, this.colorSpace = t.colorSpace, this.userData = JSON.parse(JSON.stringify(t.userData)), this.needsUpdate = !0, this;
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    if (!e && t.textures[this.uuid] !== void 0)
      return t.textures[this.uuid];
    const n = {
      metadata: {
        version: 4.6,
        type: "Texture",
        generator: "Texture.toJSON"
      },
      uuid: this.uuid,
      name: this.name,
      image: this.source.toJSON(t).uuid,
      mapping: this.mapping,
      channel: this.channel,
      repeat: [this.repeat.x, this.repeat.y],
      offset: [this.offset.x, this.offset.y],
      center: [this.center.x, this.center.y],
      rotation: this.rotation,
      wrap: [this.wrapS, this.wrapT],
      format: this.format,
      internalFormat: this.internalFormat,
      type: this.type,
      colorSpace: this.colorSpace,
      minFilter: this.minFilter,
      magFilter: this.magFilter,
      anisotropy: this.anisotropy,
      flipY: this.flipY,
      generateMipmaps: this.generateMipmaps,
      premultiplyAlpha: this.premultiplyAlpha,
      unpackAlignment: this.unpackAlignment
    };
    return Object.keys(this.userData).length > 0 && (n.userData = this.userData), e || (t.textures[this.uuid] = n), n;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  transformUv(t) {
    if (this.mapping !== Vl) return t;
    if (t.applyMatrix3(this.matrix), t.x < 0 || t.x > 1)
      switch (this.wrapS) {
        case co:
          t.x = t.x - Math.floor(t.x);
          break;
        case hn:
          t.x = t.x < 0 ? 0 : 1;
          break;
        case ho:
          Math.abs(Math.floor(t.x) % 2) === 1 ? t.x = Math.ceil(t.x) - t.x : t.x = t.x - Math.floor(t.x);
          break;
      }
    if (t.y < 0 || t.y > 1)
      switch (this.wrapT) {
        case co:
          t.y = t.y - Math.floor(t.y);
          break;
        case hn:
          t.y = t.y < 0 ? 0 : 1;
          break;
        case ho:
          Math.abs(Math.floor(t.y) % 2) === 1 ? t.y = Math.ceil(t.y) - t.y : t.y = t.y - Math.floor(t.y);
          break;
      }
    return this.flipY && (t.y = 1 - t.y), t;
  }
  set needsUpdate(t) {
    t === !0 && (this.version++, this.source.needsUpdate = !0);
  }
  get encoding() {
    return as("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace === Pe ? hi : Kl;
  }
  set encoding(t) {
    as("THREE.Texture: Property .encoding has been replaced by .colorSpace."), this.colorSpace = t === hi ? Pe : sn;
  }
}
Ke.DEFAULT_IMAGE = null;
Ke.DEFAULT_MAPPING = Vl;
Ke.DEFAULT_ANISOTROPY = 1;
class we {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    we.prototype.isVector4 = !0, this.x = t, this.y = e, this.z = n, this.w = s;
  }
  get width() {
    return this.z;
  }
  set width(t) {
    this.z = t;
  }
  get height() {
    return this.w;
  }
  set height(t) {
    this.w = t;
  }
  set(t, e, n, s) {
    return this.x = t, this.y = e, this.z = n, this.w = s, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this.w = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setW(t) {
    return this.w = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      case 3:
        this.w = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      case 3:
        return this.w;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z, this.w);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this.w = t.w !== void 0 ? t.w : 1, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this.w += t.w, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this.w += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this.w = t.w + e.w, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this.w += t.w * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this.w -= t.w, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this.w -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this.w = t.w - e.w, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this.w *= t.w, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this.w *= t, this;
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = this.w, a = t.elements;
    return this.x = a[0] * e + a[4] * n + a[8] * s + a[12] * r, this.y = a[1] * e + a[5] * n + a[9] * s + a[13] * r, this.z = a[2] * e + a[6] * n + a[10] * s + a[14] * r, this.w = a[3] * e + a[7] * n + a[11] * s + a[15] * r, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  setAxisAngleFromQuaternion(t) {
    this.w = 2 * Math.acos(t.w);
    const e = Math.sqrt(1 - t.w * t.w);
    return e < 1e-4 ? (this.x = 1, this.y = 0, this.z = 0) : (this.x = t.x / e, this.y = t.y / e, this.z = t.z / e), this;
  }
  setAxisAngleFromRotationMatrix(t) {
    let e, n, s, r;
    const c = t.elements, l = c[0], h = c[4], u = c[8], f = c[1], p = c[5], g = c[9], x = c[2], m = c[6], d = c[10];
    if (Math.abs(h - f) < 0.01 && Math.abs(u - x) < 0.01 && Math.abs(g - m) < 0.01) {
      if (Math.abs(h + f) < 0.1 && Math.abs(u + x) < 0.1 && Math.abs(g + m) < 0.1 && Math.abs(l + p + d - 3) < 0.1)
        return this.set(1, 0, 0, 0), this;
      e = Math.PI;
      const y = (l + 1) / 2, v = (p + 1) / 2, L = (d + 1) / 2, T = (h + f) / 4, b = (u + x) / 4, U = (g + m) / 4;
      return y > v && y > L ? y < 0.01 ? (n = 0, s = 0.707106781, r = 0.707106781) : (n = Math.sqrt(y), s = T / n, r = b / n) : v > L ? v < 0.01 ? (n = 0.707106781, s = 0, r = 0.707106781) : (s = Math.sqrt(v), n = T / s, r = U / s) : L < 0.01 ? (n = 0.707106781, s = 0.707106781, r = 0) : (r = Math.sqrt(L), n = b / r, s = U / r), this.set(n, s, r, e), this;
    }
    let w = Math.sqrt((m - g) * (m - g) + (u - x) * (u - x) + (f - h) * (f - h));
    return Math.abs(w) < 1e-3 && (w = 1), this.x = (m - g) / w, this.y = (u - x) / w, this.z = (f - h) / w, this.w = Math.acos((l + p + d - 1) / 2), this;
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this.w = Math.min(this.w, t.w), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this.w = Math.max(this.w, t.w), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this.w = Math.max(t.w, Math.min(e.w, this.w)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this.w = Math.max(t, Math.min(e, this.w)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this.w = Math.floor(this.w), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this.w = Math.ceil(this.w), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this.w = Math.round(this.w), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this.w = Math.trunc(this.w), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this.w = -this.w, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z + this.w * t.w;
  }
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z + this.w * this.w);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z) + Math.abs(this.w);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this.w += (t.w - this.w) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this.w = t.w + (e.w - t.w) * n, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z && t.w === this.w;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this.w = t[e + 3], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t[e + 3] = this.w, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this.w = t.getW(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this.w = Math.random(), this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z, yield this.w;
  }
}
class Hh extends mi {
  constructor(t = 1, e = 1, n = {}) {
    super(), this.isRenderTarget = !0, this.width = t, this.height = e, this.depth = 1, this.scissor = new we(0, 0, t, e), this.scissorTest = !1, this.viewport = new we(0, 0, t, e);
    const s = { width: t, height: e, depth: 1 };
    n.encoding !== void 0 && (as("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."), n.colorSpace = n.encoding === hi ? Pe : sn), n = Object.assign({
      generateMipmaps: !1,
      internalFormat: null,
      minFilter: en,
      depthBuffer: !0,
      stencilBuffer: !1,
      depthTexture: null,
      samples: 0
    }, n), this.texture = new Ke(s, n.mapping, n.wrapS, n.wrapT, n.magFilter, n.minFilter, n.format, n.type, n.anisotropy, n.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.flipY = !1, this.texture.generateMipmaps = n.generateMipmaps, this.texture.internalFormat = n.internalFormat, this.depthBuffer = n.depthBuffer, this.stencilBuffer = n.stencilBuffer, this.depthTexture = n.depthTexture, this.samples = n.samples;
  }
  setSize(t, e, n = 1) {
    (this.width !== t || this.height !== e || this.depth !== n) && (this.width = t, this.height = e, this.depth = n, this.texture.image.width = t, this.texture.image.height = e, this.texture.image.depth = n, this.dispose()), this.viewport.set(0, 0, t, e), this.scissor.set(0, 0, t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.width = t.width, this.height = t.height, this.depth = t.depth, this.scissor.copy(t.scissor), this.scissorTest = t.scissorTest, this.viewport.copy(t.viewport), this.texture = t.texture.clone(), this.texture.isRenderTargetTexture = !0;
    const e = Object.assign({}, t.texture.image);
    return this.texture.source = new nc(e), this.depthBuffer = t.depthBuffer, this.stencilBuffer = t.stencilBuffer, t.depthTexture !== null && (this.depthTexture = t.depthTexture.clone()), this.samples = t.samples, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class jn extends Hh {
  constructor(t = 1, e = 1, n = {}) {
    super(t, e, n), this.isWebGLRenderTarget = !0;
  }
}
class ic extends Ke {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isDataArrayTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = We, this.minFilter = We, this.wrapR = hn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class Vh extends Ke {
  constructor(t = null, e = 1, n = 1, s = 1) {
    super(null), this.isData3DTexture = !0, this.image = { data: t, width: e, height: n, depth: s }, this.magFilter = We, this.minFilter = We, this.wrapR = hn, this.generateMipmaps = !1, this.flipY = !1, this.unpackAlignment = 1;
  }
}
class De {
  constructor(t = 0, e = 0, n = 0, s = 1) {
    this.isQuaternion = !0, this._x = t, this._y = e, this._z = n, this._w = s;
  }
  static slerpFlat(t, e, n, s, r, a, o) {
    let c = n[s + 0], l = n[s + 1], h = n[s + 2], u = n[s + 3];
    const f = r[a + 0], p = r[a + 1], g = r[a + 2], x = r[a + 3];
    if (o === 0) {
      t[e + 0] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
      return;
    }
    if (o === 1) {
      t[e + 0] = f, t[e + 1] = p, t[e + 2] = g, t[e + 3] = x;
      return;
    }
    if (u !== x || c !== f || l !== p || h !== g) {
      let m = 1 - o;
      const d = c * f + l * p + h * g + u * x, w = d >= 0 ? 1 : -1, y = 1 - d * d;
      if (y > Number.EPSILON) {
        const L = Math.sqrt(y), T = Math.atan2(L, d * w);
        m = Math.sin(m * T) / L, o = Math.sin(o * T) / L;
      }
      const v = o * w;
      if (c = c * m + f * v, l = l * m + p * v, h = h * m + g * v, u = u * m + x * v, m === 1 - o) {
        const L = 1 / Math.sqrt(c * c + l * l + h * h + u * u);
        c *= L, l *= L, h *= L, u *= L;
      }
    }
    t[e] = c, t[e + 1] = l, t[e + 2] = h, t[e + 3] = u;
  }
  static multiplyQuaternionsFlat(t, e, n, s, r, a) {
    const o = n[s], c = n[s + 1], l = n[s + 2], h = n[s + 3], u = r[a], f = r[a + 1], p = r[a + 2], g = r[a + 3];
    return t[e] = o * g + h * u + c * p - l * f, t[e + 1] = c * g + h * f + l * u - o * p, t[e + 2] = l * g + h * p + o * f - c * u, t[e + 3] = h * g - o * u - c * f - l * p, t;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get w() {
    return this._w;
  }
  set w(t) {
    this._w = t, this._onChangeCallback();
  }
  set(t, e, n, s) {
    return this._x = t, this._y = e, this._z = n, this._w = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._w);
  }
  copy(t) {
    return this._x = t.x, this._y = t.y, this._z = t.z, this._w = t.w, this._onChangeCallback(), this;
  }
  setFromEuler(t, e = !0) {
    const n = t._x, s = t._y, r = t._z, a = t._order, o = Math.cos, c = Math.sin, l = o(n / 2), h = o(s / 2), u = o(r / 2), f = c(n / 2), p = c(s / 2), g = c(r / 2);
    switch (a) {
      case "XYZ":
        this._x = f * h * u + l * p * g, this._y = l * p * u - f * h * g, this._z = l * h * g + f * p * u, this._w = l * h * u - f * p * g;
        break;
      case "YXZ":
        this._x = f * h * u + l * p * g, this._y = l * p * u - f * h * g, this._z = l * h * g - f * p * u, this._w = l * h * u + f * p * g;
        break;
      case "ZXY":
        this._x = f * h * u - l * p * g, this._y = l * p * u + f * h * g, this._z = l * h * g + f * p * u, this._w = l * h * u - f * p * g;
        break;
      case "ZYX":
        this._x = f * h * u - l * p * g, this._y = l * p * u + f * h * g, this._z = l * h * g - f * p * u, this._w = l * h * u + f * p * g;
        break;
      case "YZX":
        this._x = f * h * u + l * p * g, this._y = l * p * u + f * h * g, this._z = l * h * g - f * p * u, this._w = l * h * u - f * p * g;
        break;
      case "XZY":
        this._x = f * h * u - l * p * g, this._y = l * p * u - f * h * g, this._z = l * h * g + f * p * u, this._w = l * h * u + f * p * g;
        break;
      default:
        console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: " + a);
    }
    return e === !0 && this._onChangeCallback(), this;
  }
  setFromAxisAngle(t, e) {
    const n = e / 2, s = Math.sin(n);
    return this._x = t.x * s, this._y = t.y * s, this._z = t.z * s, this._w = Math.cos(n), this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t) {
    const e = t.elements, n = e[0], s = e[4], r = e[8], a = e[1], o = e[5], c = e[9], l = e[2], h = e[6], u = e[10], f = n + o + u;
    if (f > 0) {
      const p = 0.5 / Math.sqrt(f + 1);
      this._w = 0.25 / p, this._x = (h - c) * p, this._y = (r - l) * p, this._z = (a - s) * p;
    } else if (n > o && n > u) {
      const p = 2 * Math.sqrt(1 + n - o - u);
      this._w = (h - c) / p, this._x = 0.25 * p, this._y = (s + a) / p, this._z = (r + l) / p;
    } else if (o > u) {
      const p = 2 * Math.sqrt(1 + o - n - u);
      this._w = (r - l) / p, this._x = (s + a) / p, this._y = 0.25 * p, this._z = (c + h) / p;
    } else {
      const p = 2 * Math.sqrt(1 + u - n - o);
      this._w = (a - s) / p, this._x = (r + l) / p, this._y = (c + h) / p, this._z = 0.25 * p;
    }
    return this._onChangeCallback(), this;
  }
  setFromUnitVectors(t, e) {
    let n = t.dot(e) + 1;
    return n < Number.EPSILON ? (n = 0, Math.abs(t.x) > Math.abs(t.z) ? (this._x = -t.y, this._y = t.x, this._z = 0, this._w = n) : (this._x = 0, this._y = -t.z, this._z = t.y, this._w = n)) : (this._x = t.y * e.z - t.z * e.y, this._y = t.z * e.x - t.x * e.z, this._z = t.x * e.y - t.y * e.x, this._w = n), this.normalize();
  }
  angleTo(t) {
    return 2 * Math.acos(Math.abs(Le(this.dot(t), -1, 1)));
  }
  rotateTowards(t, e) {
    const n = this.angleTo(t);
    if (n === 0) return this;
    const s = Math.min(1, e / n);
    return this.slerp(t, s), this;
  }
  identity() {
    return this.set(0, 0, 0, 1);
  }
  invert() {
    return this.conjugate();
  }
  conjugate() {
    return this._x *= -1, this._y *= -1, this._z *= -1, this._onChangeCallback(), this;
  }
  dot(t) {
    return this._x * t._x + this._y * t._y + this._z * t._z + this._w * t._w;
  }
  lengthSq() {
    return this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w;
  }
  length() {
    return Math.sqrt(this._x * this._x + this._y * this._y + this._z * this._z + this._w * this._w);
  }
  normalize() {
    let t = this.length();
    return t === 0 ? (this._x = 0, this._y = 0, this._z = 0, this._w = 1) : (t = 1 / t, this._x = this._x * t, this._y = this._y * t, this._z = this._z * t, this._w = this._w * t), this._onChangeCallback(), this;
  }
  multiply(t) {
    return this.multiplyQuaternions(this, t);
  }
  premultiply(t) {
    return this.multiplyQuaternions(t, this);
  }
  multiplyQuaternions(t, e) {
    const n = t._x, s = t._y, r = t._z, a = t._w, o = e._x, c = e._y, l = e._z, h = e._w;
    return this._x = n * h + a * o + s * l - r * c, this._y = s * h + a * c + r * o - n * l, this._z = r * h + a * l + n * c - s * o, this._w = a * h - n * o - s * c - r * l, this._onChangeCallback(), this;
  }
  slerp(t, e) {
    if (e === 0) return this;
    if (e === 1) return this.copy(t);
    const n = this._x, s = this._y, r = this._z, a = this._w;
    let o = a * t._w + n * t._x + s * t._y + r * t._z;
    if (o < 0 ? (this._w = -t._w, this._x = -t._x, this._y = -t._y, this._z = -t._z, o = -o) : this.copy(t), o >= 1)
      return this._w = a, this._x = n, this._y = s, this._z = r, this;
    const c = 1 - o * o;
    if (c <= Number.EPSILON) {
      const p = 1 - e;
      return this._w = p * a + e * this._w, this._x = p * n + e * this._x, this._y = p * s + e * this._y, this._z = p * r + e * this._z, this.normalize(), this;
    }
    const l = Math.sqrt(c), h = Math.atan2(l, o), u = Math.sin((1 - e) * h) / l, f = Math.sin(e * h) / l;
    return this._w = a * u + this._w * f, this._x = n * u + this._x * f, this._y = s * u + this._y * f, this._z = r * u + this._z * f, this._onChangeCallback(), this;
  }
  slerpQuaternions(t, e, n) {
    return this.copy(t).slerp(e, n);
  }
  random() {
    const t = Math.random(), e = Math.sqrt(1 - t), n = Math.sqrt(t), s = 2 * Math.PI * Math.random(), r = 2 * Math.PI * Math.random();
    return this.set(
      e * Math.cos(s),
      n * Math.sin(r),
      n * Math.cos(r),
      e * Math.sin(s)
    );
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._w === this._w;
  }
  fromArray(t, e = 0) {
    return this._x = t[e], this._y = t[e + 1], this._z = t[e + 2], this._w = t[e + 3], this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._w, t;
  }
  fromBufferAttribute(t, e) {
    return this._x = t.getX(e), this._y = t.getY(e), this._z = t.getZ(e), this._w = t.getW(e), this._onChangeCallback(), this;
  }
  toJSON() {
    return this.toArray();
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._w;
  }
}
class D {
  constructor(t = 0, e = 0, n = 0) {
    D.prototype.isVector3 = !0, this.x = t, this.y = e, this.z = n;
  }
  set(t, e, n) {
    return n === void 0 && (n = this.z), this.x = t, this.y = e, this.z = n, this;
  }
  setScalar(t) {
    return this.x = t, this.y = t, this.z = t, this;
  }
  setX(t) {
    return this.x = t, this;
  }
  setY(t) {
    return this.y = t, this;
  }
  setZ(t) {
    return this.z = t, this;
  }
  setComponent(t, e) {
    switch (t) {
      case 0:
        this.x = e;
        break;
      case 1:
        this.y = e;
        break;
      case 2:
        this.z = e;
        break;
      default:
        throw new Error("index is out of range: " + t);
    }
    return this;
  }
  getComponent(t) {
    switch (t) {
      case 0:
        return this.x;
      case 1:
        return this.y;
      case 2:
        return this.z;
      default:
        throw new Error("index is out of range: " + t);
    }
  }
  clone() {
    return new this.constructor(this.x, this.y, this.z);
  }
  copy(t) {
    return this.x = t.x, this.y = t.y, this.z = t.z, this;
  }
  add(t) {
    return this.x += t.x, this.y += t.y, this.z += t.z, this;
  }
  addScalar(t) {
    return this.x += t, this.y += t, this.z += t, this;
  }
  addVectors(t, e) {
    return this.x = t.x + e.x, this.y = t.y + e.y, this.z = t.z + e.z, this;
  }
  addScaledVector(t, e) {
    return this.x += t.x * e, this.y += t.y * e, this.z += t.z * e, this;
  }
  sub(t) {
    return this.x -= t.x, this.y -= t.y, this.z -= t.z, this;
  }
  subScalar(t) {
    return this.x -= t, this.y -= t, this.z -= t, this;
  }
  subVectors(t, e) {
    return this.x = t.x - e.x, this.y = t.y - e.y, this.z = t.z - e.z, this;
  }
  multiply(t) {
    return this.x *= t.x, this.y *= t.y, this.z *= t.z, this;
  }
  multiplyScalar(t) {
    return this.x *= t, this.y *= t, this.z *= t, this;
  }
  multiplyVectors(t, e) {
    return this.x = t.x * e.x, this.y = t.y * e.y, this.z = t.z * e.z, this;
  }
  applyEuler(t) {
    return this.applyQuaternion(La.setFromEuler(t));
  }
  applyAxisAngle(t, e) {
    return this.applyQuaternion(La.setFromAxisAngle(t, e));
  }
  applyMatrix3(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[3] * n + r[6] * s, this.y = r[1] * e + r[4] * n + r[7] * s, this.z = r[2] * e + r[5] * n + r[8] * s, this;
  }
  applyNormalMatrix(t) {
    return this.applyMatrix3(t).normalize();
  }
  applyMatrix4(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements, a = 1 / (r[3] * e + r[7] * n + r[11] * s + r[15]);
    return this.x = (r[0] * e + r[4] * n + r[8] * s + r[12]) * a, this.y = (r[1] * e + r[5] * n + r[9] * s + r[13]) * a, this.z = (r[2] * e + r[6] * n + r[10] * s + r[14]) * a, this;
  }
  applyQuaternion(t) {
    const e = this.x, n = this.y, s = this.z, r = t.x, a = t.y, o = t.z, c = t.w, l = 2 * (a * s - o * n), h = 2 * (o * e - r * s), u = 2 * (r * n - a * e);
    return this.x = e + c * l + a * u - o * h, this.y = n + c * h + o * l - r * u, this.z = s + c * u + r * h - a * l, this;
  }
  project(t) {
    return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix);
  }
  unproject(t) {
    return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld);
  }
  transformDirection(t) {
    const e = this.x, n = this.y, s = this.z, r = t.elements;
    return this.x = r[0] * e + r[4] * n + r[8] * s, this.y = r[1] * e + r[5] * n + r[9] * s, this.z = r[2] * e + r[6] * n + r[10] * s, this.normalize();
  }
  divide(t) {
    return this.x /= t.x, this.y /= t.y, this.z /= t.z, this;
  }
  divideScalar(t) {
    return this.multiplyScalar(1 / t);
  }
  min(t) {
    return this.x = Math.min(this.x, t.x), this.y = Math.min(this.y, t.y), this.z = Math.min(this.z, t.z), this;
  }
  max(t) {
    return this.x = Math.max(this.x, t.x), this.y = Math.max(this.y, t.y), this.z = Math.max(this.z, t.z), this;
  }
  clamp(t, e) {
    return this.x = Math.max(t.x, Math.min(e.x, this.x)), this.y = Math.max(t.y, Math.min(e.y, this.y)), this.z = Math.max(t.z, Math.min(e.z, this.z)), this;
  }
  clampScalar(t, e) {
    return this.x = Math.max(t, Math.min(e, this.x)), this.y = Math.max(t, Math.min(e, this.y)), this.z = Math.max(t, Math.min(e, this.z)), this;
  }
  clampLength(t, e) {
    const n = this.length();
    return this.divideScalar(n || 1).multiplyScalar(Math.max(t, Math.min(e, n)));
  }
  floor() {
    return this.x = Math.floor(this.x), this.y = Math.floor(this.y), this.z = Math.floor(this.z), this;
  }
  ceil() {
    return this.x = Math.ceil(this.x), this.y = Math.ceil(this.y), this.z = Math.ceil(this.z), this;
  }
  round() {
    return this.x = Math.round(this.x), this.y = Math.round(this.y), this.z = Math.round(this.z), this;
  }
  roundToZero() {
    return this.x = Math.trunc(this.x), this.y = Math.trunc(this.y), this.z = Math.trunc(this.z), this;
  }
  negate() {
    return this.x = -this.x, this.y = -this.y, this.z = -this.z, this;
  }
  dot(t) {
    return this.x * t.x + this.y * t.y + this.z * t.z;
  }
  // TODO lengthSquared?
  lengthSq() {
    return this.x * this.x + this.y * this.y + this.z * this.z;
  }
  length() {
    return Math.sqrt(this.x * this.x + this.y * this.y + this.z * this.z);
  }
  manhattanLength() {
    return Math.abs(this.x) + Math.abs(this.y) + Math.abs(this.z);
  }
  normalize() {
    return this.divideScalar(this.length() || 1);
  }
  setLength(t) {
    return this.normalize().multiplyScalar(t);
  }
  lerp(t, e) {
    return this.x += (t.x - this.x) * e, this.y += (t.y - this.y) * e, this.z += (t.z - this.z) * e, this;
  }
  lerpVectors(t, e, n) {
    return this.x = t.x + (e.x - t.x) * n, this.y = t.y + (e.y - t.y) * n, this.z = t.z + (e.z - t.z) * n, this;
  }
  cross(t) {
    return this.crossVectors(this, t);
  }
  crossVectors(t, e) {
    const n = t.x, s = t.y, r = t.z, a = e.x, o = e.y, c = e.z;
    return this.x = s * c - r * o, this.y = r * a - n * c, this.z = n * o - s * a, this;
  }
  projectOnVector(t) {
    const e = t.lengthSq();
    if (e === 0) return this.set(0, 0, 0);
    const n = t.dot(this) / e;
    return this.copy(t).multiplyScalar(n);
  }
  projectOnPlane(t) {
    return Rr.copy(this).projectOnVector(t), this.sub(Rr);
  }
  reflect(t) {
    return this.sub(Rr.copy(t).multiplyScalar(2 * this.dot(t)));
  }
  angleTo(t) {
    const e = Math.sqrt(this.lengthSq() * t.lengthSq());
    if (e === 0) return Math.PI / 2;
    const n = this.dot(t) / e;
    return Math.acos(Le(n, -1, 1));
  }
  distanceTo(t) {
    return Math.sqrt(this.distanceToSquared(t));
  }
  distanceToSquared(t) {
    const e = this.x - t.x, n = this.y - t.y, s = this.z - t.z;
    return e * e + n * n + s * s;
  }
  manhattanDistanceTo(t) {
    return Math.abs(this.x - t.x) + Math.abs(this.y - t.y) + Math.abs(this.z - t.z);
  }
  setFromSpherical(t) {
    return this.setFromSphericalCoords(t.radius, t.phi, t.theta);
  }
  setFromSphericalCoords(t, e, n) {
    const s = Math.sin(e) * t;
    return this.x = s * Math.sin(n), this.y = Math.cos(e) * t, this.z = s * Math.cos(n), this;
  }
  setFromCylindrical(t) {
    return this.setFromCylindricalCoords(t.radius, t.theta, t.y);
  }
  setFromCylindricalCoords(t, e, n) {
    return this.x = t * Math.sin(e), this.y = n, this.z = t * Math.cos(e), this;
  }
  setFromMatrixPosition(t) {
    const e = t.elements;
    return this.x = e[12], this.y = e[13], this.z = e[14], this;
  }
  setFromMatrixScale(t) {
    const e = this.setFromMatrixColumn(t, 0).length(), n = this.setFromMatrixColumn(t, 1).length(), s = this.setFromMatrixColumn(t, 2).length();
    return this.x = e, this.y = n, this.z = s, this;
  }
  setFromMatrixColumn(t, e) {
    return this.fromArray(t.elements, e * 4);
  }
  setFromMatrix3Column(t, e) {
    return this.fromArray(t.elements, e * 3);
  }
  setFromEuler(t) {
    return this.x = t._x, this.y = t._y, this.z = t._z, this;
  }
  setFromColor(t) {
    return this.x = t.r, this.y = t.g, this.z = t.b, this;
  }
  equals(t) {
    return t.x === this.x && t.y === this.y && t.z === this.z;
  }
  fromArray(t, e = 0) {
    return this.x = t[e], this.y = t[e + 1], this.z = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.x, t[e + 1] = this.y, t[e + 2] = this.z, t;
  }
  fromBufferAttribute(t, e) {
    return this.x = t.getX(e), this.y = t.getY(e), this.z = t.getZ(e), this;
  }
  random() {
    return this.x = Math.random(), this.y = Math.random(), this.z = Math.random(), this;
  }
  randomDirection() {
    const t = (Math.random() - 0.5) * 2, e = Math.random() * Math.PI * 2, n = Math.sqrt(1 - t ** 2);
    return this.x = n * Math.cos(e), this.y = n * Math.sin(e), this.z = t, this;
  }
  *[Symbol.iterator]() {
    yield this.x, yield this.y, yield this.z;
  }
}
const Rr = /* @__PURE__ */ new D(), La = /* @__PURE__ */ new De();
class Oe {
  constructor(t = new D(1 / 0, 1 / 0, 1 / 0), e = new D(-1 / 0, -1 / 0, -1 / 0)) {
    this.isBox3 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromArray(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e += 3)
      this.expandByPoint(rn.fromArray(t, e));
    return this;
  }
  setFromBufferAttribute(t) {
    this.makeEmpty();
    for (let e = 0, n = t.count; e < n; e++)
      this.expandByPoint(rn.fromBufferAttribute(t, e));
    return this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = rn.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  setFromObject(t, e = !1) {
    return this.makeEmpty(), this.expandByObject(t, e);
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = this.min.z = 1 / 0, this.max.x = this.max.y = this.max.z = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y || this.max.z < this.min.z;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  expandByObject(t, e = !1) {
    t.updateWorldMatrix(!1, !1);
    const n = t.geometry;
    if (n !== void 0) {
      const r = n.getAttribute("position");
      if (e === !0 && r !== void 0 && t.isInstancedMesh !== !0)
        for (let a = 0, o = r.count; a < o; a++)
          t.isMesh === !0 ? t.getVertexPosition(a, rn) : rn.fromBufferAttribute(r, a), rn.applyMatrix4(t.matrixWorld), this.expandByPoint(rn);
      else
        t.boundingBox !== void 0 ? (t.boundingBox === null && t.computeBoundingBox(), Ss.copy(t.boundingBox)) : (n.boundingBox === null && n.computeBoundingBox(), Ss.copy(n.boundingBox)), Ss.applyMatrix4(t.matrixWorld), this.union(Ss);
    }
    const s = t.children;
    for (let r = 0, a = s.length; r < a; r++)
      this.expandByObject(s[r], e);
    return this;
  }
  containsPoint(t) {
    return !(t.x < this.min.x || t.x > this.max.x || t.y < this.min.y || t.y > this.max.y || t.z < this.min.z || t.z > this.max.z);
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y && this.min.z <= t.min.z && t.max.z <= this.max.z;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y),
      (t.z - this.min.z) / (this.max.z - this.min.z)
    );
  }
  intersectsBox(t) {
    return !(t.max.x < this.min.x || t.min.x > this.max.x || t.max.y < this.min.y || t.min.y > this.max.y || t.max.z < this.min.z || t.min.z > this.max.z);
  }
  intersectsSphere(t) {
    return this.clampPoint(t.center, rn), rn.distanceToSquared(t.center) <= t.radius * t.radius;
  }
  intersectsPlane(t) {
    let e, n;
    return t.normal.x > 0 ? (e = t.normal.x * this.min.x, n = t.normal.x * this.max.x) : (e = t.normal.x * this.max.x, n = t.normal.x * this.min.x), t.normal.y > 0 ? (e += t.normal.y * this.min.y, n += t.normal.y * this.max.y) : (e += t.normal.y * this.max.y, n += t.normal.y * this.min.y), t.normal.z > 0 ? (e += t.normal.z * this.min.z, n += t.normal.z * this.max.z) : (e += t.normal.z * this.max.z, n += t.normal.z * this.min.z), e <= -t.constant && n >= -t.constant;
  }
  intersectsTriangle(t) {
    if (this.isEmpty())
      return !1;
    this.getCenter(Ki), bs.subVectors(this.max, Ki), Mi.subVectors(t.a, Ki), Si.subVectors(t.b, Ki), bi.subVectors(t.c, Ki), Dn.subVectors(Si, Mi), Un.subVectors(bi, Si), Jn.subVectors(Mi, bi);
    let e = [
      0,
      -Dn.z,
      Dn.y,
      0,
      -Un.z,
      Un.y,
      0,
      -Jn.z,
      Jn.y,
      Dn.z,
      0,
      -Dn.x,
      Un.z,
      0,
      -Un.x,
      Jn.z,
      0,
      -Jn.x,
      -Dn.y,
      Dn.x,
      0,
      -Un.y,
      Un.x,
      0,
      -Jn.y,
      Jn.x,
      0
    ];
    return !Cr(e, Mi, Si, bi, bs) || (e = [1, 0, 0, 0, 1, 0, 0, 0, 1], !Cr(e, Mi, Si, bi, bs)) ? !1 : (Es.crossVectors(Dn, Un), e = [Es.x, Es.y, Es.z], Cr(e, Mi, Si, bi, bs));
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, rn).distanceTo(t);
  }
  getBoundingSphere(t) {
    return this.isEmpty() ? t.makeEmpty() : (this.getCenter(t.center), t.radius = this.getSize(rn).length() * 0.5), t;
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  applyMatrix4(t) {
    return this.isEmpty() ? this : (_n[0].set(this.min.x, this.min.y, this.min.z).applyMatrix4(t), _n[1].set(this.min.x, this.min.y, this.max.z).applyMatrix4(t), _n[2].set(this.min.x, this.max.y, this.min.z).applyMatrix4(t), _n[3].set(this.min.x, this.max.y, this.max.z).applyMatrix4(t), _n[4].set(this.max.x, this.min.y, this.min.z).applyMatrix4(t), _n[5].set(this.max.x, this.min.y, this.max.z).applyMatrix4(t), _n[6].set(this.max.x, this.max.y, this.min.z).applyMatrix4(t), _n[7].set(this.max.x, this.max.y, this.max.z).applyMatrix4(t), this.setFromPoints(_n), this);
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
const _n = [
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D(),
  /* @__PURE__ */ new D()
], rn = /* @__PURE__ */ new D(), Ss = /* @__PURE__ */ new Oe(), Mi = /* @__PURE__ */ new D(), Si = /* @__PURE__ */ new D(), bi = /* @__PURE__ */ new D(), Dn = /* @__PURE__ */ new D(), Un = /* @__PURE__ */ new D(), Jn = /* @__PURE__ */ new D(), Ki = /* @__PURE__ */ new D(), bs = /* @__PURE__ */ new D(), Es = /* @__PURE__ */ new D(), Qn = /* @__PURE__ */ new D();
function Cr(i, t, e, n, s) {
  for (let r = 0, a = i.length - 3; r <= a; r += 3) {
    Qn.fromArray(i, r);
    const o = s.x * Math.abs(Qn.x) + s.y * Math.abs(Qn.y) + s.z * Math.abs(Qn.z), c = t.dot(Qn), l = e.dot(Qn), h = n.dot(Qn);
    if (Math.max(-Math.max(c, l, h), Math.min(c, l, h)) > o)
      return !1;
  }
  return !0;
}
const Wh = /* @__PURE__ */ new Oe(), Ji = /* @__PURE__ */ new D(), Pr = /* @__PURE__ */ new D();
class ys {
  constructor(t = new D(), e = -1) {
    this.isSphere = !0, this.center = t, this.radius = e;
  }
  set(t, e) {
    return this.center.copy(t), this.radius = e, this;
  }
  setFromPoints(t, e) {
    const n = this.center;
    e !== void 0 ? n.copy(e) : Wh.setFromPoints(t).getCenter(n);
    let s = 0;
    for (let r = 0, a = t.length; r < a; r++)
      s = Math.max(s, n.distanceToSquared(t[r]));
    return this.radius = Math.sqrt(s), this;
  }
  copy(t) {
    return this.center.copy(t.center), this.radius = t.radius, this;
  }
  isEmpty() {
    return this.radius < 0;
  }
  makeEmpty() {
    return this.center.set(0, 0, 0), this.radius = -1, this;
  }
  containsPoint(t) {
    return t.distanceToSquared(this.center) <= this.radius * this.radius;
  }
  distanceToPoint(t) {
    return t.distanceTo(this.center) - this.radius;
  }
  intersectsSphere(t) {
    const e = this.radius + t.radius;
    return t.center.distanceToSquared(this.center) <= e * e;
  }
  intersectsBox(t) {
    return t.intersectsSphere(this);
  }
  intersectsPlane(t) {
    return Math.abs(t.distanceToPoint(this.center)) <= this.radius;
  }
  clampPoint(t, e) {
    const n = this.center.distanceToSquared(t);
    return e.copy(t), n > this.radius * this.radius && (e.sub(this.center).normalize(), e.multiplyScalar(this.radius).add(this.center)), e;
  }
  getBoundingBox(t) {
    return this.isEmpty() ? (t.makeEmpty(), t) : (t.set(this.center, this.center), t.expandByScalar(this.radius), t);
  }
  applyMatrix4(t) {
    return this.center.applyMatrix4(t), this.radius = this.radius * t.getMaxScaleOnAxis(), this;
  }
  translate(t) {
    return this.center.add(t), this;
  }
  expandByPoint(t) {
    if (this.isEmpty())
      return this.center.copy(t), this.radius = 0, this;
    Ji.subVectors(t, this.center);
    const e = Ji.lengthSq();
    if (e > this.radius * this.radius) {
      const n = Math.sqrt(e), s = (n - this.radius) * 0.5;
      this.center.addScaledVector(Ji, s / n), this.radius += s;
    }
    return this;
  }
  union(t) {
    return t.isEmpty() ? this : this.isEmpty() ? (this.copy(t), this) : (this.center.equals(t.center) === !0 ? this.radius = Math.max(this.radius, t.radius) : (Pr.subVectors(t.center, this.center).setLength(t.radius), this.expandByPoint(Ji.copy(t.center).add(Pr)), this.expandByPoint(Ji.copy(t.center).sub(Pr))), this);
  }
  equals(t) {
    return t.center.equals(this.center) && t.radius === this.radius;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const vn = /* @__PURE__ */ new D(), Lr = /* @__PURE__ */ new D(), ws = /* @__PURE__ */ new D(), Nn = /* @__PURE__ */ new D(), Ir = /* @__PURE__ */ new D(), Ts = /* @__PURE__ */ new D(), Dr = /* @__PURE__ */ new D();
class Lo {
  constructor(t = new D(), e = new D(0, 0, -1)) {
    this.origin = t, this.direction = e;
  }
  set(t, e) {
    return this.origin.copy(t), this.direction.copy(e), this;
  }
  copy(t) {
    return this.origin.copy(t.origin), this.direction.copy(t.direction), this;
  }
  at(t, e) {
    return e.copy(this.origin).addScaledVector(this.direction, t);
  }
  lookAt(t) {
    return this.direction.copy(t).sub(this.origin).normalize(), this;
  }
  recast(t) {
    return this.origin.copy(this.at(t, vn)), this;
  }
  closestPointToPoint(t, e) {
    e.subVectors(t, this.origin);
    const n = e.dot(this.direction);
    return n < 0 ? e.copy(this.origin) : e.copy(this.origin).addScaledVector(this.direction, n);
  }
  distanceToPoint(t) {
    return Math.sqrt(this.distanceSqToPoint(t));
  }
  distanceSqToPoint(t) {
    const e = vn.subVectors(t, this.origin).dot(this.direction);
    return e < 0 ? this.origin.distanceToSquared(t) : (vn.copy(this.origin).addScaledVector(this.direction, e), vn.distanceToSquared(t));
  }
  distanceSqToSegment(t, e, n, s) {
    Lr.copy(t).add(e).multiplyScalar(0.5), ws.copy(e).sub(t).normalize(), Nn.copy(this.origin).sub(Lr);
    const r = t.distanceTo(e) * 0.5, a = -this.direction.dot(ws), o = Nn.dot(this.direction), c = -Nn.dot(ws), l = Nn.lengthSq(), h = Math.abs(1 - a * a);
    let u, f, p, g;
    if (h > 0)
      if (u = a * c - o, f = a * o - c, g = r * h, u >= 0)
        if (f >= -g)
          if (f <= g) {
            const x = 1 / h;
            u *= x, f *= x, p = u * (u + a * f + 2 * o) + f * (a * u + f + 2 * c) + l;
          } else
            f = r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * c) + l;
        else
          f = -r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * c) + l;
      else
        f <= -g ? (u = Math.max(0, -(-a * r + o)), f = u > 0 ? -r : Math.min(Math.max(-r, -c), r), p = -u * u + f * (f + 2 * c) + l) : f <= g ? (u = 0, f = Math.min(Math.max(-r, -c), r), p = f * (f + 2 * c) + l) : (u = Math.max(0, -(a * r + o)), f = u > 0 ? r : Math.min(Math.max(-r, -c), r), p = -u * u + f * (f + 2 * c) + l);
    else
      f = a > 0 ? -r : r, u = Math.max(0, -(a * f + o)), p = -u * u + f * (f + 2 * c) + l;
    return n && n.copy(this.origin).addScaledVector(this.direction, u), s && s.copy(Lr).addScaledVector(ws, f), p;
  }
  intersectSphere(t, e) {
    vn.subVectors(t.center, this.origin);
    const n = vn.dot(this.direction), s = vn.dot(vn) - n * n, r = t.radius * t.radius;
    if (s > r) return null;
    const a = Math.sqrt(r - s), o = n - a, c = n + a;
    return c < 0 ? null : o < 0 ? this.at(c, e) : this.at(o, e);
  }
  intersectsSphere(t) {
    return this.distanceSqToPoint(t.center) <= t.radius * t.radius;
  }
  distanceToPlane(t) {
    const e = t.normal.dot(this.direction);
    if (e === 0)
      return t.distanceToPoint(this.origin) === 0 ? 0 : null;
    const n = -(this.origin.dot(t.normal) + t.constant) / e;
    return n >= 0 ? n : null;
  }
  intersectPlane(t, e) {
    const n = this.distanceToPlane(t);
    return n === null ? null : this.at(n, e);
  }
  intersectsPlane(t) {
    const e = t.distanceToPoint(this.origin);
    return e === 0 || t.normal.dot(this.direction) * e < 0;
  }
  intersectBox(t, e) {
    let n, s, r, a, o, c;
    const l = 1 / this.direction.x, h = 1 / this.direction.y, u = 1 / this.direction.z, f = this.origin;
    return l >= 0 ? (n = (t.min.x - f.x) * l, s = (t.max.x - f.x) * l) : (n = (t.max.x - f.x) * l, s = (t.min.x - f.x) * l), h >= 0 ? (r = (t.min.y - f.y) * h, a = (t.max.y - f.y) * h) : (r = (t.max.y - f.y) * h, a = (t.min.y - f.y) * h), n > a || r > s || ((r > n || isNaN(n)) && (n = r), (a < s || isNaN(s)) && (s = a), u >= 0 ? (o = (t.min.z - f.z) * u, c = (t.max.z - f.z) * u) : (o = (t.max.z - f.z) * u, c = (t.min.z - f.z) * u), n > c || o > s) || ((o > n || n !== n) && (n = o), (c < s || s !== s) && (s = c), s < 0) ? null : this.at(n >= 0 ? n : s, e);
  }
  intersectsBox(t) {
    return this.intersectBox(t, vn) !== null;
  }
  intersectTriangle(t, e, n, s, r) {
    Ir.subVectors(e, t), Ts.subVectors(n, t), Dr.crossVectors(Ir, Ts);
    let a = this.direction.dot(Dr), o;
    if (a > 0) {
      if (s) return null;
      o = 1;
    } else if (a < 0)
      o = -1, a = -a;
    else
      return null;
    Nn.subVectors(this.origin, t);
    const c = o * this.direction.dot(Ts.crossVectors(Nn, Ts));
    if (c < 0)
      return null;
    const l = o * this.direction.dot(Ir.cross(Nn));
    if (l < 0 || c + l > a)
      return null;
    const h = -o * Nn.dot(Dr);
    return h < 0 ? null : this.at(h / a, r);
  }
  applyMatrix4(t) {
    return this.origin.applyMatrix4(t), this.direction.transformDirection(t), this;
  }
  equals(t) {
    return t.origin.equals(this.origin) && t.direction.equals(this.direction);
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class he {
  constructor(t, e, n, s, r, a, o, c, l, h, u, f, p, g, x, m) {
    he.prototype.isMatrix4 = !0, this.elements = [
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ], t !== void 0 && this.set(t, e, n, s, r, a, o, c, l, h, u, f, p, g, x, m);
  }
  set(t, e, n, s, r, a, o, c, l, h, u, f, p, g, x, m) {
    const d = this.elements;
    return d[0] = t, d[4] = e, d[8] = n, d[12] = s, d[1] = r, d[5] = a, d[9] = o, d[13] = c, d[2] = l, d[6] = h, d[10] = u, d[14] = f, d[3] = p, d[7] = g, d[11] = x, d[15] = m, this;
  }
  identity() {
    return this.set(
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  clone() {
    return new he().fromArray(this.elements);
  }
  copy(t) {
    const e = this.elements, n = t.elements;
    return e[0] = n[0], e[1] = n[1], e[2] = n[2], e[3] = n[3], e[4] = n[4], e[5] = n[5], e[6] = n[6], e[7] = n[7], e[8] = n[8], e[9] = n[9], e[10] = n[10], e[11] = n[11], e[12] = n[12], e[13] = n[13], e[14] = n[14], e[15] = n[15], this;
  }
  copyPosition(t) {
    const e = this.elements, n = t.elements;
    return e[12] = n[12], e[13] = n[13], e[14] = n[14], this;
  }
  setFromMatrix3(t) {
    const e = t.elements;
    return this.set(
      e[0],
      e[3],
      e[6],
      0,
      e[1],
      e[4],
      e[7],
      0,
      e[2],
      e[5],
      e[8],
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractBasis(t, e, n) {
    return t.setFromMatrixColumn(this, 0), e.setFromMatrixColumn(this, 1), n.setFromMatrixColumn(this, 2), this;
  }
  makeBasis(t, e, n) {
    return this.set(
      t.x,
      e.x,
      n.x,
      0,
      t.y,
      e.y,
      n.y,
      0,
      t.z,
      e.z,
      n.z,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  extractRotation(t) {
    const e = this.elements, n = t.elements, s = 1 / Ei.setFromMatrixColumn(t, 0).length(), r = 1 / Ei.setFromMatrixColumn(t, 1).length(), a = 1 / Ei.setFromMatrixColumn(t, 2).length();
    return e[0] = n[0] * s, e[1] = n[1] * s, e[2] = n[2] * s, e[3] = 0, e[4] = n[4] * r, e[5] = n[5] * r, e[6] = n[6] * r, e[7] = 0, e[8] = n[8] * a, e[9] = n[9] * a, e[10] = n[10] * a, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromEuler(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z, a = Math.cos(n), o = Math.sin(n), c = Math.cos(s), l = Math.sin(s), h = Math.cos(r), u = Math.sin(r);
    if (t.order === "XYZ") {
      const f = a * h, p = a * u, g = o * h, x = o * u;
      e[0] = c * h, e[4] = -c * u, e[8] = l, e[1] = p + g * l, e[5] = f - x * l, e[9] = -o * c, e[2] = x - f * l, e[6] = g + p * l, e[10] = a * c;
    } else if (t.order === "YXZ") {
      const f = c * h, p = c * u, g = l * h, x = l * u;
      e[0] = f + x * o, e[4] = g * o - p, e[8] = a * l, e[1] = a * u, e[5] = a * h, e[9] = -o, e[2] = p * o - g, e[6] = x + f * o, e[10] = a * c;
    } else if (t.order === "ZXY") {
      const f = c * h, p = c * u, g = l * h, x = l * u;
      e[0] = f - x * o, e[4] = -a * u, e[8] = g + p * o, e[1] = p + g * o, e[5] = a * h, e[9] = x - f * o, e[2] = -a * l, e[6] = o, e[10] = a * c;
    } else if (t.order === "ZYX") {
      const f = a * h, p = a * u, g = o * h, x = o * u;
      e[0] = c * h, e[4] = g * l - p, e[8] = f * l + x, e[1] = c * u, e[5] = x * l + f, e[9] = p * l - g, e[2] = -l, e[6] = o * c, e[10] = a * c;
    } else if (t.order === "YZX") {
      const f = a * c, p = a * l, g = o * c, x = o * l;
      e[0] = c * h, e[4] = x - f * u, e[8] = g * u + p, e[1] = u, e[5] = a * h, e[9] = -o * h, e[2] = -l * h, e[6] = p * u + g, e[10] = f - x * u;
    } else if (t.order === "XZY") {
      const f = a * c, p = a * l, g = o * c, x = o * l;
      e[0] = c * h, e[4] = -u, e[8] = l * h, e[1] = f * u + x, e[5] = a * h, e[9] = p * u - g, e[2] = g * u - p, e[6] = o * h, e[10] = x * u + f;
    }
    return e[3] = 0, e[7] = 0, e[11] = 0, e[12] = 0, e[13] = 0, e[14] = 0, e[15] = 1, this;
  }
  makeRotationFromQuaternion(t) {
    return this.compose(Xh, t, qh);
  }
  lookAt(t, e, n) {
    const s = this.elements;
    return je.subVectors(t, e), je.lengthSq() === 0 && (je.z = 1), je.normalize(), On.crossVectors(n, je), On.lengthSq() === 0 && (Math.abs(n.z) === 1 ? je.x += 1e-4 : je.z += 1e-4, je.normalize(), On.crossVectors(n, je)), On.normalize(), As.crossVectors(je, On), s[0] = On.x, s[4] = As.x, s[8] = je.x, s[1] = On.y, s[5] = As.y, s[9] = je.y, s[2] = On.z, s[6] = As.z, s[10] = je.z, this;
  }
  multiply(t) {
    return this.multiplyMatrices(this, t);
  }
  premultiply(t) {
    return this.multiplyMatrices(t, this);
  }
  multiplyMatrices(t, e) {
    const n = t.elements, s = e.elements, r = this.elements, a = n[0], o = n[4], c = n[8], l = n[12], h = n[1], u = n[5], f = n[9], p = n[13], g = n[2], x = n[6], m = n[10], d = n[14], w = n[3], y = n[7], v = n[11], L = n[15], T = s[0], b = s[4], U = s[8], M = s[12], E = s[1], V = s[5], G = s[9], tt = s[13], F = s[2], $ = s[6], J = s[10], nt = s[14], X = s[3], et = s[7], it = s[11], Mt = s[15];
    return r[0] = a * T + o * E + c * F + l * X, r[4] = a * b + o * V + c * $ + l * et, r[8] = a * U + o * G + c * J + l * it, r[12] = a * M + o * tt + c * nt + l * Mt, r[1] = h * T + u * E + f * F + p * X, r[5] = h * b + u * V + f * $ + p * et, r[9] = h * U + u * G + f * J + p * it, r[13] = h * M + u * tt + f * nt + p * Mt, r[2] = g * T + x * E + m * F + d * X, r[6] = g * b + x * V + m * $ + d * et, r[10] = g * U + x * G + m * J + d * it, r[14] = g * M + x * tt + m * nt + d * Mt, r[3] = w * T + y * E + v * F + L * X, r[7] = w * b + y * V + v * $ + L * et, r[11] = w * U + y * G + v * J + L * it, r[15] = w * M + y * tt + v * nt + L * Mt, this;
  }
  multiplyScalar(t) {
    const e = this.elements;
    return e[0] *= t, e[4] *= t, e[8] *= t, e[12] *= t, e[1] *= t, e[5] *= t, e[9] *= t, e[13] *= t, e[2] *= t, e[6] *= t, e[10] *= t, e[14] *= t, e[3] *= t, e[7] *= t, e[11] *= t, e[15] *= t, this;
  }
  determinant() {
    const t = this.elements, e = t[0], n = t[4], s = t[8], r = t[12], a = t[1], o = t[5], c = t[9], l = t[13], h = t[2], u = t[6], f = t[10], p = t[14], g = t[3], x = t[7], m = t[11], d = t[15];
    return g * (+r * c * u - s * l * u - r * o * f + n * l * f + s * o * p - n * c * p) + x * (+e * c * p - e * l * f + r * a * f - s * a * p + s * l * h - r * c * h) + m * (+e * l * u - e * o * p - r * a * u + n * a * p + r * o * h - n * l * h) + d * (-s * o * h - e * c * u + e * o * f + s * a * u - n * a * f + n * c * h);
  }
  transpose() {
    const t = this.elements;
    let e;
    return e = t[1], t[1] = t[4], t[4] = e, e = t[2], t[2] = t[8], t[8] = e, e = t[6], t[6] = t[9], t[9] = e, e = t[3], t[3] = t[12], t[12] = e, e = t[7], t[7] = t[13], t[13] = e, e = t[11], t[11] = t[14], t[14] = e, this;
  }
  setPosition(t, e, n) {
    const s = this.elements;
    return t.isVector3 ? (s[12] = t.x, s[13] = t.y, s[14] = t.z) : (s[12] = t, s[13] = e, s[14] = n), this;
  }
  invert() {
    const t = this.elements, e = t[0], n = t[1], s = t[2], r = t[3], a = t[4], o = t[5], c = t[6], l = t[7], h = t[8], u = t[9], f = t[10], p = t[11], g = t[12], x = t[13], m = t[14], d = t[15], w = u * m * l - x * f * l + x * c * p - o * m * p - u * c * d + o * f * d, y = g * f * l - h * m * l - g * c * p + a * m * p + h * c * d - a * f * d, v = h * x * l - g * u * l + g * o * p - a * x * p - h * o * d + a * u * d, L = g * u * c - h * x * c - g * o * f + a * x * f + h * o * m - a * u * m, T = e * w + n * y + s * v + r * L;
    if (T === 0) return this.set(0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0);
    const b = 1 / T;
    return t[0] = w * b, t[1] = (x * f * r - u * m * r - x * s * p + n * m * p + u * s * d - n * f * d) * b, t[2] = (o * m * r - x * c * r + x * s * l - n * m * l - o * s * d + n * c * d) * b, t[3] = (u * c * r - o * f * r - u * s * l + n * f * l + o * s * p - n * c * p) * b, t[4] = y * b, t[5] = (h * m * r - g * f * r + g * s * p - e * m * p - h * s * d + e * f * d) * b, t[6] = (g * c * r - a * m * r - g * s * l + e * m * l + a * s * d - e * c * d) * b, t[7] = (a * f * r - h * c * r + h * s * l - e * f * l - a * s * p + e * c * p) * b, t[8] = v * b, t[9] = (g * u * r - h * x * r - g * n * p + e * x * p + h * n * d - e * u * d) * b, t[10] = (a * x * r - g * o * r + g * n * l - e * x * l - a * n * d + e * o * d) * b, t[11] = (h * o * r - a * u * r - h * n * l + e * u * l + a * n * p - e * o * p) * b, t[12] = L * b, t[13] = (h * x * s - g * u * s + g * n * f - e * x * f - h * n * m + e * u * m) * b, t[14] = (g * o * s - a * x * s - g * n * c + e * x * c + a * n * m - e * o * m) * b, t[15] = (a * u * s - h * o * s + h * n * c - e * u * c - a * n * f + e * o * f) * b, this;
  }
  scale(t) {
    const e = this.elements, n = t.x, s = t.y, r = t.z;
    return e[0] *= n, e[4] *= s, e[8] *= r, e[1] *= n, e[5] *= s, e[9] *= r, e[2] *= n, e[6] *= s, e[10] *= r, e[3] *= n, e[7] *= s, e[11] *= r, this;
  }
  getMaxScaleOnAxis() {
    const t = this.elements, e = t[0] * t[0] + t[1] * t[1] + t[2] * t[2], n = t[4] * t[4] + t[5] * t[5] + t[6] * t[6], s = t[8] * t[8] + t[9] * t[9] + t[10] * t[10];
    return Math.sqrt(Math.max(e, n, s));
  }
  makeTranslation(t, e, n) {
    return t.isVector3 ? this.set(
      1,
      0,
      0,
      t.x,
      0,
      1,
      0,
      t.y,
      0,
      0,
      1,
      t.z,
      0,
      0,
      0,
      1
    ) : this.set(
      1,
      0,
      0,
      t,
      0,
      1,
      0,
      e,
      0,
      0,
      1,
      n,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationX(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      1,
      0,
      0,
      0,
      0,
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationY(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      0,
      n,
      0,
      0,
      1,
      0,
      0,
      -n,
      0,
      e,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationZ(t) {
    const e = Math.cos(t), n = Math.sin(t);
    return this.set(
      e,
      -n,
      0,
      0,
      n,
      e,
      0,
      0,
      0,
      0,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeRotationAxis(t, e) {
    const n = Math.cos(e), s = Math.sin(e), r = 1 - n, a = t.x, o = t.y, c = t.z, l = r * a, h = r * o;
    return this.set(
      l * a + n,
      l * o - s * c,
      l * c + s * o,
      0,
      l * o + s * c,
      h * o + n,
      h * c - s * a,
      0,
      l * c - s * o,
      h * c + s * a,
      r * c * c + n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeScale(t, e, n) {
    return this.set(
      t,
      0,
      0,
      0,
      0,
      e,
      0,
      0,
      0,
      0,
      n,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  makeShear(t, e, n, s, r, a) {
    return this.set(
      1,
      n,
      r,
      0,
      t,
      1,
      a,
      0,
      e,
      s,
      1,
      0,
      0,
      0,
      0,
      1
    ), this;
  }
  compose(t, e, n) {
    const s = this.elements, r = e._x, a = e._y, o = e._z, c = e._w, l = r + r, h = a + a, u = o + o, f = r * l, p = r * h, g = r * u, x = a * h, m = a * u, d = o * u, w = c * l, y = c * h, v = c * u, L = n.x, T = n.y, b = n.z;
    return s[0] = (1 - (x + d)) * L, s[1] = (p + v) * L, s[2] = (g - y) * L, s[3] = 0, s[4] = (p - v) * T, s[5] = (1 - (f + d)) * T, s[6] = (m + w) * T, s[7] = 0, s[8] = (g + y) * b, s[9] = (m - w) * b, s[10] = (1 - (f + x)) * b, s[11] = 0, s[12] = t.x, s[13] = t.y, s[14] = t.z, s[15] = 1, this;
  }
  decompose(t, e, n) {
    const s = this.elements;
    let r = Ei.set(s[0], s[1], s[2]).length();
    const a = Ei.set(s[4], s[5], s[6]).length(), o = Ei.set(s[8], s[9], s[10]).length();
    this.determinant() < 0 && (r = -r), t.x = s[12], t.y = s[13], t.z = s[14], on.copy(this);
    const l = 1 / r, h = 1 / a, u = 1 / o;
    return on.elements[0] *= l, on.elements[1] *= l, on.elements[2] *= l, on.elements[4] *= h, on.elements[5] *= h, on.elements[6] *= h, on.elements[8] *= u, on.elements[9] *= u, on.elements[10] *= u, e.setFromRotationMatrix(on), n.x = r, n.y = a, n.z = o, this;
  }
  makePerspective(t, e, n, s, r, a, o = An) {
    const c = this.elements, l = 2 * r / (e - t), h = 2 * r / (n - s), u = (e + t) / (e - t), f = (n + s) / (n - s);
    let p, g;
    if (o === An)
      p = -(a + r) / (a - r), g = -2 * a * r / (a - r);
    else if (o === nr)
      p = -a / (a - r), g = -a * r / (a - r);
    else
      throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: " + o);
    return c[0] = l, c[4] = 0, c[8] = u, c[12] = 0, c[1] = 0, c[5] = h, c[9] = f, c[13] = 0, c[2] = 0, c[6] = 0, c[10] = p, c[14] = g, c[3] = 0, c[7] = 0, c[11] = -1, c[15] = 0, this;
  }
  makeOrthographic(t, e, n, s, r, a, o = An) {
    const c = this.elements, l = 1 / (e - t), h = 1 / (n - s), u = 1 / (a - r), f = (e + t) * l, p = (n + s) * h;
    let g, x;
    if (o === An)
      g = (a + r) * u, x = -2 * u;
    else if (o === nr)
      g = r * u, x = -1 * u;
    else
      throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: " + o);
    return c[0] = 2 * l, c[4] = 0, c[8] = 0, c[12] = -f, c[1] = 0, c[5] = 2 * h, c[9] = 0, c[13] = -p, c[2] = 0, c[6] = 0, c[10] = x, c[14] = -g, c[3] = 0, c[7] = 0, c[11] = 0, c[15] = 1, this;
  }
  equals(t) {
    const e = this.elements, n = t.elements;
    for (let s = 0; s < 16; s++)
      if (e[s] !== n[s]) return !1;
    return !0;
  }
  fromArray(t, e = 0) {
    for (let n = 0; n < 16; n++)
      this.elements[n] = t[n + e];
    return this;
  }
  toArray(t = [], e = 0) {
    const n = this.elements;
    return t[e] = n[0], t[e + 1] = n[1], t[e + 2] = n[2], t[e + 3] = n[3], t[e + 4] = n[4], t[e + 5] = n[5], t[e + 6] = n[6], t[e + 7] = n[7], t[e + 8] = n[8], t[e + 9] = n[9], t[e + 10] = n[10], t[e + 11] = n[11], t[e + 12] = n[12], t[e + 13] = n[13], t[e + 14] = n[14], t[e + 15] = n[15], t;
  }
}
const Ei = /* @__PURE__ */ new D(), on = /* @__PURE__ */ new he(), Xh = /* @__PURE__ */ new D(0, 0, 0), qh = /* @__PURE__ */ new D(1, 1, 1), On = /* @__PURE__ */ new D(), As = /* @__PURE__ */ new D(), je = /* @__PURE__ */ new D(), Ia = /* @__PURE__ */ new he(), Da = /* @__PURE__ */ new De();
class $n {
  constructor(t = 0, e = 0, n = 0, s = $n.DEFAULT_ORDER) {
    this.isEuler = !0, this._x = t, this._y = e, this._z = n, this._order = s;
  }
  get x() {
    return this._x;
  }
  set x(t) {
    this._x = t, this._onChangeCallback();
  }
  get y() {
    return this._y;
  }
  set y(t) {
    this._y = t, this._onChangeCallback();
  }
  get z() {
    return this._z;
  }
  set z(t) {
    this._z = t, this._onChangeCallback();
  }
  get order() {
    return this._order;
  }
  set order(t) {
    this._order = t, this._onChangeCallback();
  }
  set(t, e, n, s = this._order) {
    return this._x = t, this._y = e, this._z = n, this._order = s, this._onChangeCallback(), this;
  }
  clone() {
    return new this.constructor(this._x, this._y, this._z, this._order);
  }
  copy(t) {
    return this._x = t._x, this._y = t._y, this._z = t._z, this._order = t._order, this._onChangeCallback(), this;
  }
  setFromRotationMatrix(t, e = this._order, n = !0) {
    const s = t.elements, r = s[0], a = s[4], o = s[8], c = s[1], l = s[5], h = s[9], u = s[2], f = s[6], p = s[10];
    switch (e) {
      case "XYZ":
        this._y = Math.asin(Le(o, -1, 1)), Math.abs(o) < 0.9999999 ? (this._x = Math.atan2(-h, p), this._z = Math.atan2(-a, r)) : (this._x = Math.atan2(f, l), this._z = 0);
        break;
      case "YXZ":
        this._x = Math.asin(-Le(h, -1, 1)), Math.abs(h) < 0.9999999 ? (this._y = Math.atan2(o, p), this._z = Math.atan2(c, l)) : (this._y = Math.atan2(-u, r), this._z = 0);
        break;
      case "ZXY":
        this._x = Math.asin(Le(f, -1, 1)), Math.abs(f) < 0.9999999 ? (this._y = Math.atan2(-u, p), this._z = Math.atan2(-a, l)) : (this._y = 0, this._z = Math.atan2(c, r));
        break;
      case "ZYX":
        this._y = Math.asin(-Le(u, -1, 1)), Math.abs(u) < 0.9999999 ? (this._x = Math.atan2(f, p), this._z = Math.atan2(c, r)) : (this._x = 0, this._z = Math.atan2(-a, l));
        break;
      case "YZX":
        this._z = Math.asin(Le(c, -1, 1)), Math.abs(c) < 0.9999999 ? (this._x = Math.atan2(-h, l), this._y = Math.atan2(-u, r)) : (this._x = 0, this._y = Math.atan2(o, p));
        break;
      case "XZY":
        this._z = Math.asin(-Le(a, -1, 1)), Math.abs(a) < 0.9999999 ? (this._x = Math.atan2(f, l), this._y = Math.atan2(o, r)) : (this._x = Math.atan2(-h, p), this._y = 0);
        break;
      default:
        console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: " + e);
    }
    return this._order = e, n === !0 && this._onChangeCallback(), this;
  }
  setFromQuaternion(t, e, n) {
    return Ia.makeRotationFromQuaternion(t), this.setFromRotationMatrix(Ia, e, n);
  }
  setFromVector3(t, e = this._order) {
    return this.set(t.x, t.y, t.z, e);
  }
  reorder(t) {
    return Da.setFromEuler(this), this.setFromQuaternion(Da, t);
  }
  equals(t) {
    return t._x === this._x && t._y === this._y && t._z === this._z && t._order === this._order;
  }
  fromArray(t) {
    return this._x = t[0], this._y = t[1], this._z = t[2], t[3] !== void 0 && (this._order = t[3]), this._onChangeCallback(), this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this._x, t[e + 1] = this._y, t[e + 2] = this._z, t[e + 3] = this._order, t;
  }
  _onChange(t) {
    return this._onChangeCallback = t, this;
  }
  _onChangeCallback() {
  }
  *[Symbol.iterator]() {
    yield this._x, yield this._y, yield this._z, yield this._order;
  }
}
$n.DEFAULT_ORDER = "XYZ";
class Io {
  constructor() {
    this.mask = 1;
  }
  set(t) {
    this.mask = (1 << t | 0) >>> 0;
  }
  enable(t) {
    this.mask |= 1 << t | 0;
  }
  enableAll() {
    this.mask = -1;
  }
  toggle(t) {
    this.mask ^= 1 << t | 0;
  }
  disable(t) {
    this.mask &= ~(1 << t | 0);
  }
  disableAll() {
    this.mask = 0;
  }
  test(t) {
    return (this.mask & t.mask) !== 0;
  }
  isEnabled(t) {
    return (this.mask & (1 << t | 0)) !== 0;
  }
}
let Yh = 0;
const Ua = /* @__PURE__ */ new D(), wi = /* @__PURE__ */ new De(), yn = /* @__PURE__ */ new he(), Rs = /* @__PURE__ */ new D(), Qi = /* @__PURE__ */ new D(), jh = /* @__PURE__ */ new D(), $h = /* @__PURE__ */ new De(), Na = /* @__PURE__ */ new D(1, 0, 0), Oa = /* @__PURE__ */ new D(0, 1, 0), Fa = /* @__PURE__ */ new D(0, 0, 1), Zh = { type: "added" }, Kh = { type: "removed" };
class Ne extends mi {
  constructor() {
    super(), this.isObject3D = !0, Object.defineProperty(this, "id", { value: Yh++ }), this.uuid = Rn(), this.name = "", this.type = "Object3D", this.parent = null, this.children = [], this.up = Ne.DEFAULT_UP.clone();
    const t = new D(), e = new $n(), n = new De(), s = new D(1, 1, 1);
    function r() {
      n.setFromEuler(e, !1);
    }
    function a() {
      e.setFromQuaternion(n, void 0, !1);
    }
    e._onChange(r), n._onChange(a), Object.defineProperties(this, {
      position: {
        configurable: !0,
        enumerable: !0,
        value: t
      },
      rotation: {
        configurable: !0,
        enumerable: !0,
        value: e
      },
      quaternion: {
        configurable: !0,
        enumerable: !0,
        value: n
      },
      scale: {
        configurable: !0,
        enumerable: !0,
        value: s
      },
      modelViewMatrix: {
        value: new he()
      },
      normalMatrix: {
        value: new Kt()
      }
    }), this.matrix = new he(), this.matrixWorld = new he(), this.matrixAutoUpdate = Ne.DEFAULT_MATRIX_AUTO_UPDATE, this.matrixWorldAutoUpdate = Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE, this.matrixWorldNeedsUpdate = !1, this.layers = new Io(), this.visible = !0, this.castShadow = !1, this.receiveShadow = !1, this.frustumCulled = !0, this.renderOrder = 0, this.animations = [], this.userData = {};
  }
  onBeforeShadow() {
  }
  onAfterShadow() {
  }
  onBeforeRender() {
  }
  onAfterRender() {
  }
  applyMatrix4(t) {
    this.matrixAutoUpdate && this.updateMatrix(), this.matrix.premultiply(t), this.matrix.decompose(this.position, this.quaternion, this.scale);
  }
  applyQuaternion(t) {
    return this.quaternion.premultiply(t), this;
  }
  setRotationFromAxisAngle(t, e) {
    this.quaternion.setFromAxisAngle(t, e);
  }
  setRotationFromEuler(t) {
    this.quaternion.setFromEuler(t, !0);
  }
  setRotationFromMatrix(t) {
    this.quaternion.setFromRotationMatrix(t);
  }
  setRotationFromQuaternion(t) {
    this.quaternion.copy(t);
  }
  rotateOnAxis(t, e) {
    return wi.setFromAxisAngle(t, e), this.quaternion.multiply(wi), this;
  }
  rotateOnWorldAxis(t, e) {
    return wi.setFromAxisAngle(t, e), this.quaternion.premultiply(wi), this;
  }
  rotateX(t) {
    return this.rotateOnAxis(Na, t);
  }
  rotateY(t) {
    return this.rotateOnAxis(Oa, t);
  }
  rotateZ(t) {
    return this.rotateOnAxis(Fa, t);
  }
  translateOnAxis(t, e) {
    return Ua.copy(t).applyQuaternion(this.quaternion), this.position.add(Ua.multiplyScalar(e)), this;
  }
  translateX(t) {
    return this.translateOnAxis(Na, t);
  }
  translateY(t) {
    return this.translateOnAxis(Oa, t);
  }
  translateZ(t) {
    return this.translateOnAxis(Fa, t);
  }
  localToWorld(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(this.matrixWorld);
  }
  worldToLocal(t) {
    return this.updateWorldMatrix(!0, !1), t.applyMatrix4(yn.copy(this.matrixWorld).invert());
  }
  lookAt(t, e, n) {
    t.isVector3 ? Rs.copy(t) : Rs.set(t, e, n);
    const s = this.parent;
    this.updateWorldMatrix(!0, !1), Qi.setFromMatrixPosition(this.matrixWorld), this.isCamera || this.isLight ? yn.lookAt(Qi, Rs, this.up) : yn.lookAt(Rs, Qi, this.up), this.quaternion.setFromRotationMatrix(yn), s && (yn.extractRotation(s.matrixWorld), wi.setFromRotationMatrix(yn), this.quaternion.premultiply(wi.invert()));
  }
  add(t) {
    if (arguments.length > 1) {
      for (let e = 0; e < arguments.length; e++)
        this.add(arguments[e]);
      return this;
    }
    return t === this ? (console.error("THREE.Object3D.add: object can't be added as a child of itself.", t), this) : (t && t.isObject3D ? (t.parent !== null && t.parent.remove(t), t.parent = this, this.children.push(t), t.dispatchEvent(Zh)) : console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.", t), this);
  }
  remove(t) {
    if (arguments.length > 1) {
      for (let n = 0; n < arguments.length; n++)
        this.remove(arguments[n]);
      return this;
    }
    const e = this.children.indexOf(t);
    return e !== -1 && (t.parent = null, this.children.splice(e, 1), t.dispatchEvent(Kh)), this;
  }
  removeFromParent() {
    const t = this.parent;
    return t !== null && t.remove(this), this;
  }
  clear() {
    return this.remove(...this.children);
  }
  attach(t) {
    return this.updateWorldMatrix(!0, !1), yn.copy(this.matrixWorld).invert(), t.parent !== null && (t.parent.updateWorldMatrix(!0, !1), yn.multiply(t.parent.matrixWorld)), t.applyMatrix4(yn), this.add(t), t.updateWorldMatrix(!1, !0), this;
  }
  getObjectById(t) {
    return this.getObjectByProperty("id", t);
  }
  getObjectByName(t) {
    return this.getObjectByProperty("name", t);
  }
  getObjectByProperty(t, e) {
    if (this[t] === e) return this;
    for (let n = 0, s = this.children.length; n < s; n++) {
      const a = this.children[n].getObjectByProperty(t, e);
      if (a !== void 0)
        return a;
    }
  }
  getObjectsByProperty(t, e, n = []) {
    this[t] === e && n.push(this);
    const s = this.children;
    for (let r = 0, a = s.length; r < a; r++)
      s[r].getObjectsByProperty(t, e, n);
    return n;
  }
  getWorldPosition(t) {
    return this.updateWorldMatrix(!0, !1), t.setFromMatrixPosition(this.matrixWorld);
  }
  getWorldQuaternion(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Qi, t, jh), t;
  }
  getWorldScale(t) {
    return this.updateWorldMatrix(!0, !1), this.matrixWorld.decompose(Qi, $h, t), t;
  }
  getWorldDirection(t) {
    this.updateWorldMatrix(!0, !1);
    const e = this.matrixWorld.elements;
    return t.set(e[8], e[9], e[10]).normalize();
  }
  raycast() {
  }
  traverse(t) {
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverse(t);
  }
  traverseVisible(t) {
    if (this.visible === !1) return;
    t(this);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++)
      e[n].traverseVisible(t);
  }
  traverseAncestors(t) {
    const e = this.parent;
    e !== null && (t(e), e.traverseAncestors(t));
  }
  updateMatrix() {
    this.matrix.compose(this.position, this.quaternion, this.scale), this.matrixWorldNeedsUpdate = !0;
  }
  updateMatrixWorld(t) {
    this.matrixAutoUpdate && this.updateMatrix(), (this.matrixWorldNeedsUpdate || t) && (this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), this.matrixWorldNeedsUpdate = !1, t = !0);
    const e = this.children;
    for (let n = 0, s = e.length; n < s; n++) {
      const r = e[n];
      (r.matrixWorldAutoUpdate === !0 || t === !0) && r.updateMatrixWorld(t);
    }
  }
  updateWorldMatrix(t, e) {
    const n = this.parent;
    if (t === !0 && n !== null && n.matrixWorldAutoUpdate === !0 && n.updateWorldMatrix(!0, !1), this.matrixAutoUpdate && this.updateMatrix(), this.parent === null ? this.matrixWorld.copy(this.matrix) : this.matrixWorld.multiplyMatrices(this.parent.matrixWorld, this.matrix), e === !0) {
      const s = this.children;
      for (let r = 0, a = s.length; r < a; r++) {
        const o = s[r];
        o.matrixWorldAutoUpdate === !0 && o.updateWorldMatrix(!1, !0);
      }
    }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string", n = {};
    e && (t = {
      geometries: {},
      materials: {},
      textures: {},
      images: {},
      shapes: {},
      skeletons: {},
      animations: {},
      nodes: {}
    }, n.metadata = {
      version: 4.6,
      type: "Object",
      generator: "Object3D.toJSON"
    });
    const s = {};
    s.uuid = this.uuid, s.type = this.type, this.name !== "" && (s.name = this.name), this.castShadow === !0 && (s.castShadow = !0), this.receiveShadow === !0 && (s.receiveShadow = !0), this.visible === !1 && (s.visible = !1), this.frustumCulled === !1 && (s.frustumCulled = !1), this.renderOrder !== 0 && (s.renderOrder = this.renderOrder), Object.keys(this.userData).length > 0 && (s.userData = this.userData), s.layers = this.layers.mask, s.matrix = this.matrix.toArray(), s.up = this.up.toArray(), this.matrixAutoUpdate === !1 && (s.matrixAutoUpdate = !1), this.isInstancedMesh && (s.type = "InstancedMesh", s.count = this.count, s.instanceMatrix = this.instanceMatrix.toJSON(), this.instanceColor !== null && (s.instanceColor = this.instanceColor.toJSON())), this.isBatchedMesh && (s.type = "BatchedMesh", s.perObjectFrustumCulled = this.perObjectFrustumCulled, s.sortObjects = this.sortObjects, s.drawRanges = this._drawRanges, s.reservedRanges = this._reservedRanges, s.visibility = this._visibility, s.active = this._active, s.bounds = this._bounds.map((o) => ({
      boxInitialized: o.boxInitialized,
      boxMin: o.box.min.toArray(),
      boxMax: o.box.max.toArray(),
      sphereInitialized: o.sphereInitialized,
      sphereRadius: o.sphere.radius,
      sphereCenter: o.sphere.center.toArray()
    })), s.maxGeometryCount = this._maxGeometryCount, s.maxVertexCount = this._maxVertexCount, s.maxIndexCount = this._maxIndexCount, s.geometryInitialized = this._geometryInitialized, s.geometryCount = this._geometryCount, s.matricesTexture = this._matricesTexture.toJSON(t), this.boundingSphere !== null && (s.boundingSphere = {
      center: s.boundingSphere.center.toArray(),
      radius: s.boundingSphere.radius
    }), this.boundingBox !== null && (s.boundingBox = {
      min: s.boundingBox.min.toArray(),
      max: s.boundingBox.max.toArray()
    }));
    function r(o, c) {
      return o[c.uuid] === void 0 && (o[c.uuid] = c.toJSON(t)), c.uuid;
    }
    if (this.isScene)
      this.background && (this.background.isColor ? s.background = this.background.toJSON() : this.background.isTexture && (s.background = this.background.toJSON(t).uuid)), this.environment && this.environment.isTexture && this.environment.isRenderTargetTexture !== !0 && (s.environment = this.environment.toJSON(t).uuid);
    else if (this.isMesh || this.isLine || this.isPoints) {
      s.geometry = r(t.geometries, this.geometry);
      const o = this.geometry.parameters;
      if (o !== void 0 && o.shapes !== void 0) {
        const c = o.shapes;
        if (Array.isArray(c))
          for (let l = 0, h = c.length; l < h; l++) {
            const u = c[l];
            r(t.shapes, u);
          }
        else
          r(t.shapes, c);
      }
    }
    if (this.isSkinnedMesh && (s.bindMode = this.bindMode, s.bindMatrix = this.bindMatrix.toArray(), this.skeleton !== void 0 && (r(t.skeletons, this.skeleton), s.skeleton = this.skeleton.uuid)), this.material !== void 0)
      if (Array.isArray(this.material)) {
        const o = [];
        for (let c = 0, l = this.material.length; c < l; c++)
          o.push(r(t.materials, this.material[c]));
        s.material = o;
      } else
        s.material = r(t.materials, this.material);
    if (this.children.length > 0) {
      s.children = [];
      for (let o = 0; o < this.children.length; o++)
        s.children.push(this.children[o].toJSON(t).object);
    }
    if (this.animations.length > 0) {
      s.animations = [];
      for (let o = 0; o < this.animations.length; o++) {
        const c = this.animations[o];
        s.animations.push(r(t.animations, c));
      }
    }
    if (e) {
      const o = a(t.geometries), c = a(t.materials), l = a(t.textures), h = a(t.images), u = a(t.shapes), f = a(t.skeletons), p = a(t.animations), g = a(t.nodes);
      o.length > 0 && (n.geometries = o), c.length > 0 && (n.materials = c), l.length > 0 && (n.textures = l), h.length > 0 && (n.images = h), u.length > 0 && (n.shapes = u), f.length > 0 && (n.skeletons = f), p.length > 0 && (n.animations = p), g.length > 0 && (n.nodes = g);
    }
    return n.object = s, n;
    function a(o) {
      const c = [];
      for (const l in o) {
        const h = o[l];
        delete h.metadata, c.push(h);
      }
      return c;
    }
  }
  clone(t) {
    return new this.constructor().copy(this, t);
  }
  copy(t, e = !0) {
    if (this.name = t.name, this.up.copy(t.up), this.position.copy(t.position), this.rotation.order = t.rotation.order, this.quaternion.copy(t.quaternion), this.scale.copy(t.scale), this.matrix.copy(t.matrix), this.matrixWorld.copy(t.matrixWorld), this.matrixAutoUpdate = t.matrixAutoUpdate, this.matrixWorldAutoUpdate = t.matrixWorldAutoUpdate, this.matrixWorldNeedsUpdate = t.matrixWorldNeedsUpdate, this.layers.mask = t.layers.mask, this.visible = t.visible, this.castShadow = t.castShadow, this.receiveShadow = t.receiveShadow, this.frustumCulled = t.frustumCulled, this.renderOrder = t.renderOrder, this.animations = t.animations.slice(), this.userData = JSON.parse(JSON.stringify(t.userData)), e === !0)
      for (let n = 0; n < t.children.length; n++) {
        const s = t.children[n];
        this.add(s.clone());
      }
    return this;
  }
}
Ne.DEFAULT_UP = /* @__PURE__ */ new D(0, 1, 0);
Ne.DEFAULT_MATRIX_AUTO_UPDATE = !0;
Ne.DEFAULT_MATRIX_WORLD_AUTO_UPDATE = !0;
const an = /* @__PURE__ */ new D(), Mn = /* @__PURE__ */ new D(), Ur = /* @__PURE__ */ new D(), Sn = /* @__PURE__ */ new D(), Ti = /* @__PURE__ */ new D(), Ai = /* @__PURE__ */ new D(), za = /* @__PURE__ */ new D(), Nr = /* @__PURE__ */ new D(), Or = /* @__PURE__ */ new D(), Fr = /* @__PURE__ */ new D();
let Cs = !1;
class cn {
  constructor(t = new D(), e = new D(), n = new D()) {
    this.a = t, this.b = e, this.c = n;
  }
  static getNormal(t, e, n, s) {
    s.subVectors(n, e), an.subVectors(t, e), s.cross(an);
    const r = s.lengthSq();
    return r > 0 ? s.multiplyScalar(1 / Math.sqrt(r)) : s.set(0, 0, 0);
  }
  // static/instance method to calculate barycentric coordinates
  // based on: http://www.blackpawn.com/texts/pointinpoly/default.html
  static getBarycoord(t, e, n, s, r) {
    an.subVectors(s, e), Mn.subVectors(n, e), Ur.subVectors(t, e);
    const a = an.dot(an), o = an.dot(Mn), c = an.dot(Ur), l = Mn.dot(Mn), h = Mn.dot(Ur), u = a * l - o * o;
    if (u === 0)
      return r.set(0, 0, 0), null;
    const f = 1 / u, p = (l * c - o * h) * f, g = (a * h - o * c) * f;
    return r.set(1 - p - g, g, p);
  }
  static containsPoint(t, e, n, s) {
    return this.getBarycoord(t, e, n, s, Sn) === null ? !1 : Sn.x >= 0 && Sn.y >= 0 && Sn.x + Sn.y <= 1;
  }
  static getUV(t, e, n, s, r, a, o, c) {
    return Cs === !1 && (console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."), Cs = !0), this.getInterpolation(t, e, n, s, r, a, o, c);
  }
  static getInterpolation(t, e, n, s, r, a, o, c) {
    return this.getBarycoord(t, e, n, s, Sn) === null ? (c.x = 0, c.y = 0, "z" in c && (c.z = 0), "w" in c && (c.w = 0), null) : (c.setScalar(0), c.addScaledVector(r, Sn.x), c.addScaledVector(a, Sn.y), c.addScaledVector(o, Sn.z), c);
  }
  static isFrontFacing(t, e, n, s) {
    return an.subVectors(n, e), Mn.subVectors(t, e), an.cross(Mn).dot(s) < 0;
  }
  set(t, e, n) {
    return this.a.copy(t), this.b.copy(e), this.c.copy(n), this;
  }
  setFromPointsAndIndices(t, e, n, s) {
    return this.a.copy(t[e]), this.b.copy(t[n]), this.c.copy(t[s]), this;
  }
  setFromAttributeAndIndices(t, e, n, s) {
    return this.a.fromBufferAttribute(t, e), this.b.fromBufferAttribute(t, n), this.c.fromBufferAttribute(t, s), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.a.copy(t.a), this.b.copy(t.b), this.c.copy(t.c), this;
  }
  getArea() {
    return an.subVectors(this.c, this.b), Mn.subVectors(this.a, this.b), an.cross(Mn).length() * 0.5;
  }
  getMidpoint(t) {
    return t.addVectors(this.a, this.b).add(this.c).multiplyScalar(1 / 3);
  }
  getNormal(t) {
    return cn.getNormal(this.a, this.b, this.c, t);
  }
  getPlane(t) {
    return t.setFromCoplanarPoints(this.a, this.b, this.c);
  }
  getBarycoord(t, e) {
    return cn.getBarycoord(t, this.a, this.b, this.c, e);
  }
  getUV(t, e, n, s, r) {
    return Cs === !1 && (console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."), Cs = !0), cn.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  getInterpolation(t, e, n, s, r) {
    return cn.getInterpolation(t, this.a, this.b, this.c, e, n, s, r);
  }
  containsPoint(t) {
    return cn.containsPoint(t, this.a, this.b, this.c);
  }
  isFrontFacing(t) {
    return cn.isFrontFacing(this.a, this.b, this.c, t);
  }
  intersectsBox(t) {
    return t.intersectsTriangle(this);
  }
  closestPointToPoint(t, e) {
    const n = this.a, s = this.b, r = this.c;
    let a, o;
    Ti.subVectors(s, n), Ai.subVectors(r, n), Nr.subVectors(t, n);
    const c = Ti.dot(Nr), l = Ai.dot(Nr);
    if (c <= 0 && l <= 0)
      return e.copy(n);
    Or.subVectors(t, s);
    const h = Ti.dot(Or), u = Ai.dot(Or);
    if (h >= 0 && u <= h)
      return e.copy(s);
    const f = c * u - h * l;
    if (f <= 0 && c >= 0 && h <= 0)
      return a = c / (c - h), e.copy(n).addScaledVector(Ti, a);
    Fr.subVectors(t, r);
    const p = Ti.dot(Fr), g = Ai.dot(Fr);
    if (g >= 0 && p <= g)
      return e.copy(r);
    const x = p * l - c * g;
    if (x <= 0 && l >= 0 && g <= 0)
      return o = l / (l - g), e.copy(n).addScaledVector(Ai, o);
    const m = h * g - p * u;
    if (m <= 0 && u - h >= 0 && p - g >= 0)
      return za.subVectors(r, s), o = (u - h) / (u - h + (p - g)), e.copy(s).addScaledVector(za, o);
    const d = 1 / (m + x + f);
    return a = x * d, o = f * d, e.copy(n).addScaledVector(Ti, a).addScaledVector(Ai, o);
  }
  equals(t) {
    return t.a.equals(this.a) && t.b.equals(this.b) && t.c.equals(this.c);
  }
}
const sc = {
  aliceblue: 15792383,
  antiquewhite: 16444375,
  aqua: 65535,
  aquamarine: 8388564,
  azure: 15794175,
  beige: 16119260,
  bisque: 16770244,
  black: 0,
  blanchedalmond: 16772045,
  blue: 255,
  blueviolet: 9055202,
  brown: 10824234,
  burlywood: 14596231,
  cadetblue: 6266528,
  chartreuse: 8388352,
  chocolate: 13789470,
  coral: 16744272,
  cornflowerblue: 6591981,
  cornsilk: 16775388,
  crimson: 14423100,
  cyan: 65535,
  darkblue: 139,
  darkcyan: 35723,
  darkgoldenrod: 12092939,
  darkgray: 11119017,
  darkgreen: 25600,
  darkgrey: 11119017,
  darkkhaki: 12433259,
  darkmagenta: 9109643,
  darkolivegreen: 5597999,
  darkorange: 16747520,
  darkorchid: 10040012,
  darkred: 9109504,
  darksalmon: 15308410,
  darkseagreen: 9419919,
  darkslateblue: 4734347,
  darkslategray: 3100495,
  darkslategrey: 3100495,
  darkturquoise: 52945,
  darkviolet: 9699539,
  deeppink: 16716947,
  deepskyblue: 49151,
  dimgray: 6908265,
  dimgrey: 6908265,
  dodgerblue: 2003199,
  firebrick: 11674146,
  floralwhite: 16775920,
  forestgreen: 2263842,
  fuchsia: 16711935,
  gainsboro: 14474460,
  ghostwhite: 16316671,
  gold: 16766720,
  goldenrod: 14329120,
  gray: 8421504,
  green: 32768,
  greenyellow: 11403055,
  grey: 8421504,
  honeydew: 15794160,
  hotpink: 16738740,
  indianred: 13458524,
  indigo: 4915330,
  ivory: 16777200,
  khaki: 15787660,
  lavender: 15132410,
  lavenderblush: 16773365,
  lawngreen: 8190976,
  lemonchiffon: 16775885,
  lightblue: 11393254,
  lightcoral: 15761536,
  lightcyan: 14745599,
  lightgoldenrodyellow: 16448210,
  lightgray: 13882323,
  lightgreen: 9498256,
  lightgrey: 13882323,
  lightpink: 16758465,
  lightsalmon: 16752762,
  lightseagreen: 2142890,
  lightskyblue: 8900346,
  lightslategray: 7833753,
  lightslategrey: 7833753,
  lightsteelblue: 11584734,
  lightyellow: 16777184,
  lime: 65280,
  limegreen: 3329330,
  linen: 16445670,
  magenta: 16711935,
  maroon: 8388608,
  mediumaquamarine: 6737322,
  mediumblue: 205,
  mediumorchid: 12211667,
  mediumpurple: 9662683,
  mediumseagreen: 3978097,
  mediumslateblue: 8087790,
  mediumspringgreen: 64154,
  mediumturquoise: 4772300,
  mediumvioletred: 13047173,
  midnightblue: 1644912,
  mintcream: 16121850,
  mistyrose: 16770273,
  moccasin: 16770229,
  navajowhite: 16768685,
  navy: 128,
  oldlace: 16643558,
  olive: 8421376,
  olivedrab: 7048739,
  orange: 16753920,
  orangered: 16729344,
  orchid: 14315734,
  palegoldenrod: 15657130,
  palegreen: 10025880,
  paleturquoise: 11529966,
  palevioletred: 14381203,
  papayawhip: 16773077,
  peachpuff: 16767673,
  peru: 13468991,
  pink: 16761035,
  plum: 14524637,
  powderblue: 11591910,
  purple: 8388736,
  rebeccapurple: 6697881,
  red: 16711680,
  rosybrown: 12357519,
  royalblue: 4286945,
  saddlebrown: 9127187,
  salmon: 16416882,
  sandybrown: 16032864,
  seagreen: 3050327,
  seashell: 16774638,
  sienna: 10506797,
  silver: 12632256,
  skyblue: 8900331,
  slateblue: 6970061,
  slategray: 7372944,
  slategrey: 7372944,
  snow: 16775930,
  springgreen: 65407,
  steelblue: 4620980,
  tan: 13808780,
  teal: 32896,
  thistle: 14204888,
  tomato: 16737095,
  turquoise: 4251856,
  violet: 15631086,
  wheat: 16113331,
  white: 16777215,
  whitesmoke: 16119285,
  yellow: 16776960,
  yellowgreen: 10145074
}, Fn = { h: 0, s: 0, l: 0 }, Ps = { h: 0, s: 0, l: 0 };
function zr(i, t, e) {
  return e < 0 && (e += 1), e > 1 && (e -= 1), e < 1 / 6 ? i + (t - i) * 6 * e : e < 1 / 2 ? t : e < 2 / 3 ? i + (t - i) * 6 * (2 / 3 - e) : i;
}
class Gt {
  constructor(t, e, n) {
    return this.isColor = !0, this.r = 1, this.g = 1, this.b = 1, this.set(t, e, n);
  }
  set(t, e, n) {
    if (e === void 0 && n === void 0) {
      const s = t;
      s && s.isColor ? this.copy(s) : typeof s == "number" ? this.setHex(s) : typeof s == "string" && this.setStyle(s);
    } else
      this.setRGB(t, e, n);
    return this;
  }
  setScalar(t) {
    return this.r = t, this.g = t, this.b = t, this;
  }
  setHex(t, e = Pe) {
    return t = Math.floor(t), this.r = (t >> 16 & 255) / 255, this.g = (t >> 8 & 255) / 255, this.b = (t & 255) / 255, de.toWorkingColorSpace(this, e), this;
  }
  setRGB(t, e, n, s = de.workingColorSpace) {
    return this.r = t, this.g = e, this.b = n, de.toWorkingColorSpace(this, s), this;
  }
  setHSL(t, e, n, s = de.workingColorSpace) {
    if (t = Oh(t, 1), e = Le(e, 0, 1), n = Le(n, 0, 1), e === 0)
      this.r = this.g = this.b = n;
    else {
      const r = n <= 0.5 ? n * (1 + e) : n + e - n * e, a = 2 * n - r;
      this.r = zr(a, r, t + 1 / 3), this.g = zr(a, r, t), this.b = zr(a, r, t - 1 / 3);
    }
    return de.toWorkingColorSpace(this, s), this;
  }
  setStyle(t, e = Pe) {
    function n(r) {
      r !== void 0 && parseFloat(r) < 1 && console.warn("THREE.Color: Alpha component of " + t + " will be ignored.");
    }
    let s;
    if (s = /^(\w+)\(([^\)]*)\)/.exec(t)) {
      let r;
      const a = s[1], o = s[2];
      switch (a) {
        case "rgb":
        case "rgba":
          if (r = /^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setRGB(
              Math.min(255, parseInt(r[1], 10)) / 255,
              Math.min(255, parseInt(r[2], 10)) / 255,
              Math.min(255, parseInt(r[3], 10)) / 255,
              e
            );
          if (r = /^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setRGB(
              Math.min(100, parseInt(r[1], 10)) / 100,
              Math.min(100, parseInt(r[2], 10)) / 100,
              Math.min(100, parseInt(r[3], 10)) / 100,
              e
            );
          break;
        case "hsl":
        case "hsla":
          if (r = /^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))
            return n(r[4]), this.setHSL(
              parseFloat(r[1]) / 360,
              parseFloat(r[2]) / 100,
              parseFloat(r[3]) / 100,
              e
            );
          break;
        default:
          console.warn("THREE.Color: Unknown color model " + t);
      }
    } else if (s = /^\#([A-Fa-f\d]+)$/.exec(t)) {
      const r = s[1], a = r.length;
      if (a === 3)
        return this.setRGB(
          parseInt(r.charAt(0), 16) / 15,
          parseInt(r.charAt(1), 16) / 15,
          parseInt(r.charAt(2), 16) / 15,
          e
        );
      if (a === 6)
        return this.setHex(parseInt(r, 16), e);
      console.warn("THREE.Color: Invalid hex color " + t);
    } else if (t && t.length > 0)
      return this.setColorName(t, e);
    return this;
  }
  setColorName(t, e = Pe) {
    const n = sc[t.toLowerCase()];
    return n !== void 0 ? this.setHex(n, e) : console.warn("THREE.Color: Unknown color " + t), this;
  }
  clone() {
    return new this.constructor(this.r, this.g, this.b);
  }
  copy(t) {
    return this.r = t.r, this.g = t.g, this.b = t.b, this;
  }
  copySRGBToLinear(t) {
    return this.r = Hi(t.r), this.g = Hi(t.g), this.b = Hi(t.b), this;
  }
  copyLinearToSRGB(t) {
    return this.r = Tr(t.r), this.g = Tr(t.g), this.b = Tr(t.b), this;
  }
  convertSRGBToLinear() {
    return this.copySRGBToLinear(this), this;
  }
  convertLinearToSRGB() {
    return this.copyLinearToSRGB(this), this;
  }
  getHex(t = Pe) {
    return de.fromWorkingColorSpace(Be.copy(this), t), Math.round(Le(Be.r * 255, 0, 255)) * 65536 + Math.round(Le(Be.g * 255, 0, 255)) * 256 + Math.round(Le(Be.b * 255, 0, 255));
  }
  getHexString(t = Pe) {
    return ("000000" + this.getHex(t).toString(16)).slice(-6);
  }
  getHSL(t, e = de.workingColorSpace) {
    de.fromWorkingColorSpace(Be.copy(this), e);
    const n = Be.r, s = Be.g, r = Be.b, a = Math.max(n, s, r), o = Math.min(n, s, r);
    let c, l;
    const h = (o + a) / 2;
    if (o === a)
      c = 0, l = 0;
    else {
      const u = a - o;
      switch (l = h <= 0.5 ? u / (a + o) : u / (2 - a - o), a) {
        case n:
          c = (s - r) / u + (s < r ? 6 : 0);
          break;
        case s:
          c = (r - n) / u + 2;
          break;
        case r:
          c = (n - s) / u + 4;
          break;
      }
      c /= 6;
    }
    return t.h = c, t.s = l, t.l = h, t;
  }
  getRGB(t, e = de.workingColorSpace) {
    return de.fromWorkingColorSpace(Be.copy(this), e), t.r = Be.r, t.g = Be.g, t.b = Be.b, t;
  }
  getStyle(t = Pe) {
    de.fromWorkingColorSpace(Be.copy(this), t);
    const e = Be.r, n = Be.g, s = Be.b;
    return t !== Pe ? `color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})` : `rgb(${Math.round(e * 255)},${Math.round(n * 255)},${Math.round(s * 255)})`;
  }
  offsetHSL(t, e, n) {
    return this.getHSL(Fn), this.setHSL(Fn.h + t, Fn.s + e, Fn.l + n);
  }
  add(t) {
    return this.r += t.r, this.g += t.g, this.b += t.b, this;
  }
  addColors(t, e) {
    return this.r = t.r + e.r, this.g = t.g + e.g, this.b = t.b + e.b, this;
  }
  addScalar(t) {
    return this.r += t, this.g += t, this.b += t, this;
  }
  sub(t) {
    return this.r = Math.max(0, this.r - t.r), this.g = Math.max(0, this.g - t.g), this.b = Math.max(0, this.b - t.b), this;
  }
  multiply(t) {
    return this.r *= t.r, this.g *= t.g, this.b *= t.b, this;
  }
  multiplyScalar(t) {
    return this.r *= t, this.g *= t, this.b *= t, this;
  }
  lerp(t, e) {
    return this.r += (t.r - this.r) * e, this.g += (t.g - this.g) * e, this.b += (t.b - this.b) * e, this;
  }
  lerpColors(t, e, n) {
    return this.r = t.r + (e.r - t.r) * n, this.g = t.g + (e.g - t.g) * n, this.b = t.b + (e.b - t.b) * n, this;
  }
  lerpHSL(t, e) {
    this.getHSL(Fn), t.getHSL(Ps);
    const n = Er(Fn.h, Ps.h, e), s = Er(Fn.s, Ps.s, e), r = Er(Fn.l, Ps.l, e);
    return this.setHSL(n, s, r), this;
  }
  setFromVector3(t) {
    return this.r = t.x, this.g = t.y, this.b = t.z, this;
  }
  applyMatrix3(t) {
    const e = this.r, n = this.g, s = this.b, r = t.elements;
    return this.r = r[0] * e + r[3] * n + r[6] * s, this.g = r[1] * e + r[4] * n + r[7] * s, this.b = r[2] * e + r[5] * n + r[8] * s, this;
  }
  equals(t) {
    return t.r === this.r && t.g === this.g && t.b === this.b;
  }
  fromArray(t, e = 0) {
    return this.r = t[e], this.g = t[e + 1], this.b = t[e + 2], this;
  }
  toArray(t = [], e = 0) {
    return t[e] = this.r, t[e + 1] = this.g, t[e + 2] = this.b, t;
  }
  fromBufferAttribute(t, e) {
    return this.r = t.getX(e), this.g = t.getY(e), this.b = t.getZ(e), this;
  }
  toJSON() {
    return this.getHex();
  }
  *[Symbol.iterator]() {
    yield this.r, yield this.g, yield this.b;
  }
}
const Be = /* @__PURE__ */ new Gt();
Gt.NAMES = sc;
let Jh = 0;
class gi extends mi {
  constructor() {
    super(), this.isMaterial = !0, Object.defineProperty(this, "id", { value: Jh++ }), this.uuid = Rn(), this.name = "", this.type = "Material", this.blending = Gi, this.side = Pn, this.vertexColors = !1, this.opacity = 1, this.transparent = !1, this.alphaHash = !1, this.blendSrc = ro, this.blendDst = oo, this.blendEquation = ri, this.blendSrcAlpha = null, this.blendDstAlpha = null, this.blendEquationAlpha = null, this.blendColor = new Gt(0, 0, 0), this.blendAlpha = 0, this.depthFunc = us, this.depthTest = !0, this.depthWrite = !0, this.stencilWriteMask = 255, this.stencilFunc = wa, this.stencilRef = 0, this.stencilFuncMask = 255, this.stencilFail = vi, this.stencilZFail = vi, this.stencilZPass = vi, this.stencilWrite = !1, this.clippingPlanes = null, this.clipIntersection = !1, this.clipShadows = !1, this.shadowSide = null, this.colorWrite = !0, this.precision = null, this.polygonOffset = !1, this.polygonOffsetFactor = 0, this.polygonOffsetUnits = 0, this.dithering = !1, this.alphaToCoverage = !1, this.premultipliedAlpha = !1, this.forceSinglePass = !1, this.visible = !0, this.toneMapped = !0, this.userData = {}, this.version = 0, this._alphaTest = 0;
  }
  get alphaTest() {
    return this._alphaTest;
  }
  set alphaTest(t) {
    this._alphaTest > 0 != t > 0 && this.version++, this._alphaTest = t;
  }
  onBuild() {
  }
  onBeforeRender() {
  }
  onBeforeCompile() {
  }
  customProgramCacheKey() {
    return this.onBeforeCompile.toString();
  }
  setValues(t) {
    if (t !== void 0)
      for (const e in t) {
        const n = t[e];
        if (n === void 0) {
          console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);
          continue;
        }
        const s = this[e];
        if (s === void 0) {
          console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);
          continue;
        }
        s && s.isColor ? s.set(n) : s && s.isVector3 && n && n.isVector3 ? s.copy(n) : this[e] = n;
      }
  }
  toJSON(t) {
    const e = t === void 0 || typeof t == "string";
    e && (t = {
      textures: {},
      images: {}
    });
    const n = {
      metadata: {
        version: 4.6,
        type: "Material",
        generator: "Material.toJSON"
      }
    };
    n.uuid = this.uuid, n.type = this.type, this.name !== "" && (n.name = this.name), this.color && this.color.isColor && (n.color = this.color.getHex()), this.roughness !== void 0 && (n.roughness = this.roughness), this.metalness !== void 0 && (n.metalness = this.metalness), this.sheen !== void 0 && (n.sheen = this.sheen), this.sheenColor && this.sheenColor.isColor && (n.sheenColor = this.sheenColor.getHex()), this.sheenRoughness !== void 0 && (n.sheenRoughness = this.sheenRoughness), this.emissive && this.emissive.isColor && (n.emissive = this.emissive.getHex()), this.emissiveIntensity && this.emissiveIntensity !== 1 && (n.emissiveIntensity = this.emissiveIntensity), this.specular && this.specular.isColor && (n.specular = this.specular.getHex()), this.specularIntensity !== void 0 && (n.specularIntensity = this.specularIntensity), this.specularColor && this.specularColor.isColor && (n.specularColor = this.specularColor.getHex()), this.shininess !== void 0 && (n.shininess = this.shininess), this.clearcoat !== void 0 && (n.clearcoat = this.clearcoat), this.clearcoatRoughness !== void 0 && (n.clearcoatRoughness = this.clearcoatRoughness), this.clearcoatMap && this.clearcoatMap.isTexture && (n.clearcoatMap = this.clearcoatMap.toJSON(t).uuid), this.clearcoatRoughnessMap && this.clearcoatRoughnessMap.isTexture && (n.clearcoatRoughnessMap = this.clearcoatRoughnessMap.toJSON(t).uuid), this.clearcoatNormalMap && this.clearcoatNormalMap.isTexture && (n.clearcoatNormalMap = this.clearcoatNormalMap.toJSON(t).uuid, n.clearcoatNormalScale = this.clearcoatNormalScale.toArray()), this.iridescence !== void 0 && (n.iridescence = this.iridescence), this.iridescenceIOR !== void 0 && (n.iridescenceIOR = this.iridescenceIOR), this.iridescenceThicknessRange !== void 0 && (n.iridescenceThicknessRange = this.iridescenceThicknessRange), this.iridescenceMap && this.iridescenceMap.isTexture && (n.iridescenceMap = this.iridescenceMap.toJSON(t).uuid), this.iridescenceThicknessMap && this.iridescenceThicknessMap.isTexture && (n.iridescenceThicknessMap = this.iridescenceThicknessMap.toJSON(t).uuid), this.anisotropy !== void 0 && (n.anisotropy = this.anisotropy), this.anisotropyRotation !== void 0 && (n.anisotropyRotation = this.anisotropyRotation), this.anisotropyMap && this.anisotropyMap.isTexture && (n.anisotropyMap = this.anisotropyMap.toJSON(t).uuid), this.map && this.map.isTexture && (n.map = this.map.toJSON(t).uuid), this.matcap && this.matcap.isTexture && (n.matcap = this.matcap.toJSON(t).uuid), this.alphaMap && this.alphaMap.isTexture && (n.alphaMap = this.alphaMap.toJSON(t).uuid), this.lightMap && this.lightMap.isTexture && (n.lightMap = this.lightMap.toJSON(t).uuid, n.lightMapIntensity = this.lightMapIntensity), this.aoMap && this.aoMap.isTexture && (n.aoMap = this.aoMap.toJSON(t).uuid, n.aoMapIntensity = this.aoMapIntensity), this.bumpMap && this.bumpMap.isTexture && (n.bumpMap = this.bumpMap.toJSON(t).uuid, n.bumpScale = this.bumpScale), this.normalMap && this.normalMap.isTexture && (n.normalMap = this.normalMap.toJSON(t).uuid, n.normalMapType = this.normalMapType, n.normalScale = this.normalScale.toArray()), this.displacementMap && this.displacementMap.isTexture && (n.displacementMap = this.displacementMap.toJSON(t).uuid, n.displacementScale = this.displacementScale, n.displacementBias = this.displacementBias), this.roughnessMap && this.roughnessMap.isTexture && (n.roughnessMap = this.roughnessMap.toJSON(t).uuid), this.metalnessMap && this.metalnessMap.isTexture && (n.metalnessMap = this.metalnessMap.toJSON(t).uuid), this.emissiveMap && this.emissiveMap.isTexture && (n.emissiveMap = this.emissiveMap.toJSON(t).uuid), this.specularMap && this.specularMap.isTexture && (n.specularMap = this.specularMap.toJSON(t).uuid), this.specularIntensityMap && this.specularIntensityMap.isTexture && (n.specularIntensityMap = this.specularIntensityMap.toJSON(t).uuid), this.specularColorMap && this.specularColorMap.isTexture && (n.specularColorMap = this.specularColorMap.toJSON(t).uuid), this.envMap && this.envMap.isTexture && (n.envMap = this.envMap.toJSON(t).uuid, this.combine !== void 0 && (n.combine = this.combine)), this.envMapIntensity !== void 0 && (n.envMapIntensity = this.envMapIntensity), this.reflectivity !== void 0 && (n.reflectivity = this.reflectivity), this.refractionRatio !== void 0 && (n.refractionRatio = this.refractionRatio), this.gradientMap && this.gradientMap.isTexture && (n.gradientMap = this.gradientMap.toJSON(t).uuid), this.transmission !== void 0 && (n.transmission = this.transmission), this.transmissionMap && this.transmissionMap.isTexture && (n.transmissionMap = this.transmissionMap.toJSON(t).uuid), this.thickness !== void 0 && (n.thickness = this.thickness), this.thicknessMap && this.thicknessMap.isTexture && (n.thicknessMap = this.thicknessMap.toJSON(t).uuid), this.attenuationDistance !== void 0 && this.attenuationDistance !== 1 / 0 && (n.attenuationDistance = this.attenuationDistance), this.attenuationColor !== void 0 && (n.attenuationColor = this.attenuationColor.getHex()), this.size !== void 0 && (n.size = this.size), this.shadowSide !== null && (n.shadowSide = this.shadowSide), this.sizeAttenuation !== void 0 && (n.sizeAttenuation = this.sizeAttenuation), this.blending !== Gi && (n.blending = this.blending), this.side !== Pn && (n.side = this.side), this.vertexColors === !0 && (n.vertexColors = !0), this.opacity < 1 && (n.opacity = this.opacity), this.transparent === !0 && (n.transparent = !0), this.blendSrc !== ro && (n.blendSrc = this.blendSrc), this.blendDst !== oo && (n.blendDst = this.blendDst), this.blendEquation !== ri && (n.blendEquation = this.blendEquation), this.blendSrcAlpha !== null && (n.blendSrcAlpha = this.blendSrcAlpha), this.blendDstAlpha !== null && (n.blendDstAlpha = this.blendDstAlpha), this.blendEquationAlpha !== null && (n.blendEquationAlpha = this.blendEquationAlpha), this.blendColor && this.blendColor.isColor && (n.blendColor = this.blendColor.getHex()), this.blendAlpha !== 0 && (n.blendAlpha = this.blendAlpha), this.depthFunc !== us && (n.depthFunc = this.depthFunc), this.depthTest === !1 && (n.depthTest = this.depthTest), this.depthWrite === !1 && (n.depthWrite = this.depthWrite), this.colorWrite === !1 && (n.colorWrite = this.colorWrite), this.stencilWriteMask !== 255 && (n.stencilWriteMask = this.stencilWriteMask), this.stencilFunc !== wa && (n.stencilFunc = this.stencilFunc), this.stencilRef !== 0 && (n.stencilRef = this.stencilRef), this.stencilFuncMask !== 255 && (n.stencilFuncMask = this.stencilFuncMask), this.stencilFail !== vi && (n.stencilFail = this.stencilFail), this.stencilZFail !== vi && (n.stencilZFail = this.stencilZFail), this.stencilZPass !== vi && (n.stencilZPass = this.stencilZPass), this.stencilWrite === !0 && (n.stencilWrite = this.stencilWrite), this.rotation !== void 0 && this.rotation !== 0 && (n.rotation = this.rotation), this.polygonOffset === !0 && (n.polygonOffset = !0), this.polygonOffsetFactor !== 0 && (n.polygonOffsetFactor = this.polygonOffsetFactor), this.polygonOffsetUnits !== 0 && (n.polygonOffsetUnits = this.polygonOffsetUnits), this.linewidth !== void 0 && this.linewidth !== 1 && (n.linewidth = this.linewidth), this.dashSize !== void 0 && (n.dashSize = this.dashSize), this.gapSize !== void 0 && (n.gapSize = this.gapSize), this.scale !== void 0 && (n.scale = this.scale), this.dithering === !0 && (n.dithering = !0), this.alphaTest > 0 && (n.alphaTest = this.alphaTest), this.alphaHash === !0 && (n.alphaHash = !0), this.alphaToCoverage === !0 && (n.alphaToCoverage = !0), this.premultipliedAlpha === !0 && (n.premultipliedAlpha = !0), this.forceSinglePass === !0 && (n.forceSinglePass = !0), this.wireframe === !0 && (n.wireframe = !0), this.wireframeLinewidth > 1 && (n.wireframeLinewidth = this.wireframeLinewidth), this.wireframeLinecap !== "round" && (n.wireframeLinecap = this.wireframeLinecap), this.wireframeLinejoin !== "round" && (n.wireframeLinejoin = this.wireframeLinejoin), this.flatShading === !0 && (n.flatShading = !0), this.visible === !1 && (n.visible = !1), this.toneMapped === !1 && (n.toneMapped = !1), this.fog === !1 && (n.fog = !1), Object.keys(this.userData).length > 0 && (n.userData = this.userData);
    function s(r) {
      const a = [];
      for (const o in r) {
        const c = r[o];
        delete c.metadata, a.push(c);
      }
      return a;
    }
    if (e) {
      const r = s(t.textures), a = s(t.images);
      r.length > 0 && (n.textures = r), a.length > 0 && (n.images = a);
    }
    return n;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.name = t.name, this.blending = t.blending, this.side = t.side, this.vertexColors = t.vertexColors, this.opacity = t.opacity, this.transparent = t.transparent, this.blendSrc = t.blendSrc, this.blendDst = t.blendDst, this.blendEquation = t.blendEquation, this.blendSrcAlpha = t.blendSrcAlpha, this.blendDstAlpha = t.blendDstAlpha, this.blendEquationAlpha = t.blendEquationAlpha, this.blendColor.copy(t.blendColor), this.blendAlpha = t.blendAlpha, this.depthFunc = t.depthFunc, this.depthTest = t.depthTest, this.depthWrite = t.depthWrite, this.stencilWriteMask = t.stencilWriteMask, this.stencilFunc = t.stencilFunc, this.stencilRef = t.stencilRef, this.stencilFuncMask = t.stencilFuncMask, this.stencilFail = t.stencilFail, this.stencilZFail = t.stencilZFail, this.stencilZPass = t.stencilZPass, this.stencilWrite = t.stencilWrite;
    const e = t.clippingPlanes;
    let n = null;
    if (e !== null) {
      const s = e.length;
      n = new Array(s);
      for (let r = 0; r !== s; ++r)
        n[r] = e[r].clone();
    }
    return this.clippingPlanes = n, this.clipIntersection = t.clipIntersection, this.clipShadows = t.clipShadows, this.shadowSide = t.shadowSide, this.colorWrite = t.colorWrite, this.precision = t.precision, this.polygonOffset = t.polygonOffset, this.polygonOffsetFactor = t.polygonOffsetFactor, this.polygonOffsetUnits = t.polygonOffsetUnits, this.dithering = t.dithering, this.alphaTest = t.alphaTest, this.alphaHash = t.alphaHash, this.alphaToCoverage = t.alphaToCoverage, this.premultipliedAlpha = t.premultipliedAlpha, this.forceSinglePass = t.forceSinglePass, this.visible = t.visible, this.toneMapped = t.toneMapped, this.userData = JSON.parse(JSON.stringify(t.userData)), this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
}
class Do extends gi {
  constructor(t) {
    super(), this.isMeshBasicMaterial = !0, this.type = "MeshBasicMaterial", this.color = new Gt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = Ao, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.fog = t.fog, this;
  }
}
const Ee = /* @__PURE__ */ new D(), Ls = /* @__PURE__ */ new xt();
class Ge {
  constructor(t, e, n = !1) {
    if (Array.isArray(t))
      throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");
    this.isBufferAttribute = !0, this.name = "", this.array = t, this.itemSize = e, this.count = t !== void 0 ? t.length / e : 0, this.normalized = n, this.usage = uo, this._updateRange = { offset: 0, count: -1 }, this.updateRanges = [], this.gpuType = Hn, this.version = 0;
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  get updateRange() {
    return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), this._updateRange;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.name = t.name, this.array = new t.array.constructor(t.array), this.itemSize = t.itemSize, this.count = t.count, this.normalized = t.normalized, this.usage = t.usage, this.gpuType = t.gpuType, this;
  }
  copyAt(t, e, n) {
    t *= this.itemSize, n *= e.itemSize;
    for (let s = 0, r = this.itemSize; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  copyArray(t) {
    return this.array.set(t), this;
  }
  applyMatrix3(t) {
    if (this.itemSize === 2)
      for (let e = 0, n = this.count; e < n; e++)
        Ls.fromBufferAttribute(this, e), Ls.applyMatrix3(t), this.setXY(e, Ls.x, Ls.y);
    else if (this.itemSize === 3)
      for (let e = 0, n = this.count; e < n; e++)
        Ee.fromBufferAttribute(this, e), Ee.applyMatrix3(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ee.fromBufferAttribute(this, e), Ee.applyMatrix4(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ee.fromBufferAttribute(this, e), Ee.applyNormalMatrix(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      Ee.fromBufferAttribute(this, e), Ee.transformDirection(t), this.setXYZ(e, Ee.x, Ee.y, Ee.z);
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  getComponent(t, e) {
    let n = this.array[t * this.itemSize + e];
    return this.normalized && (n = wn(n, this.array)), n;
  }
  setComponent(t, e, n) {
    return this.normalized && (n = pe(n, this.array)), this.array[t * this.itemSize + e] = n, this;
  }
  getX(t) {
    let e = this.array[t * this.itemSize];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setX(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.array[t * this.itemSize] = e, this;
  }
  getY(t) {
    let e = this.array[t * this.itemSize + 1];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setY(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.array[t * this.itemSize + 1] = e, this;
  }
  getZ(t) {
    let e = this.array[t * this.itemSize + 2];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setZ(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.array[t * this.itemSize + 2] = e, this;
  }
  getW(t) {
    let e = this.array[t * this.itemSize + 3];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setW(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.array[t * this.itemSize + 3] = e, this;
  }
  setXY(t, e, n) {
    return t *= this.itemSize, this.normalized && (e = pe(e, this.array), n = pe(n, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t *= this.itemSize, this.normalized && (e = pe(e, this.array), n = pe(n, this.array), s = pe(s, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t *= this.itemSize, this.normalized && (e = pe(e, this.array), n = pe(n, this.array), s = pe(s, this.array), r = pe(r, this.array)), this.array[t + 0] = e, this.array[t + 1] = n, this.array[t + 2] = s, this.array[t + 3] = r, this;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  clone() {
    return new this.constructor(this.array, this.itemSize).copy(this);
  }
  toJSON() {
    const t = {
      itemSize: this.itemSize,
      type: this.array.constructor.name,
      array: Array.from(this.array),
      normalized: this.normalized
    };
    return this.name !== "" && (t.name = this.name), this.usage !== uo && (t.usage = this.usage), t;
  }
}
class rc extends Ge {
  constructor(t, e, n) {
    super(new Uint16Array(t), e, n);
  }
}
class oc extends Ge {
  constructor(t, e, n) {
    super(new Uint32Array(t), e, n);
  }
}
class be extends Ge {
  constructor(t, e, n) {
    super(new Float32Array(t), e, n);
  }
}
let Qh = 0;
const Qe = /* @__PURE__ */ new he(), Br = /* @__PURE__ */ new Ne(), Ri = /* @__PURE__ */ new D(), $e = /* @__PURE__ */ new Oe(), ts = /* @__PURE__ */ new Oe(), Ce = /* @__PURE__ */ new D();
class qe extends mi {
  constructor() {
    super(), this.isBufferGeometry = !0, Object.defineProperty(this, "id", { value: Qh++ }), this.uuid = Rn(), this.name = "", this.type = "BufferGeometry", this.index = null, this.attributes = {}, this.morphAttributes = {}, this.morphTargetsRelative = !1, this.groups = [], this.boundingBox = null, this.boundingSphere = null, this.drawRange = { start: 0, count: 1 / 0 }, this.userData = {};
  }
  getIndex() {
    return this.index;
  }
  setIndex(t) {
    return Array.isArray(t) ? this.index = new (tc(t) ? oc : rc)(t, 1) : this.index = t, this;
  }
  getAttribute(t) {
    return this.attributes[t];
  }
  setAttribute(t, e) {
    return this.attributes[t] = e, this;
  }
  deleteAttribute(t) {
    return delete this.attributes[t], this;
  }
  hasAttribute(t) {
    return this.attributes[t] !== void 0;
  }
  addGroup(t, e, n = 0) {
    this.groups.push({
      start: t,
      count: e,
      materialIndex: n
    });
  }
  clearGroups() {
    this.groups = [];
  }
  setDrawRange(t, e) {
    this.drawRange.start = t, this.drawRange.count = e;
  }
  applyMatrix4(t) {
    const e = this.attributes.position;
    e !== void 0 && (e.applyMatrix4(t), e.needsUpdate = !0);
    const n = this.attributes.normal;
    if (n !== void 0) {
      const r = new Kt().getNormalMatrix(t);
      n.applyNormalMatrix(r), n.needsUpdate = !0;
    }
    const s = this.attributes.tangent;
    return s !== void 0 && (s.transformDirection(t), s.needsUpdate = !0), this.boundingBox !== null && this.computeBoundingBox(), this.boundingSphere !== null && this.computeBoundingSphere(), this;
  }
  applyQuaternion(t) {
    return Qe.makeRotationFromQuaternion(t), this.applyMatrix4(Qe), this;
  }
  rotateX(t) {
    return Qe.makeRotationX(t), this.applyMatrix4(Qe), this;
  }
  rotateY(t) {
    return Qe.makeRotationY(t), this.applyMatrix4(Qe), this;
  }
  rotateZ(t) {
    return Qe.makeRotationZ(t), this.applyMatrix4(Qe), this;
  }
  translate(t, e, n) {
    return Qe.makeTranslation(t, e, n), this.applyMatrix4(Qe), this;
  }
  scale(t, e, n) {
    return Qe.makeScale(t, e, n), this.applyMatrix4(Qe), this;
  }
  lookAt(t) {
    return Br.lookAt(t), Br.updateMatrix(), this.applyMatrix4(Br.matrix), this;
  }
  center() {
    return this.computeBoundingBox(), this.boundingBox.getCenter(Ri).negate(), this.translate(Ri.x, Ri.y, Ri.z), this;
  }
  setFromPoints(t) {
    const e = [];
    for (let n = 0, s = t.length; n < s; n++) {
      const r = t[n];
      e.push(r.x, r.y, r.z || 0);
    }
    return this.setAttribute("position", new be(e, 3)), this;
  }
  computeBoundingBox() {
    this.boundingBox === null && (this.boundingBox = new Oe());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingBox.set(
        new D(-1 / 0, -1 / 0, -1 / 0),
        new D(1 / 0, 1 / 0, 1 / 0)
      );
      return;
    }
    if (t !== void 0) {
      if (this.boundingBox.setFromBufferAttribute(t), e)
        for (let n = 0, s = e.length; n < s; n++) {
          const r = e[n];
          $e.setFromBufferAttribute(r), this.morphTargetsRelative ? (Ce.addVectors(this.boundingBox.min, $e.min), this.boundingBox.expandByPoint(Ce), Ce.addVectors(this.boundingBox.max, $e.max), this.boundingBox.expandByPoint(Ce)) : (this.boundingBox.expandByPoint($e.min), this.boundingBox.expandByPoint($e.max));
        }
    } else
      this.boundingBox.makeEmpty();
    (isNaN(this.boundingBox.min.x) || isNaN(this.boundingBox.min.y) || isNaN(this.boundingBox.min.z)) && console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.', this);
  }
  computeBoundingSphere() {
    this.boundingSphere === null && (this.boundingSphere = new ys());
    const t = this.attributes.position, e = this.morphAttributes.position;
    if (t && t.isGLBufferAttribute) {
      console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".', this), this.boundingSphere.set(new D(), 1 / 0);
      return;
    }
    if (t) {
      const n = this.boundingSphere.center;
      if ($e.setFromBufferAttribute(t), e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r];
          ts.setFromBufferAttribute(o), this.morphTargetsRelative ? (Ce.addVectors($e.min, ts.min), $e.expandByPoint(Ce), Ce.addVectors($e.max, ts.max), $e.expandByPoint(Ce)) : ($e.expandByPoint(ts.min), $e.expandByPoint(ts.max));
        }
      $e.getCenter(n);
      let s = 0;
      for (let r = 0, a = t.count; r < a; r++)
        Ce.fromBufferAttribute(t, r), s = Math.max(s, n.distanceToSquared(Ce));
      if (e)
        for (let r = 0, a = e.length; r < a; r++) {
          const o = e[r], c = this.morphTargetsRelative;
          for (let l = 0, h = o.count; l < h; l++)
            Ce.fromBufferAttribute(o, l), c && (Ri.fromBufferAttribute(t, l), Ce.add(Ri)), s = Math.max(s, n.distanceToSquared(Ce));
        }
      this.boundingSphere.radius = Math.sqrt(s), isNaN(this.boundingSphere.radius) && console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.', this);
    }
  }
  computeTangents() {
    const t = this.index, e = this.attributes;
    if (t === null || e.position === void 0 || e.normal === void 0 || e.uv === void 0) {
      console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");
      return;
    }
    const n = t.array, s = e.position.array, r = e.normal.array, a = e.uv.array, o = s.length / 3;
    this.hasAttribute("tangent") === !1 && this.setAttribute("tangent", new Ge(new Float32Array(4 * o), 4));
    const c = this.getAttribute("tangent").array, l = [], h = [];
    for (let E = 0; E < o; E++)
      l[E] = new D(), h[E] = new D();
    const u = new D(), f = new D(), p = new D(), g = new xt(), x = new xt(), m = new xt(), d = new D(), w = new D();
    function y(E, V, G) {
      u.fromArray(s, E * 3), f.fromArray(s, V * 3), p.fromArray(s, G * 3), g.fromArray(a, E * 2), x.fromArray(a, V * 2), m.fromArray(a, G * 2), f.sub(u), p.sub(u), x.sub(g), m.sub(g);
      const tt = 1 / (x.x * m.y - m.x * x.y);
      isFinite(tt) && (d.copy(f).multiplyScalar(m.y).addScaledVector(p, -x.y).multiplyScalar(tt), w.copy(p).multiplyScalar(x.x).addScaledVector(f, -m.x).multiplyScalar(tt), l[E].add(d), l[V].add(d), l[G].add(d), h[E].add(w), h[V].add(w), h[G].add(w));
    }
    let v = this.groups;
    v.length === 0 && (v = [{
      start: 0,
      count: n.length
    }]);
    for (let E = 0, V = v.length; E < V; ++E) {
      const G = v[E], tt = G.start, F = G.count;
      for (let $ = tt, J = tt + F; $ < J; $ += 3)
        y(
          n[$ + 0],
          n[$ + 1],
          n[$ + 2]
        );
    }
    const L = new D(), T = new D(), b = new D(), U = new D();
    function M(E) {
      b.fromArray(r, E * 3), U.copy(b);
      const V = l[E];
      L.copy(V), L.sub(b.multiplyScalar(b.dot(V))).normalize(), T.crossVectors(U, V);
      const tt = T.dot(h[E]) < 0 ? -1 : 1;
      c[E * 4] = L.x, c[E * 4 + 1] = L.y, c[E * 4 + 2] = L.z, c[E * 4 + 3] = tt;
    }
    for (let E = 0, V = v.length; E < V; ++E) {
      const G = v[E], tt = G.start, F = G.count;
      for (let $ = tt, J = tt + F; $ < J; $ += 3)
        M(n[$ + 0]), M(n[$ + 1]), M(n[$ + 2]);
    }
  }
  computeVertexNormals() {
    const t = this.index, e = this.getAttribute("position");
    if (e !== void 0) {
      let n = this.getAttribute("normal");
      if (n === void 0)
        n = new Ge(new Float32Array(e.count * 3), 3), this.setAttribute("normal", n);
      else
        for (let f = 0, p = n.count; f < p; f++)
          n.setXYZ(f, 0, 0, 0);
      const s = new D(), r = new D(), a = new D(), o = new D(), c = new D(), l = new D(), h = new D(), u = new D();
      if (t)
        for (let f = 0, p = t.count; f < p; f += 3) {
          const g = t.getX(f + 0), x = t.getX(f + 1), m = t.getX(f + 2);
          s.fromBufferAttribute(e, g), r.fromBufferAttribute(e, x), a.fromBufferAttribute(e, m), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), o.fromBufferAttribute(n, g), c.fromBufferAttribute(n, x), l.fromBufferAttribute(n, m), o.add(h), c.add(h), l.add(h), n.setXYZ(g, o.x, o.y, o.z), n.setXYZ(x, c.x, c.y, c.z), n.setXYZ(m, l.x, l.y, l.z);
        }
      else
        for (let f = 0, p = e.count; f < p; f += 3)
          s.fromBufferAttribute(e, f + 0), r.fromBufferAttribute(e, f + 1), a.fromBufferAttribute(e, f + 2), h.subVectors(a, r), u.subVectors(s, r), h.cross(u), n.setXYZ(f + 0, h.x, h.y, h.z), n.setXYZ(f + 1, h.x, h.y, h.z), n.setXYZ(f + 2, h.x, h.y, h.z);
      this.normalizeNormals(), n.needsUpdate = !0;
    }
  }
  normalizeNormals() {
    const t = this.attributes.normal;
    for (let e = 0, n = t.count; e < n; e++)
      Ce.fromBufferAttribute(t, e), Ce.normalize(), t.setXYZ(e, Ce.x, Ce.y, Ce.z);
  }
  toNonIndexed() {
    function t(o, c) {
      const l = o.array, h = o.itemSize, u = o.normalized, f = new l.constructor(c.length * h);
      let p = 0, g = 0;
      for (let x = 0, m = c.length; x < m; x++) {
        o.isInterleavedBufferAttribute ? p = c[x] * o.data.stride + o.offset : p = c[x] * h;
        for (let d = 0; d < h; d++)
          f[g++] = l[p++];
      }
      return new Ge(f, h, u);
    }
    if (this.index === null)
      return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."), this;
    const e = new qe(), n = this.index.array, s = this.attributes;
    for (const o in s) {
      const c = s[o], l = t(c, n);
      e.setAttribute(o, l);
    }
    const r = this.morphAttributes;
    for (const o in r) {
      const c = [], l = r[o];
      for (let h = 0, u = l.length; h < u; h++) {
        const f = l[h], p = t(f, n);
        c.push(p);
      }
      e.morphAttributes[o] = c;
    }
    e.morphTargetsRelative = this.morphTargetsRelative;
    const a = this.groups;
    for (let o = 0, c = a.length; o < c; o++) {
      const l = a[o];
      e.addGroup(l.start, l.count, l.materialIndex);
    }
    return e;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "BufferGeometry",
        generator: "BufferGeometry.toJSON"
      }
    };
    if (t.uuid = this.uuid, t.type = this.type, this.name !== "" && (t.name = this.name), Object.keys(this.userData).length > 0 && (t.userData = this.userData), this.parameters !== void 0) {
      const c = this.parameters;
      for (const l in c)
        c[l] !== void 0 && (t[l] = c[l]);
      return t;
    }
    t.data = { attributes: {} };
    const e = this.index;
    e !== null && (t.data.index = {
      type: e.array.constructor.name,
      array: Array.prototype.slice.call(e.array)
    });
    const n = this.attributes;
    for (const c in n) {
      const l = n[c];
      t.data.attributes[c] = l.toJSON(t.data);
    }
    const s = {};
    let r = !1;
    for (const c in this.morphAttributes) {
      const l = this.morphAttributes[c], h = [];
      for (let u = 0, f = l.length; u < f; u++) {
        const p = l[u];
        h.push(p.toJSON(t.data));
      }
      h.length > 0 && (s[c] = h, r = !0);
    }
    r && (t.data.morphAttributes = s, t.data.morphTargetsRelative = this.morphTargetsRelative);
    const a = this.groups;
    a.length > 0 && (t.data.groups = JSON.parse(JSON.stringify(a)));
    const o = this.boundingSphere;
    return o !== null && (t.data.boundingSphere = {
      center: o.center.toArray(),
      radius: o.radius
    }), t;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    this.index = null, this.attributes = {}, this.morphAttributes = {}, this.groups = [], this.boundingBox = null, this.boundingSphere = null;
    const e = {};
    this.name = t.name;
    const n = t.index;
    n !== null && this.setIndex(n.clone(e));
    const s = t.attributes;
    for (const l in s) {
      const h = s[l];
      this.setAttribute(l, h.clone(e));
    }
    const r = t.morphAttributes;
    for (const l in r) {
      const h = [], u = r[l];
      for (let f = 0, p = u.length; f < p; f++)
        h.push(u[f].clone(e));
      this.morphAttributes[l] = h;
    }
    this.morphTargetsRelative = t.morphTargetsRelative;
    const a = t.groups;
    for (let l = 0, h = a.length; l < h; l++) {
      const u = a[l];
      this.addGroup(u.start, u.count, u.materialIndex);
    }
    const o = t.boundingBox;
    o !== null && (this.boundingBox = o.clone());
    const c = t.boundingSphere;
    return c !== null && (this.boundingSphere = c.clone()), this.drawRange.start = t.drawRange.start, this.drawRange.count = t.drawRange.count, this.userData = t.userData, this;
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
const Ba = /* @__PURE__ */ new he(), ti = /* @__PURE__ */ new Lo(), Is = /* @__PURE__ */ new ys(), ka = /* @__PURE__ */ new D(), Ci = /* @__PURE__ */ new D(), Pi = /* @__PURE__ */ new D(), Li = /* @__PURE__ */ new D(), kr = /* @__PURE__ */ new D(), Ds = /* @__PURE__ */ new D(), Us = /* @__PURE__ */ new xt(), Ns = /* @__PURE__ */ new xt(), Os = /* @__PURE__ */ new xt(), Ga = /* @__PURE__ */ new D(), Ha = /* @__PURE__ */ new D(), Va = /* @__PURE__ */ new D(), Fs = /* @__PURE__ */ new D(), zs = /* @__PURE__ */ new D();
class Me extends Ne {
  constructor(t = new qe(), e = new Do()) {
    super(), this.isMesh = !0, this.type = "Mesh", this.geometry = t, this.material = e, this.updateMorphTargets();
  }
  copy(t, e) {
    return super.copy(t, e), t.morphTargetInfluences !== void 0 && (this.morphTargetInfluences = t.morphTargetInfluences.slice()), t.morphTargetDictionary !== void 0 && (this.morphTargetDictionary = Object.assign({}, t.morphTargetDictionary)), this.material = Array.isArray(t.material) ? t.material.slice() : t.material, this.geometry = t.geometry, this;
  }
  updateMorphTargets() {
    const e = this.geometry.morphAttributes, n = Object.keys(e);
    if (n.length > 0) {
      const s = e[n[0]];
      if (s !== void 0) {
        this.morphTargetInfluences = [], this.morphTargetDictionary = {};
        for (let r = 0, a = s.length; r < a; r++) {
          const o = s[r].name || String(r);
          this.morphTargetInfluences.push(0), this.morphTargetDictionary[o] = r;
        }
      }
    }
  }
  getVertexPosition(t, e) {
    const n = this.geometry, s = n.attributes.position, r = n.morphAttributes.position, a = n.morphTargetsRelative;
    e.fromBufferAttribute(s, t);
    const o = this.morphTargetInfluences;
    if (r && o) {
      Ds.set(0, 0, 0);
      for (let c = 0, l = r.length; c < l; c++) {
        const h = o[c], u = r[c];
        h !== 0 && (kr.fromBufferAttribute(u, t), a ? Ds.addScaledVector(kr, h) : Ds.addScaledVector(kr.sub(e), h));
      }
      e.add(Ds);
    }
    return e;
  }
  raycast(t, e) {
    const n = this.geometry, s = this.material, r = this.matrixWorld;
    s !== void 0 && (n.boundingSphere === null && n.computeBoundingSphere(), Is.copy(n.boundingSphere), Is.applyMatrix4(r), ti.copy(t.ray).recast(t.near), !(Is.containsPoint(ti.origin) === !1 && (ti.intersectSphere(Is, ka) === null || ti.origin.distanceToSquared(ka) > (t.far - t.near) ** 2)) && (Ba.copy(r).invert(), ti.copy(t.ray).applyMatrix4(Ba), !(n.boundingBox !== null && ti.intersectsBox(n.boundingBox) === !1) && this._computeIntersections(t, e, ti)));
  }
  _computeIntersections(t, e, n) {
    let s;
    const r = this.geometry, a = this.material, o = r.index, c = r.attributes.position, l = r.attributes.uv, h = r.attributes.uv1, u = r.attributes.normal, f = r.groups, p = r.drawRange;
    if (o !== null)
      if (Array.isArray(a))
        for (let g = 0, x = f.length; g < x; g++) {
          const m = f[g], d = a[m.materialIndex], w = Math.max(m.start, p.start), y = Math.min(o.count, Math.min(m.start + m.count, p.start + p.count));
          for (let v = w, L = y; v < L; v += 3) {
            const T = o.getX(v), b = o.getX(v + 1), U = o.getX(v + 2);
            s = Bs(this, d, t, n, l, h, u, T, b, U), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const g = Math.max(0, p.start), x = Math.min(o.count, p.start + p.count);
        for (let m = g, d = x; m < d; m += 3) {
          const w = o.getX(m), y = o.getX(m + 1), v = o.getX(m + 2);
          s = Bs(this, a, t, n, l, h, u, w, y, v), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
    else if (c !== void 0)
      if (Array.isArray(a))
        for (let g = 0, x = f.length; g < x; g++) {
          const m = f[g], d = a[m.materialIndex], w = Math.max(m.start, p.start), y = Math.min(c.count, Math.min(m.start + m.count, p.start + p.count));
          for (let v = w, L = y; v < L; v += 3) {
            const T = v, b = v + 1, U = v + 2;
            s = Bs(this, d, t, n, l, h, u, T, b, U), s && (s.faceIndex = Math.floor(v / 3), s.face.materialIndex = m.materialIndex, e.push(s));
          }
        }
      else {
        const g = Math.max(0, p.start), x = Math.min(c.count, p.start + p.count);
        for (let m = g, d = x; m < d; m += 3) {
          const w = m, y = m + 1, v = m + 2;
          s = Bs(this, a, t, n, l, h, u, w, y, v), s && (s.faceIndex = Math.floor(m / 3), e.push(s));
        }
      }
  }
}
function tu(i, t, e, n, s, r, a, o) {
  let c;
  if (t.side === Xe ? c = n.intersectTriangle(a, r, s, !0, o) : c = n.intersectTriangle(s, r, a, t.side === Pn, o), c === null) return null;
  zs.copy(o), zs.applyMatrix4(i.matrixWorld);
  const l = e.ray.origin.distanceTo(zs);
  return l < e.near || l > e.far ? null : {
    distance: l,
    point: zs.clone(),
    object: i
  };
}
function Bs(i, t, e, n, s, r, a, o, c, l) {
  i.getVertexPosition(o, Ci), i.getVertexPosition(c, Pi), i.getVertexPosition(l, Li);
  const h = tu(i, t, e, n, Ci, Pi, Li, Fs);
  if (h) {
    s && (Us.fromBufferAttribute(s, o), Ns.fromBufferAttribute(s, c), Os.fromBufferAttribute(s, l), h.uv = cn.getInterpolation(Fs, Ci, Pi, Li, Us, Ns, Os, new xt())), r && (Us.fromBufferAttribute(r, o), Ns.fromBufferAttribute(r, c), Os.fromBufferAttribute(r, l), h.uv1 = cn.getInterpolation(Fs, Ci, Pi, Li, Us, Ns, Os, new xt()), h.uv2 = h.uv1), a && (Ga.fromBufferAttribute(a, o), Ha.fromBufferAttribute(a, c), Va.fromBufferAttribute(a, l), h.normal = cn.getInterpolation(Fs, Ci, Pi, Li, Ga, Ha, Va, new D()), h.normal.dot(n.direction) > 0 && h.normal.multiplyScalar(-1));
    const u = {
      a: o,
      b: c,
      c: l,
      normal: new D(),
      materialIndex: 0
    };
    cn.getNormal(Ci, Pi, Li, u.normal), h.face = u;
  }
  return h;
}
class In extends qe {
  constructor(t = 1, e = 1, n = 1, s = 1, r = 1, a = 1) {
    super(), this.type = "BoxGeometry", this.parameters = {
      width: t,
      height: e,
      depth: n,
      widthSegments: s,
      heightSegments: r,
      depthSegments: a
    };
    const o = this;
    s = Math.floor(s), r = Math.floor(r), a = Math.floor(a);
    const c = [], l = [], h = [], u = [];
    let f = 0, p = 0;
    g("z", "y", "x", -1, -1, n, e, t, a, r, 0), g("z", "y", "x", 1, -1, n, e, -t, a, r, 1), g("x", "z", "y", 1, 1, t, n, e, s, a, 2), g("x", "z", "y", 1, -1, t, n, -e, s, a, 3), g("x", "y", "z", 1, -1, t, e, n, s, r, 4), g("x", "y", "z", -1, -1, t, e, -n, s, r, 5), this.setIndex(c), this.setAttribute("position", new be(l, 3)), this.setAttribute("normal", new be(h, 3)), this.setAttribute("uv", new be(u, 2));
    function g(x, m, d, w, y, v, L, T, b, U, M) {
      const E = v / b, V = L / U, G = v / 2, tt = L / 2, F = T / 2, $ = b + 1, J = U + 1;
      let nt = 0, X = 0;
      const et = new D();
      for (let it = 0; it < J; it++) {
        const Mt = it * V - tt;
        for (let wt = 0; wt < $; wt++) {
          const dt = wt * E - G;
          et[x] = dt * w, et[m] = Mt * y, et[d] = F, l.push(et.x, et.y, et.z), et[x] = 0, et[m] = 0, et[d] = T > 0 ? 1 : -1, h.push(et.x, et.y, et.z), u.push(wt / b), u.push(1 - it / U), nt += 1;
        }
      }
      for (let it = 0; it < U; it++)
        for (let Mt = 0; Mt < b; Mt++) {
          const wt = f + Mt + $ * it, dt = f + Mt + $ * (it + 1), z = f + (Mt + 1) + $ * (it + 1), O = f + (Mt + 1) + $ * it;
          c.push(wt, dt, O), c.push(dt, z, O), X += 6;
        }
      o.addGroup(p, X, M), p += X, f += nt;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new In(t.width, t.height, t.depth, t.widthSegments, t.heightSegments, t.depthSegments);
  }
}
function qi(i) {
  const t = {};
  for (const e in i) {
    t[e] = {};
    for (const n in i[e]) {
      const s = i[e][n];
      s && (s.isColor || s.isMatrix3 || s.isMatrix4 || s.isVector2 || s.isVector3 || s.isVector4 || s.isTexture || s.isQuaternion) ? s.isRenderTargetTexture ? (console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."), t[e][n] = null) : t[e][n] = s.clone() : Array.isArray(s) ? t[e][n] = s.slice() : t[e][n] = s;
    }
  }
  return t;
}
function Ve(i) {
  const t = {};
  for (let e = 0; e < i.length; e++) {
    const n = qi(i[e]);
    for (const s in n)
      t[s] = n[s];
  }
  return t;
}
function eu(i) {
  const t = [];
  for (let e = 0; e < i.length; e++)
    t.push(i[e].clone());
  return t;
}
function ac(i) {
  return i.getRenderTarget() === null ? i.outputColorSpace : de.workingColorSpace;
}
const nu = { clone: qi, merge: Ve };
var iu = `void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`, su = `void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;
class fn extends gi {
  constructor(t) {
    super(), this.isShaderMaterial = !0, this.type = "ShaderMaterial", this.defines = {}, this.uniforms = {}, this.uniformsGroups = [], this.vertexShader = iu, this.fragmentShader = su, this.linewidth = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.fog = !1, this.lights = !1, this.clipping = !1, this.forceSinglePass = !0, this.extensions = {
      derivatives: !1,
      // set to use derivatives
      fragDepth: !1,
      // set to use fragment depth values
      drawBuffers: !1,
      // set to use draw buffers
      shaderTextureLOD: !1,
      // set to use shader texture LOD
      clipCullDistance: !1
      // set to use vertex shader clipping
    }, this.defaultAttributeValues = {
      color: [1, 1, 1],
      uv: [0, 0],
      uv1: [0, 0]
    }, this.index0AttributeName = void 0, this.uniformsNeedUpdate = !1, this.glslVersion = null, t !== void 0 && this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.fragmentShader = t.fragmentShader, this.vertexShader = t.vertexShader, this.uniforms = qi(t.uniforms), this.uniformsGroups = eu(t.uniformsGroups), this.defines = Object.assign({}, t.defines), this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.fog = t.fog, this.lights = t.lights, this.clipping = t.clipping, this.extensions = Object.assign({}, t.extensions), this.glslVersion = t.glslVersion, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    e.glslVersion = this.glslVersion, e.uniforms = {};
    for (const s in this.uniforms) {
      const a = this.uniforms[s].value;
      a && a.isTexture ? e.uniforms[s] = {
        type: "t",
        value: a.toJSON(t).uuid
      } : a && a.isColor ? e.uniforms[s] = {
        type: "c",
        value: a.getHex()
      } : a && a.isVector2 ? e.uniforms[s] = {
        type: "v2",
        value: a.toArray()
      } : a && a.isVector3 ? e.uniforms[s] = {
        type: "v3",
        value: a.toArray()
      } : a && a.isVector4 ? e.uniforms[s] = {
        type: "v4",
        value: a.toArray()
      } : a && a.isMatrix3 ? e.uniforms[s] = {
        type: "m3",
        value: a.toArray()
      } : a && a.isMatrix4 ? e.uniforms[s] = {
        type: "m4",
        value: a.toArray()
      } : e.uniforms[s] = {
        value: a
      };
    }
    Object.keys(this.defines).length > 0 && (e.defines = this.defines), e.vertexShader = this.vertexShader, e.fragmentShader = this.fragmentShader, e.lights = this.lights, e.clipping = this.clipping;
    const n = {};
    for (const s in this.extensions)
      this.extensions[s] === !0 && (n[s] = !0);
    return Object.keys(n).length > 0 && (e.extensions = n), e;
  }
}
class lc extends Ne {
  constructor() {
    super(), this.isCamera = !0, this.type = "Camera", this.matrixWorldInverse = new he(), this.projectionMatrix = new he(), this.projectionMatrixInverse = new he(), this.coordinateSystem = An;
  }
  copy(t, e) {
    return super.copy(t, e), this.matrixWorldInverse.copy(t.matrixWorldInverse), this.projectionMatrix.copy(t.projectionMatrix), this.projectionMatrixInverse.copy(t.projectionMatrixInverse), this.coordinateSystem = t.coordinateSystem, this;
  }
  getWorldDirection(t) {
    return super.getWorldDirection(t).negate();
  }
  updateMatrixWorld(t) {
    super.updateMatrixWorld(t), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  updateWorldMatrix(t, e) {
    super.updateWorldMatrix(t, e), this.matrixWorldInverse.copy(this.matrixWorld).invert();
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
class nn extends lc {
  constructor(t = 50, e = 1, n = 0.1, s = 2e3) {
    super(), this.isPerspectiveCamera = !0, this.type = "PerspectiveCamera", this.fov = t, this.zoom = 1, this.near = n, this.far = s, this.focus = 10, this.aspect = e, this.view = null, this.filmGauge = 35, this.filmOffset = 0, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.fov = t.fov, this.zoom = t.zoom, this.near = t.near, this.far = t.far, this.focus = t.focus, this.aspect = t.aspect, this.view = t.view === null ? null : Object.assign({}, t.view), this.filmGauge = t.filmGauge, this.filmOffset = t.filmOffset, this;
  }
  /**
   * Sets the FOV by focal length in respect to the current .filmGauge.
   *
   * The default film gauge is 35, so that the focal length can be specified for
   * a 35mm (full frame) camera.
   *
   * Values for focal length and film gauge must have the same unit.
   */
  setFocalLength(t) {
    const e = 0.5 * this.getFilmHeight() / t;
    this.fov = po * 2 * Math.atan(e), this.updateProjectionMatrix();
  }
  /**
   * Calculates the focal length from the current .fov and .filmGauge.
   */
  getFocalLength() {
    const t = Math.tan(Zs * 0.5 * this.fov);
    return 0.5 * this.getFilmHeight() / t;
  }
  getEffectiveFOV() {
    return po * 2 * Math.atan(
      Math.tan(Zs * 0.5 * this.fov) / this.zoom
    );
  }
  getFilmWidth() {
    return this.filmGauge * Math.min(this.aspect, 1);
  }
  getFilmHeight() {
    return this.filmGauge / Math.max(this.aspect, 1);
  }
  /**
   * Sets an offset in a larger frustum. This is useful for multi-window or
   * multi-monitor/multi-machine setups.
   *
   * For example, if you have 3x2 monitors and each monitor is 1920x1080 and
   * the monitors are in grid like this
   *
   *   +---+---+---+
   *   | A | B | C |
   *   +---+---+---+
   *   | D | E | F |
   *   +---+---+---+
   *
   * then for each monitor you would call it like this
   *
   *   const w = 1920;
   *   const h = 1080;
   *   const fullWidth = w * 3;
   *   const fullHeight = h * 2;
   *
   *   --A--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 0, w, h );
   *   --B--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 0, w, h );
   *   --C--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 0, w, h );
   *   --D--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 0, h * 1, w, h );
   *   --E--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 1, h * 1, w, h );
   *   --F--
   *   camera.setViewOffset( fullWidth, fullHeight, w * 2, h * 1, w, h );
   *
   *   Note there is no reason monitors have to be the same size or in a grid.
   */
  setViewOffset(t, e, n, s, r, a) {
    this.aspect = t / e, this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = this.near;
    let e = t * Math.tan(Zs * 0.5 * this.fov) / this.zoom, n = 2 * e, s = this.aspect * n, r = -0.5 * s;
    const a = this.view;
    if (this.view !== null && this.view.enabled) {
      const c = a.fullWidth, l = a.fullHeight;
      r += a.offsetX * s / c, e -= a.offsetY * n / l, s *= a.width / c, n *= a.height / l;
    }
    const o = this.filmOffset;
    o !== 0 && (r += t * o / this.getFilmWidth()), this.projectionMatrix.makePerspective(r, r + s, e, e - n, t, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.fov = this.fov, e.object.zoom = this.zoom, e.object.near = this.near, e.object.far = this.far, e.object.focus = this.focus, e.object.aspect = this.aspect, this.view !== null && (e.object.view = Object.assign({}, this.view)), e.object.filmGauge = this.filmGauge, e.object.filmOffset = this.filmOffset, e;
  }
}
const Ii = -90, Di = 1;
class ru extends Ne {
  constructor(t, e, n) {
    super(), this.type = "CubeCamera", this.renderTarget = n, this.coordinateSystem = null, this.activeMipmapLevel = 0;
    const s = new nn(Ii, Di, t, e);
    s.layers = this.layers, this.add(s);
    const r = new nn(Ii, Di, t, e);
    r.layers = this.layers, this.add(r);
    const a = new nn(Ii, Di, t, e);
    a.layers = this.layers, this.add(a);
    const o = new nn(Ii, Di, t, e);
    o.layers = this.layers, this.add(o);
    const c = new nn(Ii, Di, t, e);
    c.layers = this.layers, this.add(c);
    const l = new nn(Ii, Di, t, e);
    l.layers = this.layers, this.add(l);
  }
  updateCoordinateSystem() {
    const t = this.coordinateSystem, e = this.children.concat(), [n, s, r, a, o, c] = e;
    for (const l of e) this.remove(l);
    if (t === An)
      n.up.set(0, 1, 0), n.lookAt(1, 0, 0), s.up.set(0, 1, 0), s.lookAt(-1, 0, 0), r.up.set(0, 0, -1), r.lookAt(0, 1, 0), a.up.set(0, 0, 1), a.lookAt(0, -1, 0), o.up.set(0, 1, 0), o.lookAt(0, 0, 1), c.up.set(0, 1, 0), c.lookAt(0, 0, -1);
    else if (t === nr)
      n.up.set(0, -1, 0), n.lookAt(-1, 0, 0), s.up.set(0, -1, 0), s.lookAt(1, 0, 0), r.up.set(0, 0, 1), r.lookAt(0, 1, 0), a.up.set(0, 0, -1), a.lookAt(0, -1, 0), o.up.set(0, -1, 0), o.lookAt(0, 0, 1), c.up.set(0, -1, 0), c.lookAt(0, 0, -1);
    else
      throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: " + t);
    for (const l of e)
      this.add(l), l.updateMatrixWorld();
  }
  update(t, e) {
    this.parent === null && this.updateMatrixWorld();
    const { renderTarget: n, activeMipmapLevel: s } = this;
    this.coordinateSystem !== t.coordinateSystem && (this.coordinateSystem = t.coordinateSystem, this.updateCoordinateSystem());
    const [r, a, o, c, l, h] = this.children, u = t.getRenderTarget(), f = t.getActiveCubeFace(), p = t.getActiveMipmapLevel(), g = t.xr.enabled;
    t.xr.enabled = !1;
    const x = n.texture.generateMipmaps;
    n.texture.generateMipmaps = !1, t.setRenderTarget(n, 0, s), t.render(e, r), t.setRenderTarget(n, 1, s), t.render(e, a), t.setRenderTarget(n, 2, s), t.render(e, o), t.setRenderTarget(n, 3, s), t.render(e, c), t.setRenderTarget(n, 4, s), t.render(e, l), n.texture.generateMipmaps = x, t.setRenderTarget(n, 5, s), t.render(e, h), t.setRenderTarget(u, f, p), t.xr.enabled = g, n.texture.needsPMREMUpdate = !0;
  }
}
class cc extends Ke {
  constructor(t, e, n, s, r, a, o, c, l, h) {
    t = t !== void 0 ? t : [], e = e !== void 0 ? e : Vi, super(t, e, n, s, r, a, o, c, l, h), this.isCubeTexture = !0, this.flipY = !1;
  }
  get images() {
    return this.image;
  }
  set images(t) {
    this.image = t;
  }
}
class ou extends jn {
  constructor(t = 1, e = {}) {
    super(t, t, e), this.isWebGLCubeRenderTarget = !0;
    const n = { width: t, height: t, depth: 1 }, s = [n, n, n, n, n, n];
    e.encoding !== void 0 && (as("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."), e.colorSpace = e.encoding === hi ? Pe : sn), this.texture = new cc(s, e.mapping, e.wrapS, e.wrapT, e.magFilter, e.minFilter, e.format, e.type, e.anisotropy, e.colorSpace), this.texture.isRenderTargetTexture = !0, this.texture.generateMipmaps = e.generateMipmaps !== void 0 ? e.generateMipmaps : !1, this.texture.minFilter = e.minFilter !== void 0 ? e.minFilter : en;
  }
  fromEquirectangularTexture(t, e) {
    this.texture.type = e.type, this.texture.colorSpace = e.colorSpace, this.texture.generateMipmaps = e.generateMipmaps, this.texture.minFilter = e.minFilter, this.texture.magFilter = e.magFilter;
    const n = {
      uniforms: {
        tEquirect: { value: null }
      },
      vertexShader: (
        /* glsl */
        `

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`
      ),
      fragmentShader: (
        /* glsl */
        `

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`
      )
    }, s = new In(5, 5, 5), r = new fn({
      name: "CubemapFromEquirect",
      uniforms: qi(n.uniforms),
      vertexShader: n.vertexShader,
      fragmentShader: n.fragmentShader,
      side: Xe,
      blending: Wn
    });
    r.uniforms.tEquirect.value = e;
    const a = new Me(s, r), o = e.minFilter;
    return e.minFilter === fs && (e.minFilter = en), new ru(1, 10, this).update(t, a), e.minFilter = o, a.geometry.dispose(), a.material.dispose(), this;
  }
  clear(t, e, n, s) {
    const r = t.getRenderTarget();
    for (let a = 0; a < 6; a++)
      t.setRenderTarget(this, a), t.clear(e, n, s);
    t.setRenderTarget(r);
  }
}
const Gr = /* @__PURE__ */ new D(), au = /* @__PURE__ */ new D(), lu = /* @__PURE__ */ new Kt();
class kn {
  constructor(t = new D(1, 0, 0), e = 0) {
    this.isPlane = !0, this.normal = t, this.constant = e;
  }
  set(t, e) {
    return this.normal.copy(t), this.constant = e, this;
  }
  setComponents(t, e, n, s) {
    return this.normal.set(t, e, n), this.constant = s, this;
  }
  setFromNormalAndCoplanarPoint(t, e) {
    return this.normal.copy(t), this.constant = -e.dot(this.normal), this;
  }
  setFromCoplanarPoints(t, e, n) {
    const s = Gr.subVectors(n, e).cross(au.subVectors(t, e)).normalize();
    return this.setFromNormalAndCoplanarPoint(s, t), this;
  }
  copy(t) {
    return this.normal.copy(t.normal), this.constant = t.constant, this;
  }
  normalize() {
    const t = 1 / this.normal.length();
    return this.normal.multiplyScalar(t), this.constant *= t, this;
  }
  negate() {
    return this.constant *= -1, this.normal.negate(), this;
  }
  distanceToPoint(t) {
    return this.normal.dot(t) + this.constant;
  }
  distanceToSphere(t) {
    return this.distanceToPoint(t.center) - t.radius;
  }
  projectPoint(t, e) {
    return e.copy(t).addScaledVector(this.normal, -this.distanceToPoint(t));
  }
  intersectLine(t, e) {
    const n = t.delta(Gr), s = this.normal.dot(n);
    if (s === 0)
      return this.distanceToPoint(t.start) === 0 ? e.copy(t.start) : null;
    const r = -(t.start.dot(this.normal) + this.constant) / s;
    return r < 0 || r > 1 ? null : e.copy(t.start).addScaledVector(n, r);
  }
  intersectsLine(t) {
    const e = this.distanceToPoint(t.start), n = this.distanceToPoint(t.end);
    return e < 0 && n > 0 || n < 0 && e > 0;
  }
  intersectsBox(t) {
    return t.intersectsPlane(this);
  }
  intersectsSphere(t) {
    return t.intersectsPlane(this);
  }
  coplanarPoint(t) {
    return t.copy(this.normal).multiplyScalar(-this.constant);
  }
  applyMatrix4(t, e) {
    const n = e || lu.getNormalMatrix(t), s = this.coplanarPoint(Gr).applyMatrix4(t), r = this.normal.applyMatrix3(n).normalize();
    return this.constant = -s.dot(r), this;
  }
  translate(t) {
    return this.constant -= t.dot(this.normal), this;
  }
  equals(t) {
    return t.normal.equals(this.normal) && t.constant === this.constant;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const ei = /* @__PURE__ */ new ys(), ks = /* @__PURE__ */ new D();
class Uo {
  constructor(t = new kn(), e = new kn(), n = new kn(), s = new kn(), r = new kn(), a = new kn()) {
    this.planes = [t, e, n, s, r, a];
  }
  set(t, e, n, s, r, a) {
    const o = this.planes;
    return o[0].copy(t), o[1].copy(e), o[2].copy(n), o[3].copy(s), o[4].copy(r), o[5].copy(a), this;
  }
  copy(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      e[n].copy(t.planes[n]);
    return this;
  }
  setFromProjectionMatrix(t, e = An) {
    const n = this.planes, s = t.elements, r = s[0], a = s[1], o = s[2], c = s[3], l = s[4], h = s[5], u = s[6], f = s[7], p = s[8], g = s[9], x = s[10], m = s[11], d = s[12], w = s[13], y = s[14], v = s[15];
    if (n[0].setComponents(c - r, f - l, m - p, v - d).normalize(), n[1].setComponents(c + r, f + l, m + p, v + d).normalize(), n[2].setComponents(c + a, f + h, m + g, v + w).normalize(), n[3].setComponents(c - a, f - h, m - g, v - w).normalize(), n[4].setComponents(c - o, f - u, m - x, v - y).normalize(), e === An)
      n[5].setComponents(c + o, f + u, m + x, v + y).normalize();
    else if (e === nr)
      n[5].setComponents(o, u, x, y).normalize();
    else
      throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: " + e);
    return this;
  }
  intersectsObject(t) {
    if (t.boundingSphere !== void 0)
      t.boundingSphere === null && t.computeBoundingSphere(), ei.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);
    else {
      const e = t.geometry;
      e.boundingSphere === null && e.computeBoundingSphere(), ei.copy(e.boundingSphere).applyMatrix4(t.matrixWorld);
    }
    return this.intersectsSphere(ei);
  }
  intersectsSprite(t) {
    return ei.center.set(0, 0, 0), ei.radius = 0.7071067811865476, ei.applyMatrix4(t.matrixWorld), this.intersectsSphere(ei);
  }
  intersectsSphere(t) {
    const e = this.planes, n = t.center, s = -t.radius;
    for (let r = 0; r < 6; r++)
      if (e[r].distanceToPoint(n) < s)
        return !1;
    return !0;
  }
  intersectsBox(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++) {
      const s = e[n];
      if (ks.x = s.normal.x > 0 ? t.max.x : t.min.x, ks.y = s.normal.y > 0 ? t.max.y : t.min.y, ks.z = s.normal.z > 0 ? t.max.z : t.min.z, s.distanceToPoint(ks) < 0)
        return !1;
    }
    return !0;
  }
  containsPoint(t) {
    const e = this.planes;
    for (let n = 0; n < 6; n++)
      if (e[n].distanceToPoint(t) < 0)
        return !1;
    return !0;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
function hc() {
  let i = null, t = !1, e = null, n = null;
  function s(r, a) {
    e(r, a), n = i.requestAnimationFrame(s);
  }
  return {
    start: function() {
      t !== !0 && e !== null && (n = i.requestAnimationFrame(s), t = !0);
    },
    stop: function() {
      i.cancelAnimationFrame(n), t = !1;
    },
    setAnimationLoop: function(r) {
      e = r;
    },
    setContext: function(r) {
      i = r;
    }
  };
}
function cu(i, t) {
  const e = t.isWebGL2, n = /* @__PURE__ */ new WeakMap();
  function s(l, h) {
    const u = l.array, f = l.usage, p = u.byteLength, g = i.createBuffer();
    i.bindBuffer(h, g), i.bufferData(h, u, f), l.onUploadCallback();
    let x;
    if (u instanceof Float32Array)
      x = i.FLOAT;
    else if (u instanceof Uint16Array)
      if (l.isFloat16BufferAttribute)
        if (e)
          x = i.HALF_FLOAT;
        else
          throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");
      else
        x = i.UNSIGNED_SHORT;
    else if (u instanceof Int16Array)
      x = i.SHORT;
    else if (u instanceof Uint32Array)
      x = i.UNSIGNED_INT;
    else if (u instanceof Int32Array)
      x = i.INT;
    else if (u instanceof Int8Array)
      x = i.BYTE;
    else if (u instanceof Uint8Array)
      x = i.UNSIGNED_BYTE;
    else if (u instanceof Uint8ClampedArray)
      x = i.UNSIGNED_BYTE;
    else
      throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: " + u);
    return {
      buffer: g,
      type: x,
      bytesPerElement: u.BYTES_PER_ELEMENT,
      version: l.version,
      size: p
    };
  }
  function r(l, h, u) {
    const f = h.array, p = h._updateRange, g = h.updateRanges;
    if (i.bindBuffer(u, l), p.count === -1 && g.length === 0 && i.bufferSubData(u, 0, f), g.length !== 0) {
      for (let x = 0, m = g.length; x < m; x++) {
        const d = g[x];
        e ? i.bufferSubData(
          u,
          d.start * f.BYTES_PER_ELEMENT,
          f,
          d.start,
          d.count
        ) : i.bufferSubData(
          u,
          d.start * f.BYTES_PER_ELEMENT,
          f.subarray(d.start, d.start + d.count)
        );
      }
      h.clearUpdateRanges();
    }
    p.count !== -1 && (e ? i.bufferSubData(
      u,
      p.offset * f.BYTES_PER_ELEMENT,
      f,
      p.offset,
      p.count
    ) : i.bufferSubData(
      u,
      p.offset * f.BYTES_PER_ELEMENT,
      f.subarray(p.offset, p.offset + p.count)
    ), p.count = -1), h.onUploadCallback();
  }
  function a(l) {
    return l.isInterleavedBufferAttribute && (l = l.data), n.get(l);
  }
  function o(l) {
    l.isInterleavedBufferAttribute && (l = l.data);
    const h = n.get(l);
    h && (i.deleteBuffer(h.buffer), n.delete(l));
  }
  function c(l, h) {
    if (l.isGLBufferAttribute) {
      const f = n.get(l);
      (!f || f.version < l.version) && n.set(l, {
        buffer: l.buffer,
        type: l.type,
        bytesPerElement: l.elementSize,
        version: l.version
      });
      return;
    }
    l.isInterleavedBufferAttribute && (l = l.data);
    const u = n.get(l);
    if (u === void 0)
      n.set(l, s(l, h));
    else if (u.version < l.version) {
      if (u.size !== l.array.byteLength)
        throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");
      r(u.buffer, l, h), u.version = l.version;
    }
  }
  return {
    get: a,
    remove: o,
    update: c
  };
}
class fi extends qe {
  constructor(t = 1, e = 1, n = 1, s = 1) {
    super(), this.type = "PlaneGeometry", this.parameters = {
      width: t,
      height: e,
      widthSegments: n,
      heightSegments: s
    };
    const r = t / 2, a = e / 2, o = Math.floor(n), c = Math.floor(s), l = o + 1, h = c + 1, u = t / o, f = e / c, p = [], g = [], x = [], m = [];
    for (let d = 0; d < h; d++) {
      const w = d * f - a;
      for (let y = 0; y < l; y++) {
        const v = y * u - r;
        g.push(v, -w, 0), x.push(0, 0, 1), m.push(y / o), m.push(1 - d / c);
      }
    }
    for (let d = 0; d < c; d++)
      for (let w = 0; w < o; w++) {
        const y = w + l * d, v = w + l * (d + 1), L = w + 1 + l * (d + 1), T = w + 1 + l * d;
        p.push(y, v, T), p.push(v, L, T);
      }
    this.setIndex(p), this.setAttribute("position", new be(g, 3)), this.setAttribute("normal", new be(x, 3)), this.setAttribute("uv", new be(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new fi(t.width, t.height, t.widthSegments, t.heightSegments);
  }
}
var hu = `#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`, uu = `#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`, fu = `#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`, du = `#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, pu = `#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`, mu = `#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`, gu = `#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`, xu = `#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`, _u = `#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, vu = `#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`, yu = `vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`, Mu = `vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`, Su = `float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`, bu = `#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`, Eu = `#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`, wu = `#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#pragma unroll_loop_start
	for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
		plane = clippingPlanes[ i ];
		if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
	}
	#pragma unroll_loop_end
	#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
		bool clipped = true;
		#pragma unroll_loop_start
		for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
		}
		#pragma unroll_loop_end
		if ( clipped ) discard;
	#endif
#endif`, Tu = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`, Au = `#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`, Ru = `#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`, Cu = `#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`, Pu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`, Lu = `#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`, Iu = `#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`, Du = `#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`, Uu = `#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`, Nu = `vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`, Ou = `#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`, Fu = `#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`, zu = `#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`, Bu = `#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`, ku = "gl_FragColor = linearToOutputTexel( gl_FragColor );", Gu = `
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`, Hu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`, Vu = `#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`, Wu = `#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`, Xu = `#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`, qu = `#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`, Yu = `#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`, ju = `#ifdef USE_FOG
	varying float vFogDepth;
#endif`, $u = `#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`, Zu = `#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`, Ku = `#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`, Ju = `#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`, Qu = `#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`, tf = `LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`, ef = `varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`, nf = `uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`, sf = `#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`, rf = `ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`, of = `varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`, af = `BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`, lf = `varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`, cf = `PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`, hf = `struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`, uf = `
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`, ff = `#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`, df = `#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`, pf = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`, mf = `#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`, gf = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`, xf = `#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`, _f = `#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`, vf = `#ifdef USE_MAP
	uniform sampler2D map;
#endif`, yf = `#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`, Mf = `#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`, Sf = `float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`, bf = `#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`, Ef = `#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`, wf = `#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`, Tf = `#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
		uniform sampler2DArray morphTargetsTexture;
		uniform ivec2 morphTargetsTextureSize;
		vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
			int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
			int y = texelIndex / morphTargetsTextureSize.x;
			int x = texelIndex - y * morphTargetsTextureSize.x;
			ivec3 morphUV = ivec3( x, y, morphTargetIndex );
			return texelFetch( morphTargetsTexture, morphUV, 0 );
		}
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`, Af = `#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`, Rf = `float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`, Cf = `#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`, Pf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, Lf = `#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`, If = `#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`, Df = `#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`, Uf = `#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`, Nf = `#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`, Of = `#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`, Ff = `#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`, zf = `#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`, Bf = `vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`, kf = `#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`, Gf = `vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`, Hf = `#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`, Vf = `#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`, Wf = `float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`, Xf = `#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`, qf = `#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return shadow;
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
				texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
			) * ( 1.0 / 9.0 );
		#else
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`, Yf = `#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`, jf = `#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`, $f = `float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`, Zf = `#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`, Kf = `#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`, Jf = `#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`, Qf = `#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`, td = `float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`, ed = `#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`, nd = `#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`, id = `#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 OptimizedCineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`, sd = `#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`, rd = `#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`, od = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, ad = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`, ld = `#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`, cd = `#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;
const hd = `varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`, ud = `uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, fd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, dd = `#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, pd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`, md = `uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, gd = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`, xd = `#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#endif
}`, _d = `#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`, vd = `#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`, yd = `varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`, Md = `uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`, Sd = `uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, bd = `uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, Ed = `#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`, wd = `uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Td = `#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Ad = `#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Rd = `#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`, Cd = `#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Pd = `#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`, Ld = `#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`, Id = `#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Dd = `#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Ud = `#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`, Nd = `#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, Od = `#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Fd = `#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`, zd = `uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`, Bd = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`, kd = `#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`, Gd = `uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, Hd = `uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`, Vd = `uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`, oe = {
  alphahash_fragment: hu,
  alphahash_pars_fragment: uu,
  alphamap_fragment: fu,
  alphamap_pars_fragment: du,
  alphatest_fragment: pu,
  alphatest_pars_fragment: mu,
  aomap_fragment: gu,
  aomap_pars_fragment: xu,
  batching_pars_vertex: _u,
  batching_vertex: vu,
  begin_vertex: yu,
  beginnormal_vertex: Mu,
  bsdfs: Su,
  iridescence_fragment: bu,
  bumpmap_pars_fragment: Eu,
  clipping_planes_fragment: wu,
  clipping_planes_pars_fragment: Tu,
  clipping_planes_pars_vertex: Au,
  clipping_planes_vertex: Ru,
  color_fragment: Cu,
  color_pars_fragment: Pu,
  color_pars_vertex: Lu,
  color_vertex: Iu,
  common: Du,
  cube_uv_reflection_fragment: Uu,
  defaultnormal_vertex: Nu,
  displacementmap_pars_vertex: Ou,
  displacementmap_vertex: Fu,
  emissivemap_fragment: zu,
  emissivemap_pars_fragment: Bu,
  colorspace_fragment: ku,
  colorspace_pars_fragment: Gu,
  envmap_fragment: Hu,
  envmap_common_pars_fragment: Vu,
  envmap_pars_fragment: Wu,
  envmap_pars_vertex: Xu,
  envmap_physical_pars_fragment: sf,
  envmap_vertex: qu,
  fog_vertex: Yu,
  fog_pars_vertex: ju,
  fog_fragment: $u,
  fog_pars_fragment: Zu,
  gradientmap_pars_fragment: Ku,
  lightmap_fragment: Ju,
  lightmap_pars_fragment: Qu,
  lights_lambert_fragment: tf,
  lights_lambert_pars_fragment: ef,
  lights_pars_begin: nf,
  lights_toon_fragment: rf,
  lights_toon_pars_fragment: of,
  lights_phong_fragment: af,
  lights_phong_pars_fragment: lf,
  lights_physical_fragment: cf,
  lights_physical_pars_fragment: hf,
  lights_fragment_begin: uf,
  lights_fragment_maps: ff,
  lights_fragment_end: df,
  logdepthbuf_fragment: pf,
  logdepthbuf_pars_fragment: mf,
  logdepthbuf_pars_vertex: gf,
  logdepthbuf_vertex: xf,
  map_fragment: _f,
  map_pars_fragment: vf,
  map_particle_fragment: yf,
  map_particle_pars_fragment: Mf,
  metalnessmap_fragment: Sf,
  metalnessmap_pars_fragment: bf,
  morphcolor_vertex: Ef,
  morphnormal_vertex: wf,
  morphtarget_pars_vertex: Tf,
  morphtarget_vertex: Af,
  normal_fragment_begin: Rf,
  normal_fragment_maps: Cf,
  normal_pars_fragment: Pf,
  normal_pars_vertex: Lf,
  normal_vertex: If,
  normalmap_pars_fragment: Df,
  clearcoat_normal_fragment_begin: Uf,
  clearcoat_normal_fragment_maps: Nf,
  clearcoat_pars_fragment: Of,
  iridescence_pars_fragment: Ff,
  opaque_fragment: zf,
  packing: Bf,
  premultiplied_alpha_fragment: kf,
  project_vertex: Gf,
  dithering_fragment: Hf,
  dithering_pars_fragment: Vf,
  roughnessmap_fragment: Wf,
  roughnessmap_pars_fragment: Xf,
  shadowmap_pars_fragment: qf,
  shadowmap_pars_vertex: Yf,
  shadowmap_vertex: jf,
  shadowmask_pars_fragment: $f,
  skinbase_vertex: Zf,
  skinning_pars_vertex: Kf,
  skinning_vertex: Jf,
  skinnormal_vertex: Qf,
  specularmap_fragment: td,
  specularmap_pars_fragment: ed,
  tonemapping_fragment: nd,
  tonemapping_pars_fragment: id,
  transmission_fragment: sd,
  transmission_pars_fragment: rd,
  uv_pars_fragment: od,
  uv_pars_vertex: ad,
  uv_vertex: ld,
  worldpos_vertex: cd,
  background_vert: hd,
  background_frag: ud,
  backgroundCube_vert: fd,
  backgroundCube_frag: dd,
  cube_vert: pd,
  cube_frag: md,
  depth_vert: gd,
  depth_frag: xd,
  distanceRGBA_vert: _d,
  distanceRGBA_frag: vd,
  equirect_vert: yd,
  equirect_frag: Md,
  linedashed_vert: Sd,
  linedashed_frag: bd,
  meshbasic_vert: Ed,
  meshbasic_frag: wd,
  meshlambert_vert: Td,
  meshlambert_frag: Ad,
  meshmatcap_vert: Rd,
  meshmatcap_frag: Cd,
  meshnormal_vert: Pd,
  meshnormal_frag: Ld,
  meshphong_vert: Id,
  meshphong_frag: Dd,
  meshphysical_vert: Ud,
  meshphysical_frag: Nd,
  meshtoon_vert: Od,
  meshtoon_frag: Fd,
  points_vert: zd,
  points_frag: Bd,
  shadow_vert: kd,
  shadow_frag: Gd,
  sprite_vert: Hd,
  sprite_frag: Vd
}, Nt = {
  common: {
    diffuse: { value: /* @__PURE__ */ new Gt(16777215) },
    opacity: { value: 1 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaTest: { value: 0 }
  },
  specularmap: {
    specularMap: { value: null },
    specularMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  envmap: {
    envMap: { value: null },
    flipEnvMap: { value: -1 },
    reflectivity: { value: 1 },
    // basic, lambert, phong
    ior: { value: 1.5 },
    // physical
    refractionRatio: { value: 0.98 }
    // basic, lambert, phong
  },
  aomap: {
    aoMap: { value: null },
    aoMapIntensity: { value: 1 },
    aoMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  lightmap: {
    lightMap: { value: null },
    lightMapIntensity: { value: 1 },
    lightMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  bumpmap: {
    bumpMap: { value: null },
    bumpMapTransform: { value: /* @__PURE__ */ new Kt() },
    bumpScale: { value: 1 }
  },
  normalmap: {
    normalMap: { value: null },
    normalMapTransform: { value: /* @__PURE__ */ new Kt() },
    normalScale: { value: /* @__PURE__ */ new xt(1, 1) }
  },
  displacementmap: {
    displacementMap: { value: null },
    displacementMapTransform: { value: /* @__PURE__ */ new Kt() },
    displacementScale: { value: 1 },
    displacementBias: { value: 0 }
  },
  emissivemap: {
    emissiveMap: { value: null },
    emissiveMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  metalnessmap: {
    metalnessMap: { value: null },
    metalnessMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  roughnessmap: {
    roughnessMap: { value: null },
    roughnessMapTransform: { value: /* @__PURE__ */ new Kt() }
  },
  gradientmap: {
    gradientMap: { value: null }
  },
  fog: {
    fogDensity: { value: 25e-5 },
    fogNear: { value: 1 },
    fogFar: { value: 2e3 },
    fogColor: { value: /* @__PURE__ */ new Gt(16777215) }
  },
  lights: {
    ambientLightColor: { value: [] },
    lightProbe: { value: [] },
    directionalLights: { value: [], properties: {
      direction: {},
      color: {}
    } },
    directionalLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    directionalShadowMap: { value: [] },
    directionalShadowMatrix: { value: [] },
    spotLights: { value: [], properties: {
      color: {},
      position: {},
      direction: {},
      distance: {},
      coneCos: {},
      penumbraCos: {},
      decay: {}
    } },
    spotLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {}
    } },
    spotLightMap: { value: [] },
    spotShadowMap: { value: [] },
    spotLightMatrix: { value: [] },
    pointLights: { value: [], properties: {
      color: {},
      position: {},
      decay: {},
      distance: {}
    } },
    pointLightShadows: { value: [], properties: {
      shadowBias: {},
      shadowNormalBias: {},
      shadowRadius: {},
      shadowMapSize: {},
      shadowCameraNear: {},
      shadowCameraFar: {}
    } },
    pointShadowMap: { value: [] },
    pointShadowMatrix: { value: [] },
    hemisphereLights: { value: [], properties: {
      direction: {},
      skyColor: {},
      groundColor: {}
    } },
    // TODO (abelnation): RectAreaLight BRDF data needs to be moved from example to main src
    rectAreaLights: { value: [], properties: {
      color: {},
      position: {},
      width: {},
      height: {}
    } },
    ltc_1: { value: null },
    ltc_2: { value: null }
  },
  points: {
    diffuse: { value: /* @__PURE__ */ new Gt(16777215) },
    opacity: { value: 1 },
    size: { value: 1 },
    scale: { value: 1 },
    map: { value: null },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaTest: { value: 0 },
    uvTransform: { value: /* @__PURE__ */ new Kt() }
  },
  sprite: {
    diffuse: { value: /* @__PURE__ */ new Gt(16777215) },
    opacity: { value: 1 },
    center: { value: /* @__PURE__ */ new xt(0.5, 0.5) },
    rotation: { value: 0 },
    map: { value: null },
    mapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaMap: { value: null },
    alphaMapTransform: { value: /* @__PURE__ */ new Kt() },
    alphaTest: { value: 0 }
  }
}, pn = {
  basic: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.specularmap,
      Nt.envmap,
      Nt.aomap,
      Nt.lightmap,
      Nt.fog
    ]),
    vertexShader: oe.meshbasic_vert,
    fragmentShader: oe.meshbasic_frag
  },
  lambert: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.specularmap,
      Nt.envmap,
      Nt.aomap,
      Nt.lightmap,
      Nt.emissivemap,
      Nt.bumpmap,
      Nt.normalmap,
      Nt.displacementmap,
      Nt.fog,
      Nt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Gt(0) }
      }
    ]),
    vertexShader: oe.meshlambert_vert,
    fragmentShader: oe.meshlambert_frag
  },
  phong: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.specularmap,
      Nt.envmap,
      Nt.aomap,
      Nt.lightmap,
      Nt.emissivemap,
      Nt.bumpmap,
      Nt.normalmap,
      Nt.displacementmap,
      Nt.fog,
      Nt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Gt(0) },
        specular: { value: /* @__PURE__ */ new Gt(1118481) },
        shininess: { value: 30 }
      }
    ]),
    vertexShader: oe.meshphong_vert,
    fragmentShader: oe.meshphong_frag
  },
  standard: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.envmap,
      Nt.aomap,
      Nt.lightmap,
      Nt.emissivemap,
      Nt.bumpmap,
      Nt.normalmap,
      Nt.displacementmap,
      Nt.roughnessmap,
      Nt.metalnessmap,
      Nt.fog,
      Nt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Gt(0) },
        roughness: { value: 1 },
        metalness: { value: 0 },
        envMapIntensity: { value: 1 }
        // temporary
      }
    ]),
    vertexShader: oe.meshphysical_vert,
    fragmentShader: oe.meshphysical_frag
  },
  toon: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.aomap,
      Nt.lightmap,
      Nt.emissivemap,
      Nt.bumpmap,
      Nt.normalmap,
      Nt.displacementmap,
      Nt.gradientmap,
      Nt.fog,
      Nt.lights,
      {
        emissive: { value: /* @__PURE__ */ new Gt(0) }
      }
    ]),
    vertexShader: oe.meshtoon_vert,
    fragmentShader: oe.meshtoon_frag
  },
  matcap: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.bumpmap,
      Nt.normalmap,
      Nt.displacementmap,
      Nt.fog,
      {
        matcap: { value: null }
      }
    ]),
    vertexShader: oe.meshmatcap_vert,
    fragmentShader: oe.meshmatcap_frag
  },
  points: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.points,
      Nt.fog
    ]),
    vertexShader: oe.points_vert,
    fragmentShader: oe.points_frag
  },
  dashed: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.fog,
      {
        scale: { value: 1 },
        dashSize: { value: 1 },
        totalSize: { value: 2 }
      }
    ]),
    vertexShader: oe.linedashed_vert,
    fragmentShader: oe.linedashed_frag
  },
  depth: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.displacementmap
    ]),
    vertexShader: oe.depth_vert,
    fragmentShader: oe.depth_frag
  },
  normal: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.bumpmap,
      Nt.normalmap,
      Nt.displacementmap,
      {
        opacity: { value: 1 }
      }
    ]),
    vertexShader: oe.meshnormal_vert,
    fragmentShader: oe.meshnormal_frag
  },
  sprite: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.sprite,
      Nt.fog
    ]),
    vertexShader: oe.sprite_vert,
    fragmentShader: oe.sprite_frag
  },
  background: {
    uniforms: {
      uvTransform: { value: /* @__PURE__ */ new Kt() },
      t2D: { value: null },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: oe.background_vert,
    fragmentShader: oe.background_frag
  },
  backgroundCube: {
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 },
      backgroundBlurriness: { value: 0 },
      backgroundIntensity: { value: 1 }
    },
    vertexShader: oe.backgroundCube_vert,
    fragmentShader: oe.backgroundCube_frag
  },
  cube: {
    uniforms: {
      tCube: { value: null },
      tFlip: { value: -1 },
      opacity: { value: 1 }
    },
    vertexShader: oe.cube_vert,
    fragmentShader: oe.cube_frag
  },
  equirect: {
    uniforms: {
      tEquirect: { value: null }
    },
    vertexShader: oe.equirect_vert,
    fragmentShader: oe.equirect_frag
  },
  distanceRGBA: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.common,
      Nt.displacementmap,
      {
        referencePosition: { value: /* @__PURE__ */ new D() },
        nearDistance: { value: 1 },
        farDistance: { value: 1e3 }
      }
    ]),
    vertexShader: oe.distanceRGBA_vert,
    fragmentShader: oe.distanceRGBA_frag
  },
  shadow: {
    uniforms: /* @__PURE__ */ Ve([
      Nt.lights,
      Nt.fog,
      {
        color: { value: /* @__PURE__ */ new Gt(0) },
        opacity: { value: 1 }
      }
    ]),
    vertexShader: oe.shadow_vert,
    fragmentShader: oe.shadow_frag
  }
};
pn.physical = {
  uniforms: /* @__PURE__ */ Ve([
    pn.standard.uniforms,
    {
      clearcoat: { value: 0 },
      clearcoatMap: { value: null },
      clearcoatMapTransform: { value: /* @__PURE__ */ new Kt() },
      clearcoatNormalMap: { value: null },
      clearcoatNormalMapTransform: { value: /* @__PURE__ */ new Kt() },
      clearcoatNormalScale: { value: /* @__PURE__ */ new xt(1, 1) },
      clearcoatRoughness: { value: 0 },
      clearcoatRoughnessMap: { value: null },
      clearcoatRoughnessMapTransform: { value: /* @__PURE__ */ new Kt() },
      iridescence: { value: 0 },
      iridescenceMap: { value: null },
      iridescenceMapTransform: { value: /* @__PURE__ */ new Kt() },
      iridescenceIOR: { value: 1.3 },
      iridescenceThicknessMinimum: { value: 100 },
      iridescenceThicknessMaximum: { value: 400 },
      iridescenceThicknessMap: { value: null },
      iridescenceThicknessMapTransform: { value: /* @__PURE__ */ new Kt() },
      sheen: { value: 0 },
      sheenColor: { value: /* @__PURE__ */ new Gt(0) },
      sheenColorMap: { value: null },
      sheenColorMapTransform: { value: /* @__PURE__ */ new Kt() },
      sheenRoughness: { value: 1 },
      sheenRoughnessMap: { value: null },
      sheenRoughnessMapTransform: { value: /* @__PURE__ */ new Kt() },
      transmission: { value: 0 },
      transmissionMap: { value: null },
      transmissionMapTransform: { value: /* @__PURE__ */ new Kt() },
      transmissionSamplerSize: { value: /* @__PURE__ */ new xt() },
      transmissionSamplerMap: { value: null },
      thickness: { value: 0 },
      thicknessMap: { value: null },
      thicknessMapTransform: { value: /* @__PURE__ */ new Kt() },
      attenuationDistance: { value: 0 },
      attenuationColor: { value: /* @__PURE__ */ new Gt(0) },
      specularColor: { value: /* @__PURE__ */ new Gt(1, 1, 1) },
      specularColorMap: { value: null },
      specularColorMapTransform: { value: /* @__PURE__ */ new Kt() },
      specularIntensity: { value: 1 },
      specularIntensityMap: { value: null },
      specularIntensityMapTransform: { value: /* @__PURE__ */ new Kt() },
      anisotropyVector: { value: /* @__PURE__ */ new xt() },
      anisotropyMap: { value: null },
      anisotropyMapTransform: { value: /* @__PURE__ */ new Kt() }
    }
  ]),
  vertexShader: oe.meshphysical_vert,
  fragmentShader: oe.meshphysical_frag
};
const Gs = { r: 0, b: 0, g: 0 };
function Wd(i, t, e, n, s, r, a) {
  const o = new Gt(0);
  let c = r === !0 ? 0 : 1, l, h, u = null, f = 0, p = null;
  function g(m, d) {
    let w = !1, y = d.isScene === !0 ? d.background : null;
    y && y.isTexture && (y = (d.backgroundBlurriness > 0 ? e : t).get(y)), y === null ? x(o, c) : y && y.isColor && (x(y, 1), w = !0);
    const v = i.xr.getEnvironmentBlendMode();
    v === "additive" ? n.buffers.color.setClear(0, 0, 0, 1, a) : v === "alpha-blend" && n.buffers.color.setClear(0, 0, 0, 0, a), (i.autoClear || w) && i.clear(i.autoClearColor, i.autoClearDepth, i.autoClearStencil), y && (y.isCubeTexture || y.mapping === lr) ? (h === void 0 && (h = new Me(
      new In(1, 1, 1),
      new fn({
        name: "BackgroundCubeMaterial",
        uniforms: qi(pn.backgroundCube.uniforms),
        vertexShader: pn.backgroundCube.vertexShader,
        fragmentShader: pn.backgroundCube.fragmentShader,
        side: Xe,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), h.geometry.deleteAttribute("normal"), h.geometry.deleteAttribute("uv"), h.onBeforeRender = function(L, T, b) {
      this.matrixWorld.copyPosition(b.matrixWorld);
    }, Object.defineProperty(h.material, "envMap", {
      get: function() {
        return this.uniforms.envMap.value;
      }
    }), s.update(h)), h.material.uniforms.envMap.value = y, h.material.uniforms.flipEnvMap.value = y.isCubeTexture && y.isRenderTargetTexture === !1 ? -1 : 1, h.material.uniforms.backgroundBlurriness.value = d.backgroundBlurriness, h.material.uniforms.backgroundIntensity.value = d.backgroundIntensity, h.material.toneMapped = de.getTransfer(y.colorSpace) !== ge, (u !== y || f !== y.version || p !== i.toneMapping) && (h.material.needsUpdate = !0, u = y, f = y.version, p = i.toneMapping), h.layers.enableAll(), m.unshift(h, h.geometry, h.material, 0, 0, null)) : y && y.isTexture && (l === void 0 && (l = new Me(
      new fi(2, 2),
      new fn({
        name: "BackgroundMaterial",
        uniforms: qi(pn.background.uniforms),
        vertexShader: pn.background.vertexShader,
        fragmentShader: pn.background.fragmentShader,
        side: Pn,
        depthTest: !1,
        depthWrite: !1,
        fog: !1
      })
    ), l.geometry.deleteAttribute("normal"), Object.defineProperty(l.material, "map", {
      get: function() {
        return this.uniforms.t2D.value;
      }
    }), s.update(l)), l.material.uniforms.t2D.value = y, l.material.uniforms.backgroundIntensity.value = d.backgroundIntensity, l.material.toneMapped = de.getTransfer(y.colorSpace) !== ge, y.matrixAutoUpdate === !0 && y.updateMatrix(), l.material.uniforms.uvTransform.value.copy(y.matrix), (u !== y || f !== y.version || p !== i.toneMapping) && (l.material.needsUpdate = !0, u = y, f = y.version, p = i.toneMapping), l.layers.enableAll(), m.unshift(l, l.geometry, l.material, 0, 0, null));
  }
  function x(m, d) {
    m.getRGB(Gs, ac(i)), n.buffers.color.setClear(Gs.r, Gs.g, Gs.b, d, a);
  }
  return {
    getClearColor: function() {
      return o;
    },
    setClearColor: function(m, d = 1) {
      o.set(m), c = d, x(o, c);
    },
    getClearAlpha: function() {
      return c;
    },
    setClearAlpha: function(m) {
      c = m, x(o, c);
    },
    render: g
  };
}
function Xd(i, t, e, n) {
  const s = i.getParameter(i.MAX_VERTEX_ATTRIBS), r = n.isWebGL2 ? null : t.get("OES_vertex_array_object"), a = n.isWebGL2 || r !== null, o = {}, c = m(null);
  let l = c, h = !1;
  function u(F, $, J, nt, X) {
    let et = !1;
    if (a) {
      const it = x(nt, J, $);
      l !== it && (l = it, p(l.object)), et = d(F, nt, J, X), et && w(F, nt, J, X);
    } else {
      const it = $.wireframe === !0;
      (l.geometry !== nt.id || l.program !== J.id || l.wireframe !== it) && (l.geometry = nt.id, l.program = J.id, l.wireframe = it, et = !0);
    }
    X !== null && e.update(X, i.ELEMENT_ARRAY_BUFFER), (et || h) && (h = !1, U(F, $, J, nt), X !== null && i.bindBuffer(i.ELEMENT_ARRAY_BUFFER, e.get(X).buffer));
  }
  function f() {
    return n.isWebGL2 ? i.createVertexArray() : r.createVertexArrayOES();
  }
  function p(F) {
    return n.isWebGL2 ? i.bindVertexArray(F) : r.bindVertexArrayOES(F);
  }
  function g(F) {
    return n.isWebGL2 ? i.deleteVertexArray(F) : r.deleteVertexArrayOES(F);
  }
  function x(F, $, J) {
    const nt = J.wireframe === !0;
    let X = o[F.id];
    X === void 0 && (X = {}, o[F.id] = X);
    let et = X[$.id];
    et === void 0 && (et = {}, X[$.id] = et);
    let it = et[nt];
    return it === void 0 && (it = m(f()), et[nt] = it), it;
  }
  function m(F) {
    const $ = [], J = [], nt = [];
    for (let X = 0; X < s; X++)
      $[X] = 0, J[X] = 0, nt[X] = 0;
    return {
      // for backward compatibility on non-VAO support browser
      geometry: null,
      program: null,
      wireframe: !1,
      newAttributes: $,
      enabledAttributes: J,
      attributeDivisors: nt,
      object: F,
      attributes: {},
      index: null
    };
  }
  function d(F, $, J, nt) {
    const X = l.attributes, et = $.attributes;
    let it = 0;
    const Mt = J.getAttributes();
    for (const wt in Mt)
      if (Mt[wt].location >= 0) {
        const z = X[wt];
        let O = et[wt];
        if (O === void 0 && (wt === "instanceMatrix" && F.instanceMatrix && (O = F.instanceMatrix), wt === "instanceColor" && F.instanceColor && (O = F.instanceColor)), z === void 0 || z.attribute !== O || O && z.data !== O.data) return !0;
        it++;
      }
    return l.attributesNum !== it || l.index !== nt;
  }
  function w(F, $, J, nt) {
    const X = {}, et = $.attributes;
    let it = 0;
    const Mt = J.getAttributes();
    for (const wt in Mt)
      if (Mt[wt].location >= 0) {
        let z = et[wt];
        z === void 0 && (wt === "instanceMatrix" && F.instanceMatrix && (z = F.instanceMatrix), wt === "instanceColor" && F.instanceColor && (z = F.instanceColor));
        const O = {};
        O.attribute = z, z && z.data && (O.data = z.data), X[wt] = O, it++;
      }
    l.attributes = X, l.attributesNum = it, l.index = nt;
  }
  function y() {
    const F = l.newAttributes;
    for (let $ = 0, J = F.length; $ < J; $++)
      F[$] = 0;
  }
  function v(F) {
    L(F, 0);
  }
  function L(F, $) {
    const J = l.newAttributes, nt = l.enabledAttributes, X = l.attributeDivisors;
    J[F] = 1, nt[F] === 0 && (i.enableVertexAttribArray(F), nt[F] = 1), X[F] !== $ && ((n.isWebGL2 ? i : t.get("ANGLE_instanced_arrays"))[n.isWebGL2 ? "vertexAttribDivisor" : "vertexAttribDivisorANGLE"](F, $), X[F] = $);
  }
  function T() {
    const F = l.newAttributes, $ = l.enabledAttributes;
    for (let J = 0, nt = $.length; J < nt; J++)
      $[J] !== F[J] && (i.disableVertexAttribArray(J), $[J] = 0);
  }
  function b(F, $, J, nt, X, et, it) {
    it === !0 ? i.vertexAttribIPointer(F, $, J, X, et) : i.vertexAttribPointer(F, $, J, nt, X, et);
  }
  function U(F, $, J, nt) {
    if (n.isWebGL2 === !1 && (F.isInstancedMesh || nt.isInstancedBufferGeometry) && t.get("ANGLE_instanced_arrays") === null)
      return;
    y();
    const X = nt.attributes, et = J.getAttributes(), it = $.defaultAttributeValues;
    for (const Mt in et) {
      const wt = et[Mt];
      if (wt.location >= 0) {
        let dt = X[Mt];
        if (dt === void 0 && (Mt === "instanceMatrix" && F.instanceMatrix && (dt = F.instanceMatrix), Mt === "instanceColor" && F.instanceColor && (dt = F.instanceColor)), dt !== void 0) {
          const z = dt.normalized, O = dt.itemSize, I = e.get(dt);
          if (I === void 0) continue;
          const C = I.buffer, rt = I.type, A = I.bytesPerElement, N = n.isWebGL2 === !0 && (rt === i.INT || rt === i.UNSIGNED_INT || dt.gpuType === Wl);
          if (dt.isInterleavedBufferAttribute) {
            const q = dt.data, R = q.stride, st = dt.offset;
            if (q.isInstancedInterleavedBuffer) {
              for (let H = 0; H < wt.locationSize; H++)
                L(wt.location + H, q.meshPerAttribute);
              F.isInstancedMesh !== !0 && nt._maxInstanceCount === void 0 && (nt._maxInstanceCount = q.meshPerAttribute * q.count);
            } else
              for (let H = 0; H < wt.locationSize; H++)
                v(wt.location + H);
            i.bindBuffer(i.ARRAY_BUFFER, C);
            for (let H = 0; H < wt.locationSize; H++)
              b(
                wt.location + H,
                O / wt.locationSize,
                rt,
                z,
                R * A,
                (st + O / wt.locationSize * H) * A,
                N
              );
          } else {
            if (dt.isInstancedBufferAttribute) {
              for (let q = 0; q < wt.locationSize; q++)
                L(wt.location + q, dt.meshPerAttribute);
              F.isInstancedMesh !== !0 && nt._maxInstanceCount === void 0 && (nt._maxInstanceCount = dt.meshPerAttribute * dt.count);
            } else
              for (let q = 0; q < wt.locationSize; q++)
                v(wt.location + q);
            i.bindBuffer(i.ARRAY_BUFFER, C);
            for (let q = 0; q < wt.locationSize; q++)
              b(
                wt.location + q,
                O / wt.locationSize,
                rt,
                z,
                O * A,
                O / wt.locationSize * q * A,
                N
              );
          }
        } else if (it !== void 0) {
          const z = it[Mt];
          if (z !== void 0)
            switch (z.length) {
              case 2:
                i.vertexAttrib2fv(wt.location, z);
                break;
              case 3:
                i.vertexAttrib3fv(wt.location, z);
                break;
              case 4:
                i.vertexAttrib4fv(wt.location, z);
                break;
              default:
                i.vertexAttrib1fv(wt.location, z);
            }
        }
      }
    }
    T();
  }
  function M() {
    G();
    for (const F in o) {
      const $ = o[F];
      for (const J in $) {
        const nt = $[J];
        for (const X in nt)
          g(nt[X].object), delete nt[X];
        delete $[J];
      }
      delete o[F];
    }
  }
  function E(F) {
    if (o[F.id] === void 0) return;
    const $ = o[F.id];
    for (const J in $) {
      const nt = $[J];
      for (const X in nt)
        g(nt[X].object), delete nt[X];
      delete $[J];
    }
    delete o[F.id];
  }
  function V(F) {
    for (const $ in o) {
      const J = o[$];
      if (J[F.id] === void 0) continue;
      const nt = J[F.id];
      for (const X in nt)
        g(nt[X].object), delete nt[X];
      delete J[F.id];
    }
  }
  function G() {
    tt(), h = !0, l !== c && (l = c, p(l.object));
  }
  function tt() {
    c.geometry = null, c.program = null, c.wireframe = !1;
  }
  return {
    setup: u,
    reset: G,
    resetDefaultState: tt,
    dispose: M,
    releaseStatesOfGeometry: E,
    releaseStatesOfProgram: V,
    initAttributes: y,
    enableAttribute: v,
    disableUnusedAttributes: T
  };
}
function qd(i, t, e, n) {
  const s = n.isWebGL2;
  let r;
  function a(h) {
    r = h;
  }
  function o(h, u) {
    i.drawArrays(r, h, u), e.update(u, r, 1);
  }
  function c(h, u, f) {
    if (f === 0) return;
    let p, g;
    if (s)
      p = i, g = "drawArraysInstanced";
    else if (p = t.get("ANGLE_instanced_arrays"), g = "drawArraysInstancedANGLE", p === null) {
      console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
      return;
    }
    p[g](r, h, u, f), e.update(u, r, f);
  }
  function l(h, u, f) {
    if (f === 0) return;
    const p = t.get("WEBGL_multi_draw");
    if (p === null)
      for (let g = 0; g < f; g++)
        this.render(h[g], u[g]);
    else {
      p.multiDrawArraysWEBGL(r, h, 0, u, 0, f);
      let g = 0;
      for (let x = 0; x < f; x++)
        g += u[x];
      e.update(g, r, 1);
    }
  }
  this.setMode = a, this.render = o, this.renderInstances = c, this.renderMultiDraw = l;
}
function Yd(i, t, e) {
  let n;
  function s() {
    if (n !== void 0) return n;
    if (t.has("EXT_texture_filter_anisotropic") === !0) {
      const b = t.get("EXT_texture_filter_anisotropic");
      n = i.getParameter(b.MAX_TEXTURE_MAX_ANISOTROPY_EXT);
    } else
      n = 0;
    return n;
  }
  function r(b) {
    if (b === "highp") {
      if (i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.HIGH_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.HIGH_FLOAT).precision > 0)
        return "highp";
      b = "mediump";
    }
    return b === "mediump" && i.getShaderPrecisionFormat(i.VERTEX_SHADER, i.MEDIUM_FLOAT).precision > 0 && i.getShaderPrecisionFormat(i.FRAGMENT_SHADER, i.MEDIUM_FLOAT).precision > 0 ? "mediump" : "lowp";
  }
  const a = typeof WebGL2RenderingContext < "u" && i.constructor.name === "WebGL2RenderingContext";
  let o = e.precision !== void 0 ? e.precision : "highp";
  const c = r(o);
  c !== o && (console.warn("THREE.WebGLRenderer:", o, "not supported, using", c, "instead."), o = c);
  const l = a || t.has("WEBGL_draw_buffers"), h = e.logarithmicDepthBuffer === !0, u = i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS), f = i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS), p = i.getParameter(i.MAX_TEXTURE_SIZE), g = i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE), x = i.getParameter(i.MAX_VERTEX_ATTRIBS), m = i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS), d = i.getParameter(i.MAX_VARYING_VECTORS), w = i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS), y = f > 0, v = a || t.has("OES_texture_float"), L = y && v, T = a ? i.getParameter(i.MAX_SAMPLES) : 0;
  return {
    isWebGL2: a,
    drawBuffers: l,
    getMaxAnisotropy: s,
    getMaxPrecision: r,
    precision: o,
    logarithmicDepthBuffer: h,
    maxTextures: u,
    maxVertexTextures: f,
    maxTextureSize: p,
    maxCubemapSize: g,
    maxAttributes: x,
    maxVertexUniforms: m,
    maxVaryings: d,
    maxFragmentUniforms: w,
    vertexTextures: y,
    floatFragmentTextures: v,
    floatVertexTextures: L,
    maxSamples: T
  };
}
function jd(i) {
  const t = this;
  let e = null, n = 0, s = !1, r = !1;
  const a = new kn(), o = new Kt(), c = { value: null, needsUpdate: !1 };
  this.uniform = c, this.numPlanes = 0, this.numIntersection = 0, this.init = function(u, f) {
    const p = u.length !== 0 || f || // enable state of previous frame - the clipping code has to
    // run another frame in order to reset the state:
    n !== 0 || s;
    return s = f, n = u.length, p;
  }, this.beginShadows = function() {
    r = !0, h(null);
  }, this.endShadows = function() {
    r = !1;
  }, this.setGlobalState = function(u, f) {
    e = h(u, f, 0);
  }, this.setState = function(u, f, p) {
    const g = u.clippingPlanes, x = u.clipIntersection, m = u.clipShadows, d = i.get(u);
    if (!s || g === null || g.length === 0 || r && !m)
      r ? h(null) : l();
    else {
      const w = r ? 0 : n, y = w * 4;
      let v = d.clippingState || null;
      c.value = v, v = h(g, f, y, p);
      for (let L = 0; L !== y; ++L)
        v[L] = e[L];
      d.clippingState = v, this.numIntersection = x ? this.numPlanes : 0, this.numPlanes += w;
    }
  };
  function l() {
    c.value !== e && (c.value = e, c.needsUpdate = n > 0), t.numPlanes = n, t.numIntersection = 0;
  }
  function h(u, f, p, g) {
    const x = u !== null ? u.length : 0;
    let m = null;
    if (x !== 0) {
      if (m = c.value, g !== !0 || m === null) {
        const d = p + x * 4, w = f.matrixWorldInverse;
        o.getNormalMatrix(w), (m === null || m.length < d) && (m = new Float32Array(d));
        for (let y = 0, v = p; y !== x; ++y, v += 4)
          a.copy(u[y]).applyMatrix4(w, o), a.normal.toArray(m, v), m[v + 3] = a.constant;
      }
      c.value = m, c.needsUpdate = !0;
    }
    return t.numPlanes = x, t.numIntersection = 0, m;
  }
}
function $d(i) {
  let t = /* @__PURE__ */ new WeakMap();
  function e(a, o) {
    return o === ao ? a.mapping = Vi : o === lo && (a.mapping = Wi), a;
  }
  function n(a) {
    if (a && a.isTexture) {
      const o = a.mapping;
      if (o === ao || o === lo)
        if (t.has(a)) {
          const c = t.get(a).texture;
          return e(c, a.mapping);
        } else {
          const c = a.image;
          if (c && c.height > 0) {
            const l = new ou(c.height / 2);
            return l.fromEquirectangularTexture(i, a), t.set(a, l), a.addEventListener("dispose", s), e(l.texture, a.mapping);
          } else
            return null;
        }
    }
    return a;
  }
  function s(a) {
    const o = a.target;
    o.removeEventListener("dispose", s);
    const c = t.get(o);
    c !== void 0 && (t.delete(o), c.dispose());
  }
  function r() {
    t = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: r
  };
}
class uc extends lc {
  constructor(t = -1, e = 1, n = 1, s = -1, r = 0.1, a = 2e3) {
    super(), this.isOrthographicCamera = !0, this.type = "OrthographicCamera", this.zoom = 1, this.view = null, this.left = t, this.right = e, this.top = n, this.bottom = s, this.near = r, this.far = a, this.updateProjectionMatrix();
  }
  copy(t, e) {
    return super.copy(t, e), this.left = t.left, this.right = t.right, this.top = t.top, this.bottom = t.bottom, this.near = t.near, this.far = t.far, this.zoom = t.zoom, this.view = t.view === null ? null : Object.assign({}, t.view), this;
  }
  setViewOffset(t, e, n, s, r, a) {
    this.view === null && (this.view = {
      enabled: !0,
      fullWidth: 1,
      fullHeight: 1,
      offsetX: 0,
      offsetY: 0,
      width: 1,
      height: 1
    }), this.view.enabled = !0, this.view.fullWidth = t, this.view.fullHeight = e, this.view.offsetX = n, this.view.offsetY = s, this.view.width = r, this.view.height = a, this.updateProjectionMatrix();
  }
  clearViewOffset() {
    this.view !== null && (this.view.enabled = !1), this.updateProjectionMatrix();
  }
  updateProjectionMatrix() {
    const t = (this.right - this.left) / (2 * this.zoom), e = (this.top - this.bottom) / (2 * this.zoom), n = (this.right + this.left) / 2, s = (this.top + this.bottom) / 2;
    let r = n - t, a = n + t, o = s + e, c = s - e;
    if (this.view !== null && this.view.enabled) {
      const l = (this.right - this.left) / this.view.fullWidth / this.zoom, h = (this.top - this.bottom) / this.view.fullHeight / this.zoom;
      r += l * this.view.offsetX, a = r + l * this.view.width, o -= h * this.view.offsetY, c = o - h * this.view.height;
    }
    this.projectionMatrix.makeOrthographic(r, a, o, c, this.near, this.far, this.coordinateSystem), this.projectionMatrixInverse.copy(this.projectionMatrix).invert();
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.zoom = this.zoom, e.object.left = this.left, e.object.right = this.right, e.object.top = this.top, e.object.bottom = this.bottom, e.object.near = this.near, e.object.far = this.far, this.view !== null && (e.object.view = Object.assign({}, this.view)), e;
  }
}
const zi = 4, Wa = [0.125, 0.215, 0.35, 0.446, 0.526, 0.582], oi = 20, Hr = /* @__PURE__ */ new uc(), Xa = /* @__PURE__ */ new Gt();
let Vr = null, Wr = 0, Xr = 0;
const ii = (1 + Math.sqrt(5)) / 2, Ui = 1 / ii, qa = [
  /* @__PURE__ */ new D(1, 1, 1),
  /* @__PURE__ */ new D(-1, 1, 1),
  /* @__PURE__ */ new D(1, 1, -1),
  /* @__PURE__ */ new D(-1, 1, -1),
  /* @__PURE__ */ new D(0, ii, Ui),
  /* @__PURE__ */ new D(0, ii, -Ui),
  /* @__PURE__ */ new D(Ui, 0, ii),
  /* @__PURE__ */ new D(-Ui, 0, ii),
  /* @__PURE__ */ new D(ii, Ui, 0),
  /* @__PURE__ */ new D(-ii, Ui, 0)
];
class go {
  constructor(t) {
    this._renderer = t, this._pingPongRenderTarget = null, this._lodMax = 0, this._cubeSize = 0, this._lodPlanes = [], this._sizeLods = [], this._sigmas = [], this._blurMaterial = null, this._cubemapMaterial = null, this._equirectMaterial = null, this._compileMaterial(this._blurMaterial);
  }
  /**
   * Generates a PMREM from a supplied Scene, which can be faster than using an
   * image if networking bandwidth is low. Optional sigma specifies a blur radius
   * in radians to be applied to the scene before PMREM generation. Optional near
   * and far planes ensure the scene is rendered in its entirety (the cubeCamera
   * is placed at the origin).
   */
  fromScene(t, e = 0, n = 0.1, s = 100) {
    Vr = this._renderer.getRenderTarget(), Wr = this._renderer.getActiveCubeFace(), Xr = this._renderer.getActiveMipmapLevel(), this._setSize(256);
    const r = this._allocateTargets();
    return r.depthBuffer = !0, this._sceneToCubeUV(t, n, s, r), e > 0 && this._blur(r, 0, 0, e), this._applyPMREM(r), this._cleanup(r), r;
  }
  /**
   * Generates a PMREM from an equirectangular texture, which can be either LDR
   * or HDR. The ideal input image size is 1k (1024 x 512),
   * as this matches best with the 256 x 256 cubemap output.
   */
  fromEquirectangular(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Generates a PMREM from an cubemap texture, which can be either LDR
   * or HDR. The ideal input cube size is 256 x 256,
   * as this matches best with the 256 x 256 cubemap output.
   */
  fromCubemap(t, e = null) {
    return this._fromTexture(t, e);
  }
  /**
   * Pre-compiles the cubemap shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileCubemapShader() {
    this._cubemapMaterial === null && (this._cubemapMaterial = $a(), this._compileMaterial(this._cubemapMaterial));
  }
  /**
   * Pre-compiles the equirectangular shader. You can get faster start-up by invoking this method during
   * your texture's network fetch for increased concurrency.
   */
  compileEquirectangularShader() {
    this._equirectMaterial === null && (this._equirectMaterial = ja(), this._compileMaterial(this._equirectMaterial));
  }
  /**
   * Disposes of the PMREMGenerator's internal memory. Note that PMREMGenerator is a static class,
   * so you should not need more than one PMREMGenerator object. If you do, calling dispose() on
   * one of them will cause any others to also become unusable.
   */
  dispose() {
    this._dispose(), this._cubemapMaterial !== null && this._cubemapMaterial.dispose(), this._equirectMaterial !== null && this._equirectMaterial.dispose();
  }
  // private interface
  _setSize(t) {
    this._lodMax = Math.floor(Math.log2(t)), this._cubeSize = Math.pow(2, this._lodMax);
  }
  _dispose() {
    this._blurMaterial !== null && this._blurMaterial.dispose(), this._pingPongRenderTarget !== null && this._pingPongRenderTarget.dispose();
    for (let t = 0; t < this._lodPlanes.length; t++)
      this._lodPlanes[t].dispose();
  }
  _cleanup(t) {
    this._renderer.setRenderTarget(Vr, Wr, Xr), t.scissorTest = !1, Hs(t, 0, 0, t.width, t.height);
  }
  _fromTexture(t, e) {
    t.mapping === Vi || t.mapping === Wi ? this._setSize(t.image.length === 0 ? 16 : t.image[0].width || t.image[0].image.width) : this._setSize(t.image.width / 4), Vr = this._renderer.getRenderTarget(), Wr = this._renderer.getActiveCubeFace(), Xr = this._renderer.getActiveMipmapLevel();
    const n = e || this._allocateTargets();
    return this._textureToCubeUV(t, n), this._applyPMREM(n), this._cleanup(n), n;
  }
  _allocateTargets() {
    const t = 3 * Math.max(this._cubeSize, 112), e = 4 * this._cubeSize, n = {
      magFilter: en,
      minFilter: en,
      generateMipmaps: !1,
      type: ds,
      format: un,
      colorSpace: Ln,
      depthBuffer: !1
    }, s = Ya(t, e, n);
    if (this._pingPongRenderTarget === null || this._pingPongRenderTarget.width !== t || this._pingPongRenderTarget.height !== e) {
      this._pingPongRenderTarget !== null && this._dispose(), this._pingPongRenderTarget = Ya(t, e, n);
      const { _lodMax: r } = this;
      ({ sizeLods: this._sizeLods, lodPlanes: this._lodPlanes, sigmas: this._sigmas } = Zd(r)), this._blurMaterial = Kd(r, t, e);
    }
    return s;
  }
  _compileMaterial(t) {
    const e = new Me(this._lodPlanes[0], t);
    this._renderer.compile(e, Hr);
  }
  _sceneToCubeUV(t, e, n, s) {
    const o = new nn(90, 1, e, n), c = [1, -1, 1, 1, 1, 1], l = [1, 1, 1, -1, -1, -1], h = this._renderer, u = h.autoClear, f = h.toneMapping;
    h.getClearColor(Xa), h.toneMapping = Xn, h.autoClear = !1;
    const p = new Do({
      name: "PMREM.Background",
      side: Xe,
      depthWrite: !1,
      depthTest: !1
    }), g = new Me(new In(), p);
    let x = !1;
    const m = t.background;
    m ? m.isColor && (p.color.copy(m), t.background = null, x = !0) : (p.color.copy(Xa), x = !0);
    for (let d = 0; d < 6; d++) {
      const w = d % 3;
      w === 0 ? (o.up.set(0, c[d], 0), o.lookAt(l[d], 0, 0)) : w === 1 ? (o.up.set(0, 0, c[d]), o.lookAt(0, l[d], 0)) : (o.up.set(0, c[d], 0), o.lookAt(0, 0, l[d]));
      const y = this._cubeSize;
      Hs(s, w * y, d > 2 ? y : 0, y, y), h.setRenderTarget(s), x && h.render(g, o), h.render(t, o);
    }
    g.geometry.dispose(), g.material.dispose(), h.toneMapping = f, h.autoClear = u, t.background = m;
  }
  _textureToCubeUV(t, e) {
    const n = this._renderer, s = t.mapping === Vi || t.mapping === Wi;
    s ? (this._cubemapMaterial === null && (this._cubemapMaterial = $a()), this._cubemapMaterial.uniforms.flipEnvMap.value = t.isRenderTargetTexture === !1 ? -1 : 1) : this._equirectMaterial === null && (this._equirectMaterial = ja());
    const r = s ? this._cubemapMaterial : this._equirectMaterial, a = new Me(this._lodPlanes[0], r), o = r.uniforms;
    o.envMap.value = t;
    const c = this._cubeSize;
    Hs(e, 0, 0, 3 * c, 2 * c), n.setRenderTarget(e), n.render(a, Hr);
  }
  _applyPMREM(t) {
    const e = this._renderer, n = e.autoClear;
    e.autoClear = !1;
    for (let s = 1; s < this._lodPlanes.length; s++) {
      const r = Math.sqrt(this._sigmas[s] * this._sigmas[s] - this._sigmas[s - 1] * this._sigmas[s - 1]), a = qa[(s - 1) % qa.length];
      this._blur(t, s - 1, s, r, a);
    }
    e.autoClear = n;
  }
  /**
   * This is a two-pass Gaussian blur for a cubemap. Normally this is done
   * vertically and horizontally, but this breaks down on a cube. Here we apply
   * the blur latitudinally (around the poles), and then longitudinally (towards
   * the poles) to approximate the orthogonally-separable blur. It is least
   * accurate at the poles, but still does a decent job.
   */
  _blur(t, e, n, s, r) {
    const a = this._pingPongRenderTarget;
    this._halfBlur(
      t,
      a,
      e,
      n,
      s,
      "latitudinal",
      r
    ), this._halfBlur(
      a,
      t,
      n,
      n,
      s,
      "longitudinal",
      r
    );
  }
  _halfBlur(t, e, n, s, r, a, o) {
    const c = this._renderer, l = this._blurMaterial;
    a !== "latitudinal" && a !== "longitudinal" && console.error(
      "blur direction must be either latitudinal or longitudinal!"
    );
    const h = 3, u = new Me(this._lodPlanes[s], l), f = l.uniforms, p = this._sizeLods[n] - 1, g = isFinite(r) ? Math.PI / (2 * p) : 2 * Math.PI / (2 * oi - 1), x = r / g, m = isFinite(r) ? 1 + Math.floor(h * x) : oi;
    m > oi && console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${oi}`);
    const d = [];
    let w = 0;
    for (let b = 0; b < oi; ++b) {
      const U = b / x, M = Math.exp(-U * U / 2);
      d.push(M), b === 0 ? w += M : b < m && (w += 2 * M);
    }
    for (let b = 0; b < d.length; b++)
      d[b] = d[b] / w;
    f.envMap.value = t.texture, f.samples.value = m, f.weights.value = d, f.latitudinal.value = a === "latitudinal", o && (f.poleAxis.value = o);
    const { _lodMax: y } = this;
    f.dTheta.value = g, f.mipInt.value = y - n;
    const v = this._sizeLods[s], L = 3 * v * (s > y - zi ? s - y + zi : 0), T = 4 * (this._cubeSize - v);
    Hs(e, L, T, 3 * v, 2 * v), c.setRenderTarget(e), c.render(u, Hr);
  }
}
function Zd(i) {
  const t = [], e = [], n = [];
  let s = i;
  const r = i - zi + 1 + Wa.length;
  for (let a = 0; a < r; a++) {
    const o = Math.pow(2, s);
    e.push(o);
    let c = 1 / o;
    a > i - zi ? c = Wa[a - i + zi - 1] : a === 0 && (c = 0), n.push(c);
    const l = 1 / (o - 2), h = -l, u = 1 + l, f = [h, h, u, h, u, u, h, h, u, u, h, u], p = 6, g = 6, x = 3, m = 2, d = 1, w = new Float32Array(x * g * p), y = new Float32Array(m * g * p), v = new Float32Array(d * g * p);
    for (let T = 0; T < p; T++) {
      const b = T % 3 * 2 / 3 - 1, U = T > 2 ? 0 : -1, M = [
        b,
        U,
        0,
        b + 2 / 3,
        U,
        0,
        b + 2 / 3,
        U + 1,
        0,
        b,
        U,
        0,
        b + 2 / 3,
        U + 1,
        0,
        b,
        U + 1,
        0
      ];
      w.set(M, x * g * T), y.set(f, m * g * T);
      const E = [T, T, T, T, T, T];
      v.set(E, d * g * T);
    }
    const L = new qe();
    L.setAttribute("position", new Ge(w, x)), L.setAttribute("uv", new Ge(y, m)), L.setAttribute("faceIndex", new Ge(v, d)), t.push(L), s > zi && s--;
  }
  return { lodPlanes: t, sizeLods: e, sigmas: n };
}
function Ya(i, t, e) {
  const n = new jn(i, t, e);
  return n.texture.mapping = lr, n.texture.name = "PMREM.cubeUv", n.scissorTest = !0, n;
}
function Hs(i, t, e, n, s) {
  i.viewport.set(t, e, n, s), i.scissor.set(t, e, n, s);
}
function Kd(i, t, e) {
  const n = new Float32Array(oi), s = new D(0, 1, 0);
  return new fn({
    name: "SphericalGaussianBlur",
    defines: {
      n: oi,
      CUBEUV_TEXEL_WIDTH: 1 / t,
      CUBEUV_TEXEL_HEIGHT: 1 / e,
      CUBEUV_MAX_MIP: `${i}.0`
    },
    uniforms: {
      envMap: { value: null },
      samples: { value: 1 },
      weights: { value: n },
      latitudinal: { value: !1 },
      dTheta: { value: 0 },
      mipInt: { value: 0 },
      poleAxis: { value: s }
    },
    vertexShader: No(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`
    ),
    blending: Wn,
    depthTest: !1,
    depthWrite: !1
  });
}
function ja() {
  return new fn({
    name: "EquirectangularToCubeUV",
    uniforms: {
      envMap: { value: null }
    },
    vertexShader: No(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`
    ),
    blending: Wn,
    depthTest: !1,
    depthWrite: !1
  });
}
function $a() {
  return new fn({
    name: "CubemapToCubeUV",
    uniforms: {
      envMap: { value: null },
      flipEnvMap: { value: -1 }
    },
    vertexShader: No(),
    fragmentShader: (
      /* glsl */
      `

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`
    ),
    blending: Wn,
    depthTest: !1,
    depthWrite: !1
  });
}
function No() {
  return (
    /* glsl */
    `

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`
  );
}
function Jd(i) {
  let t = /* @__PURE__ */ new WeakMap(), e = null;
  function n(o) {
    if (o && o.isTexture) {
      const c = o.mapping, l = c === ao || c === lo, h = c === Vi || c === Wi;
      if (l || h)
        if (o.isRenderTargetTexture && o.needsPMREMUpdate === !0) {
          o.needsPMREMUpdate = !1;
          let u = t.get(o);
          return e === null && (e = new go(i)), u = l ? e.fromEquirectangular(o, u) : e.fromCubemap(o, u), t.set(o, u), u.texture;
        } else {
          if (t.has(o))
            return t.get(o).texture;
          {
            const u = o.image;
            if (l && u && u.height > 0 || h && u && s(u)) {
              e === null && (e = new go(i));
              const f = l ? e.fromEquirectangular(o) : e.fromCubemap(o);
              return t.set(o, f), o.addEventListener("dispose", r), f.texture;
            } else
              return null;
          }
        }
    }
    return o;
  }
  function s(o) {
    let c = 0;
    const l = 6;
    for (let h = 0; h < l; h++)
      o[h] !== void 0 && c++;
    return c === l;
  }
  function r(o) {
    const c = o.target;
    c.removeEventListener("dispose", r);
    const l = t.get(c);
    l !== void 0 && (t.delete(c), l.dispose());
  }
  function a() {
    t = /* @__PURE__ */ new WeakMap(), e !== null && (e.dispose(), e = null);
  }
  return {
    get: n,
    dispose: a
  };
}
function Qd(i) {
  const t = {};
  function e(n) {
    if (t[n] !== void 0)
      return t[n];
    let s;
    switch (n) {
      case "WEBGL_depth_texture":
        s = i.getExtension("WEBGL_depth_texture") || i.getExtension("MOZ_WEBGL_depth_texture") || i.getExtension("WEBKIT_WEBGL_depth_texture");
        break;
      case "EXT_texture_filter_anisotropic":
        s = i.getExtension("EXT_texture_filter_anisotropic") || i.getExtension("MOZ_EXT_texture_filter_anisotropic") || i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");
        break;
      case "WEBGL_compressed_texture_s3tc":
        s = i.getExtension("WEBGL_compressed_texture_s3tc") || i.getExtension("MOZ_WEBGL_compressed_texture_s3tc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");
        break;
      case "WEBGL_compressed_texture_pvrtc":
        s = i.getExtension("WEBGL_compressed_texture_pvrtc") || i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");
        break;
      default:
        s = i.getExtension(n);
    }
    return t[n] = s, s;
  }
  return {
    has: function(n) {
      return e(n) !== null;
    },
    init: function(n) {
      n.isWebGL2 ? (e("EXT_color_buffer_float"), e("WEBGL_clip_cull_distance")) : (e("WEBGL_depth_texture"), e("OES_texture_float"), e("OES_texture_half_float"), e("OES_texture_half_float_linear"), e("OES_standard_derivatives"), e("OES_element_index_uint"), e("OES_vertex_array_object"), e("ANGLE_instanced_arrays")), e("OES_texture_float_linear"), e("EXT_color_buffer_half_float"), e("WEBGL_multisampled_render_to_texture");
    },
    get: function(n) {
      const s = e(n);
      return s === null && console.warn("THREE.WebGLRenderer: " + n + " extension not supported."), s;
    }
  };
}
function tp(i, t, e, n) {
  const s = {}, r = /* @__PURE__ */ new WeakMap();
  function a(u) {
    const f = u.target;
    f.index !== null && t.remove(f.index);
    for (const g in f.attributes)
      t.remove(f.attributes[g]);
    for (const g in f.morphAttributes) {
      const x = f.morphAttributes[g];
      for (let m = 0, d = x.length; m < d; m++)
        t.remove(x[m]);
    }
    f.removeEventListener("dispose", a), delete s[f.id];
    const p = r.get(f);
    p && (t.remove(p), r.delete(f)), n.releaseStatesOfGeometry(f), f.isInstancedBufferGeometry === !0 && delete f._maxInstanceCount, e.memory.geometries--;
  }
  function o(u, f) {
    return s[f.id] === !0 || (f.addEventListener("dispose", a), s[f.id] = !0, e.memory.geometries++), f;
  }
  function c(u) {
    const f = u.attributes;
    for (const g in f)
      t.update(f[g], i.ARRAY_BUFFER);
    const p = u.morphAttributes;
    for (const g in p) {
      const x = p[g];
      for (let m = 0, d = x.length; m < d; m++)
        t.update(x[m], i.ARRAY_BUFFER);
    }
  }
  function l(u) {
    const f = [], p = u.index, g = u.attributes.position;
    let x = 0;
    if (p !== null) {
      const w = p.array;
      x = p.version;
      for (let y = 0, v = w.length; y < v; y += 3) {
        const L = w[y + 0], T = w[y + 1], b = w[y + 2];
        f.push(L, T, T, b, b, L);
      }
    } else if (g !== void 0) {
      const w = g.array;
      x = g.version;
      for (let y = 0, v = w.length / 3 - 1; y < v; y += 3) {
        const L = y + 0, T = y + 1, b = y + 2;
        f.push(L, T, T, b, b, L);
      }
    } else
      return;
    const m = new (tc(f) ? oc : rc)(f, 1);
    m.version = x;
    const d = r.get(u);
    d && t.remove(d), r.set(u, m);
  }
  function h(u) {
    const f = r.get(u);
    if (f) {
      const p = u.index;
      p !== null && f.version < p.version && l(u);
    } else
      l(u);
    return r.get(u);
  }
  return {
    get: o,
    update: c,
    getWireframeAttribute: h
  };
}
function ep(i, t, e, n) {
  const s = n.isWebGL2;
  let r;
  function a(p) {
    r = p;
  }
  let o, c;
  function l(p) {
    o = p.type, c = p.bytesPerElement;
  }
  function h(p, g) {
    i.drawElements(r, g, o, p * c), e.update(g, r, 1);
  }
  function u(p, g, x) {
    if (x === 0) return;
    let m, d;
    if (s)
      m = i, d = "drawElementsInstanced";
    else if (m = t.get("ANGLE_instanced_arrays"), d = "drawElementsInstancedANGLE", m === null) {
      console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");
      return;
    }
    m[d](r, g, o, p * c, x), e.update(g, r, x);
  }
  function f(p, g, x) {
    if (x === 0) return;
    const m = t.get("WEBGL_multi_draw");
    if (m === null)
      for (let d = 0; d < x; d++)
        this.render(p[d] / c, g[d]);
    else {
      m.multiDrawElementsWEBGL(r, g, 0, o, p, 0, x);
      let d = 0;
      for (let w = 0; w < x; w++)
        d += g[w];
      e.update(d, r, 1);
    }
  }
  this.setMode = a, this.setIndex = l, this.render = h, this.renderInstances = u, this.renderMultiDraw = f;
}
function np(i) {
  const t = {
    geometries: 0,
    textures: 0
  }, e = {
    frame: 0,
    calls: 0,
    triangles: 0,
    points: 0,
    lines: 0
  };
  function n(r, a, o) {
    switch (e.calls++, a) {
      case i.TRIANGLES:
        e.triangles += o * (r / 3);
        break;
      case i.LINES:
        e.lines += o * (r / 2);
        break;
      case i.LINE_STRIP:
        e.lines += o * (r - 1);
        break;
      case i.LINE_LOOP:
        e.lines += o * r;
        break;
      case i.POINTS:
        e.points += o * r;
        break;
      default:
        console.error("THREE.WebGLInfo: Unknown draw mode:", a);
        break;
    }
  }
  function s() {
    e.calls = 0, e.triangles = 0, e.points = 0, e.lines = 0;
  }
  return {
    memory: t,
    render: e,
    programs: null,
    autoReset: !0,
    reset: s,
    update: n
  };
}
function ip(i, t) {
  return i[0] - t[0];
}
function sp(i, t) {
  return Math.abs(t[1]) - Math.abs(i[1]);
}
function rp(i, t, e) {
  const n = {}, s = new Float32Array(8), r = /* @__PURE__ */ new WeakMap(), a = new we(), o = [];
  for (let l = 0; l < 8; l++)
    o[l] = [l, 0];
  function c(l, h, u) {
    const f = l.morphTargetInfluences;
    if (t.isWebGL2 === !0) {
      const g = h.morphAttributes.position || h.morphAttributes.normal || h.morphAttributes.color, x = g !== void 0 ? g.length : 0;
      let m = r.get(h);
      if (m === void 0 || m.count !== x) {
        let $ = function() {
          tt.dispose(), r.delete(h), h.removeEventListener("dispose", $);
        };
        var p = $;
        m !== void 0 && m.texture.dispose();
        const y = h.morphAttributes.position !== void 0, v = h.morphAttributes.normal !== void 0, L = h.morphAttributes.color !== void 0, T = h.morphAttributes.position || [], b = h.morphAttributes.normal || [], U = h.morphAttributes.color || [];
        let M = 0;
        y === !0 && (M = 1), v === !0 && (M = 2), L === !0 && (M = 3);
        let E = h.attributes.position.count * M, V = 1;
        E > t.maxTextureSize && (V = Math.ceil(E / t.maxTextureSize), E = t.maxTextureSize);
        const G = new Float32Array(E * V * 4 * x), tt = new ic(G, E, V, x);
        tt.type = Hn, tt.needsUpdate = !0;
        const F = M * 4;
        for (let J = 0; J < x; J++) {
          const nt = T[J], X = b[J], et = U[J], it = E * V * 4 * J;
          for (let Mt = 0; Mt < nt.count; Mt++) {
            const wt = Mt * F;
            y === !0 && (a.fromBufferAttribute(nt, Mt), G[it + wt + 0] = a.x, G[it + wt + 1] = a.y, G[it + wt + 2] = a.z, G[it + wt + 3] = 0), v === !0 && (a.fromBufferAttribute(X, Mt), G[it + wt + 4] = a.x, G[it + wt + 5] = a.y, G[it + wt + 6] = a.z, G[it + wt + 7] = 0), L === !0 && (a.fromBufferAttribute(et, Mt), G[it + wt + 8] = a.x, G[it + wt + 9] = a.y, G[it + wt + 10] = a.z, G[it + wt + 11] = et.itemSize === 4 ? a.w : 1);
          }
        }
        m = {
          count: x,
          texture: tt,
          size: new xt(E, V)
        }, r.set(h, m), h.addEventListener("dispose", $);
      }
      let d = 0;
      for (let y = 0; y < f.length; y++)
        d += f[y];
      const w = h.morphTargetsRelative ? 1 : 1 - d;
      u.getUniforms().setValue(i, "morphTargetBaseInfluence", w), u.getUniforms().setValue(i, "morphTargetInfluences", f), u.getUniforms().setValue(i, "morphTargetsTexture", m.texture, e), u.getUniforms().setValue(i, "morphTargetsTextureSize", m.size);
    } else {
      const g = f === void 0 ? 0 : f.length;
      let x = n[h.id];
      if (x === void 0 || x.length !== g) {
        x = [];
        for (let v = 0; v < g; v++)
          x[v] = [v, 0];
        n[h.id] = x;
      }
      for (let v = 0; v < g; v++) {
        const L = x[v];
        L[0] = v, L[1] = f[v];
      }
      x.sort(sp);
      for (let v = 0; v < 8; v++)
        v < g && x[v][1] ? (o[v][0] = x[v][0], o[v][1] = x[v][1]) : (o[v][0] = Number.MAX_SAFE_INTEGER, o[v][1] = 0);
      o.sort(ip);
      const m = h.morphAttributes.position, d = h.morphAttributes.normal;
      let w = 0;
      for (let v = 0; v < 8; v++) {
        const L = o[v], T = L[0], b = L[1];
        T !== Number.MAX_SAFE_INTEGER && b ? (m && h.getAttribute("morphTarget" + v) !== m[T] && h.setAttribute("morphTarget" + v, m[T]), d && h.getAttribute("morphNormal" + v) !== d[T] && h.setAttribute("morphNormal" + v, d[T]), s[v] = b, w += b) : (m && h.hasAttribute("morphTarget" + v) === !0 && h.deleteAttribute("morphTarget" + v), d && h.hasAttribute("morphNormal" + v) === !0 && h.deleteAttribute("morphNormal" + v), s[v] = 0);
      }
      const y = h.morphTargetsRelative ? 1 : 1 - w;
      u.getUniforms().setValue(i, "morphTargetBaseInfluence", y), u.getUniforms().setValue(i, "morphTargetInfluences", s);
    }
  }
  return {
    update: c
  };
}
function op(i, t, e, n) {
  let s = /* @__PURE__ */ new WeakMap();
  function r(c) {
    const l = n.render.frame, h = c.geometry, u = t.get(c, h);
    if (s.get(u) !== l && (t.update(u), s.set(u, l)), c.isInstancedMesh && (c.hasEventListener("dispose", o) === !1 && c.addEventListener("dispose", o), s.get(c) !== l && (e.update(c.instanceMatrix, i.ARRAY_BUFFER), c.instanceColor !== null && e.update(c.instanceColor, i.ARRAY_BUFFER), s.set(c, l))), c.isSkinnedMesh) {
      const f = c.skeleton;
      s.get(f) !== l && (f.update(), s.set(f, l));
    }
    return u;
  }
  function a() {
    s = /* @__PURE__ */ new WeakMap();
  }
  function o(c) {
    const l = c.target;
    l.removeEventListener("dispose", o), e.remove(l.instanceMatrix), l.instanceColor !== null && e.remove(l.instanceColor);
  }
  return {
    update: r,
    dispose: a
  };
}
class fc extends Ke {
  constructor(t, e, n, s, r, a, o, c, l, h) {
    if (h = h !== void 0 ? h : ci, h !== ci && h !== Xi)
      throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");
    n === void 0 && h === ci && (n = Gn), n === void 0 && h === Xi && (n = li), super(null, s, r, a, o, c, h, n, l), this.isDepthTexture = !0, this.image = { width: t, height: e }, this.magFilter = o !== void 0 ? o : We, this.minFilter = c !== void 0 ? c : We, this.flipY = !1, this.generateMipmaps = !1, this.compareFunction = null;
  }
  copy(t) {
    return super.copy(t), this.compareFunction = t.compareFunction, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.compareFunction !== null && (e.compareFunction = this.compareFunction), e;
  }
}
const dc = /* @__PURE__ */ new Ke(), pc = /* @__PURE__ */ new fc(1, 1);
pc.compareFunction = Ql;
const mc = /* @__PURE__ */ new ic(), gc = /* @__PURE__ */ new Vh(), xc = /* @__PURE__ */ new cc(), Za = [], Ka = [], Ja = new Float32Array(16), Qa = new Float32Array(9), tl = new Float32Array(4);
function $i(i, t, e) {
  const n = i[0];
  if (n <= 0 || n > 0) return i;
  const s = t * e;
  let r = Za[s];
  if (r === void 0 && (r = new Float32Array(s), Za[s] = r), t !== 0) {
    n.toArray(r, 0);
    for (let a = 1, o = 0; a !== t; ++a)
      o += e, i[a].toArray(r, o);
  }
  return r;
}
function Te(i, t) {
  if (i.length !== t.length) return !1;
  for (let e = 0, n = i.length; e < n; e++)
    if (i[e] !== t[e]) return !1;
  return !0;
}
function Ae(i, t) {
  for (let e = 0, n = t.length; e < n; e++)
    i[e] = t[e];
}
function hr(i, t) {
  let e = Ka[t];
  e === void 0 && (e = new Int32Array(t), Ka[t] = e);
  for (let n = 0; n !== t; ++n)
    e[n] = i.allocateTextureUnit();
  return e;
}
function ap(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1f(this.addr, t), e[0] = t);
}
function lp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2f(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Te(e, t)) return;
    i.uniform2fv(this.addr, t), Ae(e, t);
  }
}
function cp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3f(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else if (t.r !== void 0)
    (e[0] !== t.r || e[1] !== t.g || e[2] !== t.b) && (i.uniform3f(this.addr, t.r, t.g, t.b), e[0] = t.r, e[1] = t.g, e[2] = t.b);
  else {
    if (Te(e, t)) return;
    i.uniform3fv(this.addr, t), Ae(e, t);
  }
}
function hp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4f(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Te(e, t)) return;
    i.uniform4fv(this.addr, t), Ae(e, t);
  }
}
function up(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Te(e, t)) return;
    i.uniformMatrix2fv(this.addr, !1, t), Ae(e, t);
  } else {
    if (Te(e, n)) return;
    tl.set(n), i.uniformMatrix2fv(this.addr, !1, tl), Ae(e, n);
  }
}
function fp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Te(e, t)) return;
    i.uniformMatrix3fv(this.addr, !1, t), Ae(e, t);
  } else {
    if (Te(e, n)) return;
    Qa.set(n), i.uniformMatrix3fv(this.addr, !1, Qa), Ae(e, n);
  }
}
function dp(i, t) {
  const e = this.cache, n = t.elements;
  if (n === void 0) {
    if (Te(e, t)) return;
    i.uniformMatrix4fv(this.addr, !1, t), Ae(e, t);
  } else {
    if (Te(e, n)) return;
    Ja.set(n), i.uniformMatrix4fv(this.addr, !1, Ja), Ae(e, n);
  }
}
function pp(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1i(this.addr, t), e[0] = t);
}
function mp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2i(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Te(e, t)) return;
    i.uniform2iv(this.addr, t), Ae(e, t);
  }
}
function gp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3i(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Te(e, t)) return;
    i.uniform3iv(this.addr, t), Ae(e, t);
  }
}
function xp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4i(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Te(e, t)) return;
    i.uniform4iv(this.addr, t), Ae(e, t);
  }
}
function _p(i, t) {
  const e = this.cache;
  e[0] !== t && (i.uniform1ui(this.addr, t), e[0] = t);
}
function vp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y) && (i.uniform2ui(this.addr, t.x, t.y), e[0] = t.x, e[1] = t.y);
  else {
    if (Te(e, t)) return;
    i.uniform2uiv(this.addr, t), Ae(e, t);
  }
}
function yp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z) && (i.uniform3ui(this.addr, t.x, t.y, t.z), e[0] = t.x, e[1] = t.y, e[2] = t.z);
  else {
    if (Te(e, t)) return;
    i.uniform3uiv(this.addr, t), Ae(e, t);
  }
}
function Mp(i, t) {
  const e = this.cache;
  if (t.x !== void 0)
    (e[0] !== t.x || e[1] !== t.y || e[2] !== t.z || e[3] !== t.w) && (i.uniform4ui(this.addr, t.x, t.y, t.z, t.w), e[0] = t.x, e[1] = t.y, e[2] = t.z, e[3] = t.w);
  else {
    if (Te(e, t)) return;
    i.uniform4uiv(this.addr, t), Ae(e, t);
  }
}
function Sp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s);
  const r = this.type === i.SAMPLER_2D_SHADOW ? pc : dc;
  e.setTexture2D(t || r, s);
}
function bp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture3D(t || gc, s);
}
function Ep(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTextureCube(t || xc, s);
}
function wp(i, t, e) {
  const n = this.cache, s = e.allocateTextureUnit();
  n[0] !== s && (i.uniform1i(this.addr, s), n[0] = s), e.setTexture2DArray(t || mc, s);
}
function Tp(i) {
  switch (i) {
    case 5126:
      return ap;
    // FLOAT
    case 35664:
      return lp;
    // _VEC2
    case 35665:
      return cp;
    // _VEC3
    case 35666:
      return hp;
    // _VEC4
    case 35674:
      return up;
    // _MAT2
    case 35675:
      return fp;
    // _MAT3
    case 35676:
      return dp;
    // _MAT4
    case 5124:
    case 35670:
      return pp;
    // INT, BOOL
    case 35667:
    case 35671:
      return mp;
    // _VEC2
    case 35668:
    case 35672:
      return gp;
    // _VEC3
    case 35669:
    case 35673:
      return xp;
    // _VEC4
    case 5125:
      return _p;
    // UINT
    case 36294:
      return vp;
    // _VEC2
    case 36295:
      return yp;
    // _VEC3
    case 36296:
      return Mp;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Sp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return bp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Ep;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return wp;
  }
}
function Ap(i, t) {
  i.uniform1fv(this.addr, t);
}
function Rp(i, t) {
  const e = $i(t, this.size, 2);
  i.uniform2fv(this.addr, e);
}
function Cp(i, t) {
  const e = $i(t, this.size, 3);
  i.uniform3fv(this.addr, e);
}
function Pp(i, t) {
  const e = $i(t, this.size, 4);
  i.uniform4fv(this.addr, e);
}
function Lp(i, t) {
  const e = $i(t, this.size, 4);
  i.uniformMatrix2fv(this.addr, !1, e);
}
function Ip(i, t) {
  const e = $i(t, this.size, 9);
  i.uniformMatrix3fv(this.addr, !1, e);
}
function Dp(i, t) {
  const e = $i(t, this.size, 16);
  i.uniformMatrix4fv(this.addr, !1, e);
}
function Up(i, t) {
  i.uniform1iv(this.addr, t);
}
function Np(i, t) {
  i.uniform2iv(this.addr, t);
}
function Op(i, t) {
  i.uniform3iv(this.addr, t);
}
function Fp(i, t) {
  i.uniform4iv(this.addr, t);
}
function zp(i, t) {
  i.uniform1uiv(this.addr, t);
}
function Bp(i, t) {
  i.uniform2uiv(this.addr, t);
}
function kp(i, t) {
  i.uniform3uiv(this.addr, t);
}
function Gp(i, t) {
  i.uniform4uiv(this.addr, t);
}
function Hp(i, t, e) {
  const n = this.cache, s = t.length, r = hr(e, s);
  Te(n, r) || (i.uniform1iv(this.addr, r), Ae(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture2D(t[a] || dc, r[a]);
}
function Vp(i, t, e) {
  const n = this.cache, s = t.length, r = hr(e, s);
  Te(n, r) || (i.uniform1iv(this.addr, r), Ae(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture3D(t[a] || gc, r[a]);
}
function Wp(i, t, e) {
  const n = this.cache, s = t.length, r = hr(e, s);
  Te(n, r) || (i.uniform1iv(this.addr, r), Ae(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTextureCube(t[a] || xc, r[a]);
}
function Xp(i, t, e) {
  const n = this.cache, s = t.length, r = hr(e, s);
  Te(n, r) || (i.uniform1iv(this.addr, r), Ae(n, r));
  for (let a = 0; a !== s; ++a)
    e.setTexture2DArray(t[a] || mc, r[a]);
}
function qp(i) {
  switch (i) {
    case 5126:
      return Ap;
    // FLOAT
    case 35664:
      return Rp;
    // _VEC2
    case 35665:
      return Cp;
    // _VEC3
    case 35666:
      return Pp;
    // _VEC4
    case 35674:
      return Lp;
    // _MAT2
    case 35675:
      return Ip;
    // _MAT3
    case 35676:
      return Dp;
    // _MAT4
    case 5124:
    case 35670:
      return Up;
    // INT, BOOL
    case 35667:
    case 35671:
      return Np;
    // _VEC2
    case 35668:
    case 35672:
      return Op;
    // _VEC3
    case 35669:
    case 35673:
      return Fp;
    // _VEC4
    case 5125:
      return zp;
    // UINT
    case 36294:
      return Bp;
    // _VEC2
    case 36295:
      return kp;
    // _VEC3
    case 36296:
      return Gp;
    // _VEC4
    case 35678:
    // SAMPLER_2D
    case 36198:
    // SAMPLER_EXTERNAL_OES
    case 36298:
    // INT_SAMPLER_2D
    case 36306:
    // UNSIGNED_INT_SAMPLER_2D
    case 35682:
      return Hp;
    case 35679:
    // SAMPLER_3D
    case 36299:
    // INT_SAMPLER_3D
    case 36307:
      return Vp;
    case 35680:
    // SAMPLER_CUBE
    case 36300:
    // INT_SAMPLER_CUBE
    case 36308:
    // UNSIGNED_INT_SAMPLER_CUBE
    case 36293:
      return Wp;
    case 36289:
    // SAMPLER_2D_ARRAY
    case 36303:
    // INT_SAMPLER_2D_ARRAY
    case 36311:
    // UNSIGNED_INT_SAMPLER_2D_ARRAY
    case 36292:
      return Xp;
  }
}
class Yp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.setValue = Tp(e.type);
  }
}
class jp {
  constructor(t, e, n) {
    this.id = t, this.addr = n, this.cache = [], this.type = e.type, this.size = e.size, this.setValue = qp(e.type);
  }
}
class $p {
  constructor(t) {
    this.id = t, this.seq = [], this.map = {};
  }
  setValue(t, e, n) {
    const s = this.seq;
    for (let r = 0, a = s.length; r !== a; ++r) {
      const o = s[r];
      o.setValue(t, e[o.id], n);
    }
  }
}
const qr = /(\w+)(\])?(\[|\.)?/g;
function el(i, t) {
  i.seq.push(t), i.map[t.id] = t;
}
function Zp(i, t, e) {
  const n = i.name, s = n.length;
  for (qr.lastIndex = 0; ; ) {
    const r = qr.exec(n), a = qr.lastIndex;
    let o = r[1];
    const c = r[2] === "]", l = r[3];
    if (c && (o = o | 0), l === void 0 || l === "[" && a + 2 === s) {
      el(e, l === void 0 ? new Yp(o, i, t) : new jp(o, i, t));
      break;
    } else {
      let u = e.map[o];
      u === void 0 && (u = new $p(o), el(e, u)), e = u;
    }
  }
}
class Ks {
  constructor(t, e) {
    this.seq = [], this.map = {};
    const n = t.getProgramParameter(e, t.ACTIVE_UNIFORMS);
    for (let s = 0; s < n; ++s) {
      const r = t.getActiveUniform(e, s), a = t.getUniformLocation(e, r.name);
      Zp(r, a, this);
    }
  }
  setValue(t, e, n, s) {
    const r = this.map[e];
    r !== void 0 && r.setValue(t, n, s);
  }
  setOptional(t, e, n) {
    const s = e[n];
    s !== void 0 && this.setValue(t, n, s);
  }
  static upload(t, e, n, s) {
    for (let r = 0, a = e.length; r !== a; ++r) {
      const o = e[r], c = n[o.id];
      c.needsUpdate !== !1 && o.setValue(t, c.value, s);
    }
  }
  static seqWithValue(t, e) {
    const n = [];
    for (let s = 0, r = t.length; s !== r; ++s) {
      const a = t[s];
      a.id in e && n.push(a);
    }
    return n;
  }
}
function nl(i, t, e) {
  const n = i.createShader(t);
  return i.shaderSource(n, e), i.compileShader(n), n;
}
const Kp = 37297;
let Jp = 0;
function Qp(i, t) {
  const e = i.split(`
`), n = [], s = Math.max(t - 6, 0), r = Math.min(t + 6, e.length);
  for (let a = s; a < r; a++) {
    const o = a + 1;
    n.push(`${o === t ? ">" : " "} ${o}: ${e[a]}`);
  }
  return n.join(`
`);
}
function tm(i) {
  const t = de.getPrimaries(de.workingColorSpace), e = de.getPrimaries(i);
  let n;
  switch (t === e ? n = "" : t === er && e === tr ? n = "LinearDisplayP3ToLinearSRGB" : t === tr && e === er && (n = "LinearSRGBToLinearDisplayP3"), i) {
    case Ln:
    case cr:
      return [n, "LinearTransferOETF"];
    case Pe:
    case Po:
      return [n, "sRGBTransferOETF"];
    default:
      return console.warn("THREE.WebGLProgram: Unsupported color space:", i), [n, "LinearTransferOETF"];
  }
}
function il(i, t, e) {
  const n = i.getShaderParameter(t, i.COMPILE_STATUS), s = i.getShaderInfoLog(t).trim();
  if (n && s === "") return "";
  const r = /ERROR: 0:(\d+)/.exec(s);
  if (r) {
    const a = parseInt(r[1]);
    return e.toUpperCase() + `

` + s + `

` + Qp(i.getShaderSource(t), a);
  } else
    return s;
}
function em(i, t) {
  const e = tm(t);
  return `vec4 ${i}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`;
}
function nm(i, t) {
  let e;
  switch (t) {
    case fh:
      e = "Linear";
      break;
    case dh:
      e = "Reinhard";
      break;
    case ph:
      e = "OptimizedCineon";
      break;
    case Hl:
      e = "ACESFilmic";
      break;
    case gh:
      e = "AgX";
      break;
    case mh:
      e = "Custom";
      break;
    default:
      console.warn("THREE.WebGLProgram: Unsupported toneMapping:", t), e = "Linear";
  }
  return "vec3 " + i + "( vec3 color ) { return " + e + "ToneMapping( color ); }";
}
function im(i) {
  return [
    i.extensionDerivatives || i.envMapCubeUVHeight || i.bumpMap || i.normalMapTangentSpace || i.clearcoatNormalMap || i.flatShading || i.shaderID === "physical" ? "#extension GL_OES_standard_derivatives : enable" : "",
    (i.extensionFragDepth || i.logarithmicDepthBuffer) && i.rendererExtensionFragDepth ? "#extension GL_EXT_frag_depth : enable" : "",
    i.extensionDrawBuffers && i.rendererExtensionDrawBuffers ? "#extension GL_EXT_draw_buffers : require" : "",
    (i.extensionShaderTextureLOD || i.envMap || i.transmission) && i.rendererExtensionShaderTextureLod ? "#extension GL_EXT_shader_texture_lod : enable" : ""
  ].filter(Bi).join(`
`);
}
function sm(i) {
  return [
    i.extensionClipCullDistance ? "#extension GL_ANGLE_clip_cull_distance : require" : ""
  ].filter(Bi).join(`
`);
}
function rm(i) {
  const t = [];
  for (const e in i) {
    const n = i[e];
    n !== !1 && t.push("#define " + e + " " + n);
  }
  return t.join(`
`);
}
function om(i, t) {
  const e = {}, n = i.getProgramParameter(t, i.ACTIVE_ATTRIBUTES);
  for (let s = 0; s < n; s++) {
    const r = i.getActiveAttrib(t, s), a = r.name;
    let o = 1;
    r.type === i.FLOAT_MAT2 && (o = 2), r.type === i.FLOAT_MAT3 && (o = 3), r.type === i.FLOAT_MAT4 && (o = 4), e[a] = {
      type: r.type,
      location: i.getAttribLocation(t, a),
      locationSize: o
    };
  }
  return e;
}
function Bi(i) {
  return i !== "";
}
function sl(i, t) {
  const e = t.numSpotLightShadows + t.numSpotLightMaps - t.numSpotLightShadowsWithMaps;
  return i.replace(/NUM_DIR_LIGHTS/g, t.numDirLights).replace(/NUM_SPOT_LIGHTS/g, t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g, t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g, e).replace(/NUM_RECT_AREA_LIGHTS/g, t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g, t.numPointLights).replace(/NUM_HEMI_LIGHTS/g, t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g, t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g, t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g, t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g, t.numPointLightShadows);
}
function rl(i, t) {
  return i.replace(/NUM_CLIPPING_PLANES/g, t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g, t.numClippingPlanes - t.numClipIntersection);
}
const am = /^[ \t]*#include +<([\w\d./]+)>/gm;
function xo(i) {
  return i.replace(am, cm);
}
const lm = /* @__PURE__ */ new Map([
  ["encodings_fragment", "colorspace_fragment"],
  // @deprecated, r154
  ["encodings_pars_fragment", "colorspace_pars_fragment"],
  // @deprecated, r154
  ["output_fragment", "opaque_fragment"]
  // @deprecated, r154
]);
function cm(i, t) {
  let e = oe[t];
  if (e === void 0) {
    const n = lm.get(t);
    if (n !== void 0)
      e = oe[n], console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.', t, n);
    else
      throw new Error("Can not resolve #include <" + t + ">");
  }
  return xo(e);
}
const hm = /#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;
function ol(i) {
  return i.replace(hm, um);
}
function um(i, t, e, n) {
  let s = "";
  for (let r = parseInt(t); r < parseInt(e); r++)
    s += n.replace(/\[\s*i\s*\]/g, "[ " + r + " ]").replace(/UNROLLED_LOOP_INDEX/g, r);
  return s;
}
function al(i) {
  let t = "precision " + i.precision + ` float;
precision ` + i.precision + " int;";
  return i.precision === "highp" ? t += `
#define HIGH_PRECISION` : i.precision === "mediump" ? t += `
#define MEDIUM_PRECISION` : i.precision === "lowp" && (t += `
#define LOW_PRECISION`), t;
}
function fm(i) {
  let t = "SHADOWMAP_TYPE_BASIC";
  return i.shadowMapType === Bl ? t = "SHADOWMAP_TYPE_PCF" : i.shadowMapType === kl ? t = "SHADOWMAP_TYPE_PCF_SOFT" : i.shadowMapType === En && (t = "SHADOWMAP_TYPE_VSM"), t;
}
function dm(i) {
  let t = "ENVMAP_TYPE_CUBE";
  if (i.envMap)
    switch (i.envMapMode) {
      case Vi:
      case Wi:
        t = "ENVMAP_TYPE_CUBE";
        break;
      case lr:
        t = "ENVMAP_TYPE_CUBE_UV";
        break;
    }
  return t;
}
function pm(i) {
  let t = "ENVMAP_MODE_REFLECTION";
  return i.envMap && i.envMapMode === Wi && (t = "ENVMAP_MODE_REFRACTION"), t;
}
function mm(i) {
  let t = "ENVMAP_BLENDING_NONE";
  if (i.envMap)
    switch (i.combine) {
      case Ao:
        t = "ENVMAP_BLENDING_MULTIPLY";
        break;
      case hh:
        t = "ENVMAP_BLENDING_MIX";
        break;
      case uh:
        t = "ENVMAP_BLENDING_ADD";
        break;
    }
  return t;
}
function gm(i) {
  const t = i.envMapCubeUVHeight;
  if (t === null) return null;
  const e = Math.log2(t) - 2, n = 1 / t;
  return { texelWidth: 1 / (3 * Math.max(Math.pow(2, e), 112)), texelHeight: n, maxMip: e };
}
function xm(i, t, e, n) {
  const s = i.getContext(), r = e.defines;
  let a = e.vertexShader, o = e.fragmentShader;
  const c = fm(e), l = dm(e), h = pm(e), u = mm(e), f = gm(e), p = e.isWebGL2 ? "" : im(e), g = sm(e), x = rm(r), m = s.createProgram();
  let d, w, y = e.glslVersion ? "#version " + e.glslVersion + `
` : "";
  e.isRawShaderMaterial ? (d = [
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    x
  ].filter(Bi).join(`
`), d.length > 0 && (d += `
`), w = [
    p,
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    x
  ].filter(Bi).join(`
`), w.length > 0 && (w += `
`)) : (d = [
    al(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    x,
    e.extensionClipCullDistance ? "#define USE_CLIP_DISTANCE" : "",
    e.batching ? "#define USE_BATCHING" : "",
    e.instancing ? "#define USE_INSTANCING" : "",
    e.instancingColor ? "#define USE_INSTANCING_COLOR" : "",
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + h : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.displacementMap ? "#define USE_DISPLACEMENTMAP" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    //
    e.mapUv ? "#define MAP_UV " + e.mapUv : "",
    e.alphaMapUv ? "#define ALPHAMAP_UV " + e.alphaMapUv : "",
    e.lightMapUv ? "#define LIGHTMAP_UV " + e.lightMapUv : "",
    e.aoMapUv ? "#define AOMAP_UV " + e.aoMapUv : "",
    e.emissiveMapUv ? "#define EMISSIVEMAP_UV " + e.emissiveMapUv : "",
    e.bumpMapUv ? "#define BUMPMAP_UV " + e.bumpMapUv : "",
    e.normalMapUv ? "#define NORMALMAP_UV " + e.normalMapUv : "",
    e.displacementMapUv ? "#define DISPLACEMENTMAP_UV " + e.displacementMapUv : "",
    e.metalnessMapUv ? "#define METALNESSMAP_UV " + e.metalnessMapUv : "",
    e.roughnessMapUv ? "#define ROUGHNESSMAP_UV " + e.roughnessMapUv : "",
    e.anisotropyMapUv ? "#define ANISOTROPYMAP_UV " + e.anisotropyMapUv : "",
    e.clearcoatMapUv ? "#define CLEARCOATMAP_UV " + e.clearcoatMapUv : "",
    e.clearcoatNormalMapUv ? "#define CLEARCOAT_NORMALMAP_UV " + e.clearcoatNormalMapUv : "",
    e.clearcoatRoughnessMapUv ? "#define CLEARCOAT_ROUGHNESSMAP_UV " + e.clearcoatRoughnessMapUv : "",
    e.iridescenceMapUv ? "#define IRIDESCENCEMAP_UV " + e.iridescenceMapUv : "",
    e.iridescenceThicknessMapUv ? "#define IRIDESCENCE_THICKNESSMAP_UV " + e.iridescenceThicknessMapUv : "",
    e.sheenColorMapUv ? "#define SHEEN_COLORMAP_UV " + e.sheenColorMapUv : "",
    e.sheenRoughnessMapUv ? "#define SHEEN_ROUGHNESSMAP_UV " + e.sheenRoughnessMapUv : "",
    e.specularMapUv ? "#define SPECULARMAP_UV " + e.specularMapUv : "",
    e.specularColorMapUv ? "#define SPECULAR_COLORMAP_UV " + e.specularColorMapUv : "",
    e.specularIntensityMapUv ? "#define SPECULAR_INTENSITYMAP_UV " + e.specularIntensityMapUv : "",
    e.transmissionMapUv ? "#define TRANSMISSIONMAP_UV " + e.transmissionMapUv : "",
    e.thicknessMapUv ? "#define THICKNESSMAP_UV " + e.thicknessMapUv : "",
    //
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.skinning ? "#define USE_SKINNING" : "",
    e.morphTargets ? "#define USE_MORPHTARGETS" : "",
    e.morphNormals && e.flatShading === !1 ? "#define USE_MORPHNORMALS" : "",
    e.morphColors && e.isWebGL2 ? "#define USE_MORPHCOLORS" : "",
    e.morphTargetsCount > 0 && e.isWebGL2 ? "#define MORPHTARGETS_TEXTURE" : "",
    e.morphTargetsCount > 0 && e.isWebGL2 ? "#define MORPHTARGETS_TEXTURE_STRIDE " + e.morphTextureStride : "",
    e.morphTargetsCount > 0 && e.isWebGL2 ? "#define MORPHTARGETS_COUNT " + e.morphTargetsCount : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.sizeAttenuation ? "#define USE_SIZEATTENUATION" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.useLegacyLights ? "#define LEGACY_LIGHTS" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.logarithmicDepthBuffer && e.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
    "uniform mat4 modelMatrix;",
    "uniform mat4 modelViewMatrix;",
    "uniform mat4 projectionMatrix;",
    "uniform mat4 viewMatrix;",
    "uniform mat3 normalMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    "#ifdef USE_INSTANCING",
    "	attribute mat4 instanceMatrix;",
    "#endif",
    "#ifdef USE_INSTANCING_COLOR",
    "	attribute vec3 instanceColor;",
    "#endif",
    "attribute vec3 position;",
    "attribute vec3 normal;",
    "attribute vec2 uv;",
    "#ifdef USE_UV1",
    "	attribute vec2 uv1;",
    "#endif",
    "#ifdef USE_UV2",
    "	attribute vec2 uv2;",
    "#endif",
    "#ifdef USE_UV3",
    "	attribute vec2 uv3;",
    "#endif",
    "#ifdef USE_TANGENT",
    "	attribute vec4 tangent;",
    "#endif",
    "#if defined( USE_COLOR_ALPHA )",
    "	attribute vec4 color;",
    "#elif defined( USE_COLOR )",
    "	attribute vec3 color;",
    "#endif",
    "#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )",
    "	attribute vec3 morphTarget0;",
    "	attribute vec3 morphTarget1;",
    "	attribute vec3 morphTarget2;",
    "	attribute vec3 morphTarget3;",
    "	#ifdef USE_MORPHNORMALS",
    "		attribute vec3 morphNormal0;",
    "		attribute vec3 morphNormal1;",
    "		attribute vec3 morphNormal2;",
    "		attribute vec3 morphNormal3;",
    "	#else",
    "		attribute vec3 morphTarget4;",
    "		attribute vec3 morphTarget5;",
    "		attribute vec3 morphTarget6;",
    "		attribute vec3 morphTarget7;",
    "	#endif",
    "#endif",
    "#ifdef USE_SKINNING",
    "	attribute vec4 skinIndex;",
    "	attribute vec4 skinWeight;",
    "#endif",
    `
`
  ].filter(Bi).join(`
`), w = [
    p,
    al(e),
    "#define SHADER_TYPE " + e.shaderType,
    "#define SHADER_NAME " + e.shaderName,
    x,
    e.useFog && e.fog ? "#define USE_FOG" : "",
    e.useFog && e.fogExp2 ? "#define FOG_EXP2" : "",
    e.map ? "#define USE_MAP" : "",
    e.matcap ? "#define USE_MATCAP" : "",
    e.envMap ? "#define USE_ENVMAP" : "",
    e.envMap ? "#define " + l : "",
    e.envMap ? "#define " + h : "",
    e.envMap ? "#define " + u : "",
    f ? "#define CUBEUV_TEXEL_WIDTH " + f.texelWidth : "",
    f ? "#define CUBEUV_TEXEL_HEIGHT " + f.texelHeight : "",
    f ? "#define CUBEUV_MAX_MIP " + f.maxMip + ".0" : "",
    e.lightMap ? "#define USE_LIGHTMAP" : "",
    e.aoMap ? "#define USE_AOMAP" : "",
    e.bumpMap ? "#define USE_BUMPMAP" : "",
    e.normalMap ? "#define USE_NORMALMAP" : "",
    e.normalMapObjectSpace ? "#define USE_NORMALMAP_OBJECTSPACE" : "",
    e.normalMapTangentSpace ? "#define USE_NORMALMAP_TANGENTSPACE" : "",
    e.emissiveMap ? "#define USE_EMISSIVEMAP" : "",
    e.anisotropy ? "#define USE_ANISOTROPY" : "",
    e.anisotropyMap ? "#define USE_ANISOTROPYMAP" : "",
    e.clearcoat ? "#define USE_CLEARCOAT" : "",
    e.clearcoatMap ? "#define USE_CLEARCOATMAP" : "",
    e.clearcoatRoughnessMap ? "#define USE_CLEARCOAT_ROUGHNESSMAP" : "",
    e.clearcoatNormalMap ? "#define USE_CLEARCOAT_NORMALMAP" : "",
    e.iridescence ? "#define USE_IRIDESCENCE" : "",
    e.iridescenceMap ? "#define USE_IRIDESCENCEMAP" : "",
    e.iridescenceThicknessMap ? "#define USE_IRIDESCENCE_THICKNESSMAP" : "",
    e.specularMap ? "#define USE_SPECULARMAP" : "",
    e.specularColorMap ? "#define USE_SPECULAR_COLORMAP" : "",
    e.specularIntensityMap ? "#define USE_SPECULAR_INTENSITYMAP" : "",
    e.roughnessMap ? "#define USE_ROUGHNESSMAP" : "",
    e.metalnessMap ? "#define USE_METALNESSMAP" : "",
    e.alphaMap ? "#define USE_ALPHAMAP" : "",
    e.alphaTest ? "#define USE_ALPHATEST" : "",
    e.alphaHash ? "#define USE_ALPHAHASH" : "",
    e.sheen ? "#define USE_SHEEN" : "",
    e.sheenColorMap ? "#define USE_SHEEN_COLORMAP" : "",
    e.sheenRoughnessMap ? "#define USE_SHEEN_ROUGHNESSMAP" : "",
    e.transmission ? "#define USE_TRANSMISSION" : "",
    e.transmissionMap ? "#define USE_TRANSMISSIONMAP" : "",
    e.thicknessMap ? "#define USE_THICKNESSMAP" : "",
    e.vertexTangents && e.flatShading === !1 ? "#define USE_TANGENT" : "",
    e.vertexColors || e.instancingColor ? "#define USE_COLOR" : "",
    e.vertexAlphas ? "#define USE_COLOR_ALPHA" : "",
    e.vertexUv1s ? "#define USE_UV1" : "",
    e.vertexUv2s ? "#define USE_UV2" : "",
    e.vertexUv3s ? "#define USE_UV3" : "",
    e.pointsUvs ? "#define USE_POINTS_UV" : "",
    e.gradientMap ? "#define USE_GRADIENTMAP" : "",
    e.flatShading ? "#define FLAT_SHADED" : "",
    e.doubleSided ? "#define DOUBLE_SIDED" : "",
    e.flipSided ? "#define FLIP_SIDED" : "",
    e.shadowMapEnabled ? "#define USE_SHADOWMAP" : "",
    e.shadowMapEnabled ? "#define " + c : "",
    e.premultipliedAlpha ? "#define PREMULTIPLIED_ALPHA" : "",
    e.numLightProbes > 0 ? "#define USE_LIGHT_PROBES" : "",
    e.useLegacyLights ? "#define LEGACY_LIGHTS" : "",
    e.decodeVideoTexture ? "#define DECODE_VIDEO_TEXTURE" : "",
    e.logarithmicDepthBuffer ? "#define USE_LOGDEPTHBUF" : "",
    e.logarithmicDepthBuffer && e.rendererExtensionFragDepth ? "#define USE_LOGDEPTHBUF_EXT" : "",
    "uniform mat4 viewMatrix;",
    "uniform vec3 cameraPosition;",
    "uniform bool isOrthographic;",
    e.toneMapping !== Xn ? "#define TONE_MAPPING" : "",
    e.toneMapping !== Xn ? oe.tonemapping_pars_fragment : "",
    // this code is required here because it is used by the toneMapping() function defined below
    e.toneMapping !== Xn ? nm("toneMapping", e.toneMapping) : "",
    e.dithering ? "#define DITHERING" : "",
    e.opaque ? "#define OPAQUE" : "",
    oe.colorspace_pars_fragment,
    // this code is required here because it is used by the various encoding/decoding function defined below
    em("linearToOutputTexel", e.outputColorSpace),
    e.useDepthPacking ? "#define DEPTH_PACKING " + e.depthPacking : "",
    `
`
  ].filter(Bi).join(`
`)), a = xo(a), a = sl(a, e), a = rl(a, e), o = xo(o), o = sl(o, e), o = rl(o, e), a = ol(a), o = ol(o), e.isWebGL2 && e.isRawShaderMaterial !== !0 && (y = `#version 300 es
`, d = [
    g,
    "precision mediump sampler2DArray;",
    "#define attribute in",
    "#define varying out",
    "#define texture2D texture"
  ].join(`
`) + `
` + d, w = [
    "precision mediump sampler2DArray;",
    "#define varying in",
    e.glslVersion === Ta ? "" : "layout(location = 0) out highp vec4 pc_fragColor;",
    e.glslVersion === Ta ? "" : "#define gl_FragColor pc_fragColor",
    "#define gl_FragDepthEXT gl_FragDepth",
    "#define texture2D texture",
    "#define textureCube texture",
    "#define texture2DProj textureProj",
    "#define texture2DLodEXT textureLod",
    "#define texture2DProjLodEXT textureProjLod",
    "#define textureCubeLodEXT textureLod",
    "#define texture2DGradEXT textureGrad",
    "#define texture2DProjGradEXT textureProjGrad",
    "#define textureCubeGradEXT textureGrad"
  ].join(`
`) + `
` + w);
  const v = y + d + a, L = y + w + o, T = nl(s, s.VERTEX_SHADER, v), b = nl(s, s.FRAGMENT_SHADER, L);
  s.attachShader(m, T), s.attachShader(m, b), e.index0AttributeName !== void 0 ? s.bindAttribLocation(m, 0, e.index0AttributeName) : e.morphTargets === !0 && s.bindAttribLocation(m, 0, "position"), s.linkProgram(m);
  function U(G) {
    if (i.debug.checkShaderErrors) {
      const tt = s.getProgramInfoLog(m).trim(), F = s.getShaderInfoLog(T).trim(), $ = s.getShaderInfoLog(b).trim();
      let J = !0, nt = !0;
      if (s.getProgramParameter(m, s.LINK_STATUS) === !1)
        if (J = !1, typeof i.debug.onShaderError == "function")
          i.debug.onShaderError(s, m, T, b);
        else {
          const X = il(s, T, "vertex"), et = il(s, b, "fragment");
          console.error(
            "THREE.WebGLProgram: Shader Error " + s.getError() + " - VALIDATE_STATUS " + s.getProgramParameter(m, s.VALIDATE_STATUS) + `

Program Info Log: ` + tt + `
` + X + `
` + et
          );
        }
      else tt !== "" ? console.warn("THREE.WebGLProgram: Program Info Log:", tt) : (F === "" || $ === "") && (nt = !1);
      nt && (G.diagnostics = {
        runnable: J,
        programLog: tt,
        vertexShader: {
          log: F,
          prefix: d
        },
        fragmentShader: {
          log: $,
          prefix: w
        }
      });
    }
    s.deleteShader(T), s.deleteShader(b), M = new Ks(s, m), E = om(s, m);
  }
  let M;
  this.getUniforms = function() {
    return M === void 0 && U(this), M;
  };
  let E;
  this.getAttributes = function() {
    return E === void 0 && U(this), E;
  };
  let V = e.rendererExtensionParallelShaderCompile === !1;
  return this.isReady = function() {
    return V === !1 && (V = s.getProgramParameter(m, Kp)), V;
  }, this.destroy = function() {
    n.releaseStatesOfProgram(this), s.deleteProgram(m), this.program = void 0;
  }, this.type = e.shaderType, this.name = e.shaderName, this.id = Jp++, this.cacheKey = t, this.usedTimes = 1, this.program = m, this.vertexShader = T, this.fragmentShader = b, this;
}
let _m = 0;
class vm {
  constructor() {
    this.shaderCache = /* @__PURE__ */ new Map(), this.materialCache = /* @__PURE__ */ new Map();
  }
  update(t) {
    const e = t.vertexShader, n = t.fragmentShader, s = this._getShaderStage(e), r = this._getShaderStage(n), a = this._getShaderCacheForMaterial(t);
    return a.has(s) === !1 && (a.add(s), s.usedTimes++), a.has(r) === !1 && (a.add(r), r.usedTimes++), this;
  }
  remove(t) {
    const e = this.materialCache.get(t);
    for (const n of e)
      n.usedTimes--, n.usedTimes === 0 && this.shaderCache.delete(n.code);
    return this.materialCache.delete(t), this;
  }
  getVertexShaderID(t) {
    return this._getShaderStage(t.vertexShader).id;
  }
  getFragmentShaderID(t) {
    return this._getShaderStage(t.fragmentShader).id;
  }
  dispose() {
    this.shaderCache.clear(), this.materialCache.clear();
  }
  _getShaderCacheForMaterial(t) {
    const e = this.materialCache;
    let n = e.get(t);
    return n === void 0 && (n = /* @__PURE__ */ new Set(), e.set(t, n)), n;
  }
  _getShaderStage(t) {
    const e = this.shaderCache;
    let n = e.get(t);
    return n === void 0 && (n = new ym(t), e.set(t, n)), n;
  }
}
class ym {
  constructor(t) {
    this.id = _m++, this.code = t, this.usedTimes = 0;
  }
}
function Mm(i, t, e, n, s, r, a) {
  const o = new Io(), c = new vm(), l = [], h = s.isWebGL2, u = s.logarithmicDepthBuffer, f = s.vertexTextures;
  let p = s.precision;
  const g = {
    MeshDepthMaterial: "depth",
    MeshDistanceMaterial: "distanceRGBA",
    MeshNormalMaterial: "normal",
    MeshBasicMaterial: "basic",
    MeshLambertMaterial: "lambert",
    MeshPhongMaterial: "phong",
    MeshToonMaterial: "toon",
    MeshStandardMaterial: "physical",
    MeshPhysicalMaterial: "physical",
    MeshMatcapMaterial: "matcap",
    LineBasicMaterial: "basic",
    LineDashedMaterial: "dashed",
    PointsMaterial: "points",
    ShadowMaterial: "shadow",
    SpriteMaterial: "sprite"
  };
  function x(M) {
    return M === 0 ? "uv" : `uv${M}`;
  }
  function m(M, E, V, G, tt) {
    const F = G.fog, $ = tt.geometry, J = M.isMeshStandardMaterial ? G.environment : null, nt = (M.isMeshStandardMaterial ? e : t).get(M.envMap || J), X = nt && nt.mapping === lr ? nt.image.height : null, et = g[M.type];
    M.precision !== null && (p = s.getMaxPrecision(M.precision), p !== M.precision && console.warn("THREE.WebGLProgram.getParameters:", M.precision, "not supported, using", p, "instead."));
    const it = $.morphAttributes.position || $.morphAttributes.normal || $.morphAttributes.color, Mt = it !== void 0 ? it.length : 0;
    let wt = 0;
    $.morphAttributes.position !== void 0 && (wt = 1), $.morphAttributes.normal !== void 0 && (wt = 2), $.morphAttributes.color !== void 0 && (wt = 3);
    let dt, z, O, I;
    if (et) {
      const vt = pn[et];
      dt = vt.vertexShader, z = vt.fragmentShader;
    } else
      dt = M.vertexShader, z = M.fragmentShader, c.update(M), O = c.getVertexShaderID(M), I = c.getFragmentShaderID(M);
    const C = i.getRenderTarget(), rt = tt.isInstancedMesh === !0, A = tt.isBatchedMesh === !0, N = !!M.map, q = !!M.matcap, R = !!nt, st = !!M.aoMap, H = !!M.lightMap, K = !!M.bumpMap, j = !!M.normalMap, ut = !!M.displacementMap, B = !!M.emissiveMap, _ = !!M.metalnessMap, S = !!M.roughnessMap, Y = M.anisotropy > 0, gt = M.clearcoat > 0, _t = M.iridescence > 0, yt = M.sheen > 0, zt = M.transmission > 0, Rt = Y && !!M.anisotropyMap, Ft = gt && !!M.clearcoatMap, Vt = gt && !!M.clearcoatNormalMap, qt = gt && !!M.clearcoatRoughnessMap, bt = _t && !!M.iridescenceMap, Qt = _t && !!M.iridescenceThicknessMap, k = yt && !!M.sheenColorMap, Tt = yt && !!M.sheenRoughnessMap, Ct = !!M.specularMap, At = !!M.specularColorMap, Ht = !!M.specularIntensityMap, se = zt && !!M.transmissionMap, ae = zt && !!M.thicknessMap, ie = !!M.gradientMap, Dt = !!M.alphaMap, Z = M.alphaTest > 0, Pt = !!M.alphaHash, Lt = !!M.extensions, Yt = !!$.attributes.uv1, Wt = !!$.attributes.uv2, W = !!$.attributes.uv3;
    let at = Xn;
    return M.toneMapped && (C === null || C.isXRRenderTarget === !0) && (at = i.toneMapping), {
      isWebGL2: h,
      shaderID: et,
      shaderType: M.type,
      shaderName: M.name,
      vertexShader: dt,
      fragmentShader: z,
      defines: M.defines,
      customVertexShaderID: O,
      customFragmentShaderID: I,
      isRawShaderMaterial: M.isRawShaderMaterial === !0,
      glslVersion: M.glslVersion,
      precision: p,
      batching: A,
      instancing: rt,
      instancingColor: rt && tt.instanceColor !== null,
      supportsVertexTextures: f,
      outputColorSpace: C === null ? i.outputColorSpace : C.isXRRenderTarget === !0 ? C.texture.colorSpace : Ln,
      map: N,
      matcap: q,
      envMap: R,
      envMapMode: R && nt.mapping,
      envMapCubeUVHeight: X,
      aoMap: st,
      lightMap: H,
      bumpMap: K,
      normalMap: j,
      displacementMap: f && ut,
      emissiveMap: B,
      normalMapObjectSpace: j && M.normalMapType === Ah,
      normalMapTangentSpace: j && M.normalMapType === Co,
      metalnessMap: _,
      roughnessMap: S,
      anisotropy: Y,
      anisotropyMap: Rt,
      clearcoat: gt,
      clearcoatMap: Ft,
      clearcoatNormalMap: Vt,
      clearcoatRoughnessMap: qt,
      iridescence: _t,
      iridescenceMap: bt,
      iridescenceThicknessMap: Qt,
      sheen: yt,
      sheenColorMap: k,
      sheenRoughnessMap: Tt,
      specularMap: Ct,
      specularColorMap: At,
      specularIntensityMap: Ht,
      transmission: zt,
      transmissionMap: se,
      thicknessMap: ae,
      gradientMap: ie,
      opaque: M.transparent === !1 && M.blending === Gi,
      alphaMap: Dt,
      alphaTest: Z,
      alphaHash: Pt,
      combine: M.combine,
      //
      mapUv: N && x(M.map.channel),
      aoMapUv: st && x(M.aoMap.channel),
      lightMapUv: H && x(M.lightMap.channel),
      bumpMapUv: K && x(M.bumpMap.channel),
      normalMapUv: j && x(M.normalMap.channel),
      displacementMapUv: ut && x(M.displacementMap.channel),
      emissiveMapUv: B && x(M.emissiveMap.channel),
      metalnessMapUv: _ && x(M.metalnessMap.channel),
      roughnessMapUv: S && x(M.roughnessMap.channel),
      anisotropyMapUv: Rt && x(M.anisotropyMap.channel),
      clearcoatMapUv: Ft && x(M.clearcoatMap.channel),
      clearcoatNormalMapUv: Vt && x(M.clearcoatNormalMap.channel),
      clearcoatRoughnessMapUv: qt && x(M.clearcoatRoughnessMap.channel),
      iridescenceMapUv: bt && x(M.iridescenceMap.channel),
      iridescenceThicknessMapUv: Qt && x(M.iridescenceThicknessMap.channel),
      sheenColorMapUv: k && x(M.sheenColorMap.channel),
      sheenRoughnessMapUv: Tt && x(M.sheenRoughnessMap.channel),
      specularMapUv: Ct && x(M.specularMap.channel),
      specularColorMapUv: At && x(M.specularColorMap.channel),
      specularIntensityMapUv: Ht && x(M.specularIntensityMap.channel),
      transmissionMapUv: se && x(M.transmissionMap.channel),
      thicknessMapUv: ae && x(M.thicknessMap.channel),
      alphaMapUv: Dt && x(M.alphaMap.channel),
      //
      vertexTangents: !!$.attributes.tangent && (j || Y),
      vertexColors: M.vertexColors,
      vertexAlphas: M.vertexColors === !0 && !!$.attributes.color && $.attributes.color.itemSize === 4,
      vertexUv1s: Yt,
      vertexUv2s: Wt,
      vertexUv3s: W,
      pointsUvs: tt.isPoints === !0 && !!$.attributes.uv && (N || Dt),
      fog: !!F,
      useFog: M.fog === !0,
      fogExp2: F && F.isFogExp2,
      flatShading: M.flatShading === !0,
      sizeAttenuation: M.sizeAttenuation === !0,
      logarithmicDepthBuffer: u,
      skinning: tt.isSkinnedMesh === !0,
      morphTargets: $.morphAttributes.position !== void 0,
      morphNormals: $.morphAttributes.normal !== void 0,
      morphColors: $.morphAttributes.color !== void 0,
      morphTargetsCount: Mt,
      morphTextureStride: wt,
      numDirLights: E.directional.length,
      numPointLights: E.point.length,
      numSpotLights: E.spot.length,
      numSpotLightMaps: E.spotLightMap.length,
      numRectAreaLights: E.rectArea.length,
      numHemiLights: E.hemi.length,
      numDirLightShadows: E.directionalShadowMap.length,
      numPointLightShadows: E.pointShadowMap.length,
      numSpotLightShadows: E.spotShadowMap.length,
      numSpotLightShadowsWithMaps: E.numSpotLightShadowsWithMaps,
      numLightProbes: E.numLightProbes,
      numClippingPlanes: a.numPlanes,
      numClipIntersection: a.numIntersection,
      dithering: M.dithering,
      shadowMapEnabled: i.shadowMap.enabled && V.length > 0,
      shadowMapType: i.shadowMap.type,
      toneMapping: at,
      useLegacyLights: i._useLegacyLights,
      decodeVideoTexture: N && M.map.isVideoTexture === !0 && de.getTransfer(M.map.colorSpace) === ge,
      premultipliedAlpha: M.premultipliedAlpha,
      doubleSided: M.side === ke,
      flipSided: M.side === Xe,
      useDepthPacking: M.depthPacking >= 0,
      depthPacking: M.depthPacking || 0,
      index0AttributeName: M.index0AttributeName,
      extensionDerivatives: Lt && M.extensions.derivatives === !0,
      extensionFragDepth: Lt && M.extensions.fragDepth === !0,
      extensionDrawBuffers: Lt && M.extensions.drawBuffers === !0,
      extensionShaderTextureLOD: Lt && M.extensions.shaderTextureLOD === !0,
      extensionClipCullDistance: Lt && M.extensions.clipCullDistance && n.has("WEBGL_clip_cull_distance"),
      rendererExtensionFragDepth: h || n.has("EXT_frag_depth"),
      rendererExtensionDrawBuffers: h || n.has("WEBGL_draw_buffers"),
      rendererExtensionShaderTextureLod: h || n.has("EXT_shader_texture_lod"),
      rendererExtensionParallelShaderCompile: n.has("KHR_parallel_shader_compile"),
      customProgramCacheKey: M.customProgramCacheKey()
    };
  }
  function d(M) {
    const E = [];
    if (M.shaderID ? E.push(M.shaderID) : (E.push(M.customVertexShaderID), E.push(M.customFragmentShaderID)), M.defines !== void 0)
      for (const V in M.defines)
        E.push(V), E.push(M.defines[V]);
    return M.isRawShaderMaterial === !1 && (w(E, M), y(E, M), E.push(i.outputColorSpace)), E.push(M.customProgramCacheKey), E.join();
  }
  function w(M, E) {
    M.push(E.precision), M.push(E.outputColorSpace), M.push(E.envMapMode), M.push(E.envMapCubeUVHeight), M.push(E.mapUv), M.push(E.alphaMapUv), M.push(E.lightMapUv), M.push(E.aoMapUv), M.push(E.bumpMapUv), M.push(E.normalMapUv), M.push(E.displacementMapUv), M.push(E.emissiveMapUv), M.push(E.metalnessMapUv), M.push(E.roughnessMapUv), M.push(E.anisotropyMapUv), M.push(E.clearcoatMapUv), M.push(E.clearcoatNormalMapUv), M.push(E.clearcoatRoughnessMapUv), M.push(E.iridescenceMapUv), M.push(E.iridescenceThicknessMapUv), M.push(E.sheenColorMapUv), M.push(E.sheenRoughnessMapUv), M.push(E.specularMapUv), M.push(E.specularColorMapUv), M.push(E.specularIntensityMapUv), M.push(E.transmissionMapUv), M.push(E.thicknessMapUv), M.push(E.combine), M.push(E.fogExp2), M.push(E.sizeAttenuation), M.push(E.morphTargetsCount), M.push(E.morphAttributeCount), M.push(E.numDirLights), M.push(E.numPointLights), M.push(E.numSpotLights), M.push(E.numSpotLightMaps), M.push(E.numHemiLights), M.push(E.numRectAreaLights), M.push(E.numDirLightShadows), M.push(E.numPointLightShadows), M.push(E.numSpotLightShadows), M.push(E.numSpotLightShadowsWithMaps), M.push(E.numLightProbes), M.push(E.shadowMapType), M.push(E.toneMapping), M.push(E.numClippingPlanes), M.push(E.numClipIntersection), M.push(E.depthPacking);
  }
  function y(M, E) {
    o.disableAll(), E.isWebGL2 && o.enable(0), E.supportsVertexTextures && o.enable(1), E.instancing && o.enable(2), E.instancingColor && o.enable(3), E.matcap && o.enable(4), E.envMap && o.enable(5), E.normalMapObjectSpace && o.enable(6), E.normalMapTangentSpace && o.enable(7), E.clearcoat && o.enable(8), E.iridescence && o.enable(9), E.alphaTest && o.enable(10), E.vertexColors && o.enable(11), E.vertexAlphas && o.enable(12), E.vertexUv1s && o.enable(13), E.vertexUv2s && o.enable(14), E.vertexUv3s && o.enable(15), E.vertexTangents && o.enable(16), E.anisotropy && o.enable(17), E.alphaHash && o.enable(18), E.batching && o.enable(19), M.push(o.mask), o.disableAll(), E.fog && o.enable(0), E.useFog && o.enable(1), E.flatShading && o.enable(2), E.logarithmicDepthBuffer && o.enable(3), E.skinning && o.enable(4), E.morphTargets && o.enable(5), E.morphNormals && o.enable(6), E.morphColors && o.enable(7), E.premultipliedAlpha && o.enable(8), E.shadowMapEnabled && o.enable(9), E.useLegacyLights && o.enable(10), E.doubleSided && o.enable(11), E.flipSided && o.enable(12), E.useDepthPacking && o.enable(13), E.dithering && o.enable(14), E.transmission && o.enable(15), E.sheen && o.enable(16), E.opaque && o.enable(17), E.pointsUvs && o.enable(18), E.decodeVideoTexture && o.enable(19), M.push(o.mask);
  }
  function v(M) {
    const E = g[M.type];
    let V;
    if (E) {
      const G = pn[E];
      V = nu.clone(G.uniforms);
    } else
      V = M.uniforms;
    return V;
  }
  function L(M, E) {
    let V;
    for (let G = 0, tt = l.length; G < tt; G++) {
      const F = l[G];
      if (F.cacheKey === E) {
        V = F, ++V.usedTimes;
        break;
      }
    }
    return V === void 0 && (V = new xm(i, E, M, r), l.push(V)), V;
  }
  function T(M) {
    if (--M.usedTimes === 0) {
      const E = l.indexOf(M);
      l[E] = l[l.length - 1], l.pop(), M.destroy();
    }
  }
  function b(M) {
    c.remove(M);
  }
  function U() {
    c.dispose();
  }
  return {
    getParameters: m,
    getProgramCacheKey: d,
    getUniforms: v,
    acquireProgram: L,
    releaseProgram: T,
    releaseShaderCache: b,
    // Exposed for resource monitoring & error feedback via renderer.info:
    programs: l,
    dispose: U
  };
}
function Sm() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(r) {
    let a = i.get(r);
    return a === void 0 && (a = {}, i.set(r, a)), a;
  }
  function e(r) {
    i.delete(r);
  }
  function n(r, a, o) {
    i.get(r)[a] = o;
  }
  function s() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    remove: e,
    update: n,
    dispose: s
  };
}
function bm(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.material.id !== t.material.id ? i.material.id - t.material.id : i.z !== t.z ? i.z - t.z : i.id - t.id;
}
function ll(i, t) {
  return i.groupOrder !== t.groupOrder ? i.groupOrder - t.groupOrder : i.renderOrder !== t.renderOrder ? i.renderOrder - t.renderOrder : i.z !== t.z ? t.z - i.z : i.id - t.id;
}
function cl() {
  const i = [];
  let t = 0;
  const e = [], n = [], s = [];
  function r() {
    t = 0, e.length = 0, n.length = 0, s.length = 0;
  }
  function a(u, f, p, g, x, m) {
    let d = i[t];
    return d === void 0 ? (d = {
      id: u.id,
      object: u,
      geometry: f,
      material: p,
      groupOrder: g,
      renderOrder: u.renderOrder,
      z: x,
      group: m
    }, i[t] = d) : (d.id = u.id, d.object = u, d.geometry = f, d.material = p, d.groupOrder = g, d.renderOrder = u.renderOrder, d.z = x, d.group = m), t++, d;
  }
  function o(u, f, p, g, x, m) {
    const d = a(u, f, p, g, x, m);
    p.transmission > 0 ? n.push(d) : p.transparent === !0 ? s.push(d) : e.push(d);
  }
  function c(u, f, p, g, x, m) {
    const d = a(u, f, p, g, x, m);
    p.transmission > 0 ? n.unshift(d) : p.transparent === !0 ? s.unshift(d) : e.unshift(d);
  }
  function l(u, f) {
    e.length > 1 && e.sort(u || bm), n.length > 1 && n.sort(f || ll), s.length > 1 && s.sort(f || ll);
  }
  function h() {
    for (let u = t, f = i.length; u < f; u++) {
      const p = i[u];
      if (p.id === null) break;
      p.id = null, p.object = null, p.geometry = null, p.material = null, p.group = null;
    }
  }
  return {
    opaque: e,
    transmissive: n,
    transparent: s,
    init: r,
    push: o,
    unshift: c,
    finish: h,
    sort: l
  };
}
function Em() {
  let i = /* @__PURE__ */ new WeakMap();
  function t(n, s) {
    const r = i.get(n);
    let a;
    return r === void 0 ? (a = new cl(), i.set(n, [a])) : s >= r.length ? (a = new cl(), r.push(a)) : a = r[s], a;
  }
  function e() {
    i = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: t,
    dispose: e
  };
}
function wm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            direction: new D(),
            color: new Gt()
          };
          break;
        case "SpotLight":
          e = {
            position: new D(),
            direction: new D(),
            color: new Gt(),
            distance: 0,
            coneCos: 0,
            penumbraCos: 0,
            decay: 0
          };
          break;
        case "PointLight":
          e = {
            position: new D(),
            color: new Gt(),
            distance: 0,
            decay: 0
          };
          break;
        case "HemisphereLight":
          e = {
            direction: new D(),
            skyColor: new Gt(),
            groundColor: new Gt()
          };
          break;
        case "RectAreaLight":
          e = {
            color: new Gt(),
            position: new D(),
            halfWidth: new D(),
            halfHeight: new D()
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
function Tm() {
  const i = {};
  return {
    get: function(t) {
      if (i[t.id] !== void 0)
        return i[t.id];
      let e;
      switch (t.type) {
        case "DirectionalLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new xt()
          };
          break;
        case "SpotLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new xt()
          };
          break;
        case "PointLight":
          e = {
            shadowBias: 0,
            shadowNormalBias: 0,
            shadowRadius: 1,
            shadowMapSize: new xt(),
            shadowCameraNear: 1,
            shadowCameraFar: 1e3
          };
          break;
      }
      return i[t.id] = e, e;
    }
  };
}
let Am = 0;
function Rm(i, t) {
  return (t.castShadow ? 2 : 0) - (i.castShadow ? 2 : 0) + (t.map ? 1 : 0) - (i.map ? 1 : 0);
}
function Cm(i, t) {
  const e = new wm(), n = Tm(), s = {
    version: 0,
    hash: {
      directionalLength: -1,
      pointLength: -1,
      spotLength: -1,
      rectAreaLength: -1,
      hemiLength: -1,
      numDirectionalShadows: -1,
      numPointShadows: -1,
      numSpotShadows: -1,
      numSpotMaps: -1,
      numLightProbes: -1
    },
    ambient: [0, 0, 0],
    probe: [],
    directional: [],
    directionalShadow: [],
    directionalShadowMap: [],
    directionalShadowMatrix: [],
    spot: [],
    spotLightMap: [],
    spotShadow: [],
    spotShadowMap: [],
    spotLightMatrix: [],
    rectArea: [],
    rectAreaLTC1: null,
    rectAreaLTC2: null,
    point: [],
    pointShadow: [],
    pointShadowMap: [],
    pointShadowMatrix: [],
    hemi: [],
    numSpotLightShadowsWithMaps: 0,
    numLightProbes: 0
  };
  for (let h = 0; h < 9; h++) s.probe.push(new D());
  const r = new D(), a = new he(), o = new he();
  function c(h, u) {
    let f = 0, p = 0, g = 0;
    for (let G = 0; G < 9; G++) s.probe[G].set(0, 0, 0);
    let x = 0, m = 0, d = 0, w = 0, y = 0, v = 0, L = 0, T = 0, b = 0, U = 0, M = 0;
    h.sort(Rm);
    const E = u === !0 ? Math.PI : 1;
    for (let G = 0, tt = h.length; G < tt; G++) {
      const F = h[G], $ = F.color, J = F.intensity, nt = F.distance, X = F.shadow && F.shadow.map ? F.shadow.map.texture : null;
      if (F.isAmbientLight)
        f += $.r * J * E, p += $.g * J * E, g += $.b * J * E;
      else if (F.isLightProbe) {
        for (let et = 0; et < 9; et++)
          s.probe[et].addScaledVector(F.sh.coefficients[et], J);
        M++;
      } else if (F.isDirectionalLight) {
        const et = e.get(F);
        if (et.color.copy(F.color).multiplyScalar(F.intensity * E), F.castShadow) {
          const it = F.shadow, Mt = n.get(F);
          Mt.shadowBias = it.bias, Mt.shadowNormalBias = it.normalBias, Mt.shadowRadius = it.radius, Mt.shadowMapSize = it.mapSize, s.directionalShadow[x] = Mt, s.directionalShadowMap[x] = X, s.directionalShadowMatrix[x] = F.shadow.matrix, v++;
        }
        s.directional[x] = et, x++;
      } else if (F.isSpotLight) {
        const et = e.get(F);
        et.position.setFromMatrixPosition(F.matrixWorld), et.color.copy($).multiplyScalar(J * E), et.distance = nt, et.coneCos = Math.cos(F.angle), et.penumbraCos = Math.cos(F.angle * (1 - F.penumbra)), et.decay = F.decay, s.spot[d] = et;
        const it = F.shadow;
        if (F.map && (s.spotLightMap[b] = F.map, b++, it.updateMatrices(F), F.castShadow && U++), s.spotLightMatrix[d] = it.matrix, F.castShadow) {
          const Mt = n.get(F);
          Mt.shadowBias = it.bias, Mt.shadowNormalBias = it.normalBias, Mt.shadowRadius = it.radius, Mt.shadowMapSize = it.mapSize, s.spotShadow[d] = Mt, s.spotShadowMap[d] = X, T++;
        }
        d++;
      } else if (F.isRectAreaLight) {
        const et = e.get(F);
        et.color.copy($).multiplyScalar(J), et.halfWidth.set(F.width * 0.5, 0, 0), et.halfHeight.set(0, F.height * 0.5, 0), s.rectArea[w] = et, w++;
      } else if (F.isPointLight) {
        const et = e.get(F);
        if (et.color.copy(F.color).multiplyScalar(F.intensity * E), et.distance = F.distance, et.decay = F.decay, F.castShadow) {
          const it = F.shadow, Mt = n.get(F);
          Mt.shadowBias = it.bias, Mt.shadowNormalBias = it.normalBias, Mt.shadowRadius = it.radius, Mt.shadowMapSize = it.mapSize, Mt.shadowCameraNear = it.camera.near, Mt.shadowCameraFar = it.camera.far, s.pointShadow[m] = Mt, s.pointShadowMap[m] = X, s.pointShadowMatrix[m] = F.shadow.matrix, L++;
        }
        s.point[m] = et, m++;
      } else if (F.isHemisphereLight) {
        const et = e.get(F);
        et.skyColor.copy(F.color).multiplyScalar(J * E), et.groundColor.copy(F.groundColor).multiplyScalar(J * E), s.hemi[y] = et, y++;
      }
    }
    w > 0 && (t.isWebGL2 ? i.has("OES_texture_float_linear") === !0 ? (s.rectAreaLTC1 = Nt.LTC_FLOAT_1, s.rectAreaLTC2 = Nt.LTC_FLOAT_2) : (s.rectAreaLTC1 = Nt.LTC_HALF_1, s.rectAreaLTC2 = Nt.LTC_HALF_2) : i.has("OES_texture_float_linear") === !0 ? (s.rectAreaLTC1 = Nt.LTC_FLOAT_1, s.rectAreaLTC2 = Nt.LTC_FLOAT_2) : i.has("OES_texture_half_float_linear") === !0 ? (s.rectAreaLTC1 = Nt.LTC_HALF_1, s.rectAreaLTC2 = Nt.LTC_HALF_2) : console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")), s.ambient[0] = f, s.ambient[1] = p, s.ambient[2] = g;
    const V = s.hash;
    (V.directionalLength !== x || V.pointLength !== m || V.spotLength !== d || V.rectAreaLength !== w || V.hemiLength !== y || V.numDirectionalShadows !== v || V.numPointShadows !== L || V.numSpotShadows !== T || V.numSpotMaps !== b || V.numLightProbes !== M) && (s.directional.length = x, s.spot.length = d, s.rectArea.length = w, s.point.length = m, s.hemi.length = y, s.directionalShadow.length = v, s.directionalShadowMap.length = v, s.pointShadow.length = L, s.pointShadowMap.length = L, s.spotShadow.length = T, s.spotShadowMap.length = T, s.directionalShadowMatrix.length = v, s.pointShadowMatrix.length = L, s.spotLightMatrix.length = T + b - U, s.spotLightMap.length = b, s.numSpotLightShadowsWithMaps = U, s.numLightProbes = M, V.directionalLength = x, V.pointLength = m, V.spotLength = d, V.rectAreaLength = w, V.hemiLength = y, V.numDirectionalShadows = v, V.numPointShadows = L, V.numSpotShadows = T, V.numSpotMaps = b, V.numLightProbes = M, s.version = Am++);
  }
  function l(h, u) {
    let f = 0, p = 0, g = 0, x = 0, m = 0;
    const d = u.matrixWorldInverse;
    for (let w = 0, y = h.length; w < y; w++) {
      const v = h[w];
      if (v.isDirectionalLight) {
        const L = s.directional[f];
        L.direction.setFromMatrixPosition(v.matrixWorld), r.setFromMatrixPosition(v.target.matrixWorld), L.direction.sub(r), L.direction.transformDirection(d), f++;
      } else if (v.isSpotLight) {
        const L = s.spot[g];
        L.position.setFromMatrixPosition(v.matrixWorld), L.position.applyMatrix4(d), L.direction.setFromMatrixPosition(v.matrixWorld), r.setFromMatrixPosition(v.target.matrixWorld), L.direction.sub(r), L.direction.transformDirection(d), g++;
      } else if (v.isRectAreaLight) {
        const L = s.rectArea[x];
        L.position.setFromMatrixPosition(v.matrixWorld), L.position.applyMatrix4(d), o.identity(), a.copy(v.matrixWorld), a.premultiply(d), o.extractRotation(a), L.halfWidth.set(v.width * 0.5, 0, 0), L.halfHeight.set(0, v.height * 0.5, 0), L.halfWidth.applyMatrix4(o), L.halfHeight.applyMatrix4(o), x++;
      } else if (v.isPointLight) {
        const L = s.point[p];
        L.position.setFromMatrixPosition(v.matrixWorld), L.position.applyMatrix4(d), p++;
      } else if (v.isHemisphereLight) {
        const L = s.hemi[m];
        L.direction.setFromMatrixPosition(v.matrixWorld), L.direction.transformDirection(d), m++;
      }
    }
  }
  return {
    setup: c,
    setupView: l,
    state: s
  };
}
function hl(i, t) {
  const e = new Cm(i, t), n = [], s = [];
  function r() {
    n.length = 0, s.length = 0;
  }
  function a(u) {
    n.push(u);
  }
  function o(u) {
    s.push(u);
  }
  function c(u) {
    e.setup(n, u);
  }
  function l(u) {
    e.setupView(n, u);
  }
  return {
    init: r,
    state: {
      lightsArray: n,
      shadowsArray: s,
      lights: e
    },
    setupLights: c,
    setupLightsView: l,
    pushLight: a,
    pushShadow: o
  };
}
function Pm(i, t) {
  let e = /* @__PURE__ */ new WeakMap();
  function n(r, a = 0) {
    const o = e.get(r);
    let c;
    return o === void 0 ? (c = new hl(i, t), e.set(r, [c])) : a >= o.length ? (c = new hl(i, t), o.push(c)) : c = o[a], c;
  }
  function s() {
    e = /* @__PURE__ */ new WeakMap();
  }
  return {
    get: n,
    dispose: s
  };
}
class _c extends gi {
  constructor(t) {
    super(), this.isMeshDepthMaterial = !0, this.type = "MeshDepthMaterial", this.depthPacking = Th, this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.wireframe = !1, this.wireframeLinewidth = 1, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.depthPacking = t.depthPacking, this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this;
  }
}
class Lm extends gi {
  constructor(t) {
    super(), this.isMeshDistanceMaterial = !0, this.type = "MeshDistanceMaterial", this.map = null, this.alphaMap = null, this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.map = t.map, this.alphaMap = t.alphaMap, this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this;
  }
}
const Im = `void main() {
	gl_Position = vec4( position, 1.0 );
}`, Dm = `uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;
function Um(i, t, e) {
  let n = new Uo();
  const s = new xt(), r = new xt(), a = new we(), o = new _c({ depthPacking: Jl }), c = new Lm(), l = {}, h = e.maxTextureSize, u = { [Pn]: Xe, [Xe]: Pn, [ke]: ke }, f = new fn({
    defines: {
      VSM_SAMPLES: 8
    },
    uniforms: {
      shadow_pass: { value: null },
      resolution: { value: new xt() },
      radius: { value: 4 }
    },
    vertexShader: Im,
    fragmentShader: Dm
  }), p = f.clone();
  p.defines.HORIZONTAL_PASS = 1;
  const g = new qe();
  g.setAttribute(
    "position",
    new Ge(
      new Float32Array([-1, -1, 0.5, 3, -1, 0.5, -1, 3, 0.5]),
      3
    )
  );
  const x = new Me(g, f), m = this;
  this.enabled = !1, this.autoUpdate = !0, this.needsUpdate = !1, this.type = Bl;
  let d = this.type;
  this.render = function(T, b, U) {
    if (m.enabled === !1 || m.autoUpdate === !1 && m.needsUpdate === !1 || T.length === 0) return;
    const M = i.getRenderTarget(), E = i.getActiveCubeFace(), V = i.getActiveMipmapLevel(), G = i.state;
    G.setBlending(Wn), G.buffers.color.setClear(1, 1, 1, 1), G.buffers.depth.setTest(!0), G.setScissorTest(!1);
    const tt = d !== En && this.type === En, F = d === En && this.type !== En;
    for (let $ = 0, J = T.length; $ < J; $++) {
      const nt = T[$], X = nt.shadow;
      if (X === void 0) {
        console.warn("THREE.WebGLShadowMap:", nt, "has no shadow.");
        continue;
      }
      if (X.autoUpdate === !1 && X.needsUpdate === !1) continue;
      s.copy(X.mapSize);
      const et = X.getFrameExtents();
      if (s.multiply(et), r.copy(X.mapSize), (s.x > h || s.y > h) && (s.x > h && (r.x = Math.floor(h / et.x), s.x = r.x * et.x, X.mapSize.x = r.x), s.y > h && (r.y = Math.floor(h / et.y), s.y = r.y * et.y, X.mapSize.y = r.y)), X.map === null || tt === !0 || F === !0) {
        const Mt = this.type !== En ? { minFilter: We, magFilter: We } : {};
        X.map !== null && X.map.dispose(), X.map = new jn(s.x, s.y, Mt), X.map.texture.name = nt.name + ".shadowMap", X.camera.updateProjectionMatrix();
      }
      i.setRenderTarget(X.map), i.clear();
      const it = X.getViewportCount();
      for (let Mt = 0; Mt < it; Mt++) {
        const wt = X.getViewport(Mt);
        a.set(
          r.x * wt.x,
          r.y * wt.y,
          r.x * wt.z,
          r.y * wt.w
        ), G.viewport(a), X.updateMatrices(nt, Mt), n = X.getFrustum(), v(b, U, X.camera, nt, this.type);
      }
      X.isPointLightShadow !== !0 && this.type === En && w(X, U), X.needsUpdate = !1;
    }
    d = this.type, m.needsUpdate = !1, i.setRenderTarget(M, E, V);
  };
  function w(T, b) {
    const U = t.update(x);
    f.defines.VSM_SAMPLES !== T.blurSamples && (f.defines.VSM_SAMPLES = T.blurSamples, p.defines.VSM_SAMPLES = T.blurSamples, f.needsUpdate = !0, p.needsUpdate = !0), T.mapPass === null && (T.mapPass = new jn(s.x, s.y)), f.uniforms.shadow_pass.value = T.map.texture, f.uniforms.resolution.value = T.mapSize, f.uniforms.radius.value = T.radius, i.setRenderTarget(T.mapPass), i.clear(), i.renderBufferDirect(b, null, U, f, x, null), p.uniforms.shadow_pass.value = T.mapPass.texture, p.uniforms.resolution.value = T.mapSize, p.uniforms.radius.value = T.radius, i.setRenderTarget(T.map), i.clear(), i.renderBufferDirect(b, null, U, p, x, null);
  }
  function y(T, b, U, M) {
    let E = null;
    const V = U.isPointLight === !0 ? T.customDistanceMaterial : T.customDepthMaterial;
    if (V !== void 0)
      E = V;
    else if (E = U.isPointLight === !0 ? c : o, i.localClippingEnabled && b.clipShadows === !0 && Array.isArray(b.clippingPlanes) && b.clippingPlanes.length !== 0 || b.displacementMap && b.displacementScale !== 0 || b.alphaMap && b.alphaTest > 0 || b.map && b.alphaTest > 0) {
      const G = E.uuid, tt = b.uuid;
      let F = l[G];
      F === void 0 && (F = {}, l[G] = F);
      let $ = F[tt];
      $ === void 0 && ($ = E.clone(), F[tt] = $, b.addEventListener("dispose", L)), E = $;
    }
    if (E.visible = b.visible, E.wireframe = b.wireframe, M === En ? E.side = b.shadowSide !== null ? b.shadowSide : b.side : E.side = b.shadowSide !== null ? b.shadowSide : u[b.side], E.alphaMap = b.alphaMap, E.alphaTest = b.alphaTest, E.map = b.map, E.clipShadows = b.clipShadows, E.clippingPlanes = b.clippingPlanes, E.clipIntersection = b.clipIntersection, E.displacementMap = b.displacementMap, E.displacementScale = b.displacementScale, E.displacementBias = b.displacementBias, E.wireframeLinewidth = b.wireframeLinewidth, E.linewidth = b.linewidth, U.isPointLight === !0 && E.isMeshDistanceMaterial === !0) {
      const G = i.properties.get(E);
      G.light = U;
    }
    return E;
  }
  function v(T, b, U, M, E) {
    if (T.visible === !1) return;
    if (T.layers.test(b.layers) && (T.isMesh || T.isLine || T.isPoints) && (T.castShadow || T.receiveShadow && E === En) && (!T.frustumCulled || n.intersectsObject(T))) {
      T.modelViewMatrix.multiplyMatrices(U.matrixWorldInverse, T.matrixWorld);
      const tt = t.update(T), F = T.material;
      if (Array.isArray(F)) {
        const $ = tt.groups;
        for (let J = 0, nt = $.length; J < nt; J++) {
          const X = $[J], et = F[X.materialIndex];
          if (et && et.visible) {
            const it = y(T, et, M, E);
            T.onBeforeShadow(i, T, b, U, tt, it, X), i.renderBufferDirect(U, null, tt, it, T, X), T.onAfterShadow(i, T, b, U, tt, it, X);
          }
        }
      } else if (F.visible) {
        const $ = y(T, F, M, E);
        T.onBeforeShadow(i, T, b, U, tt, $, null), i.renderBufferDirect(U, null, tt, $, T, null), T.onAfterShadow(i, T, b, U, tt, $, null);
      }
    }
    const G = T.children;
    for (let tt = 0, F = G.length; tt < F; tt++)
      v(G[tt], b, U, M, E);
  }
  function L(T) {
    T.target.removeEventListener("dispose", L);
    for (const U in l) {
      const M = l[U], E = T.target.uuid;
      E in M && (M[E].dispose(), delete M[E]);
    }
  }
}
function Nm(i, t, e) {
  const n = e.isWebGL2;
  function s() {
    let Z = !1;
    const Pt = new we();
    let Lt = null;
    const Yt = new we(0, 0, 0, 0);
    return {
      setMask: function(Wt) {
        Lt !== Wt && !Z && (i.colorMask(Wt, Wt, Wt, Wt), Lt = Wt);
      },
      setLocked: function(Wt) {
        Z = Wt;
      },
      setClear: function(Wt, W, at, St, vt) {
        vt === !0 && (Wt *= St, W *= St, at *= St), Pt.set(Wt, W, at, St), Yt.equals(Pt) === !1 && (i.clearColor(Wt, W, at, St), Yt.copy(Pt));
      },
      reset: function() {
        Z = !1, Lt = null, Yt.set(-1, 0, 0, 0);
      }
    };
  }
  function r() {
    let Z = !1, Pt = null, Lt = null, Yt = null;
    return {
      setTest: function(Wt) {
        Wt ? A(i.DEPTH_TEST) : N(i.DEPTH_TEST);
      },
      setMask: function(Wt) {
        Pt !== Wt && !Z && (i.depthMask(Wt), Pt = Wt);
      },
      setFunc: function(Wt) {
        if (Lt !== Wt) {
          switch (Wt) {
            case sh:
              i.depthFunc(i.NEVER);
              break;
            case rh:
              i.depthFunc(i.ALWAYS);
              break;
            case oh:
              i.depthFunc(i.LESS);
              break;
            case us:
              i.depthFunc(i.LEQUAL);
              break;
            case ah:
              i.depthFunc(i.EQUAL);
              break;
            case lh:
              i.depthFunc(i.GEQUAL);
              break;
            case Gl:
              i.depthFunc(i.GREATER);
              break;
            case ch:
              i.depthFunc(i.NOTEQUAL);
              break;
            default:
              i.depthFunc(i.LEQUAL);
          }
          Lt = Wt;
        }
      },
      setLocked: function(Wt) {
        Z = Wt;
      },
      setClear: function(Wt) {
        Yt !== Wt && (i.clearDepth(Wt), Yt = Wt);
      },
      reset: function() {
        Z = !1, Pt = null, Lt = null, Yt = null;
      }
    };
  }
  function a() {
    let Z = !1, Pt = null, Lt = null, Yt = null, Wt = null, W = null, at = null, St = null, vt = null;
    return {
      setTest: function(ht) {
        Z || (ht ? A(i.STENCIL_TEST) : N(i.STENCIL_TEST));
      },
      setMask: function(ht) {
        Pt !== ht && !Z && (i.stencilMask(ht), Pt = ht);
      },
      setFunc: function(ht, pt, ft) {
        (Lt !== ht || Yt !== pt || Wt !== ft) && (i.stencilFunc(ht, pt, ft), Lt = ht, Yt = pt, Wt = ft);
      },
      setOp: function(ht, pt, ft) {
        (W !== ht || at !== pt || St !== ft) && (i.stencilOp(ht, pt, ft), W = ht, at = pt, St = ft);
      },
      setLocked: function(ht) {
        Z = ht;
      },
      setClear: function(ht) {
        vt !== ht && (i.clearStencil(ht), vt = ht);
      },
      reset: function() {
        Z = !1, Pt = null, Lt = null, Yt = null, Wt = null, W = null, at = null, St = null, vt = null;
      }
    };
  }
  const o = new s(), c = new r(), l = new a(), h = /* @__PURE__ */ new WeakMap(), u = /* @__PURE__ */ new WeakMap();
  let f = {}, p = {}, g = /* @__PURE__ */ new WeakMap(), x = [], m = null, d = !1, w = null, y = null, v = null, L = null, T = null, b = null, U = null, M = new Gt(0, 0, 0), E = 0, V = !1, G = null, tt = null, F = null, $ = null, J = null;
  const nt = i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);
  let X = !1, et = 0;
  const it = i.getParameter(i.VERSION);
  it.indexOf("WebGL") !== -1 ? (et = parseFloat(/^WebGL (\d)/.exec(it)[1]), X = et >= 1) : it.indexOf("OpenGL ES") !== -1 && (et = parseFloat(/^OpenGL ES (\d)/.exec(it)[1]), X = et >= 2);
  let Mt = null, wt = {};
  const dt = i.getParameter(i.SCISSOR_BOX), z = i.getParameter(i.VIEWPORT), O = new we().fromArray(dt), I = new we().fromArray(z);
  function C(Z, Pt, Lt, Yt) {
    const Wt = new Uint8Array(4), W = i.createTexture();
    i.bindTexture(Z, W), i.texParameteri(Z, i.TEXTURE_MIN_FILTER, i.NEAREST), i.texParameteri(Z, i.TEXTURE_MAG_FILTER, i.NEAREST);
    for (let at = 0; at < Lt; at++)
      n && (Z === i.TEXTURE_3D || Z === i.TEXTURE_2D_ARRAY) ? i.texImage3D(Pt, 0, i.RGBA, 1, 1, Yt, 0, i.RGBA, i.UNSIGNED_BYTE, Wt) : i.texImage2D(Pt + at, 0, i.RGBA, 1, 1, 0, i.RGBA, i.UNSIGNED_BYTE, Wt);
    return W;
  }
  const rt = {};
  rt[i.TEXTURE_2D] = C(i.TEXTURE_2D, i.TEXTURE_2D, 1), rt[i.TEXTURE_CUBE_MAP] = C(i.TEXTURE_CUBE_MAP, i.TEXTURE_CUBE_MAP_POSITIVE_X, 6), n && (rt[i.TEXTURE_2D_ARRAY] = C(i.TEXTURE_2D_ARRAY, i.TEXTURE_2D_ARRAY, 1, 1), rt[i.TEXTURE_3D] = C(i.TEXTURE_3D, i.TEXTURE_3D, 1, 1)), o.setClear(0, 0, 0, 1), c.setClear(1), l.setClear(0), A(i.DEPTH_TEST), c.setFunc(us), B(!1), _(Yo), A(i.CULL_FACE), j(Wn);
  function A(Z) {
    f[Z] !== !0 && (i.enable(Z), f[Z] = !0);
  }
  function N(Z) {
    f[Z] !== !1 && (i.disable(Z), f[Z] = !1);
  }
  function q(Z, Pt) {
    return p[Z] !== Pt ? (i.bindFramebuffer(Z, Pt), p[Z] = Pt, n && (Z === i.DRAW_FRAMEBUFFER && (p[i.FRAMEBUFFER] = Pt), Z === i.FRAMEBUFFER && (p[i.DRAW_FRAMEBUFFER] = Pt)), !0) : !1;
  }
  function R(Z, Pt) {
    let Lt = x, Yt = !1;
    if (Z)
      if (Lt = g.get(Pt), Lt === void 0 && (Lt = [], g.set(Pt, Lt)), Z.isWebGLMultipleRenderTargets) {
        const Wt = Z.texture;
        if (Lt.length !== Wt.length || Lt[0] !== i.COLOR_ATTACHMENT0) {
          for (let W = 0, at = Wt.length; W < at; W++)
            Lt[W] = i.COLOR_ATTACHMENT0 + W;
          Lt.length = Wt.length, Yt = !0;
        }
      } else
        Lt[0] !== i.COLOR_ATTACHMENT0 && (Lt[0] = i.COLOR_ATTACHMENT0, Yt = !0);
    else
      Lt[0] !== i.BACK && (Lt[0] = i.BACK, Yt = !0);
    Yt && (e.isWebGL2 ? i.drawBuffers(Lt) : t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Lt));
  }
  function st(Z) {
    return m !== Z ? (i.useProgram(Z), m = Z, !0) : !1;
  }
  const H = {
    [ri]: i.FUNC_ADD,
    [Vc]: i.FUNC_SUBTRACT,
    [Wc]: i.FUNC_REVERSE_SUBTRACT
  };
  if (n)
    H[Ko] = i.MIN, H[Jo] = i.MAX;
  else {
    const Z = t.get("EXT_blend_minmax");
    Z !== null && (H[Ko] = Z.MIN_EXT, H[Jo] = Z.MAX_EXT);
  }
  const K = {
    [Xc]: i.ZERO,
    [qc]: i.ONE,
    [Yc]: i.SRC_COLOR,
    [ro]: i.SRC_ALPHA,
    [Qc]: i.SRC_ALPHA_SATURATE,
    [Kc]: i.DST_COLOR,
    [$c]: i.DST_ALPHA,
    [jc]: i.ONE_MINUS_SRC_COLOR,
    [oo]: i.ONE_MINUS_SRC_ALPHA,
    [Jc]: i.ONE_MINUS_DST_COLOR,
    [Zc]: i.ONE_MINUS_DST_ALPHA,
    [th]: i.CONSTANT_COLOR,
    [eh]: i.ONE_MINUS_CONSTANT_COLOR,
    [nh]: i.CONSTANT_ALPHA,
    [ih]: i.ONE_MINUS_CONSTANT_ALPHA
  };
  function j(Z, Pt, Lt, Yt, Wt, W, at, St, vt, ht) {
    if (Z === Wn) {
      d === !0 && (N(i.BLEND), d = !1);
      return;
    }
    if (d === !1 && (A(i.BLEND), d = !0), Z !== Hc) {
      if (Z !== w || ht !== V) {
        if ((y !== ri || T !== ri) && (i.blendEquation(i.FUNC_ADD), y = ri, T = ri), ht)
          switch (Z) {
            case Gi:
              i.blendFuncSeparate(i.ONE, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case jo:
              i.blendFunc(i.ONE, i.ONE);
              break;
            case $o:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Zo:
              i.blendFuncSeparate(i.ZERO, i.SRC_COLOR, i.ZERO, i.SRC_ALPHA);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", Z);
              break;
          }
        else
          switch (Z) {
            case Gi:
              i.blendFuncSeparate(i.SRC_ALPHA, i.ONE_MINUS_SRC_ALPHA, i.ONE, i.ONE_MINUS_SRC_ALPHA);
              break;
            case jo:
              i.blendFunc(i.SRC_ALPHA, i.ONE);
              break;
            case $o:
              i.blendFuncSeparate(i.ZERO, i.ONE_MINUS_SRC_COLOR, i.ZERO, i.ONE);
              break;
            case Zo:
              i.blendFunc(i.ZERO, i.SRC_COLOR);
              break;
            default:
              console.error("THREE.WebGLState: Invalid blending: ", Z);
              break;
          }
        v = null, L = null, b = null, U = null, M.set(0, 0, 0), E = 0, w = Z, V = ht;
      }
      return;
    }
    Wt = Wt || Pt, W = W || Lt, at = at || Yt, (Pt !== y || Wt !== T) && (i.blendEquationSeparate(H[Pt], H[Wt]), y = Pt, T = Wt), (Lt !== v || Yt !== L || W !== b || at !== U) && (i.blendFuncSeparate(K[Lt], K[Yt], K[W], K[at]), v = Lt, L = Yt, b = W, U = at), (St.equals(M) === !1 || vt !== E) && (i.blendColor(St.r, St.g, St.b, vt), M.copy(St), E = vt), w = Z, V = !1;
  }
  function ut(Z, Pt) {
    Z.side === ke ? N(i.CULL_FACE) : A(i.CULL_FACE);
    let Lt = Z.side === Xe;
    Pt && (Lt = !Lt), B(Lt), Z.blending === Gi && Z.transparent === !1 ? j(Wn) : j(Z.blending, Z.blendEquation, Z.blendSrc, Z.blendDst, Z.blendEquationAlpha, Z.blendSrcAlpha, Z.blendDstAlpha, Z.blendColor, Z.blendAlpha, Z.premultipliedAlpha), c.setFunc(Z.depthFunc), c.setTest(Z.depthTest), c.setMask(Z.depthWrite), o.setMask(Z.colorWrite);
    const Yt = Z.stencilWrite;
    l.setTest(Yt), Yt && (l.setMask(Z.stencilWriteMask), l.setFunc(Z.stencilFunc, Z.stencilRef, Z.stencilFuncMask), l.setOp(Z.stencilFail, Z.stencilZFail, Z.stencilZPass)), Y(Z.polygonOffset, Z.polygonOffsetFactor, Z.polygonOffsetUnits), Z.alphaToCoverage === !0 ? A(i.SAMPLE_ALPHA_TO_COVERAGE) : N(i.SAMPLE_ALPHA_TO_COVERAGE);
  }
  function B(Z) {
    G !== Z && (Z ? i.frontFace(i.CW) : i.frontFace(i.CCW), G = Z);
  }
  function _(Z) {
    Z !== kc ? (A(i.CULL_FACE), Z !== tt && (Z === Yo ? i.cullFace(i.BACK) : Z === Gc ? i.cullFace(i.FRONT) : i.cullFace(i.FRONT_AND_BACK))) : N(i.CULL_FACE), tt = Z;
  }
  function S(Z) {
    Z !== F && (X && i.lineWidth(Z), F = Z);
  }
  function Y(Z, Pt, Lt) {
    Z ? (A(i.POLYGON_OFFSET_FILL), ($ !== Pt || J !== Lt) && (i.polygonOffset(Pt, Lt), $ = Pt, J = Lt)) : N(i.POLYGON_OFFSET_FILL);
  }
  function gt(Z) {
    Z ? A(i.SCISSOR_TEST) : N(i.SCISSOR_TEST);
  }
  function _t(Z) {
    Z === void 0 && (Z = i.TEXTURE0 + nt - 1), Mt !== Z && (i.activeTexture(Z), Mt = Z);
  }
  function yt(Z, Pt, Lt) {
    Lt === void 0 && (Mt === null ? Lt = i.TEXTURE0 + nt - 1 : Lt = Mt);
    let Yt = wt[Lt];
    Yt === void 0 && (Yt = { type: void 0, texture: void 0 }, wt[Lt] = Yt), (Yt.type !== Z || Yt.texture !== Pt) && (Mt !== Lt && (i.activeTexture(Lt), Mt = Lt), i.bindTexture(Z, Pt || rt[Z]), Yt.type = Z, Yt.texture = Pt);
  }
  function zt() {
    const Z = wt[Mt];
    Z !== void 0 && Z.type !== void 0 && (i.bindTexture(Z.type, null), Z.type = void 0, Z.texture = void 0);
  }
  function Rt() {
    try {
      i.compressedTexImage2D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function Ft() {
    try {
      i.compressedTexImage3D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function Vt() {
    try {
      i.texSubImage2D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function qt() {
    try {
      i.texSubImage3D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function bt() {
    try {
      i.compressedTexSubImage2D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function Qt() {
    try {
      i.compressedTexSubImage3D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function k() {
    try {
      i.texStorage2D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function Tt() {
    try {
      i.texStorage3D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function Ct() {
    try {
      i.texImage2D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function At() {
    try {
      i.texImage3D.apply(i, arguments);
    } catch (Z) {
      console.error("THREE.WebGLState:", Z);
    }
  }
  function Ht(Z) {
    O.equals(Z) === !1 && (i.scissor(Z.x, Z.y, Z.z, Z.w), O.copy(Z));
  }
  function se(Z) {
    I.equals(Z) === !1 && (i.viewport(Z.x, Z.y, Z.z, Z.w), I.copy(Z));
  }
  function ae(Z, Pt) {
    let Lt = u.get(Pt);
    Lt === void 0 && (Lt = /* @__PURE__ */ new WeakMap(), u.set(Pt, Lt));
    let Yt = Lt.get(Z);
    Yt === void 0 && (Yt = i.getUniformBlockIndex(Pt, Z.name), Lt.set(Z, Yt));
  }
  function ie(Z, Pt) {
    const Yt = u.get(Pt).get(Z);
    h.get(Pt) !== Yt && (i.uniformBlockBinding(Pt, Yt, Z.__bindingPointIndex), h.set(Pt, Yt));
  }
  function Dt() {
    i.disable(i.BLEND), i.disable(i.CULL_FACE), i.disable(i.DEPTH_TEST), i.disable(i.POLYGON_OFFSET_FILL), i.disable(i.SCISSOR_TEST), i.disable(i.STENCIL_TEST), i.disable(i.SAMPLE_ALPHA_TO_COVERAGE), i.blendEquation(i.FUNC_ADD), i.blendFunc(i.ONE, i.ZERO), i.blendFuncSeparate(i.ONE, i.ZERO, i.ONE, i.ZERO), i.blendColor(0, 0, 0, 0), i.colorMask(!0, !0, !0, !0), i.clearColor(0, 0, 0, 0), i.depthMask(!0), i.depthFunc(i.LESS), i.clearDepth(1), i.stencilMask(4294967295), i.stencilFunc(i.ALWAYS, 0, 4294967295), i.stencilOp(i.KEEP, i.KEEP, i.KEEP), i.clearStencil(0), i.cullFace(i.BACK), i.frontFace(i.CCW), i.polygonOffset(0, 0), i.activeTexture(i.TEXTURE0), i.bindFramebuffer(i.FRAMEBUFFER, null), n === !0 && (i.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), i.bindFramebuffer(i.READ_FRAMEBUFFER, null)), i.useProgram(null), i.lineWidth(1), i.scissor(0, 0, i.canvas.width, i.canvas.height), i.viewport(0, 0, i.canvas.width, i.canvas.height), f = {}, Mt = null, wt = {}, p = {}, g = /* @__PURE__ */ new WeakMap(), x = [], m = null, d = !1, w = null, y = null, v = null, L = null, T = null, b = null, U = null, M = new Gt(0, 0, 0), E = 0, V = !1, G = null, tt = null, F = null, $ = null, J = null, O.set(0, 0, i.canvas.width, i.canvas.height), I.set(0, 0, i.canvas.width, i.canvas.height), o.reset(), c.reset(), l.reset();
  }
  return {
    buffers: {
      color: o,
      depth: c,
      stencil: l
    },
    enable: A,
    disable: N,
    bindFramebuffer: q,
    drawBuffers: R,
    useProgram: st,
    setBlending: j,
    setMaterial: ut,
    setFlipSided: B,
    setCullFace: _,
    setLineWidth: S,
    setPolygonOffset: Y,
    setScissorTest: gt,
    activeTexture: _t,
    bindTexture: yt,
    unbindTexture: zt,
    compressedTexImage2D: Rt,
    compressedTexImage3D: Ft,
    texImage2D: Ct,
    texImage3D: At,
    updateUBOMapping: ae,
    uniformBlockBinding: ie,
    texStorage2D: k,
    texStorage3D: Tt,
    texSubImage2D: Vt,
    texSubImage3D: qt,
    compressedTexSubImage2D: bt,
    compressedTexSubImage3D: Qt,
    scissor: Ht,
    viewport: se,
    reset: Dt
  };
}
function Om(i, t, e, n, s, r, a) {
  const o = s.isWebGL2, c = t.has("WEBGL_multisampled_render_to_texture") ? t.get("WEBGL_multisampled_render_to_texture") : null, l = typeof navigator > "u" ? !1 : /OculusBrowser/g.test(navigator.userAgent), h = /* @__PURE__ */ new WeakMap();
  let u;
  const f = /* @__PURE__ */ new WeakMap();
  let p = !1;
  try {
    p = typeof OffscreenCanvas < "u" && new OffscreenCanvas(1, 1).getContext("2d") !== null;
  } catch {
  }
  function g(_, S) {
    return p ? (
      // eslint-disable-next-line compat/compat
      new OffscreenCanvas(_, S)
    ) : ir("canvas");
  }
  function x(_, S, Y, gt) {
    let _t = 1;
    if ((_.width > gt || _.height > gt) && (_t = gt / Math.max(_.width, _.height)), _t < 1 || S === !0)
      if (typeof HTMLImageElement < "u" && _ instanceof HTMLImageElement || typeof HTMLCanvasElement < "u" && _ instanceof HTMLCanvasElement || typeof ImageBitmap < "u" && _ instanceof ImageBitmap) {
        const yt = S ? mo : Math.floor, zt = yt(_t * _.width), Rt = yt(_t * _.height);
        u === void 0 && (u = g(zt, Rt));
        const Ft = Y ? g(zt, Rt) : u;
        return Ft.width = zt, Ft.height = Rt, Ft.getContext("2d").drawImage(_, 0, 0, zt, Rt), console.warn("THREE.WebGLRenderer: Texture has been resized from (" + _.width + "x" + _.height + ") to (" + zt + "x" + Rt + ")."), Ft;
      } else
        return "data" in _ && console.warn("THREE.WebGLRenderer: Image in DataTexture is too big (" + _.width + "x" + _.height + ")."), _;
    return _;
  }
  function m(_) {
    return Aa(_.width) && Aa(_.height);
  }
  function d(_) {
    return o ? !1 : _.wrapS !== hn || _.wrapT !== hn || _.minFilter !== We && _.minFilter !== en;
  }
  function w(_, S) {
    return _.generateMipmaps && S && _.minFilter !== We && _.minFilter !== en;
  }
  function y(_) {
    i.generateMipmap(_);
  }
  function v(_, S, Y, gt, _t = !1) {
    if (o === !1) return S;
    if (_ !== null) {
      if (i[_] !== void 0) return i[_];
      console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '" + _ + "'");
    }
    let yt = S;
    if (S === i.RED && (Y === i.FLOAT && (yt = i.R32F), Y === i.HALF_FLOAT && (yt = i.R16F), Y === i.UNSIGNED_BYTE && (yt = i.R8)), S === i.RED_INTEGER && (Y === i.UNSIGNED_BYTE && (yt = i.R8UI), Y === i.UNSIGNED_SHORT && (yt = i.R16UI), Y === i.UNSIGNED_INT && (yt = i.R32UI), Y === i.BYTE && (yt = i.R8I), Y === i.SHORT && (yt = i.R16I), Y === i.INT && (yt = i.R32I)), S === i.RG && (Y === i.FLOAT && (yt = i.RG32F), Y === i.HALF_FLOAT && (yt = i.RG16F), Y === i.UNSIGNED_BYTE && (yt = i.RG8)), S === i.RGBA) {
      const zt = _t ? Qs : de.getTransfer(gt);
      Y === i.FLOAT && (yt = i.RGBA32F), Y === i.HALF_FLOAT && (yt = i.RGBA16F), Y === i.UNSIGNED_BYTE && (yt = zt === ge ? i.SRGB8_ALPHA8 : i.RGBA8), Y === i.UNSIGNED_SHORT_4_4_4_4 && (yt = i.RGBA4), Y === i.UNSIGNED_SHORT_5_5_5_1 && (yt = i.RGB5_A1);
    }
    return (yt === i.R16F || yt === i.R32F || yt === i.RG16F || yt === i.RG32F || yt === i.RGBA16F || yt === i.RGBA32F) && t.get("EXT_color_buffer_float"), yt;
  }
  function L(_, S, Y) {
    return w(_, Y) === !0 || _.isFramebufferTexture && _.minFilter !== We && _.minFilter !== en ? Math.log2(Math.max(S.width, S.height)) + 1 : _.mipmaps !== void 0 && _.mipmaps.length > 0 ? _.mipmaps.length : _.isCompressedTexture && Array.isArray(_.image) ? S.mipmaps.length : 1;
  }
  function T(_) {
    return _ === We || _ === Qo || _ === _r ? i.NEAREST : i.LINEAR;
  }
  function b(_) {
    const S = _.target;
    S.removeEventListener("dispose", b), M(S), S.isVideoTexture && h.delete(S);
  }
  function U(_) {
    const S = _.target;
    S.removeEventListener("dispose", U), V(S);
  }
  function M(_) {
    const S = n.get(_);
    if (S.__webglInit === void 0) return;
    const Y = _.source, gt = f.get(Y);
    if (gt) {
      const _t = gt[S.__cacheKey];
      _t.usedTimes--, _t.usedTimes === 0 && E(_), Object.keys(gt).length === 0 && f.delete(Y);
    }
    n.remove(_);
  }
  function E(_) {
    const S = n.get(_);
    i.deleteTexture(S.__webglTexture);
    const Y = _.source, gt = f.get(Y);
    delete gt[S.__cacheKey], a.memory.textures--;
  }
  function V(_) {
    const S = _.texture, Y = n.get(_), gt = n.get(S);
    if (gt.__webglTexture !== void 0 && (i.deleteTexture(gt.__webglTexture), a.memory.textures--), _.depthTexture && _.depthTexture.dispose(), _.isWebGLCubeRenderTarget)
      for (let _t = 0; _t < 6; _t++) {
        if (Array.isArray(Y.__webglFramebuffer[_t]))
          for (let yt = 0; yt < Y.__webglFramebuffer[_t].length; yt++) i.deleteFramebuffer(Y.__webglFramebuffer[_t][yt]);
        else
          i.deleteFramebuffer(Y.__webglFramebuffer[_t]);
        Y.__webglDepthbuffer && i.deleteRenderbuffer(Y.__webglDepthbuffer[_t]);
      }
    else {
      if (Array.isArray(Y.__webglFramebuffer))
        for (let _t = 0; _t < Y.__webglFramebuffer.length; _t++) i.deleteFramebuffer(Y.__webglFramebuffer[_t]);
      else
        i.deleteFramebuffer(Y.__webglFramebuffer);
      if (Y.__webglDepthbuffer && i.deleteRenderbuffer(Y.__webglDepthbuffer), Y.__webglMultisampledFramebuffer && i.deleteFramebuffer(Y.__webglMultisampledFramebuffer), Y.__webglColorRenderbuffer)
        for (let _t = 0; _t < Y.__webglColorRenderbuffer.length; _t++)
          Y.__webglColorRenderbuffer[_t] && i.deleteRenderbuffer(Y.__webglColorRenderbuffer[_t]);
      Y.__webglDepthRenderbuffer && i.deleteRenderbuffer(Y.__webglDepthRenderbuffer);
    }
    if (_.isWebGLMultipleRenderTargets)
      for (let _t = 0, yt = S.length; _t < yt; _t++) {
        const zt = n.get(S[_t]);
        zt.__webglTexture && (i.deleteTexture(zt.__webglTexture), a.memory.textures--), n.remove(S[_t]);
      }
    n.remove(S), n.remove(_);
  }
  let G = 0;
  function tt() {
    G = 0;
  }
  function F() {
    const _ = G;
    return _ >= s.maxTextures && console.warn("THREE.WebGLTextures: Trying to use " + _ + " texture units while this GPU supports only " + s.maxTextures), G += 1, _;
  }
  function $(_) {
    const S = [];
    return S.push(_.wrapS), S.push(_.wrapT), S.push(_.wrapR || 0), S.push(_.magFilter), S.push(_.minFilter), S.push(_.anisotropy), S.push(_.internalFormat), S.push(_.format), S.push(_.type), S.push(_.generateMipmaps), S.push(_.premultiplyAlpha), S.push(_.flipY), S.push(_.unpackAlignment), S.push(_.colorSpace), S.join();
  }
  function J(_, S) {
    const Y = n.get(_);
    if (_.isVideoTexture && ut(_), _.isRenderTargetTexture === !1 && _.version > 0 && Y.__version !== _.version) {
      const gt = _.image;
      if (gt === null)
        console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");
      else if (gt.complete === !1)
        console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");
      else {
        O(Y, _, S);
        return;
      }
    }
    e.bindTexture(i.TEXTURE_2D, Y.__webglTexture, i.TEXTURE0 + S);
  }
  function nt(_, S) {
    const Y = n.get(_);
    if (_.version > 0 && Y.__version !== _.version) {
      O(Y, _, S);
      return;
    }
    e.bindTexture(i.TEXTURE_2D_ARRAY, Y.__webglTexture, i.TEXTURE0 + S);
  }
  function X(_, S) {
    const Y = n.get(_);
    if (_.version > 0 && Y.__version !== _.version) {
      O(Y, _, S);
      return;
    }
    e.bindTexture(i.TEXTURE_3D, Y.__webglTexture, i.TEXTURE0 + S);
  }
  function et(_, S) {
    const Y = n.get(_);
    if (_.version > 0 && Y.__version !== _.version) {
      I(Y, _, S);
      return;
    }
    e.bindTexture(i.TEXTURE_CUBE_MAP, Y.__webglTexture, i.TEXTURE0 + S);
  }
  const it = {
    [co]: i.REPEAT,
    [hn]: i.CLAMP_TO_EDGE,
    [ho]: i.MIRRORED_REPEAT
  }, Mt = {
    [We]: i.NEAREST,
    [Qo]: i.NEAREST_MIPMAP_NEAREST,
    [_r]: i.NEAREST_MIPMAP_LINEAR,
    [en]: i.LINEAR,
    [xh]: i.LINEAR_MIPMAP_NEAREST,
    [fs]: i.LINEAR_MIPMAP_LINEAR
  }, wt = {
    [Rh]: i.NEVER,
    [Uh]: i.ALWAYS,
    [Ch]: i.LESS,
    [Ql]: i.LEQUAL,
    [Ph]: i.EQUAL,
    [Dh]: i.GEQUAL,
    [Lh]: i.GREATER,
    [Ih]: i.NOTEQUAL
  };
  function dt(_, S, Y) {
    if (Y ? (i.texParameteri(_, i.TEXTURE_WRAP_S, it[S.wrapS]), i.texParameteri(_, i.TEXTURE_WRAP_T, it[S.wrapT]), (_ === i.TEXTURE_3D || _ === i.TEXTURE_2D_ARRAY) && i.texParameteri(_, i.TEXTURE_WRAP_R, it[S.wrapR]), i.texParameteri(_, i.TEXTURE_MAG_FILTER, Mt[S.magFilter]), i.texParameteri(_, i.TEXTURE_MIN_FILTER, Mt[S.minFilter])) : (i.texParameteri(_, i.TEXTURE_WRAP_S, i.CLAMP_TO_EDGE), i.texParameteri(_, i.TEXTURE_WRAP_T, i.CLAMP_TO_EDGE), (_ === i.TEXTURE_3D || _ === i.TEXTURE_2D_ARRAY) && i.texParameteri(_, i.TEXTURE_WRAP_R, i.CLAMP_TO_EDGE), (S.wrapS !== hn || S.wrapT !== hn) && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."), i.texParameteri(_, i.TEXTURE_MAG_FILTER, T(S.magFilter)), i.texParameteri(_, i.TEXTURE_MIN_FILTER, T(S.minFilter)), S.minFilter !== We && S.minFilter !== en && console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")), S.compareFunction && (i.texParameteri(_, i.TEXTURE_COMPARE_MODE, i.COMPARE_REF_TO_TEXTURE), i.texParameteri(_, i.TEXTURE_COMPARE_FUNC, wt[S.compareFunction])), t.has("EXT_texture_filter_anisotropic") === !0) {
      const gt = t.get("EXT_texture_filter_anisotropic");
      if (S.magFilter === We || S.minFilter !== _r && S.minFilter !== fs || S.type === Hn && t.has("OES_texture_float_linear") === !1 || o === !1 && S.type === ds && t.has("OES_texture_half_float_linear") === !1) return;
      (S.anisotropy > 1 || n.get(S).__currentAnisotropy) && (i.texParameterf(_, gt.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(S.anisotropy, s.getMaxAnisotropy())), n.get(S).__currentAnisotropy = S.anisotropy);
    }
  }
  function z(_, S) {
    let Y = !1;
    _.__webglInit === void 0 && (_.__webglInit = !0, S.addEventListener("dispose", b));
    const gt = S.source;
    let _t = f.get(gt);
    _t === void 0 && (_t = {}, f.set(gt, _t));
    const yt = $(S);
    if (yt !== _.__cacheKey) {
      _t[yt] === void 0 && (_t[yt] = {
        texture: i.createTexture(),
        usedTimes: 0
      }, a.memory.textures++, Y = !0), _t[yt].usedTimes++;
      const zt = _t[_.__cacheKey];
      zt !== void 0 && (_t[_.__cacheKey].usedTimes--, zt.usedTimes === 0 && E(S)), _.__cacheKey = yt, _.__webglTexture = _t[yt].texture;
    }
    return Y;
  }
  function O(_, S, Y) {
    let gt = i.TEXTURE_2D;
    (S.isDataArrayTexture || S.isCompressedArrayTexture) && (gt = i.TEXTURE_2D_ARRAY), S.isData3DTexture && (gt = i.TEXTURE_3D);
    const _t = z(_, S), yt = S.source;
    e.bindTexture(gt, _.__webglTexture, i.TEXTURE0 + Y);
    const zt = n.get(yt);
    if (yt.version !== zt.__version || _t === !0) {
      e.activeTexture(i.TEXTURE0 + Y);
      const Rt = de.getPrimaries(de.workingColorSpace), Ft = S.colorSpace === sn ? null : de.getPrimaries(S.colorSpace), Vt = S.colorSpace === sn || Rt === Ft ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, S.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, S.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Vt);
      const qt = d(S) && m(S.image) === !1;
      let bt = x(S.image, qt, !1, s.maxTextureSize);
      bt = B(S, bt);
      const Qt = m(bt) || o, k = r.convert(S.format, S.colorSpace);
      let Tt = r.convert(S.type), Ct = v(S.internalFormat, k, Tt, S.colorSpace, S.isVideoTexture);
      dt(gt, S, Qt);
      let At;
      const Ht = S.mipmaps, se = o && S.isVideoTexture !== !0 && Ct !== Zl, ae = zt.__version === void 0 || _t === !0, ie = L(S, bt, Qt);
      if (S.isDepthTexture)
        Ct = i.DEPTH_COMPONENT, o ? S.type === Hn ? Ct = i.DEPTH_COMPONENT32F : S.type === Gn ? Ct = i.DEPTH_COMPONENT24 : S.type === li ? Ct = i.DEPTH24_STENCIL8 : Ct = i.DEPTH_COMPONENT16 : S.type === Hn && console.error("WebGLRenderer: Floating point depth texture requires WebGL2."), S.format === ci && Ct === i.DEPTH_COMPONENT && S.type !== Ro && S.type !== Gn && (console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."), S.type = Gn, Tt = r.convert(S.type)), S.format === Xi && Ct === i.DEPTH_COMPONENT && (Ct = i.DEPTH_STENCIL, S.type !== li && (console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."), S.type = li, Tt = r.convert(S.type))), ae && (se ? e.texStorage2D(i.TEXTURE_2D, 1, Ct, bt.width, bt.height) : e.texImage2D(i.TEXTURE_2D, 0, Ct, bt.width, bt.height, 0, k, Tt, null));
      else if (S.isDataTexture)
        if (Ht.length > 0 && Qt) {
          se && ae && e.texStorage2D(i.TEXTURE_2D, ie, Ct, Ht[0].width, Ht[0].height);
          for (let Dt = 0, Z = Ht.length; Dt < Z; Dt++)
            At = Ht[Dt], se ? e.texSubImage2D(i.TEXTURE_2D, Dt, 0, 0, At.width, At.height, k, Tt, At.data) : e.texImage2D(i.TEXTURE_2D, Dt, Ct, At.width, At.height, 0, k, Tt, At.data);
          S.generateMipmaps = !1;
        } else
          se ? (ae && e.texStorage2D(i.TEXTURE_2D, ie, Ct, bt.width, bt.height), e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, bt.width, bt.height, k, Tt, bt.data)) : e.texImage2D(i.TEXTURE_2D, 0, Ct, bt.width, bt.height, 0, k, Tt, bt.data);
      else if (S.isCompressedTexture)
        if (S.isCompressedArrayTexture) {
          se && ae && e.texStorage3D(i.TEXTURE_2D_ARRAY, ie, Ct, Ht[0].width, Ht[0].height, bt.depth);
          for (let Dt = 0, Z = Ht.length; Dt < Z; Dt++)
            At = Ht[Dt], S.format !== un ? k !== null ? se ? e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY, Dt, 0, 0, 0, At.width, At.height, bt.depth, k, At.data, 0, 0) : e.compressedTexImage3D(i.TEXTURE_2D_ARRAY, Dt, Ct, At.width, At.height, bt.depth, 0, At.data, 0, 0) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : se ? e.texSubImage3D(i.TEXTURE_2D_ARRAY, Dt, 0, 0, 0, At.width, At.height, bt.depth, k, Tt, At.data) : e.texImage3D(i.TEXTURE_2D_ARRAY, Dt, Ct, At.width, At.height, bt.depth, 0, k, Tt, At.data);
        } else {
          se && ae && e.texStorage2D(i.TEXTURE_2D, ie, Ct, Ht[0].width, Ht[0].height);
          for (let Dt = 0, Z = Ht.length; Dt < Z; Dt++)
            At = Ht[Dt], S.format !== un ? k !== null ? se ? e.compressedTexSubImage2D(i.TEXTURE_2D, Dt, 0, 0, At.width, At.height, k, At.data) : e.compressedTexImage2D(i.TEXTURE_2D, Dt, Ct, At.width, At.height, 0, At.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()") : se ? e.texSubImage2D(i.TEXTURE_2D, Dt, 0, 0, At.width, At.height, k, Tt, At.data) : e.texImage2D(i.TEXTURE_2D, Dt, Ct, At.width, At.height, 0, k, Tt, At.data);
        }
      else if (S.isDataArrayTexture)
        se ? (ae && e.texStorage3D(i.TEXTURE_2D_ARRAY, ie, Ct, bt.width, bt.height, bt.depth), e.texSubImage3D(i.TEXTURE_2D_ARRAY, 0, 0, 0, 0, bt.width, bt.height, bt.depth, k, Tt, bt.data)) : e.texImage3D(i.TEXTURE_2D_ARRAY, 0, Ct, bt.width, bt.height, bt.depth, 0, k, Tt, bt.data);
      else if (S.isData3DTexture)
        se ? (ae && e.texStorage3D(i.TEXTURE_3D, ie, Ct, bt.width, bt.height, bt.depth), e.texSubImage3D(i.TEXTURE_3D, 0, 0, 0, 0, bt.width, bt.height, bt.depth, k, Tt, bt.data)) : e.texImage3D(i.TEXTURE_3D, 0, Ct, bt.width, bt.height, bt.depth, 0, k, Tt, bt.data);
      else if (S.isFramebufferTexture) {
        if (ae)
          if (se)
            e.texStorage2D(i.TEXTURE_2D, ie, Ct, bt.width, bt.height);
          else {
            let Dt = bt.width, Z = bt.height;
            for (let Pt = 0; Pt < ie; Pt++)
              e.texImage2D(i.TEXTURE_2D, Pt, Ct, Dt, Z, 0, k, Tt, null), Dt >>= 1, Z >>= 1;
          }
      } else if (Ht.length > 0 && Qt) {
        se && ae && e.texStorage2D(i.TEXTURE_2D, ie, Ct, Ht[0].width, Ht[0].height);
        for (let Dt = 0, Z = Ht.length; Dt < Z; Dt++)
          At = Ht[Dt], se ? e.texSubImage2D(i.TEXTURE_2D, Dt, 0, 0, k, Tt, At) : e.texImage2D(i.TEXTURE_2D, Dt, Ct, k, Tt, At);
        S.generateMipmaps = !1;
      } else
        se ? (ae && e.texStorage2D(i.TEXTURE_2D, ie, Ct, bt.width, bt.height), e.texSubImage2D(i.TEXTURE_2D, 0, 0, 0, k, Tt, bt)) : e.texImage2D(i.TEXTURE_2D, 0, Ct, k, Tt, bt);
      w(S, Qt) && y(gt), zt.__version = yt.version, S.onUpdate && S.onUpdate(S);
    }
    _.__version = S.version;
  }
  function I(_, S, Y) {
    if (S.image.length !== 6) return;
    const gt = z(_, S), _t = S.source;
    e.bindTexture(i.TEXTURE_CUBE_MAP, _.__webglTexture, i.TEXTURE0 + Y);
    const yt = n.get(_t);
    if (_t.version !== yt.__version || gt === !0) {
      e.activeTexture(i.TEXTURE0 + Y);
      const zt = de.getPrimaries(de.workingColorSpace), Rt = S.colorSpace === sn ? null : de.getPrimaries(S.colorSpace), Ft = S.colorSpace === sn || zt === Rt ? i.NONE : i.BROWSER_DEFAULT_WEBGL;
      i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL, S.flipY), i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL, S.premultiplyAlpha), i.pixelStorei(i.UNPACK_ALIGNMENT, S.unpackAlignment), i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL, Ft);
      const Vt = S.isCompressedTexture || S.image[0].isCompressedTexture, qt = S.image[0] && S.image[0].isDataTexture, bt = [];
      for (let Dt = 0; Dt < 6; Dt++)
        !Vt && !qt ? bt[Dt] = x(S.image[Dt], !1, !0, s.maxCubemapSize) : bt[Dt] = qt ? S.image[Dt].image : S.image[Dt], bt[Dt] = B(S, bt[Dt]);
      const Qt = bt[0], k = m(Qt) || o, Tt = r.convert(S.format, S.colorSpace), Ct = r.convert(S.type), At = v(S.internalFormat, Tt, Ct, S.colorSpace), Ht = o && S.isVideoTexture !== !0, se = yt.__version === void 0 || gt === !0;
      let ae = L(S, Qt, k);
      dt(i.TEXTURE_CUBE_MAP, S, k);
      let ie;
      if (Vt) {
        Ht && se && e.texStorage2D(i.TEXTURE_CUBE_MAP, ae, At, Qt.width, Qt.height);
        for (let Dt = 0; Dt < 6; Dt++) {
          ie = bt[Dt].mipmaps;
          for (let Z = 0; Z < ie.length; Z++) {
            const Pt = ie[Z];
            S.format !== un ? Tt !== null ? Ht ? e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z, 0, 0, Pt.width, Pt.height, Tt, Pt.data) : e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z, At, Pt.width, Pt.height, 0, Pt.data) : console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()") : Ht ? e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z, 0, 0, Pt.width, Pt.height, Tt, Ct, Pt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z, At, Pt.width, Pt.height, 0, Tt, Ct, Pt.data);
          }
        }
      } else {
        ie = S.mipmaps, Ht && se && (ie.length > 0 && ae++, e.texStorage2D(i.TEXTURE_CUBE_MAP, ae, At, bt[0].width, bt[0].height));
        for (let Dt = 0; Dt < 6; Dt++)
          if (qt) {
            Ht ? e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, 0, 0, 0, bt[Dt].width, bt[Dt].height, Tt, Ct, bt[Dt].data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, 0, At, bt[Dt].width, bt[Dt].height, 0, Tt, Ct, bt[Dt].data);
            for (let Z = 0; Z < ie.length; Z++) {
              const Lt = ie[Z].image[Dt].image;
              Ht ? e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z + 1, 0, 0, Lt.width, Lt.height, Tt, Ct, Lt.data) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z + 1, At, Lt.width, Lt.height, 0, Tt, Ct, Lt.data);
            }
          } else {
            Ht ? e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, 0, 0, 0, Tt, Ct, bt[Dt]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, 0, At, Tt, Ct, bt[Dt]);
            for (let Z = 0; Z < ie.length; Z++) {
              const Pt = ie[Z];
              Ht ? e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z + 1, 0, 0, Tt, Ct, Pt.image[Dt]) : e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X + Dt, Z + 1, At, Tt, Ct, Pt.image[Dt]);
            }
          }
      }
      w(S, k) && y(i.TEXTURE_CUBE_MAP), yt.__version = _t.version, S.onUpdate && S.onUpdate(S);
    }
    _.__version = S.version;
  }
  function C(_, S, Y, gt, _t, yt) {
    const zt = r.convert(Y.format, Y.colorSpace), Rt = r.convert(Y.type), Ft = v(Y.internalFormat, zt, Rt, Y.colorSpace);
    if (!n.get(S).__hasExternalTextures) {
      const qt = Math.max(1, S.width >> yt), bt = Math.max(1, S.height >> yt);
      _t === i.TEXTURE_3D || _t === i.TEXTURE_2D_ARRAY ? e.texImage3D(_t, yt, Ft, qt, bt, S.depth, 0, zt, Rt, null) : e.texImage2D(_t, yt, Ft, qt, bt, 0, zt, Rt, null);
    }
    e.bindFramebuffer(i.FRAMEBUFFER, _), j(S) ? c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, gt, _t, n.get(Y).__webglTexture, 0, K(S)) : (_t === i.TEXTURE_2D || _t >= i.TEXTURE_CUBE_MAP_POSITIVE_X && _t <= i.TEXTURE_CUBE_MAP_NEGATIVE_Z) && i.framebufferTexture2D(i.FRAMEBUFFER, gt, _t, n.get(Y).__webglTexture, yt), e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function rt(_, S, Y) {
    if (i.bindRenderbuffer(i.RENDERBUFFER, _), S.depthBuffer && !S.stencilBuffer) {
      let gt = o === !0 ? i.DEPTH_COMPONENT24 : i.DEPTH_COMPONENT16;
      if (Y || j(S)) {
        const _t = S.depthTexture;
        _t && _t.isDepthTexture && (_t.type === Hn ? gt = i.DEPTH_COMPONENT32F : _t.type === Gn && (gt = i.DEPTH_COMPONENT24));
        const yt = K(S);
        j(S) ? c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, yt, gt, S.width, S.height) : i.renderbufferStorageMultisample(i.RENDERBUFFER, yt, gt, S.width, S.height);
      } else
        i.renderbufferStorage(i.RENDERBUFFER, gt, S.width, S.height);
      i.framebufferRenderbuffer(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.RENDERBUFFER, _);
    } else if (S.depthBuffer && S.stencilBuffer) {
      const gt = K(S);
      Y && j(S) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, gt, i.DEPTH24_STENCIL8, S.width, S.height) : j(S) ? c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, gt, i.DEPTH24_STENCIL8, S.width, S.height) : i.renderbufferStorage(i.RENDERBUFFER, i.DEPTH_STENCIL, S.width, S.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.RENDERBUFFER, _);
    } else {
      const gt = S.isWebGLMultipleRenderTargets === !0 ? S.texture : [S.texture];
      for (let _t = 0; _t < gt.length; _t++) {
        const yt = gt[_t], zt = r.convert(yt.format, yt.colorSpace), Rt = r.convert(yt.type), Ft = v(yt.internalFormat, zt, Rt, yt.colorSpace), Vt = K(S);
        Y && j(S) === !1 ? i.renderbufferStorageMultisample(i.RENDERBUFFER, Vt, Ft, S.width, S.height) : j(S) ? c.renderbufferStorageMultisampleEXT(i.RENDERBUFFER, Vt, Ft, S.width, S.height) : i.renderbufferStorage(i.RENDERBUFFER, Ft, S.width, S.height);
      }
    }
    i.bindRenderbuffer(i.RENDERBUFFER, null);
  }
  function A(_, S) {
    if (S && S.isWebGLCubeRenderTarget) throw new Error("Depth Texture with cube render targets is not supported");
    if (e.bindFramebuffer(i.FRAMEBUFFER, _), !(S.depthTexture && S.depthTexture.isDepthTexture))
      throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");
    (!n.get(S.depthTexture).__webglTexture || S.depthTexture.image.width !== S.width || S.depthTexture.image.height !== S.height) && (S.depthTexture.image.width = S.width, S.depthTexture.image.height = S.height, S.depthTexture.needsUpdate = !0), J(S.depthTexture, 0);
    const gt = n.get(S.depthTexture).__webglTexture, _t = K(S);
    if (S.depthTexture.format === ci)
      j(S) ? c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, gt, 0, _t) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_ATTACHMENT, i.TEXTURE_2D, gt, 0);
    else if (S.depthTexture.format === Xi)
      j(S) ? c.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, gt, 0, _t) : i.framebufferTexture2D(i.FRAMEBUFFER, i.DEPTH_STENCIL_ATTACHMENT, i.TEXTURE_2D, gt, 0);
    else
      throw new Error("Unknown depthTexture format");
  }
  function N(_) {
    const S = n.get(_), Y = _.isWebGLCubeRenderTarget === !0;
    if (_.depthTexture && !S.__autoAllocateDepthBuffer) {
      if (Y) throw new Error("target.depthTexture not supported in Cube render targets");
      A(S.__webglFramebuffer, _);
    } else if (Y) {
      S.__webglDepthbuffer = [];
      for (let gt = 0; gt < 6; gt++)
        e.bindFramebuffer(i.FRAMEBUFFER, S.__webglFramebuffer[gt]), S.__webglDepthbuffer[gt] = i.createRenderbuffer(), rt(S.__webglDepthbuffer[gt], _, !1);
    } else
      e.bindFramebuffer(i.FRAMEBUFFER, S.__webglFramebuffer), S.__webglDepthbuffer = i.createRenderbuffer(), rt(S.__webglDepthbuffer, _, !1);
    e.bindFramebuffer(i.FRAMEBUFFER, null);
  }
  function q(_, S, Y) {
    const gt = n.get(_);
    S !== void 0 && C(gt.__webglFramebuffer, _, _.texture, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, 0), Y !== void 0 && N(_);
  }
  function R(_) {
    const S = _.texture, Y = n.get(_), gt = n.get(S);
    _.addEventListener("dispose", U), _.isWebGLMultipleRenderTargets !== !0 && (gt.__webglTexture === void 0 && (gt.__webglTexture = i.createTexture()), gt.__version = S.version, a.memory.textures++);
    const _t = _.isWebGLCubeRenderTarget === !0, yt = _.isWebGLMultipleRenderTargets === !0, zt = m(_) || o;
    if (_t) {
      Y.__webglFramebuffer = [];
      for (let Rt = 0; Rt < 6; Rt++)
        if (o && S.mipmaps && S.mipmaps.length > 0) {
          Y.__webglFramebuffer[Rt] = [];
          for (let Ft = 0; Ft < S.mipmaps.length; Ft++)
            Y.__webglFramebuffer[Rt][Ft] = i.createFramebuffer();
        } else
          Y.__webglFramebuffer[Rt] = i.createFramebuffer();
    } else {
      if (o && S.mipmaps && S.mipmaps.length > 0) {
        Y.__webglFramebuffer = [];
        for (let Rt = 0; Rt < S.mipmaps.length; Rt++)
          Y.__webglFramebuffer[Rt] = i.createFramebuffer();
      } else
        Y.__webglFramebuffer = i.createFramebuffer();
      if (yt)
        if (s.drawBuffers) {
          const Rt = _.texture;
          for (let Ft = 0, Vt = Rt.length; Ft < Vt; Ft++) {
            const qt = n.get(Rt[Ft]);
            qt.__webglTexture === void 0 && (qt.__webglTexture = i.createTexture(), a.memory.textures++);
          }
        } else
          console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");
      if (o && _.samples > 0 && j(_) === !1) {
        const Rt = yt ? S : [S];
        Y.__webglMultisampledFramebuffer = i.createFramebuffer(), Y.__webglColorRenderbuffer = [], e.bindFramebuffer(i.FRAMEBUFFER, Y.__webglMultisampledFramebuffer);
        for (let Ft = 0; Ft < Rt.length; Ft++) {
          const Vt = Rt[Ft];
          Y.__webglColorRenderbuffer[Ft] = i.createRenderbuffer(), i.bindRenderbuffer(i.RENDERBUFFER, Y.__webglColorRenderbuffer[Ft]);
          const qt = r.convert(Vt.format, Vt.colorSpace), bt = r.convert(Vt.type), Qt = v(Vt.internalFormat, qt, bt, Vt.colorSpace, _.isXRRenderTarget === !0), k = K(_);
          i.renderbufferStorageMultisample(i.RENDERBUFFER, k, Qt, _.width, _.height), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Ft, i.RENDERBUFFER, Y.__webglColorRenderbuffer[Ft]);
        }
        i.bindRenderbuffer(i.RENDERBUFFER, null), _.depthBuffer && (Y.__webglDepthRenderbuffer = i.createRenderbuffer(), rt(Y.__webglDepthRenderbuffer, _, !0)), e.bindFramebuffer(i.FRAMEBUFFER, null);
      }
    }
    if (_t) {
      e.bindTexture(i.TEXTURE_CUBE_MAP, gt.__webglTexture), dt(i.TEXTURE_CUBE_MAP, S, zt);
      for (let Rt = 0; Rt < 6; Rt++)
        if (o && S.mipmaps && S.mipmaps.length > 0)
          for (let Ft = 0; Ft < S.mipmaps.length; Ft++)
            C(Y.__webglFramebuffer[Rt][Ft], _, S, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + Rt, Ft);
        else
          C(Y.__webglFramebuffer[Rt], _, S, i.COLOR_ATTACHMENT0, i.TEXTURE_CUBE_MAP_POSITIVE_X + Rt, 0);
      w(S, zt) && y(i.TEXTURE_CUBE_MAP), e.unbindTexture();
    } else if (yt) {
      const Rt = _.texture;
      for (let Ft = 0, Vt = Rt.length; Ft < Vt; Ft++) {
        const qt = Rt[Ft], bt = n.get(qt);
        e.bindTexture(i.TEXTURE_2D, bt.__webglTexture), dt(i.TEXTURE_2D, qt, zt), C(Y.__webglFramebuffer, _, qt, i.COLOR_ATTACHMENT0 + Ft, i.TEXTURE_2D, 0), w(qt, zt) && y(i.TEXTURE_2D);
      }
      e.unbindTexture();
    } else {
      let Rt = i.TEXTURE_2D;
      if ((_.isWebGL3DRenderTarget || _.isWebGLArrayRenderTarget) && (o ? Rt = _.isWebGL3DRenderTarget ? i.TEXTURE_3D : i.TEXTURE_2D_ARRAY : console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")), e.bindTexture(Rt, gt.__webglTexture), dt(Rt, S, zt), o && S.mipmaps && S.mipmaps.length > 0)
        for (let Ft = 0; Ft < S.mipmaps.length; Ft++)
          C(Y.__webglFramebuffer[Ft], _, S, i.COLOR_ATTACHMENT0, Rt, Ft);
      else
        C(Y.__webglFramebuffer, _, S, i.COLOR_ATTACHMENT0, Rt, 0);
      w(S, zt) && y(Rt), e.unbindTexture();
    }
    _.depthBuffer && N(_);
  }
  function st(_) {
    const S = m(_) || o, Y = _.isWebGLMultipleRenderTargets === !0 ? _.texture : [_.texture];
    for (let gt = 0, _t = Y.length; gt < _t; gt++) {
      const yt = Y[gt];
      if (w(yt, S)) {
        const zt = _.isWebGLCubeRenderTarget ? i.TEXTURE_CUBE_MAP : i.TEXTURE_2D, Rt = n.get(yt).__webglTexture;
        e.bindTexture(zt, Rt), y(zt), e.unbindTexture();
      }
    }
  }
  function H(_) {
    if (o && _.samples > 0 && j(_) === !1) {
      const S = _.isWebGLMultipleRenderTargets ? _.texture : [_.texture], Y = _.width, gt = _.height;
      let _t = i.COLOR_BUFFER_BIT;
      const yt = [], zt = _.stencilBuffer ? i.DEPTH_STENCIL_ATTACHMENT : i.DEPTH_ATTACHMENT, Rt = n.get(_), Ft = _.isWebGLMultipleRenderTargets === !0;
      if (Ft)
        for (let Vt = 0; Vt < S.length; Vt++)
          e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Vt, i.RENDERBUFFER, null), e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Vt, i.TEXTURE_2D, null, 0);
      e.bindFramebuffer(i.READ_FRAMEBUFFER, Rt.__webglMultisampledFramebuffer), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Rt.__webglFramebuffer);
      for (let Vt = 0; Vt < S.length; Vt++) {
        yt.push(i.COLOR_ATTACHMENT0 + Vt), _.depthBuffer && yt.push(zt);
        const qt = Rt.__ignoreDepthValues !== void 0 ? Rt.__ignoreDepthValues : !1;
        if (qt === !1 && (_.depthBuffer && (_t |= i.DEPTH_BUFFER_BIT), _.stencilBuffer && (_t |= i.STENCIL_BUFFER_BIT)), Ft && i.framebufferRenderbuffer(i.READ_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.RENDERBUFFER, Rt.__webglColorRenderbuffer[Vt]), qt === !0 && (i.invalidateFramebuffer(i.READ_FRAMEBUFFER, [zt]), i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER, [zt])), Ft) {
          const bt = n.get(S[Vt]).__webglTexture;
          i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0, i.TEXTURE_2D, bt, 0);
        }
        i.blitFramebuffer(0, 0, Y, gt, 0, 0, Y, gt, _t, i.NEAREST), l && i.invalidateFramebuffer(i.READ_FRAMEBUFFER, yt);
      }
      if (e.bindFramebuffer(i.READ_FRAMEBUFFER, null), e.bindFramebuffer(i.DRAW_FRAMEBUFFER, null), Ft)
        for (let Vt = 0; Vt < S.length; Vt++) {
          e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglMultisampledFramebuffer), i.framebufferRenderbuffer(i.FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Vt, i.RENDERBUFFER, Rt.__webglColorRenderbuffer[Vt]);
          const qt = n.get(S[Vt]).__webglTexture;
          e.bindFramebuffer(i.FRAMEBUFFER, Rt.__webglFramebuffer), i.framebufferTexture2D(i.DRAW_FRAMEBUFFER, i.COLOR_ATTACHMENT0 + Vt, i.TEXTURE_2D, qt, 0);
        }
      e.bindFramebuffer(i.DRAW_FRAMEBUFFER, Rt.__webglMultisampledFramebuffer);
    }
  }
  function K(_) {
    return Math.min(s.maxSamples, _.samples);
  }
  function j(_) {
    const S = n.get(_);
    return o && _.samples > 0 && t.has("WEBGL_multisampled_render_to_texture") === !0 && S.__useRenderToTexture !== !1;
  }
  function ut(_) {
    const S = a.render.frame;
    h.get(_) !== S && (h.set(_, S), _.update());
  }
  function B(_, S) {
    const Y = _.colorSpace, gt = _.format, _t = _.type;
    return _.isCompressedTexture === !0 || _.isVideoTexture === !0 || _.format === fo || Y !== Ln && Y !== sn && (de.getTransfer(Y) === ge ? o === !1 ? t.has("EXT_sRGB") === !0 && gt === un ? (_.format = fo, _.minFilter = en, _.generateMipmaps = !1) : S = ec.sRGBToLinear(S) : (gt !== un || _t !== qn) && console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.") : console.error("THREE.WebGLTextures: Unsupported texture color space:", Y)), S;
  }
  this.allocateTextureUnit = F, this.resetTextureUnits = tt, this.setTexture2D = J, this.setTexture2DArray = nt, this.setTexture3D = X, this.setTextureCube = et, this.rebindTextures = q, this.setupRenderTarget = R, this.updateRenderTargetMipmap = st, this.updateMultisampleRenderTarget = H, this.setupDepthRenderbuffer = N, this.setupFrameBufferTexture = C, this.useMultisampledRTT = j;
}
function Fm(i, t, e) {
  const n = e.isWebGL2;
  function s(r, a = sn) {
    let o;
    const c = de.getTransfer(a);
    if (r === qn) return i.UNSIGNED_BYTE;
    if (r === Xl) return i.UNSIGNED_SHORT_4_4_4_4;
    if (r === ql) return i.UNSIGNED_SHORT_5_5_5_1;
    if (r === _h) return i.BYTE;
    if (r === vh) return i.SHORT;
    if (r === Ro) return i.UNSIGNED_SHORT;
    if (r === Wl) return i.INT;
    if (r === Gn) return i.UNSIGNED_INT;
    if (r === Hn) return i.FLOAT;
    if (r === ds)
      return n ? i.HALF_FLOAT : (o = t.get("OES_texture_half_float"), o !== null ? o.HALF_FLOAT_OES : null);
    if (r === yh) return i.ALPHA;
    if (r === un) return i.RGBA;
    if (r === Mh) return i.LUMINANCE;
    if (r === Sh) return i.LUMINANCE_ALPHA;
    if (r === ci) return i.DEPTH_COMPONENT;
    if (r === Xi) return i.DEPTH_STENCIL;
    if (r === fo)
      return o = t.get("EXT_sRGB"), o !== null ? o.SRGB_ALPHA_EXT : null;
    if (r === bh) return i.RED;
    if (r === Yl) return i.RED_INTEGER;
    if (r === Eh) return i.RG;
    if (r === jl) return i.RG_INTEGER;
    if (r === $l) return i.RGBA_INTEGER;
    if (r === vr || r === yr || r === Mr || r === Sr)
      if (c === ge)
        if (o = t.get("WEBGL_compressed_texture_s3tc_srgb"), o !== null) {
          if (r === vr) return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;
          if (r === yr) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;
          if (r === Mr) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;
          if (r === Sr) return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT;
        } else
          return null;
      else if (o = t.get("WEBGL_compressed_texture_s3tc"), o !== null) {
        if (r === vr) return o.COMPRESSED_RGB_S3TC_DXT1_EXT;
        if (r === yr) return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;
        if (r === Mr) return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;
        if (r === Sr) return o.COMPRESSED_RGBA_S3TC_DXT5_EXT;
      } else
        return null;
    if (r === ta || r === ea || r === na || r === ia)
      if (o = t.get("WEBGL_compressed_texture_pvrtc"), o !== null) {
        if (r === ta) return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;
        if (r === ea) return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;
        if (r === na) return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;
        if (r === ia) return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG;
      } else
        return null;
    if (r === Zl)
      return o = t.get("WEBGL_compressed_texture_etc1"), o !== null ? o.COMPRESSED_RGB_ETC1_WEBGL : null;
    if (r === sa || r === ra)
      if (o = t.get("WEBGL_compressed_texture_etc"), o !== null) {
        if (r === sa) return c === ge ? o.COMPRESSED_SRGB8_ETC2 : o.COMPRESSED_RGB8_ETC2;
        if (r === ra) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC : o.COMPRESSED_RGBA8_ETC2_EAC;
      } else
        return null;
    if (r === oa || r === aa || r === la || r === ca || r === ha || r === ua || r === fa || r === da || r === pa || r === ma || r === ga || r === xa || r === _a || r === va)
      if (o = t.get("WEBGL_compressed_texture_astc"), o !== null) {
        if (r === oa) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR : o.COMPRESSED_RGBA_ASTC_4x4_KHR;
        if (r === aa) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR : o.COMPRESSED_RGBA_ASTC_5x4_KHR;
        if (r === la) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR : o.COMPRESSED_RGBA_ASTC_5x5_KHR;
        if (r === ca) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR : o.COMPRESSED_RGBA_ASTC_6x5_KHR;
        if (r === ha) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR : o.COMPRESSED_RGBA_ASTC_6x6_KHR;
        if (r === ua) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR : o.COMPRESSED_RGBA_ASTC_8x5_KHR;
        if (r === fa) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR : o.COMPRESSED_RGBA_ASTC_8x6_KHR;
        if (r === da) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR : o.COMPRESSED_RGBA_ASTC_8x8_KHR;
        if (r === pa) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR : o.COMPRESSED_RGBA_ASTC_10x5_KHR;
        if (r === ma) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR : o.COMPRESSED_RGBA_ASTC_10x6_KHR;
        if (r === ga) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR : o.COMPRESSED_RGBA_ASTC_10x8_KHR;
        if (r === xa) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR : o.COMPRESSED_RGBA_ASTC_10x10_KHR;
        if (r === _a) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR : o.COMPRESSED_RGBA_ASTC_12x10_KHR;
        if (r === va) return c === ge ? o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR : o.COMPRESSED_RGBA_ASTC_12x12_KHR;
      } else
        return null;
    if (r === br || r === ya || r === Ma)
      if (o = t.get("EXT_texture_compression_bptc"), o !== null) {
        if (r === br) return c === ge ? o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT : o.COMPRESSED_RGBA_BPTC_UNORM_EXT;
        if (r === ya) return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;
        if (r === Ma) return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT;
      } else
        return null;
    if (r === wh || r === Sa || r === ba || r === Ea)
      if (o = t.get("EXT_texture_compression_rgtc"), o !== null) {
        if (r === br) return o.COMPRESSED_RED_RGTC1_EXT;
        if (r === Sa) return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;
        if (r === ba) return o.COMPRESSED_RED_GREEN_RGTC2_EXT;
        if (r === Ea) return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT;
      } else
        return null;
    return r === li ? n ? i.UNSIGNED_INT_24_8 : (o = t.get("WEBGL_depth_texture"), o !== null ? o.UNSIGNED_INT_24_8_WEBGL : null) : i[r] !== void 0 ? i[r] : null;
  }
  return { convert: s };
}
class zm extends nn {
  constructor(t = []) {
    super(), this.isArrayCamera = !0, this.cameras = t;
  }
}
class Vn extends Ne {
  constructor() {
    super(), this.isGroup = !0, this.type = "Group";
  }
}
const Bm = { type: "move" };
class Yr {
  constructor() {
    this._targetRay = null, this._grip = null, this._hand = null;
  }
  getHandSpace() {
    return this._hand === null && (this._hand = new Vn(), this._hand.matrixAutoUpdate = !1, this._hand.visible = !1, this._hand.joints = {}, this._hand.inputState = { pinching: !1 }), this._hand;
  }
  getTargetRaySpace() {
    return this._targetRay === null && (this._targetRay = new Vn(), this._targetRay.matrixAutoUpdate = !1, this._targetRay.visible = !1, this._targetRay.hasLinearVelocity = !1, this._targetRay.linearVelocity = new D(), this._targetRay.hasAngularVelocity = !1, this._targetRay.angularVelocity = new D()), this._targetRay;
  }
  getGripSpace() {
    return this._grip === null && (this._grip = new Vn(), this._grip.matrixAutoUpdate = !1, this._grip.visible = !1, this._grip.hasLinearVelocity = !1, this._grip.linearVelocity = new D(), this._grip.hasAngularVelocity = !1, this._grip.angularVelocity = new D()), this._grip;
  }
  dispatchEvent(t) {
    return this._targetRay !== null && this._targetRay.dispatchEvent(t), this._grip !== null && this._grip.dispatchEvent(t), this._hand !== null && this._hand.dispatchEvent(t), this;
  }
  connect(t) {
    if (t && t.hand) {
      const e = this._hand;
      if (e)
        for (const n of t.hand.values())
          this._getHandJoint(e, n);
    }
    return this.dispatchEvent({ type: "connected", data: t }), this;
  }
  disconnect(t) {
    return this.dispatchEvent({ type: "disconnected", data: t }), this._targetRay !== null && (this._targetRay.visible = !1), this._grip !== null && (this._grip.visible = !1), this._hand !== null && (this._hand.visible = !1), this;
  }
  update(t, e, n) {
    let s = null, r = null, a = null;
    const o = this._targetRay, c = this._grip, l = this._hand;
    if (t && e.session.visibilityState !== "visible-blurred") {
      if (l && t.hand) {
        a = !0;
        for (const x of t.hand.values()) {
          const m = e.getJointPose(x, n), d = this._getHandJoint(l, x);
          m !== null && (d.matrix.fromArray(m.transform.matrix), d.matrix.decompose(d.position, d.rotation, d.scale), d.matrixWorldNeedsUpdate = !0, d.jointRadius = m.radius), d.visible = m !== null;
        }
        const h = l.joints["index-finger-tip"], u = l.joints["thumb-tip"], f = h.position.distanceTo(u.position), p = 0.02, g = 5e-3;
        l.inputState.pinching && f > p + g ? (l.inputState.pinching = !1, this.dispatchEvent({
          type: "pinchend",
          handedness: t.handedness,
          target: this
        })) : !l.inputState.pinching && f <= p - g && (l.inputState.pinching = !0, this.dispatchEvent({
          type: "pinchstart",
          handedness: t.handedness,
          target: this
        }));
      } else
        c !== null && t.gripSpace && (r = e.getPose(t.gripSpace, n), r !== null && (c.matrix.fromArray(r.transform.matrix), c.matrix.decompose(c.position, c.rotation, c.scale), c.matrixWorldNeedsUpdate = !0, r.linearVelocity ? (c.hasLinearVelocity = !0, c.linearVelocity.copy(r.linearVelocity)) : c.hasLinearVelocity = !1, r.angularVelocity ? (c.hasAngularVelocity = !0, c.angularVelocity.copy(r.angularVelocity)) : c.hasAngularVelocity = !1));
      o !== null && (s = e.getPose(t.targetRaySpace, n), s === null && r !== null && (s = r), s !== null && (o.matrix.fromArray(s.transform.matrix), o.matrix.decompose(o.position, o.rotation, o.scale), o.matrixWorldNeedsUpdate = !0, s.linearVelocity ? (o.hasLinearVelocity = !0, o.linearVelocity.copy(s.linearVelocity)) : o.hasLinearVelocity = !1, s.angularVelocity ? (o.hasAngularVelocity = !0, o.angularVelocity.copy(s.angularVelocity)) : o.hasAngularVelocity = !1, this.dispatchEvent(Bm)));
    }
    return o !== null && (o.visible = s !== null), c !== null && (c.visible = r !== null), l !== null && (l.visible = a !== null), this;
  }
  // private method
  _getHandJoint(t, e) {
    if (t.joints[e.jointName] === void 0) {
      const n = new Vn();
      n.matrixAutoUpdate = !1, n.visible = !1, t.joints[e.jointName] = n, t.add(n);
    }
    return t.joints[e.jointName];
  }
}
class km extends mi {
  constructor(t, e) {
    super();
    const n = this;
    let s = null, r = 1, a = null, o = "local-floor", c = 1, l = null, h = null, u = null, f = null, p = null, g = null;
    const x = e.getContextAttributes();
    let m = null, d = null;
    const w = [], y = [], v = new xt();
    let L = null;
    const T = new nn();
    T.layers.enable(1), T.viewport = new we();
    const b = new nn();
    b.layers.enable(2), b.viewport = new we();
    const U = [T, b], M = new zm();
    M.layers.enable(1), M.layers.enable(2);
    let E = null, V = null;
    this.cameraAutoUpdate = !0, this.enabled = !1, this.isPresenting = !1, this.getController = function(dt) {
      let z = w[dt];
      return z === void 0 && (z = new Yr(), w[dt] = z), z.getTargetRaySpace();
    }, this.getControllerGrip = function(dt) {
      let z = w[dt];
      return z === void 0 && (z = new Yr(), w[dt] = z), z.getGripSpace();
    }, this.getHand = function(dt) {
      let z = w[dt];
      return z === void 0 && (z = new Yr(), w[dt] = z), z.getHandSpace();
    };
    function G(dt) {
      const z = y.indexOf(dt.inputSource);
      if (z === -1)
        return;
      const O = w[z];
      O !== void 0 && (O.update(dt.inputSource, dt.frame, l || a), O.dispatchEvent({ type: dt.type, data: dt.inputSource }));
    }
    function tt() {
      s.removeEventListener("select", G), s.removeEventListener("selectstart", G), s.removeEventListener("selectend", G), s.removeEventListener("squeeze", G), s.removeEventListener("squeezestart", G), s.removeEventListener("squeezeend", G), s.removeEventListener("end", tt), s.removeEventListener("inputsourceschange", F);
      for (let dt = 0; dt < w.length; dt++) {
        const z = y[dt];
        z !== null && (y[dt] = null, w[dt].disconnect(z));
      }
      E = null, V = null, t.setRenderTarget(m), p = null, f = null, u = null, s = null, d = null, wt.stop(), n.isPresenting = !1, t.setPixelRatio(L), t.setSize(v.width, v.height, !1), n.dispatchEvent({ type: "sessionend" });
    }
    this.setFramebufferScaleFactor = function(dt) {
      r = dt, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.");
    }, this.setReferenceSpaceType = function(dt) {
      o = dt, n.isPresenting === !0 && console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.");
    }, this.getReferenceSpace = function() {
      return l || a;
    }, this.setReferenceSpace = function(dt) {
      l = dt;
    }, this.getBaseLayer = function() {
      return f !== null ? f : p;
    }, this.getBinding = function() {
      return u;
    }, this.getFrame = function() {
      return g;
    }, this.getSession = function() {
      return s;
    }, this.setSession = async function(dt) {
      if (s = dt, s !== null) {
        if (m = t.getRenderTarget(), s.addEventListener("select", G), s.addEventListener("selectstart", G), s.addEventListener("selectend", G), s.addEventListener("squeeze", G), s.addEventListener("squeezestart", G), s.addEventListener("squeezeend", G), s.addEventListener("end", tt), s.addEventListener("inputsourceschange", F), x.xrCompatible !== !0 && await e.makeXRCompatible(), L = t.getPixelRatio(), t.getSize(v), s.renderState.layers === void 0 || t.capabilities.isWebGL2 === !1) {
          const z = {
            antialias: s.renderState.layers === void 0 ? x.antialias : !0,
            alpha: !0,
            depth: x.depth,
            stencil: x.stencil,
            framebufferScaleFactor: r
          };
          p = new XRWebGLLayer(s, e, z), s.updateRenderState({ baseLayer: p }), t.setPixelRatio(1), t.setSize(p.framebufferWidth, p.framebufferHeight, !1), d = new jn(
            p.framebufferWidth,
            p.framebufferHeight,
            {
              format: un,
              type: qn,
              colorSpace: t.outputColorSpace,
              stencilBuffer: x.stencil
            }
          );
        } else {
          let z = null, O = null, I = null;
          x.depth && (I = x.stencil ? e.DEPTH24_STENCIL8 : e.DEPTH_COMPONENT24, z = x.stencil ? Xi : ci, O = x.stencil ? li : Gn);
          const C = {
            colorFormat: e.RGBA8,
            depthFormat: I,
            scaleFactor: r
          };
          u = new XRWebGLBinding(s, e), f = u.createProjectionLayer(C), s.updateRenderState({ layers: [f] }), t.setPixelRatio(1), t.setSize(f.textureWidth, f.textureHeight, !1), d = new jn(
            f.textureWidth,
            f.textureHeight,
            {
              format: un,
              type: qn,
              depthTexture: new fc(f.textureWidth, f.textureHeight, O, void 0, void 0, void 0, void 0, void 0, void 0, z),
              stencilBuffer: x.stencil,
              colorSpace: t.outputColorSpace,
              samples: x.antialias ? 4 : 0
            }
          );
          const rt = t.properties.get(d);
          rt.__ignoreDepthValues = f.ignoreDepthValues;
        }
        d.isXRRenderTarget = !0, this.setFoveation(c), l = null, a = await s.requestReferenceSpace(o), wt.setContext(s), wt.start(), n.isPresenting = !0, n.dispatchEvent({ type: "sessionstart" });
      }
    }, this.getEnvironmentBlendMode = function() {
      if (s !== null)
        return s.environmentBlendMode;
    };
    function F(dt) {
      for (let z = 0; z < dt.removed.length; z++) {
        const O = dt.removed[z], I = y.indexOf(O);
        I >= 0 && (y[I] = null, w[I].disconnect(O));
      }
      for (let z = 0; z < dt.added.length; z++) {
        const O = dt.added[z];
        let I = y.indexOf(O);
        if (I === -1) {
          for (let rt = 0; rt < w.length; rt++)
            if (rt >= y.length) {
              y.push(O), I = rt;
              break;
            } else if (y[rt] === null) {
              y[rt] = O, I = rt;
              break;
            }
          if (I === -1) break;
        }
        const C = w[I];
        C && C.connect(O);
      }
    }
    const $ = new D(), J = new D();
    function nt(dt, z, O) {
      $.setFromMatrixPosition(z.matrixWorld), J.setFromMatrixPosition(O.matrixWorld);
      const I = $.distanceTo(J), C = z.projectionMatrix.elements, rt = O.projectionMatrix.elements, A = C[14] / (C[10] - 1), N = C[14] / (C[10] + 1), q = (C[9] + 1) / C[5], R = (C[9] - 1) / C[5], st = (C[8] - 1) / C[0], H = (rt[8] + 1) / rt[0], K = A * st, j = A * H, ut = I / (-st + H), B = ut * -st;
      z.matrixWorld.decompose(dt.position, dt.quaternion, dt.scale), dt.translateX(B), dt.translateZ(ut), dt.matrixWorld.compose(dt.position, dt.quaternion, dt.scale), dt.matrixWorldInverse.copy(dt.matrixWorld).invert();
      const _ = A + ut, S = N + ut, Y = K - B, gt = j + (I - B), _t = q * N / S * _, yt = R * N / S * _;
      dt.projectionMatrix.makePerspective(Y, gt, _t, yt, _, S), dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert();
    }
    function X(dt, z) {
      z === null ? dt.matrixWorld.copy(dt.matrix) : dt.matrixWorld.multiplyMatrices(z.matrixWorld, dt.matrix), dt.matrixWorldInverse.copy(dt.matrixWorld).invert();
    }
    this.updateCamera = function(dt) {
      if (s === null) return;
      M.near = b.near = T.near = dt.near, M.far = b.far = T.far = dt.far, (E !== M.near || V !== M.far) && (s.updateRenderState({
        depthNear: M.near,
        depthFar: M.far
      }), E = M.near, V = M.far);
      const z = dt.parent, O = M.cameras;
      X(M, z);
      for (let I = 0; I < O.length; I++)
        X(O[I], z);
      O.length === 2 ? nt(M, T, b) : M.projectionMatrix.copy(T.projectionMatrix), et(dt, M, z);
    };
    function et(dt, z, O) {
      O === null ? dt.matrix.copy(z.matrixWorld) : (dt.matrix.copy(O.matrixWorld), dt.matrix.invert(), dt.matrix.multiply(z.matrixWorld)), dt.matrix.decompose(dt.position, dt.quaternion, dt.scale), dt.updateMatrixWorld(!0), dt.projectionMatrix.copy(z.projectionMatrix), dt.projectionMatrixInverse.copy(z.projectionMatrixInverse), dt.isPerspectiveCamera && (dt.fov = po * 2 * Math.atan(1 / dt.projectionMatrix.elements[5]), dt.zoom = 1);
    }
    this.getCamera = function() {
      return M;
    }, this.getFoveation = function() {
      if (!(f === null && p === null))
        return c;
    }, this.setFoveation = function(dt) {
      c = dt, f !== null && (f.fixedFoveation = dt), p !== null && p.fixedFoveation !== void 0 && (p.fixedFoveation = dt);
    };
    let it = null;
    function Mt(dt, z) {
      if (h = z.getViewerPose(l || a), g = z, h !== null) {
        const O = h.views;
        p !== null && (t.setRenderTargetFramebuffer(d, p.framebuffer), t.setRenderTarget(d));
        let I = !1;
        O.length !== M.cameras.length && (M.cameras.length = 0, I = !0);
        for (let C = 0; C < O.length; C++) {
          const rt = O[C];
          let A = null;
          if (p !== null)
            A = p.getViewport(rt);
          else {
            const q = u.getViewSubImage(f, rt);
            A = q.viewport, C === 0 && (t.setRenderTargetTextures(
              d,
              q.colorTexture,
              f.ignoreDepthValues ? void 0 : q.depthStencilTexture
            ), t.setRenderTarget(d));
          }
          let N = U[C];
          N === void 0 && (N = new nn(), N.layers.enable(C), N.viewport = new we(), U[C] = N), N.matrix.fromArray(rt.transform.matrix), N.matrix.decompose(N.position, N.quaternion, N.scale), N.projectionMatrix.fromArray(rt.projectionMatrix), N.projectionMatrixInverse.copy(N.projectionMatrix).invert(), N.viewport.set(A.x, A.y, A.width, A.height), C === 0 && (M.matrix.copy(N.matrix), M.matrix.decompose(M.position, M.quaternion, M.scale)), I === !0 && M.cameras.push(N);
        }
      }
      for (let O = 0; O < w.length; O++) {
        const I = y[O], C = w[O];
        I !== null && C !== void 0 && C.update(I, z, l || a);
      }
      it && it(dt, z), z.detectedPlanes && n.dispatchEvent({ type: "planesdetected", data: z }), g = null;
    }
    const wt = new hc();
    wt.setAnimationLoop(Mt), this.setAnimationLoop = function(dt) {
      it = dt;
    }, this.dispose = function() {
    };
  }
}
function Gm(i, t) {
  function e(m, d) {
    m.matrixAutoUpdate === !0 && m.updateMatrix(), d.value.copy(m.matrix);
  }
  function n(m, d) {
    d.color.getRGB(m.fogColor.value, ac(i)), d.isFog ? (m.fogNear.value = d.near, m.fogFar.value = d.far) : d.isFogExp2 && (m.fogDensity.value = d.density);
  }
  function s(m, d, w, y, v) {
    d.isMeshBasicMaterial || d.isMeshLambertMaterial ? r(m, d) : d.isMeshToonMaterial ? (r(m, d), u(m, d)) : d.isMeshPhongMaterial ? (r(m, d), h(m, d)) : d.isMeshStandardMaterial ? (r(m, d), f(m, d), d.isMeshPhysicalMaterial && p(m, d, v)) : d.isMeshMatcapMaterial ? (r(m, d), g(m, d)) : d.isMeshDepthMaterial ? r(m, d) : d.isMeshDistanceMaterial ? (r(m, d), x(m, d)) : d.isMeshNormalMaterial ? r(m, d) : d.isLineBasicMaterial ? (a(m, d), d.isLineDashedMaterial && o(m, d)) : d.isPointsMaterial ? c(m, d, w, y) : d.isSpriteMaterial ? l(m, d) : d.isShadowMaterial ? (m.color.value.copy(d.color), m.opacity.value = d.opacity) : d.isShaderMaterial && (d.uniformsNeedUpdate = !1);
  }
  function r(m, d) {
    m.opacity.value = d.opacity, d.color && m.diffuse.value.copy(d.color), d.emissive && m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity), d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.bumpMap && (m.bumpMap.value = d.bumpMap, e(d.bumpMap, m.bumpMapTransform), m.bumpScale.value = d.bumpScale, d.side === Xe && (m.bumpScale.value *= -1)), d.normalMap && (m.normalMap.value = d.normalMap, e(d.normalMap, m.normalMapTransform), m.normalScale.value.copy(d.normalScale), d.side === Xe && m.normalScale.value.negate()), d.displacementMap && (m.displacementMap.value = d.displacementMap, e(d.displacementMap, m.displacementMapTransform), m.displacementScale.value = d.displacementScale, m.displacementBias.value = d.displacementBias), d.emissiveMap && (m.emissiveMap.value = d.emissiveMap, e(d.emissiveMap, m.emissiveMapTransform)), d.specularMap && (m.specularMap.value = d.specularMap, e(d.specularMap, m.specularMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
    const w = t.get(d).envMap;
    if (w && (m.envMap.value = w, m.flipEnvMap.value = w.isCubeTexture && w.isRenderTargetTexture === !1 ? -1 : 1, m.reflectivity.value = d.reflectivity, m.ior.value = d.ior, m.refractionRatio.value = d.refractionRatio), d.lightMap) {
      m.lightMap.value = d.lightMap;
      const y = i._useLegacyLights === !0 ? Math.PI : 1;
      m.lightMapIntensity.value = d.lightMapIntensity * y, e(d.lightMap, m.lightMapTransform);
    }
    d.aoMap && (m.aoMap.value = d.aoMap, m.aoMapIntensity.value = d.aoMapIntensity, e(d.aoMap, m.aoMapTransform));
  }
  function a(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, d.map && (m.map.value = d.map, e(d.map, m.mapTransform));
  }
  function o(m, d) {
    m.dashSize.value = d.dashSize, m.totalSize.value = d.dashSize + d.gapSize, m.scale.value = d.scale;
  }
  function c(m, d, w, y) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.size.value = d.size * w, m.scale.value = y * 0.5, d.map && (m.map.value = d.map, e(d.map, m.uvTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function l(m, d) {
    m.diffuse.value.copy(d.color), m.opacity.value = d.opacity, m.rotation.value = d.rotation, d.map && (m.map.value = d.map, e(d.map, m.mapTransform)), d.alphaMap && (m.alphaMap.value = d.alphaMap, e(d.alphaMap, m.alphaMapTransform)), d.alphaTest > 0 && (m.alphaTest.value = d.alphaTest);
  }
  function h(m, d) {
    m.specular.value.copy(d.specular), m.shininess.value = Math.max(d.shininess, 1e-4);
  }
  function u(m, d) {
    d.gradientMap && (m.gradientMap.value = d.gradientMap);
  }
  function f(m, d) {
    m.metalness.value = d.metalness, d.metalnessMap && (m.metalnessMap.value = d.metalnessMap, e(d.metalnessMap, m.metalnessMapTransform)), m.roughness.value = d.roughness, d.roughnessMap && (m.roughnessMap.value = d.roughnessMap, e(d.roughnessMap, m.roughnessMapTransform)), t.get(d).envMap && (m.envMapIntensity.value = d.envMapIntensity);
  }
  function p(m, d, w) {
    m.ior.value = d.ior, d.sheen > 0 && (m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen), m.sheenRoughness.value = d.sheenRoughness, d.sheenColorMap && (m.sheenColorMap.value = d.sheenColorMap, e(d.sheenColorMap, m.sheenColorMapTransform)), d.sheenRoughnessMap && (m.sheenRoughnessMap.value = d.sheenRoughnessMap, e(d.sheenRoughnessMap, m.sheenRoughnessMapTransform))), d.clearcoat > 0 && (m.clearcoat.value = d.clearcoat, m.clearcoatRoughness.value = d.clearcoatRoughness, d.clearcoatMap && (m.clearcoatMap.value = d.clearcoatMap, e(d.clearcoatMap, m.clearcoatMapTransform)), d.clearcoatRoughnessMap && (m.clearcoatRoughnessMap.value = d.clearcoatRoughnessMap, e(d.clearcoatRoughnessMap, m.clearcoatRoughnessMapTransform)), d.clearcoatNormalMap && (m.clearcoatNormalMap.value = d.clearcoatNormalMap, e(d.clearcoatNormalMap, m.clearcoatNormalMapTransform), m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale), d.side === Xe && m.clearcoatNormalScale.value.negate())), d.iridescence > 0 && (m.iridescence.value = d.iridescence, m.iridescenceIOR.value = d.iridescenceIOR, m.iridescenceThicknessMinimum.value = d.iridescenceThicknessRange[0], m.iridescenceThicknessMaximum.value = d.iridescenceThicknessRange[1], d.iridescenceMap && (m.iridescenceMap.value = d.iridescenceMap, e(d.iridescenceMap, m.iridescenceMapTransform)), d.iridescenceThicknessMap && (m.iridescenceThicknessMap.value = d.iridescenceThicknessMap, e(d.iridescenceThicknessMap, m.iridescenceThicknessMapTransform))), d.transmission > 0 && (m.transmission.value = d.transmission, m.transmissionSamplerMap.value = w.texture, m.transmissionSamplerSize.value.set(w.width, w.height), d.transmissionMap && (m.transmissionMap.value = d.transmissionMap, e(d.transmissionMap, m.transmissionMapTransform)), m.thickness.value = d.thickness, d.thicknessMap && (m.thicknessMap.value = d.thicknessMap, e(d.thicknessMap, m.thicknessMapTransform)), m.attenuationDistance.value = d.attenuationDistance, m.attenuationColor.value.copy(d.attenuationColor)), d.anisotropy > 0 && (m.anisotropyVector.value.set(d.anisotropy * Math.cos(d.anisotropyRotation), d.anisotropy * Math.sin(d.anisotropyRotation)), d.anisotropyMap && (m.anisotropyMap.value = d.anisotropyMap, e(d.anisotropyMap, m.anisotropyMapTransform))), m.specularIntensity.value = d.specularIntensity, m.specularColor.value.copy(d.specularColor), d.specularColorMap && (m.specularColorMap.value = d.specularColorMap, e(d.specularColorMap, m.specularColorMapTransform)), d.specularIntensityMap && (m.specularIntensityMap.value = d.specularIntensityMap, e(d.specularIntensityMap, m.specularIntensityMapTransform));
  }
  function g(m, d) {
    d.matcap && (m.matcap.value = d.matcap);
  }
  function x(m, d) {
    const w = t.get(d).light;
    m.referencePosition.value.setFromMatrixPosition(w.matrixWorld), m.nearDistance.value = w.shadow.camera.near, m.farDistance.value = w.shadow.camera.far;
  }
  return {
    refreshFogUniforms: n,
    refreshMaterialUniforms: s
  };
}
function Hm(i, t, e, n) {
  let s = {}, r = {}, a = [];
  const o = e.isWebGL2 ? i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS) : 0;
  function c(w, y) {
    const v = y.program;
    n.uniformBlockBinding(w, v);
  }
  function l(w, y) {
    let v = s[w.id];
    v === void 0 && (g(w), v = h(w), s[w.id] = v, w.addEventListener("dispose", m));
    const L = y.program;
    n.updateUBOMapping(w, L);
    const T = t.render.frame;
    r[w.id] !== T && (f(w), r[w.id] = T);
  }
  function h(w) {
    const y = u();
    w.__bindingPointIndex = y;
    const v = i.createBuffer(), L = w.__size, T = w.usage;
    return i.bindBuffer(i.UNIFORM_BUFFER, v), i.bufferData(i.UNIFORM_BUFFER, L, T), i.bindBuffer(i.UNIFORM_BUFFER, null), i.bindBufferBase(i.UNIFORM_BUFFER, y, v), v;
  }
  function u() {
    for (let w = 0; w < o; w++)
      if (a.indexOf(w) === -1)
        return a.push(w), w;
    return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."), 0;
  }
  function f(w) {
    const y = s[w.id], v = w.uniforms, L = w.__cache;
    i.bindBuffer(i.UNIFORM_BUFFER, y);
    for (let T = 0, b = v.length; T < b; T++) {
      const U = Array.isArray(v[T]) ? v[T] : [v[T]];
      for (let M = 0, E = U.length; M < E; M++) {
        const V = U[M];
        if (p(V, T, M, L) === !0) {
          const G = V.__offset, tt = Array.isArray(V.value) ? V.value : [V.value];
          let F = 0;
          for (let $ = 0; $ < tt.length; $++) {
            const J = tt[$], nt = x(J);
            typeof J == "number" || typeof J == "boolean" ? (V.__data[0] = J, i.bufferSubData(i.UNIFORM_BUFFER, G + F, V.__data)) : J.isMatrix3 ? (V.__data[0] = J.elements[0], V.__data[1] = J.elements[1], V.__data[2] = J.elements[2], V.__data[3] = 0, V.__data[4] = J.elements[3], V.__data[5] = J.elements[4], V.__data[6] = J.elements[5], V.__data[7] = 0, V.__data[8] = J.elements[6], V.__data[9] = J.elements[7], V.__data[10] = J.elements[8], V.__data[11] = 0) : (J.toArray(V.__data, F), F += nt.storage / Float32Array.BYTES_PER_ELEMENT);
          }
          i.bufferSubData(i.UNIFORM_BUFFER, G, V.__data);
        }
      }
    }
    i.bindBuffer(i.UNIFORM_BUFFER, null);
  }
  function p(w, y, v, L) {
    const T = w.value, b = y + "_" + v;
    if (L[b] === void 0)
      return typeof T == "number" || typeof T == "boolean" ? L[b] = T : L[b] = T.clone(), !0;
    {
      const U = L[b];
      if (typeof T == "number" || typeof T == "boolean") {
        if (U !== T)
          return L[b] = T, !0;
      } else if (U.equals(T) === !1)
        return U.copy(T), !0;
    }
    return !1;
  }
  function g(w) {
    const y = w.uniforms;
    let v = 0;
    const L = 16;
    for (let b = 0, U = y.length; b < U; b++) {
      const M = Array.isArray(y[b]) ? y[b] : [y[b]];
      for (let E = 0, V = M.length; E < V; E++) {
        const G = M[E], tt = Array.isArray(G.value) ? G.value : [G.value];
        for (let F = 0, $ = tt.length; F < $; F++) {
          const J = tt[F], nt = x(J), X = v % L;
          X !== 0 && L - X < nt.boundary && (v += L - X), G.__data = new Float32Array(nt.storage / Float32Array.BYTES_PER_ELEMENT), G.__offset = v, v += nt.storage;
        }
      }
    }
    const T = v % L;
    return T > 0 && (v += L - T), w.__size = v, w.__cache = {}, this;
  }
  function x(w) {
    const y = {
      boundary: 0,
      // bytes
      storage: 0
      // bytes
    };
    return typeof w == "number" || typeof w == "boolean" ? (y.boundary = 4, y.storage = 4) : w.isVector2 ? (y.boundary = 8, y.storage = 8) : w.isVector3 || w.isColor ? (y.boundary = 16, y.storage = 12) : w.isVector4 ? (y.boundary = 16, y.storage = 16) : w.isMatrix3 ? (y.boundary = 48, y.storage = 48) : w.isMatrix4 ? (y.boundary = 64, y.storage = 64) : w.isTexture ? console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group.") : console.warn("THREE.WebGLRenderer: Unsupported uniform value type.", w), y;
  }
  function m(w) {
    const y = w.target;
    y.removeEventListener("dispose", m);
    const v = a.indexOf(y.__bindingPointIndex);
    a.splice(v, 1), i.deleteBuffer(s[y.id]), delete s[y.id], delete r[y.id];
  }
  function d() {
    for (const w in s)
      i.deleteBuffer(s[w]);
    a = [], s = {}, r = {};
  }
  return {
    bind: c,
    update: l,
    dispose: d
  };
}
class vc {
  constructor(t = {}) {
    const {
      canvas: e = zh(),
      context: n = null,
      depth: s = !0,
      stencil: r = !0,
      alpha: a = !1,
      antialias: o = !1,
      premultipliedAlpha: c = !0,
      preserveDrawingBuffer: l = !1,
      powerPreference: h = "default",
      failIfMajorPerformanceCaveat: u = !1
    } = t;
    this.isWebGLRenderer = !0;
    let f;
    n !== null ? f = n.getContextAttributes().alpha : f = a;
    const p = new Uint32Array(4), g = new Int32Array(4);
    let x = null, m = null;
    const d = [], w = [];
    this.domElement = e, this.debug = {
      /**
       * Enables error checking and reporting when shader programs are being compiled
       * @type {boolean}
       */
      checkShaderErrors: !0,
      /**
       * Callback for custom error reporting.
       * @type {?Function}
       */
      onShaderError: null
    }, this.autoClear = !0, this.autoClearColor = !0, this.autoClearDepth = !0, this.autoClearStencil = !0, this.sortObjects = !0, this.clippingPlanes = [], this.localClippingEnabled = !1, this._outputColorSpace = Pe, this._useLegacyLights = !1, this.toneMapping = Xn, this.toneMappingExposure = 1;
    const y = this;
    let v = !1, L = 0, T = 0, b = null, U = -1, M = null;
    const E = new we(), V = new we();
    let G = null;
    const tt = new Gt(0);
    let F = 0, $ = e.width, J = e.height, nt = 1, X = null, et = null;
    const it = new we(0, 0, $, J), Mt = new we(0, 0, $, J);
    let wt = !1;
    const dt = new Uo();
    let z = !1, O = !1, I = null;
    const C = new he(), rt = new xt(), A = new D(), N = { background: null, fog: null, environment: null, overrideMaterial: null, isScene: !0 };
    function q() {
      return b === null ? nt : 1;
    }
    let R = n;
    function st(P, Q) {
      for (let ot = 0; ot < P.length; ot++) {
        const ct = P[ot], lt = e.getContext(ct, Q);
        if (lt !== null) return lt;
      }
      return null;
    }
    try {
      const P = {
        alpha: !0,
        depth: s,
        stencil: r,
        antialias: o,
        premultipliedAlpha: c,
        preserveDrawingBuffer: l,
        powerPreference: h,
        failIfMajorPerformanceCaveat: u
      };
      if ("setAttribute" in e && e.setAttribute("data-engine", "three.js r160"), e.addEventListener("webglcontextlost", Dt, !1), e.addEventListener("webglcontextrestored", Z, !1), e.addEventListener("webglcontextcreationerror", Pt, !1), R === null) {
        const Q = ["webgl2", "webgl", "experimental-webgl"];
        if (y.isWebGL1Renderer === !0 && Q.shift(), R = st(Q, P), R === null)
          throw st(Q) ? new Error("Error creating WebGL context with your selected attributes.") : new Error("Error creating WebGL context.");
      }
      typeof WebGLRenderingContext < "u" && R instanceof WebGLRenderingContext && console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."), R.getShaderPrecisionFormat === void 0 && (R.getShaderPrecisionFormat = function() {
        return { rangeMin: 1, rangeMax: 1, precision: 1 };
      });
    } catch (P) {
      throw console.error("THREE.WebGLRenderer: " + P.message), P;
    }
    let H, K, j, ut, B, _, S, Y, gt, _t, yt, zt, Rt, Ft, Vt, qt, bt, Qt, k, Tt, Ct, At, Ht, se;
    function ae() {
      H = new Qd(R), K = new Yd(R, H, t), H.init(K), At = new Fm(R, H, K), j = new Nm(R, H, K), ut = new np(R), B = new Sm(), _ = new Om(R, H, j, B, K, At, ut), S = new $d(y), Y = new Jd(y), gt = new cu(R, K), Ht = new Xd(R, H, gt, K), _t = new tp(R, gt, ut, Ht), yt = new op(R, _t, gt, ut), k = new rp(R, K, _), qt = new jd(B), zt = new Mm(y, S, Y, H, K, Ht, qt), Rt = new Gm(y, B), Ft = new Em(), Vt = new Pm(H, K), Qt = new Wd(y, S, Y, j, yt, f, c), bt = new Um(y, yt, K), se = new Hm(R, ut, K, j), Tt = new qd(R, H, ut, K), Ct = new ep(R, H, ut, K), ut.programs = zt.programs, y.capabilities = K, y.extensions = H, y.properties = B, y.renderLists = Ft, y.shadowMap = bt, y.state = j, y.info = ut;
    }
    ae();
    const ie = new km(y, R);
    this.xr = ie, this.getContext = function() {
      return R;
    }, this.getContextAttributes = function() {
      return R.getContextAttributes();
    }, this.forceContextLoss = function() {
      const P = H.get("WEBGL_lose_context");
      P && P.loseContext();
    }, this.forceContextRestore = function() {
      const P = H.get("WEBGL_lose_context");
      P && P.restoreContext();
    }, this.getPixelRatio = function() {
      return nt;
    }, this.setPixelRatio = function(P) {
      P !== void 0 && (nt = P, this.setSize($, J, !1));
    }, this.getSize = function(P) {
      return P.set($, J);
    }, this.setSize = function(P, Q, ot = !0) {
      if (ie.isPresenting) {
        console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");
        return;
      }
      $ = P, J = Q, e.width = Math.floor(P * nt), e.height = Math.floor(Q * nt), ot === !0 && (e.style.width = P + "px", e.style.height = Q + "px"), this.setViewport(0, 0, P, Q);
    }, this.getDrawingBufferSize = function(P) {
      return P.set($ * nt, J * nt).floor();
    }, this.setDrawingBufferSize = function(P, Q, ot) {
      $ = P, J = Q, nt = ot, e.width = Math.floor(P * ot), e.height = Math.floor(Q * ot), this.setViewport(0, 0, P, Q);
    }, this.getCurrentViewport = function(P) {
      return P.copy(E);
    }, this.getViewport = function(P) {
      return P.copy(it);
    }, this.setViewport = function(P, Q, ot, ct) {
      P.isVector4 ? it.set(P.x, P.y, P.z, P.w) : it.set(P, Q, ot, ct), j.viewport(E.copy(it).multiplyScalar(nt).floor());
    }, this.getScissor = function(P) {
      return P.copy(Mt);
    }, this.setScissor = function(P, Q, ot, ct) {
      P.isVector4 ? Mt.set(P.x, P.y, P.z, P.w) : Mt.set(P, Q, ot, ct), j.scissor(V.copy(Mt).multiplyScalar(nt).floor());
    }, this.getScissorTest = function() {
      return wt;
    }, this.setScissorTest = function(P) {
      j.setScissorTest(wt = P);
    }, this.setOpaqueSort = function(P) {
      X = P;
    }, this.setTransparentSort = function(P) {
      et = P;
    }, this.getClearColor = function(P) {
      return P.copy(Qt.getClearColor());
    }, this.setClearColor = function() {
      Qt.setClearColor.apply(Qt, arguments);
    }, this.getClearAlpha = function() {
      return Qt.getClearAlpha();
    }, this.setClearAlpha = function() {
      Qt.setClearAlpha.apply(Qt, arguments);
    }, this.clear = function(P = !0, Q = !0, ot = !0) {
      let ct = 0;
      if (P) {
        let lt = !1;
        if (b !== null) {
          const mt = b.texture.format;
          lt = mt === $l || mt === jl || mt === Yl;
        }
        if (lt) {
          const mt = b.texture.type, Ut = mt === qn || mt === Gn || mt === Ro || mt === li || mt === Xl || mt === ql, Bt = Qt.getClearColor(), Xt = Qt.getClearAlpha(), $t = Bt.r, Jt = Bt.g, ee = Bt.b;
          Ut ? (p[0] = $t, p[1] = Jt, p[2] = ee, p[3] = Xt, R.clearBufferuiv(R.COLOR, 0, p)) : (g[0] = $t, g[1] = Jt, g[2] = ee, g[3] = Xt, R.clearBufferiv(R.COLOR, 0, g));
        } else
          ct |= R.COLOR_BUFFER_BIT;
      }
      Q && (ct |= R.DEPTH_BUFFER_BIT), ot && (ct |= R.STENCIL_BUFFER_BIT, this.state.buffers.stencil.setMask(4294967295)), R.clear(ct);
    }, this.clearColor = function() {
      this.clear(!0, !1, !1);
    }, this.clearDepth = function() {
      this.clear(!1, !0, !1);
    }, this.clearStencil = function() {
      this.clear(!1, !1, !0);
    }, this.dispose = function() {
      e.removeEventListener("webglcontextlost", Dt, !1), e.removeEventListener("webglcontextrestored", Z, !1), e.removeEventListener("webglcontextcreationerror", Pt, !1), Ft.dispose(), Vt.dispose(), B.dispose(), S.dispose(), Y.dispose(), yt.dispose(), Ht.dispose(), se.dispose(), zt.dispose(), ie.dispose(), ie.removeEventListener("sessionstart", vt), ie.removeEventListener("sessionend", ht), I && (I.dispose(), I = null), pt.stop();
    };
    function Dt(P) {
      P.preventDefault(), console.log("THREE.WebGLRenderer: Context Lost."), v = !0;
    }
    function Z() {
      console.log("THREE.WebGLRenderer: Context Restored."), v = !1;
      const P = ut.autoReset, Q = bt.enabled, ot = bt.autoUpdate, ct = bt.needsUpdate, lt = bt.type;
      ae(), ut.autoReset = P, bt.enabled = Q, bt.autoUpdate = ot, bt.needsUpdate = ct, bt.type = lt;
    }
    function Pt(P) {
      console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ", P.statusMessage);
    }
    function Lt(P) {
      const Q = P.target;
      Q.removeEventListener("dispose", Lt), Yt(Q);
    }
    function Yt(P) {
      Wt(P), B.remove(P);
    }
    function Wt(P) {
      const Q = B.get(P).programs;
      Q !== void 0 && (Q.forEach(function(ot) {
        zt.releaseProgram(ot);
      }), P.isShaderMaterial && zt.releaseShaderCache(P));
    }
    this.renderBufferDirect = function(P, Q, ot, ct, lt, mt) {
      Q === null && (Q = N);
      const Ut = lt.isMesh && lt.matrixWorld.determinant() < 0, Bt = me(P, Q, ot, ct, lt);
      j.setMaterial(ct, Ut);
      let Xt = ot.index, $t = 1;
      if (ct.wireframe === !0) {
        if (Xt = _t.getWireframeAttribute(ot), Xt === void 0) return;
        $t = 2;
      }
      const Jt = ot.drawRange, ee = ot.attributes.position;
      let Se = Jt.start * $t, Ye = (Jt.start + Jt.count) * $t;
      mt !== null && (Se = Math.max(Se, mt.start * $t), Ye = Math.min(Ye, (mt.start + mt.count) * $t)), Xt !== null ? (Se = Math.max(Se, 0), Ye = Math.min(Ye, Xt.count)) : ee != null && (Se = Math.max(Se, 0), Ye = Math.min(Ye, ee.count));
      const Re = Ye - Se;
      if (Re < 0 || Re === 1 / 0) return;
      Ht.setup(lt, ct, Bt, ot, Xt);
      let xn, _e = Tt;
      if (Xt !== null && (xn = gt.get(Xt), _e = Ct, _e.setIndex(xn)), lt.isMesh)
        ct.wireframe === !0 ? (j.setLineWidth(ct.wireframeLinewidth * q()), _e.setMode(R.LINES)) : _e.setMode(R.TRIANGLES);
      else if (lt.isLine) {
        let le = ct.linewidth;
        le === void 0 && (le = 1), j.setLineWidth(le * q()), lt.isLineSegments ? _e.setMode(R.LINES) : lt.isLineLoop ? _e.setMode(R.LINE_LOOP) : _e.setMode(R.LINE_STRIP);
      } else lt.isPoints ? _e.setMode(R.POINTS) : lt.isSprite && _e.setMode(R.TRIANGLES);
      if (lt.isBatchedMesh)
        _e.renderMultiDraw(lt._multiDrawStarts, lt._multiDrawCounts, lt._multiDrawCount);
      else if (lt.isInstancedMesh)
        _e.renderInstances(Se, Re, lt.count);
      else if (ot.isInstancedBufferGeometry) {
        const le = ot._maxInstanceCount !== void 0 ? ot._maxInstanceCount : 1 / 0, pr = Math.min(ot.instanceCount, le);
        _e.renderInstances(Se, Re, pr);
      } else
        _e.render(Se, Re);
    };
    function W(P, Q, ot) {
      P.transparent === !0 && P.side === ke && P.forceSinglePass === !1 ? (P.side = Xe, P.needsUpdate = !0, jt(P, Q, ot), P.side = Pn, P.needsUpdate = !0, jt(P, Q, ot), P.side = ke) : jt(P, Q, ot);
    }
    this.compile = function(P, Q, ot = null) {
      ot === null && (ot = P), m = Vt.get(ot), m.init(), w.push(m), ot.traverseVisible(function(lt) {
        lt.isLight && lt.layers.test(Q.layers) && (m.pushLight(lt), lt.castShadow && m.pushShadow(lt));
      }), P !== ot && P.traverseVisible(function(lt) {
        lt.isLight && lt.layers.test(Q.layers) && (m.pushLight(lt), lt.castShadow && m.pushShadow(lt));
      }), m.setupLights(y._useLegacyLights);
      const ct = /* @__PURE__ */ new Set();
      return P.traverse(function(lt) {
        const mt = lt.material;
        if (mt)
          if (Array.isArray(mt))
            for (let Ut = 0; Ut < mt.length; Ut++) {
              const Bt = mt[Ut];
              W(Bt, ot, lt), ct.add(Bt);
            }
          else
            W(mt, ot, lt), ct.add(mt);
      }), w.pop(), m = null, ct;
    }, this.compileAsync = function(P, Q, ot = null) {
      const ct = this.compile(P, Q, ot);
      return new Promise((lt) => {
        function mt() {
          if (ct.forEach(function(Ut) {
            B.get(Ut).currentProgram.isReady() && ct.delete(Ut);
          }), ct.size === 0) {
            lt(P);
            return;
          }
          setTimeout(mt, 10);
        }
        H.get("KHR_parallel_shader_compile") !== null ? mt() : setTimeout(mt, 10);
      });
    };
    let at = null;
    function St(P) {
      at && at(P);
    }
    function vt() {
      pt.stop();
    }
    function ht() {
      pt.start();
    }
    const pt = new hc();
    pt.setAnimationLoop(St), typeof self < "u" && pt.setContext(self), this.setAnimationLoop = function(P) {
      at = P, ie.setAnimationLoop(P), P === null ? pt.stop() : pt.start();
    }, ie.addEventListener("sessionstart", vt), ie.addEventListener("sessionend", ht), this.render = function(P, Q) {
      if (Q !== void 0 && Q.isCamera !== !0) {
        console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");
        return;
      }
      if (v === !0) return;
      P.matrixWorldAutoUpdate === !0 && P.updateMatrixWorld(), Q.parent === null && Q.matrixWorldAutoUpdate === !0 && Q.updateMatrixWorld(), ie.enabled === !0 && ie.isPresenting === !0 && (ie.cameraAutoUpdate === !0 && ie.updateCamera(Q), Q = ie.getCamera()), P.isScene === !0 && P.onBeforeRender(y, P, Q, b), m = Vt.get(P, w.length), m.init(), w.push(m), C.multiplyMatrices(Q.projectionMatrix, Q.matrixWorldInverse), dt.setFromProjectionMatrix(C), O = this.localClippingEnabled, z = qt.init(this.clippingPlanes, O), x = Ft.get(P, d.length), x.init(), d.push(x), ft(P, Q, 0, y.sortObjects), x.finish(), y.sortObjects === !0 && x.sort(X, et), this.info.render.frame++, z === !0 && qt.beginShadows();
      const ot = m.state.shadowsArray;
      if (bt.render(ot, P, Q), z === !0 && qt.endShadows(), this.info.autoReset === !0 && this.info.reset(), Qt.render(x, P), m.setupLights(y._useLegacyLights), Q.isArrayCamera) {
        const ct = Q.cameras;
        for (let lt = 0, mt = ct.length; lt < mt; lt++) {
          const Ut = ct[lt];
          Et(x, P, Ut, Ut.viewport);
        }
      } else
        Et(x, P, Q);
      b !== null && (_.updateMultisampleRenderTarget(b), _.updateRenderTargetMipmap(b)), P.isScene === !0 && P.onAfterRender(y, P, Q), Ht.resetDefaultState(), U = -1, M = null, w.pop(), w.length > 0 ? m = w[w.length - 1] : m = null, d.pop(), d.length > 0 ? x = d[d.length - 1] : x = null;
    };
    function ft(P, Q, ot, ct) {
      if (P.visible === !1) return;
      if (P.layers.test(Q.layers)) {
        if (P.isGroup)
          ot = P.renderOrder;
        else if (P.isLOD)
          P.autoUpdate === !0 && P.update(Q);
        else if (P.isLight)
          m.pushLight(P), P.castShadow && m.pushShadow(P);
        else if (P.isSprite) {
          if (!P.frustumCulled || dt.intersectsSprite(P)) {
            ct && A.setFromMatrixPosition(P.matrixWorld).applyMatrix4(C);
            const Ut = yt.update(P), Bt = P.material;
            Bt.visible && x.push(P, Ut, Bt, ot, A.z, null);
          }
        } else if ((P.isMesh || P.isLine || P.isPoints) && (!P.frustumCulled || dt.intersectsObject(P))) {
          const Ut = yt.update(P), Bt = P.material;
          if (ct && (P.boundingSphere !== void 0 ? (P.boundingSphere === null && P.computeBoundingSphere(), A.copy(P.boundingSphere.center)) : (Ut.boundingSphere === null && Ut.computeBoundingSphere(), A.copy(Ut.boundingSphere.center)), A.applyMatrix4(P.matrixWorld).applyMatrix4(C)), Array.isArray(Bt)) {
            const Xt = Ut.groups;
            for (let $t = 0, Jt = Xt.length; $t < Jt; $t++) {
              const ee = Xt[$t], Se = Bt[ee.materialIndex];
              Se && Se.visible && x.push(P, Ut, Se, ot, A.z, ee);
            }
          } else Bt.visible && x.push(P, Ut, Bt, ot, A.z, null);
        }
      }
      const mt = P.children;
      for (let Ut = 0, Bt = mt.length; Ut < Bt; Ut++)
        ft(mt[Ut], Q, ot, ct);
    }
    function Et(P, Q, ot, ct) {
      const lt = P.opaque, mt = P.transmissive, Ut = P.transparent;
      m.setupLightsView(ot), z === !0 && qt.setGlobalState(y.clippingPlanes, ot), mt.length > 0 && Ot(lt, mt, Q, ot), ct && j.viewport(E.copy(ct)), lt.length > 0 && Zt(lt, Q, ot), mt.length > 0 && Zt(mt, Q, ot), Ut.length > 0 && Zt(Ut, Q, ot), j.buffers.depth.setTest(!0), j.buffers.depth.setMask(!0), j.buffers.color.setMask(!0), j.setPolygonOffset(!1);
    }
    function Ot(P, Q, ot, ct) {
      if ((ot.isScene === !0 ? ot.overrideMaterial : null) !== null)
        return;
      const mt = K.isWebGL2;
      I === null && (I = new jn(1, 1, {
        generateMipmaps: !0,
        type: H.has("EXT_color_buffer_half_float") ? ds : qn,
        minFilter: fs,
        samples: mt ? 4 : 0
      })), y.getDrawingBufferSize(rt), mt ? I.setSize(rt.x, rt.y) : I.setSize(mo(rt.x), mo(rt.y));
      const Ut = y.getRenderTarget();
      y.setRenderTarget(I), y.getClearColor(tt), F = y.getClearAlpha(), F < 1 && y.setClearColor(16777215, 0.5), y.clear();
      const Bt = y.toneMapping;
      y.toneMapping = Xn, Zt(P, ot, ct), _.updateMultisampleRenderTarget(I), _.updateRenderTargetMipmap(I);
      let Xt = !1;
      for (let $t = 0, Jt = Q.length; $t < Jt; $t++) {
        const ee = Q[$t], Se = ee.object, Ye = ee.geometry, Re = ee.material, xn = ee.group;
        if (Re.side === ke && Se.layers.test(ct.layers)) {
          const _e = Re.side;
          Re.side = Xe, Re.needsUpdate = !0, kt(Se, ot, ct, Ye, Re, xn), Re.side = _e, Re.needsUpdate = !0, Xt = !0;
        }
      }
      Xt === !0 && (_.updateMultisampleRenderTarget(I), _.updateRenderTargetMipmap(I)), y.setRenderTarget(Ut), y.setClearColor(tt, F), y.toneMapping = Bt;
    }
    function Zt(P, Q, ot) {
      const ct = Q.isScene === !0 ? Q.overrideMaterial : null;
      for (let lt = 0, mt = P.length; lt < mt; lt++) {
        const Ut = P[lt], Bt = Ut.object, Xt = Ut.geometry, $t = ct === null ? Ut.material : ct, Jt = Ut.group;
        Bt.layers.test(ot.layers) && kt(Bt, Q, ot, Xt, $t, Jt);
      }
    }
    function kt(P, Q, ot, ct, lt, mt) {
      P.onBeforeRender(y, Q, ot, ct, lt, mt), P.modelViewMatrix.multiplyMatrices(ot.matrixWorldInverse, P.matrixWorld), P.normalMatrix.getNormalMatrix(P.modelViewMatrix), lt.onBeforeRender(y, Q, ot, ct, P, mt), lt.transparent === !0 && lt.side === ke && lt.forceSinglePass === !1 ? (lt.side = Xe, lt.needsUpdate = !0, y.renderBufferDirect(ot, Q, ct, lt, P, mt), lt.side = Pn, lt.needsUpdate = !0, y.renderBufferDirect(ot, Q, ct, lt, P, mt), lt.side = ke) : y.renderBufferDirect(ot, Q, ct, lt, P, mt), P.onAfterRender(y, Q, ot, ct, lt, mt);
    }
    function jt(P, Q, ot) {
      Q.isScene !== !0 && (Q = N);
      const ct = B.get(P), lt = m.state.lights, mt = m.state.shadowsArray, Ut = lt.state.version, Bt = zt.getParameters(P, lt.state, mt, Q, ot), Xt = zt.getProgramCacheKey(Bt);
      let $t = ct.programs;
      ct.environment = P.isMeshStandardMaterial ? Q.environment : null, ct.fog = Q.fog, ct.envMap = (P.isMeshStandardMaterial ? Y : S).get(P.envMap || ct.environment), $t === void 0 && (P.addEventListener("dispose", Lt), $t = /* @__PURE__ */ new Map(), ct.programs = $t);
      let Jt = $t.get(Xt);
      if (Jt !== void 0) {
        if (ct.currentProgram === Jt && ct.lightsStateVersion === Ut)
          return ue(P, Bt), Jt;
      } else
        Bt.uniforms = zt.getUniforms(P), P.onBuild(ot, Bt, y), P.onBeforeCompile(Bt, y), Jt = zt.acquireProgram(Bt, Xt), $t.set(Xt, Jt), ct.uniforms = Bt.uniforms;
      const ee = ct.uniforms;
      return (!P.isShaderMaterial && !P.isRawShaderMaterial || P.clipping === !0) && (ee.clippingPlanes = qt.uniform), ue(P, Bt), ct.needsLights = te(P), ct.lightsStateVersion = Ut, ct.needsLights && (ee.ambientLightColor.value = lt.state.ambient, ee.lightProbe.value = lt.state.probe, ee.directionalLights.value = lt.state.directional, ee.directionalLightShadows.value = lt.state.directionalShadow, ee.spotLights.value = lt.state.spot, ee.spotLightShadows.value = lt.state.spotShadow, ee.rectAreaLights.value = lt.state.rectArea, ee.ltc_1.value = lt.state.rectAreaLTC1, ee.ltc_2.value = lt.state.rectAreaLTC2, ee.pointLights.value = lt.state.point, ee.pointLightShadows.value = lt.state.pointShadow, ee.hemisphereLights.value = lt.state.hemi, ee.directionalShadowMap.value = lt.state.directionalShadowMap, ee.directionalShadowMatrix.value = lt.state.directionalShadowMatrix, ee.spotShadowMap.value = lt.state.spotShadowMap, ee.spotLightMatrix.value = lt.state.spotLightMatrix, ee.spotLightMap.value = lt.state.spotLightMap, ee.pointShadowMap.value = lt.state.pointShadowMap, ee.pointShadowMatrix.value = lt.state.pointShadowMatrix), ct.currentProgram = Jt, ct.uniformsList = null, Jt;
    }
    function fe(P) {
      if (P.uniformsList === null) {
        const Q = P.currentProgram.getUniforms();
        P.uniformsList = Ks.seqWithValue(Q.seq, P.uniforms);
      }
      return P.uniformsList;
    }
    function ue(P, Q) {
      const ot = B.get(P);
      ot.outputColorSpace = Q.outputColorSpace, ot.batching = Q.batching, ot.instancing = Q.instancing, ot.instancingColor = Q.instancingColor, ot.skinning = Q.skinning, ot.morphTargets = Q.morphTargets, ot.morphNormals = Q.morphNormals, ot.morphColors = Q.morphColors, ot.morphTargetsCount = Q.morphTargetsCount, ot.numClippingPlanes = Q.numClippingPlanes, ot.numIntersection = Q.numClipIntersection, ot.vertexAlphas = Q.vertexAlphas, ot.vertexTangents = Q.vertexTangents, ot.toneMapping = Q.toneMapping;
    }
    function me(P, Q, ot, ct, lt) {
      Q.isScene !== !0 && (Q = N), _.resetTextureUnits();
      const mt = Q.fog, Ut = ct.isMeshStandardMaterial ? Q.environment : null, Bt = b === null ? y.outputColorSpace : b.isXRRenderTarget === !0 ? b.texture.colorSpace : Ln, Xt = (ct.isMeshStandardMaterial ? Y : S).get(ct.envMap || Ut), $t = ct.vertexColors === !0 && !!ot.attributes.color && ot.attributes.color.itemSize === 4, Jt = !!ot.attributes.tangent && (!!ct.normalMap || ct.anisotropy > 0), ee = !!ot.morphAttributes.position, Se = !!ot.morphAttributes.normal, Ye = !!ot.morphAttributes.color;
      let Re = Xn;
      ct.toneMapped && (b === null || b.isXRRenderTarget === !0) && (Re = y.toneMapping);
      const xn = ot.morphAttributes.position || ot.morphAttributes.normal || ot.morphAttributes.color, _e = xn !== void 0 ? xn.length : 0, le = B.get(ct), pr = m.state.lights;
      if (z === !0 && (O === !0 || P !== M)) {
        const Je = P === M && ct.id === U;
        qt.setState(ct, P, Je);
      }
      let ye = !1;
      ct.version === le.__version ? (le.needsLights && le.lightsStateVersion !== pr.state.version || le.outputColorSpace !== Bt || lt.isBatchedMesh && le.batching === !1 || !lt.isBatchedMesh && le.batching === !0 || lt.isInstancedMesh && le.instancing === !1 || !lt.isInstancedMesh && le.instancing === !0 || lt.isSkinnedMesh && le.skinning === !1 || !lt.isSkinnedMesh && le.skinning === !0 || lt.isInstancedMesh && le.instancingColor === !0 && lt.instanceColor === null || lt.isInstancedMesh && le.instancingColor === !1 && lt.instanceColor !== null || le.envMap !== Xt || ct.fog === !0 && le.fog !== mt || le.numClippingPlanes !== void 0 && (le.numClippingPlanes !== qt.numPlanes || le.numIntersection !== qt.numIntersection) || le.vertexAlphas !== $t || le.vertexTangents !== Jt || le.morphTargets !== ee || le.morphNormals !== Se || le.morphColors !== Ye || le.toneMapping !== Re || K.isWebGL2 === !0 && le.morphTargetsCount !== _e) && (ye = !0) : (ye = !0, le.__version = ct.version);
      let Zn = le.currentProgram;
      ye === !0 && (Zn = jt(ct, Q, lt));
      let Xo = !1, Zi = !1, mr = !1;
      const Fe = Zn.getUniforms(), Kn = le.uniforms;
      if (j.useProgram(Zn.program) && (Xo = !0, Zi = !0, mr = !0), ct.id !== U && (U = ct.id, Zi = !0), Xo || M !== P) {
        Fe.setValue(R, "projectionMatrix", P.projectionMatrix), Fe.setValue(R, "viewMatrix", P.matrixWorldInverse);
        const Je = Fe.map.cameraPosition;
        Je !== void 0 && Je.setValue(R, A.setFromMatrixPosition(P.matrixWorld)), K.logarithmicDepthBuffer && Fe.setValue(
          R,
          "logDepthBufFC",
          2 / (Math.log(P.far + 1) / Math.LN2)
        ), (ct.isMeshPhongMaterial || ct.isMeshToonMaterial || ct.isMeshLambertMaterial || ct.isMeshBasicMaterial || ct.isMeshStandardMaterial || ct.isShaderMaterial) && Fe.setValue(R, "isOrthographic", P.isOrthographicCamera === !0), M !== P && (M = P, Zi = !0, mr = !0);
      }
      if (lt.isSkinnedMesh) {
        Fe.setOptional(R, lt, "bindMatrix"), Fe.setOptional(R, lt, "bindMatrixInverse");
        const Je = lt.skeleton;
        Je && (K.floatVertexTextures ? (Je.boneTexture === null && Je.computeBoneTexture(), Fe.setValue(R, "boneTexture", Je.boneTexture, _)) : console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."));
      }
      lt.isBatchedMesh && (Fe.setOptional(R, lt, "batchingTexture"), Fe.setValue(R, "batchingTexture", lt._matricesTexture, _));
      const gr = ot.morphAttributes;
      if ((gr.position !== void 0 || gr.normal !== void 0 || gr.color !== void 0 && K.isWebGL2 === !0) && k.update(lt, ot, Zn), (Zi || le.receiveShadow !== lt.receiveShadow) && (le.receiveShadow = lt.receiveShadow, Fe.setValue(R, "receiveShadow", lt.receiveShadow)), ct.isMeshGouraudMaterial && ct.envMap !== null && (Kn.envMap.value = Xt, Kn.flipEnvMap.value = Xt.isCubeTexture && Xt.isRenderTargetTexture === !1 ? -1 : 1), Zi && (Fe.setValue(R, "toneMappingExposure", y.toneMappingExposure), le.needsLights && re(Kn, mr), mt && ct.fog === !0 && Rt.refreshFogUniforms(Kn, mt), Rt.refreshMaterialUniforms(Kn, ct, nt, J, I), Ks.upload(R, fe(le), Kn, _)), ct.isShaderMaterial && ct.uniformsNeedUpdate === !0 && (Ks.upload(R, fe(le), Kn, _), ct.uniformsNeedUpdate = !1), ct.isSpriteMaterial && Fe.setValue(R, "center", lt.center), Fe.setValue(R, "modelViewMatrix", lt.modelViewMatrix), Fe.setValue(R, "normalMatrix", lt.normalMatrix), Fe.setValue(R, "modelMatrix", lt.matrixWorld), ct.isShaderMaterial || ct.isRawShaderMaterial) {
        const Je = ct.uniformsGroups;
        for (let xr = 0, Bc = Je.length; xr < Bc; xr++)
          if (K.isWebGL2) {
            const qo = Je[xr];
            se.update(qo, Zn), se.bind(qo, Zn);
          } else
            console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.");
      }
      return Zn;
    }
    function re(P, Q) {
      P.ambientLightColor.needsUpdate = Q, P.lightProbe.needsUpdate = Q, P.directionalLights.needsUpdate = Q, P.directionalLightShadows.needsUpdate = Q, P.pointLights.needsUpdate = Q, P.pointLightShadows.needsUpdate = Q, P.spotLights.needsUpdate = Q, P.spotLightShadows.needsUpdate = Q, P.rectAreaLights.needsUpdate = Q, P.hemisphereLights.needsUpdate = Q;
    }
    function te(P) {
      return P.isMeshLambertMaterial || P.isMeshToonMaterial || P.isMeshPhongMaterial || P.isMeshStandardMaterial || P.isShadowMaterial || P.isShaderMaterial && P.lights === !0;
    }
    this.getActiveCubeFace = function() {
      return L;
    }, this.getActiveMipmapLevel = function() {
      return T;
    }, this.getRenderTarget = function() {
      return b;
    }, this.setRenderTargetTextures = function(P, Q, ot) {
      B.get(P.texture).__webglTexture = Q, B.get(P.depthTexture).__webglTexture = ot;
      const ct = B.get(P);
      ct.__hasExternalTextures = !0, ct.__hasExternalTextures && (ct.__autoAllocateDepthBuffer = ot === void 0, ct.__autoAllocateDepthBuffer || H.has("WEBGL_multisampled_render_to_texture") === !0 && (console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"), ct.__useRenderToTexture = !1));
    }, this.setRenderTargetFramebuffer = function(P, Q) {
      const ot = B.get(P);
      ot.__webglFramebuffer = Q, ot.__useDefaultFramebuffer = Q === void 0;
    }, this.setRenderTarget = function(P, Q = 0, ot = 0) {
      b = P, L = Q, T = ot;
      let ct = !0, lt = null, mt = !1, Ut = !1;
      if (P) {
        const Xt = B.get(P);
        Xt.__useDefaultFramebuffer !== void 0 ? (j.bindFramebuffer(R.FRAMEBUFFER, null), ct = !1) : Xt.__webglFramebuffer === void 0 ? _.setupRenderTarget(P) : Xt.__hasExternalTextures && _.rebindTextures(P, B.get(P.texture).__webglTexture, B.get(P.depthTexture).__webglTexture);
        const $t = P.texture;
        ($t.isData3DTexture || $t.isDataArrayTexture || $t.isCompressedArrayTexture) && (Ut = !0);
        const Jt = B.get(P).__webglFramebuffer;
        P.isWebGLCubeRenderTarget ? (Array.isArray(Jt[Q]) ? lt = Jt[Q][ot] : lt = Jt[Q], mt = !0) : K.isWebGL2 && P.samples > 0 && _.useMultisampledRTT(P) === !1 ? lt = B.get(P).__webglMultisampledFramebuffer : Array.isArray(Jt) ? lt = Jt[ot] : lt = Jt, E.copy(P.viewport), V.copy(P.scissor), G = P.scissorTest;
      } else
        E.copy(it).multiplyScalar(nt).floor(), V.copy(Mt).multiplyScalar(nt).floor(), G = wt;
      if (j.bindFramebuffer(R.FRAMEBUFFER, lt) && K.drawBuffers && ct && j.drawBuffers(P, lt), j.viewport(E), j.scissor(V), j.setScissorTest(G), mt) {
        const Xt = B.get(P.texture);
        R.framebufferTexture2D(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, R.TEXTURE_CUBE_MAP_POSITIVE_X + Q, Xt.__webglTexture, ot);
      } else if (Ut) {
        const Xt = B.get(P.texture), $t = Q || 0;
        R.framebufferTextureLayer(R.FRAMEBUFFER, R.COLOR_ATTACHMENT0, Xt.__webglTexture, ot || 0, $t);
      }
      U = -1;
    }, this.readRenderTargetPixels = function(P, Q, ot, ct, lt, mt, Ut) {
      if (!(P && P.isWebGLRenderTarget)) {
        console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");
        return;
      }
      let Bt = B.get(P).__webglFramebuffer;
      if (P.isWebGLCubeRenderTarget && Ut !== void 0 && (Bt = Bt[Ut]), Bt) {
        j.bindFramebuffer(R.FRAMEBUFFER, Bt);
        try {
          const Xt = P.texture, $t = Xt.format, Jt = Xt.type;
          if ($t !== un && At.convert($t) !== R.getParameter(R.IMPLEMENTATION_COLOR_READ_FORMAT)) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");
            return;
          }
          const ee = Jt === ds && (H.has("EXT_color_buffer_half_float") || K.isWebGL2 && H.has("EXT_color_buffer_float"));
          if (Jt !== qn && At.convert(Jt) !== R.getParameter(R.IMPLEMENTATION_COLOR_READ_TYPE) && // Edge and Chrome Mac < 52 (#9513)
          !(Jt === Hn && (K.isWebGL2 || H.has("OES_texture_float") || H.has("WEBGL_color_buffer_float"))) && // Chrome Mac >= 52 and Firefox
          !ee) {
            console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");
            return;
          }
          Q >= 0 && Q <= P.width - ct && ot >= 0 && ot <= P.height - lt && R.readPixels(Q, ot, ct, lt, At.convert($t), At.convert(Jt), mt);
        } finally {
          const Xt = b !== null ? B.get(b).__webglFramebuffer : null;
          j.bindFramebuffer(R.FRAMEBUFFER, Xt);
        }
      }
    }, this.copyFramebufferToTexture = function(P, Q, ot = 0) {
      const ct = Math.pow(2, -ot), lt = Math.floor(Q.image.width * ct), mt = Math.floor(Q.image.height * ct);
      _.setTexture2D(Q, 0), R.copyTexSubImage2D(R.TEXTURE_2D, ot, 0, 0, P.x, P.y, lt, mt), j.unbindTexture();
    }, this.copyTextureToTexture = function(P, Q, ot, ct = 0) {
      const lt = Q.image.width, mt = Q.image.height, Ut = At.convert(ot.format), Bt = At.convert(ot.type);
      _.setTexture2D(ot, 0), R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, ot.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, ot.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, ot.unpackAlignment), Q.isDataTexture ? R.texSubImage2D(R.TEXTURE_2D, ct, P.x, P.y, lt, mt, Ut, Bt, Q.image.data) : Q.isCompressedTexture ? R.compressedTexSubImage2D(R.TEXTURE_2D, ct, P.x, P.y, Q.mipmaps[0].width, Q.mipmaps[0].height, Ut, Q.mipmaps[0].data) : R.texSubImage2D(R.TEXTURE_2D, ct, P.x, P.y, Ut, Bt, Q.image), ct === 0 && ot.generateMipmaps && R.generateMipmap(R.TEXTURE_2D), j.unbindTexture();
    }, this.copyTextureToTexture3D = function(P, Q, ot, ct, lt = 0) {
      if (y.isWebGL1Renderer) {
        console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");
        return;
      }
      const mt = P.max.x - P.min.x + 1, Ut = P.max.y - P.min.y + 1, Bt = P.max.z - P.min.z + 1, Xt = At.convert(ct.format), $t = At.convert(ct.type);
      let Jt;
      if (ct.isData3DTexture)
        _.setTexture3D(ct, 0), Jt = R.TEXTURE_3D;
      else if (ct.isDataArrayTexture || ct.isCompressedArrayTexture)
        _.setTexture2DArray(ct, 0), Jt = R.TEXTURE_2D_ARRAY;
      else {
        console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");
        return;
      }
      R.pixelStorei(R.UNPACK_FLIP_Y_WEBGL, ct.flipY), R.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL, ct.premultiplyAlpha), R.pixelStorei(R.UNPACK_ALIGNMENT, ct.unpackAlignment);
      const ee = R.getParameter(R.UNPACK_ROW_LENGTH), Se = R.getParameter(R.UNPACK_IMAGE_HEIGHT), Ye = R.getParameter(R.UNPACK_SKIP_PIXELS), Re = R.getParameter(R.UNPACK_SKIP_ROWS), xn = R.getParameter(R.UNPACK_SKIP_IMAGES), _e = ot.isCompressedTexture ? ot.mipmaps[lt] : ot.image;
      R.pixelStorei(R.UNPACK_ROW_LENGTH, _e.width), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, _e.height), R.pixelStorei(R.UNPACK_SKIP_PIXELS, P.min.x), R.pixelStorei(R.UNPACK_SKIP_ROWS, P.min.y), R.pixelStorei(R.UNPACK_SKIP_IMAGES, P.min.z), ot.isDataTexture || ot.isData3DTexture ? R.texSubImage3D(Jt, lt, Q.x, Q.y, Q.z, mt, Ut, Bt, Xt, $t, _e.data) : ot.isCompressedArrayTexture ? (console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."), R.compressedTexSubImage3D(Jt, lt, Q.x, Q.y, Q.z, mt, Ut, Bt, Xt, _e.data)) : R.texSubImage3D(Jt, lt, Q.x, Q.y, Q.z, mt, Ut, Bt, Xt, $t, _e), R.pixelStorei(R.UNPACK_ROW_LENGTH, ee), R.pixelStorei(R.UNPACK_IMAGE_HEIGHT, Se), R.pixelStorei(R.UNPACK_SKIP_PIXELS, Ye), R.pixelStorei(R.UNPACK_SKIP_ROWS, Re), R.pixelStorei(R.UNPACK_SKIP_IMAGES, xn), lt === 0 && ct.generateMipmaps && R.generateMipmap(Jt), j.unbindTexture();
    }, this.initTexture = function(P) {
      P.isCubeTexture ? _.setTextureCube(P, 0) : P.isData3DTexture ? _.setTexture3D(P, 0) : P.isDataArrayTexture || P.isCompressedArrayTexture ? _.setTexture2DArray(P, 0) : _.setTexture2D(P, 0), j.unbindTexture();
    }, this.resetState = function() {
      L = 0, T = 0, b = null, j.reset(), Ht.reset();
    }, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  get coordinateSystem() {
    return An;
  }
  get outputColorSpace() {
    return this._outputColorSpace;
  }
  set outputColorSpace(t) {
    this._outputColorSpace = t;
    const e = this.getContext();
    e.drawingBufferColorSpace = t === Po ? "display-p3" : "srgb", e.unpackColorSpace = de.workingColorSpace === cr ? "display-p3" : "srgb";
  }
  get outputEncoding() {
    return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."), this.outputColorSpace === Pe ? hi : Kl;
  }
  set outputEncoding(t) {
    console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."), this.outputColorSpace = t === hi ? Pe : Ln;
  }
  get useLegacyLights() {
    return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."), this._useLegacyLights;
  }
  set useLegacyLights(t) {
    console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."), this._useLegacyLights = t;
  }
}
class Vm extends vc {
}
Vm.prototype.isWebGL1Renderer = !0;
class yc extends Ne {
  constructor() {
    super(), this.isScene = !0, this.type = "Scene", this.background = null, this.environment = null, this.fog = null, this.backgroundBlurriness = 0, this.backgroundIntensity = 1, this.overrideMaterial = null, typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe", { detail: this }));
  }
  copy(t, e) {
    return super.copy(t, e), t.background !== null && (this.background = t.background.clone()), t.environment !== null && (this.environment = t.environment.clone()), t.fog !== null && (this.fog = t.fog.clone()), this.backgroundBlurriness = t.backgroundBlurriness, this.backgroundIntensity = t.backgroundIntensity, t.overrideMaterial !== null && (this.overrideMaterial = t.overrideMaterial.clone()), this.matrixAutoUpdate = t.matrixAutoUpdate, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return this.fog !== null && (e.object.fog = this.fog.toJSON()), this.backgroundBlurriness > 0 && (e.object.backgroundBlurriness = this.backgroundBlurriness), this.backgroundIntensity !== 1 && (e.object.backgroundIntensity = this.backgroundIntensity), e;
  }
}
class Wm {
  constructor(t, e) {
    this.isInterleavedBuffer = !0, this.array = t, this.stride = e, this.count = t !== void 0 ? t.length / e : 0, this.usage = uo, this._updateRange = { offset: 0, count: -1 }, this.updateRanges = [], this.version = 0, this.uuid = Rn();
  }
  onUploadCallback() {
  }
  set needsUpdate(t) {
    t === !0 && this.version++;
  }
  get updateRange() {
    return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."), this._updateRange;
  }
  setUsage(t) {
    return this.usage = t, this;
  }
  addUpdateRange(t, e) {
    this.updateRanges.push({ start: t, count: e });
  }
  clearUpdateRanges() {
    this.updateRanges.length = 0;
  }
  copy(t) {
    return this.array = new t.array.constructor(t.array), this.count = t.count, this.stride = t.stride, this.usage = t.usage, this;
  }
  copyAt(t, e, n) {
    t *= this.stride, n *= e.stride;
    for (let s = 0, r = this.stride; s < r; s++)
      this.array[t + s] = e.array[n + s];
    return this;
  }
  set(t, e = 0) {
    return this.array.set(t, e), this;
  }
  clone(t) {
    t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Rn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = this.array.slice(0).buffer);
    const e = new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]), n = new this.constructor(e, this.stride);
    return n.setUsage(this.usage), n;
  }
  onUpload(t) {
    return this.onUploadCallback = t, this;
  }
  toJSON(t) {
    return t.arrayBuffers === void 0 && (t.arrayBuffers = {}), this.array.buffer._uuid === void 0 && (this.array.buffer._uuid = Rn()), t.arrayBuffers[this.array.buffer._uuid] === void 0 && (t.arrayBuffers[this.array.buffer._uuid] = Array.from(new Uint32Array(this.array.buffer))), {
      uuid: this.uuid,
      buffer: this.array.buffer._uuid,
      type: this.array.constructor.name,
      stride: this.stride
    };
  }
}
const He = /* @__PURE__ */ new D();
class Oo {
  constructor(t, e, n, s = !1) {
    this.isInterleavedBufferAttribute = !0, this.name = "", this.data = t, this.itemSize = e, this.offset = n, this.normalized = s;
  }
  get count() {
    return this.data.count;
  }
  get array() {
    return this.data.array;
  }
  set needsUpdate(t) {
    this.data.needsUpdate = t;
  }
  applyMatrix4(t) {
    for (let e = 0, n = this.data.count; e < n; e++)
      He.fromBufferAttribute(this, e), He.applyMatrix4(t), this.setXYZ(e, He.x, He.y, He.z);
    return this;
  }
  applyNormalMatrix(t) {
    for (let e = 0, n = this.count; e < n; e++)
      He.fromBufferAttribute(this, e), He.applyNormalMatrix(t), this.setXYZ(e, He.x, He.y, He.z);
    return this;
  }
  transformDirection(t) {
    for (let e = 0, n = this.count; e < n; e++)
      He.fromBufferAttribute(this, e), He.transformDirection(t), this.setXYZ(e, He.x, He.y, He.z);
    return this;
  }
  setX(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.data.array[t * this.data.stride + this.offset] = e, this;
  }
  setY(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.data.array[t * this.data.stride + this.offset + 1] = e, this;
  }
  setZ(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.data.array[t * this.data.stride + this.offset + 2] = e, this;
  }
  setW(t, e) {
    return this.normalized && (e = pe(e, this.array)), this.data.array[t * this.data.stride + this.offset + 3] = e, this;
  }
  getX(t) {
    let e = this.data.array[t * this.data.stride + this.offset];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  getY(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 1];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  getZ(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 2];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  getW(t) {
    let e = this.data.array[t * this.data.stride + this.offset + 3];
    return this.normalized && (e = wn(e, this.array)), e;
  }
  setXY(t, e, n) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = pe(e, this.array), n = pe(n, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this;
  }
  setXYZ(t, e, n, s) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = pe(e, this.array), n = pe(n, this.array), s = pe(s, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this;
  }
  setXYZW(t, e, n, s, r) {
    return t = t * this.data.stride + this.offset, this.normalized && (e = pe(e, this.array), n = pe(n, this.array), s = pe(s, this.array), r = pe(r, this.array)), this.data.array[t + 0] = e, this.data.array[t + 1] = n, this.data.array[t + 2] = s, this.data.array[t + 3] = r, this;
  }
  clone(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
      }
      return new Ge(new this.array.constructor(e), this.itemSize, this.normalized);
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.clone(t)), new Oo(t.interleavedBuffers[this.data.uuid], this.itemSize, this.offset, this.normalized);
  }
  toJSON(t) {
    if (t === void 0) {
      console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");
      const e = [];
      for (let n = 0; n < this.count; n++) {
        const s = n * this.data.stride + this.offset;
        for (let r = 0; r < this.itemSize; r++)
          e.push(this.data.array[s + r]);
      }
      return {
        itemSize: this.itemSize,
        type: this.array.constructor.name,
        array: e,
        normalized: this.normalized
      };
    } else
      return t.interleavedBuffers === void 0 && (t.interleavedBuffers = {}), t.interleavedBuffers[this.data.uuid] === void 0 && (t.interleavedBuffers[this.data.uuid] = this.data.toJSON(t)), {
        isInterleavedBufferAttribute: !0,
        itemSize: this.itemSize,
        data: this.data.uuid,
        offset: this.offset,
        normalized: this.normalized
      };
  }
}
class ps extends Ge {
  constructor(t, e, n, s = 1) {
    super(t, e, n), this.isInstancedBufferAttribute = !0, this.meshPerAttribute = s;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.meshPerAttribute = this.meshPerAttribute, t.isInstancedBufferAttribute = !0, t;
  }
}
const Ni = /* @__PURE__ */ new he(), ul = /* @__PURE__ */ new he(), Vs = [], fl = /* @__PURE__ */ new Oe(), Xm = /* @__PURE__ */ new he(), es = /* @__PURE__ */ new Me(), ns = /* @__PURE__ */ new ys();
class qm extends Me {
  constructor(t, e, n) {
    super(t, e), this.isInstancedMesh = !0, this.instanceMatrix = new ps(new Float32Array(n * 16), 16), this.instanceColor = null, this.count = n, this.boundingBox = null, this.boundingSphere = null;
    for (let s = 0; s < n; s++)
      this.setMatrixAt(s, Xm);
  }
  computeBoundingBox() {
    const t = this.geometry, e = this.count;
    this.boundingBox === null && (this.boundingBox = new Oe()), t.boundingBox === null && t.computeBoundingBox(), this.boundingBox.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ni), fl.copy(t.boundingBox).applyMatrix4(Ni), this.boundingBox.union(fl);
  }
  computeBoundingSphere() {
    const t = this.geometry, e = this.count;
    this.boundingSphere === null && (this.boundingSphere = new ys()), t.boundingSphere === null && t.computeBoundingSphere(), this.boundingSphere.makeEmpty();
    for (let n = 0; n < e; n++)
      this.getMatrixAt(n, Ni), ns.copy(t.boundingSphere).applyMatrix4(Ni), this.boundingSphere.union(ns);
  }
  copy(t, e) {
    return super.copy(t, e), this.instanceMatrix.copy(t.instanceMatrix), t.instanceColor !== null && (this.instanceColor = t.instanceColor.clone()), this.count = t.count, t.boundingBox !== null && (this.boundingBox = t.boundingBox.clone()), t.boundingSphere !== null && (this.boundingSphere = t.boundingSphere.clone()), this;
  }
  getColorAt(t, e) {
    e.fromArray(this.instanceColor.array, t * 3);
  }
  getMatrixAt(t, e) {
    e.fromArray(this.instanceMatrix.array, t * 16);
  }
  raycast(t, e) {
    const n = this.matrixWorld, s = this.count;
    if (es.geometry = this.geometry, es.material = this.material, es.material !== void 0 && (this.boundingSphere === null && this.computeBoundingSphere(), ns.copy(this.boundingSphere), ns.applyMatrix4(n), t.ray.intersectsSphere(ns) !== !1))
      for (let r = 0; r < s; r++) {
        this.getMatrixAt(r, Ni), ul.multiplyMatrices(n, Ni), es.matrixWorld = ul, es.raycast(t, Vs);
        for (let a = 0, o = Vs.length; a < o; a++) {
          const c = Vs[a];
          c.instanceId = r, c.object = this, e.push(c);
        }
        Vs.length = 0;
      }
  }
  setColorAt(t, e) {
    this.instanceColor === null && (this.instanceColor = new ps(new Float32Array(this.instanceMatrix.count * 3), 3)), e.toArray(this.instanceColor.array, t * 3);
  }
  setMatrixAt(t, e) {
    e.toArray(this.instanceMatrix.array, t * 16);
  }
  updateMorphTargets() {
  }
  dispose() {
    this.dispatchEvent({ type: "dispose" });
  }
}
class gn {
  constructor() {
    this.type = "Curve", this.arcLengthDivisions = 200;
  }
  // Virtual base class method to overwrite and implement in subclasses
  //	- t [0 .. 1]
  getPoint() {
    return console.warn("THREE.Curve: .getPoint() not implemented."), null;
  }
  // Get point at relative position in curve according to arc length
  // - u [0 .. 1]
  getPointAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getPoint(n, e);
  }
  // Get sequence of points using getPoint( t )
  getPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return e;
  }
  // Get sequence of points using getPointAt( u )
  getSpacedPoints(t = 5) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPointAt(n / t));
    return e;
  }
  // Get total curve arc length
  getLength() {
    const t = this.getLengths();
    return t[t.length - 1];
  }
  // Get list of cumulative segment lengths
  getLengths(t = this.arcLengthDivisions) {
    if (this.cacheArcLengths && this.cacheArcLengths.length === t + 1 && !this.needsUpdate)
      return this.cacheArcLengths;
    this.needsUpdate = !1;
    const e = [];
    let n, s = this.getPoint(0), r = 0;
    e.push(0);
    for (let a = 1; a <= t; a++)
      n = this.getPoint(a / t), r += n.distanceTo(s), e.push(r), s = n;
    return this.cacheArcLengths = e, e;
  }
  updateArcLengths() {
    this.needsUpdate = !0, this.getLengths();
  }
  // Given u ( 0 .. 1 ), get a t to find p. This gives you points which are equidistant
  getUtoTmapping(t, e) {
    const n = this.getLengths();
    let s = 0;
    const r = n.length;
    let a;
    e ? a = e : a = t * n[r - 1];
    let o = 0, c = r - 1, l;
    for (; o <= c; )
      if (s = Math.floor(o + (c - o) / 2), l = n[s] - a, l < 0)
        o = s + 1;
      else if (l > 0)
        c = s - 1;
      else {
        c = s;
        break;
      }
    if (s = c, n[s] === a)
      return s / (r - 1);
    const h = n[s], f = n[s + 1] - h, p = (a - h) / f;
    return (s + p) / (r - 1);
  }
  // Returns a unit vector tangent at t
  // In case any sub curve does not implement its tangent derivation,
  // 2 points a small delta apart will be used to find its gradient
  // which seems to give a reasonable approximation
  getTangent(t, e) {
    let s = t - 1e-4, r = t + 1e-4;
    s < 0 && (s = 0), r > 1 && (r = 1);
    const a = this.getPoint(s), o = this.getPoint(r), c = e || (a.isVector2 ? new xt() : new D());
    return c.copy(o).sub(a).normalize(), c;
  }
  getTangentAt(t, e) {
    const n = this.getUtoTmapping(t);
    return this.getTangent(n, e);
  }
  computeFrenetFrames(t, e) {
    const n = new D(), s = [], r = [], a = [], o = new D(), c = new he();
    for (let p = 0; p <= t; p++) {
      const g = p / t;
      s[p] = this.getTangentAt(g, new D());
    }
    r[0] = new D(), a[0] = new D();
    let l = Number.MAX_VALUE;
    const h = Math.abs(s[0].x), u = Math.abs(s[0].y), f = Math.abs(s[0].z);
    h <= l && (l = h, n.set(1, 0, 0)), u <= l && (l = u, n.set(0, 1, 0)), f <= l && n.set(0, 0, 1), o.crossVectors(s[0], n).normalize(), r[0].crossVectors(s[0], o), a[0].crossVectors(s[0], r[0]);
    for (let p = 1; p <= t; p++) {
      if (r[p] = r[p - 1].clone(), a[p] = a[p - 1].clone(), o.crossVectors(s[p - 1], s[p]), o.length() > Number.EPSILON) {
        o.normalize();
        const g = Math.acos(Le(s[p - 1].dot(s[p]), -1, 1));
        r[p].applyMatrix4(c.makeRotationAxis(o, g));
      }
      a[p].crossVectors(s[p], r[p]);
    }
    if (e === !0) {
      let p = Math.acos(Le(r[0].dot(r[t]), -1, 1));
      p /= t, s[0].dot(o.crossVectors(r[0], r[t])) > 0 && (p = -p);
      for (let g = 1; g <= t; g++)
        r[g].applyMatrix4(c.makeRotationAxis(s[g], p * g)), a[g].crossVectors(s[g], r[g]);
    }
    return {
      tangents: s,
      normals: r,
      binormals: a
    };
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
  toJSON() {
    const t = {
      metadata: {
        version: 4.6,
        type: "Curve",
        generator: "Curve.toJSON"
      }
    };
    return t.arcLengthDivisions = this.arcLengthDivisions, t.type = this.type, t;
  }
  fromJSON(t) {
    return this.arcLengthDivisions = t.arcLengthDivisions, this;
  }
}
class Fo extends gn {
  constructor(t = 0, e = 0, n = 1, s = 1, r = 0, a = Math.PI * 2, o = !1, c = 0) {
    super(), this.isEllipseCurve = !0, this.type = "EllipseCurve", this.aX = t, this.aY = e, this.xRadius = n, this.yRadius = s, this.aStartAngle = r, this.aEndAngle = a, this.aClockwise = o, this.aRotation = c;
  }
  getPoint(t, e) {
    const n = e || new xt(), s = Math.PI * 2;
    let r = this.aEndAngle - this.aStartAngle;
    const a = Math.abs(r) < Number.EPSILON;
    for (; r < 0; ) r += s;
    for (; r > s; ) r -= s;
    r < Number.EPSILON && (a ? r = 0 : r = s), this.aClockwise === !0 && !a && (r === s ? r = -s : r = r - s);
    const o = this.aStartAngle + t * r;
    let c = this.aX + this.xRadius * Math.cos(o), l = this.aY + this.yRadius * Math.sin(o);
    if (this.aRotation !== 0) {
      const h = Math.cos(this.aRotation), u = Math.sin(this.aRotation), f = c - this.aX, p = l - this.aY;
      c = f * h - p * u + this.aX, l = f * u + p * h + this.aY;
    }
    return n.set(c, l);
  }
  copy(t) {
    return super.copy(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.aX = this.aX, t.aY = this.aY, t.xRadius = this.xRadius, t.yRadius = this.yRadius, t.aStartAngle = this.aStartAngle, t.aEndAngle = this.aEndAngle, t.aClockwise = this.aClockwise, t.aRotation = this.aRotation, t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.aX = t.aX, this.aY = t.aY, this.xRadius = t.xRadius, this.yRadius = t.yRadius, this.aStartAngle = t.aStartAngle, this.aEndAngle = t.aEndAngle, this.aClockwise = t.aClockwise, this.aRotation = t.aRotation, this;
  }
}
class Ym extends Fo {
  constructor(t, e, n, s, r, a) {
    super(t, e, n, n, s, r, a), this.isArcCurve = !0, this.type = "ArcCurve";
  }
}
function zo() {
  let i = 0, t = 0, e = 0, n = 0;
  function s(r, a, o, c) {
    i = r, t = o, e = -3 * r + 3 * a - 2 * o - c, n = 2 * r - 2 * a + o + c;
  }
  return {
    initCatmullRom: function(r, a, o, c, l) {
      s(a, o, l * (o - r), l * (c - a));
    },
    initNonuniformCatmullRom: function(r, a, o, c, l, h, u) {
      let f = (a - r) / l - (o - r) / (l + h) + (o - a) / h, p = (o - a) / h - (c - a) / (h + u) + (c - o) / u;
      f *= h, p *= h, s(a, o, f, p);
    },
    calc: function(r) {
      const a = r * r, o = a * r;
      return i + t * r + e * a + n * o;
    }
  };
}
const Ws = /* @__PURE__ */ new D(), jr = /* @__PURE__ */ new zo(), $r = /* @__PURE__ */ new zo(), Zr = /* @__PURE__ */ new zo();
class Bo extends gn {
  constructor(t = [], e = !1, n = "centripetal", s = 0.5) {
    super(), this.isCatmullRomCurve3 = !0, this.type = "CatmullRomCurve3", this.points = t, this.closed = e, this.curveType = n, this.tension = s;
  }
  getPoint(t, e = new D()) {
    const n = e, s = this.points, r = s.length, a = (r - (this.closed ? 0 : 1)) * t;
    let o = Math.floor(a), c = a - o;
    this.closed ? o += o > 0 ? 0 : (Math.floor(Math.abs(o) / r) + 1) * r : c === 0 && o === r - 1 && (o = r - 2, c = 1);
    let l, h;
    this.closed || o > 0 ? l = s[(o - 1) % r] : (Ws.subVectors(s[0], s[1]).add(s[0]), l = Ws);
    const u = s[o % r], f = s[(o + 1) % r];
    if (this.closed || o + 2 < r ? h = s[(o + 2) % r] : (Ws.subVectors(s[r - 1], s[r - 2]).add(s[r - 1]), h = Ws), this.curveType === "centripetal" || this.curveType === "chordal") {
      const p = this.curveType === "chordal" ? 0.5 : 0.25;
      let g = Math.pow(l.distanceToSquared(u), p), x = Math.pow(u.distanceToSquared(f), p), m = Math.pow(f.distanceToSquared(h), p);
      x < 1e-4 && (x = 1), g < 1e-4 && (g = x), m < 1e-4 && (m = x), jr.initNonuniformCatmullRom(l.x, u.x, f.x, h.x, g, x, m), $r.initNonuniformCatmullRom(l.y, u.y, f.y, h.y, g, x, m), Zr.initNonuniformCatmullRom(l.z, u.z, f.z, h.z, g, x, m);
    } else this.curveType === "catmullrom" && (jr.initCatmullRom(l.x, u.x, f.x, h.x, this.tension), $r.initCatmullRom(l.y, u.y, f.y, h.y, this.tension), Zr.initCatmullRom(l.z, u.z, f.z, h.z, this.tension));
    return n.set(
      jr.calc(c),
      $r.calc(c),
      Zr.calc(c)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t.closed = this.closed, t.curveType = this.curveType, t.tension = this.tension, t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new D().fromArray(s));
    }
    return this.closed = t.closed, this.curveType = t.curveType, this.tension = t.tension, this;
  }
}
function dl(i, t, e, n, s) {
  const r = (n - t) * 0.5, a = (s - e) * 0.5, o = i * i, c = i * o;
  return (2 * e - 2 * n + r + a) * c + (-3 * e + 3 * n - 2 * r - a) * o + r * i + e;
}
function jm(i, t) {
  const e = 1 - i;
  return e * e * t;
}
function $m(i, t) {
  return 2 * (1 - i) * i * t;
}
function Zm(i, t) {
  return i * i * t;
}
function ls(i, t, e, n) {
  return jm(i, t) + $m(i, e) + Zm(i, n);
}
function Km(i, t) {
  const e = 1 - i;
  return e * e * e * t;
}
function Jm(i, t) {
  const e = 1 - i;
  return 3 * e * e * i * t;
}
function Qm(i, t) {
  return 3 * (1 - i) * i * i * t;
}
function t0(i, t) {
  return i * i * i * t;
}
function cs(i, t, e, n, s) {
  return Km(i, t) + Jm(i, e) + Qm(i, n) + t0(i, s);
}
class Mc extends gn {
  constructor(t = new xt(), e = new xt(), n = new xt(), s = new xt()) {
    super(), this.isCubicBezierCurve = !0, this.type = "CubicBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new xt()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      cs(t, s.x, r.x, a.x, o.x),
      cs(t, s.y, r.y, a.y, o.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class e0 extends gn {
  constructor(t = new D(), e = new D(), n = new D(), s = new D()) {
    super(), this.isCubicBezierCurve3 = !0, this.type = "CubicBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n, this.v3 = s;
  }
  getPoint(t, e = new D()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2, o = this.v3;
    return n.set(
      cs(t, s.x, r.x, a.x, o.x),
      cs(t, s.y, r.y, a.y, o.y),
      cs(t, s.z, r.z, a.z, o.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this.v3.copy(t.v3), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t.v3 = this.v3.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this.v3.fromArray(t.v3), this;
  }
}
class Sc extends gn {
  constructor(t = new xt(), e = new xt()) {
    super(), this.isLineCurve = !0, this.type = "LineCurve", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new xt()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new xt()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class n0 extends gn {
  constructor(t = new D(), e = new D()) {
    super(), this.isLineCurve3 = !0, this.type = "LineCurve3", this.v1 = t, this.v2 = e;
  }
  getPoint(t, e = new D()) {
    const n = e;
    return t === 1 ? n.copy(this.v2) : (n.copy(this.v2).sub(this.v1), n.multiplyScalar(t).add(this.v1)), n;
  }
  // Line curve is linear, so we can overwrite default getPointAt
  getPointAt(t, e) {
    return this.getPoint(t, e);
  }
  getTangent(t, e = new D()) {
    return e.subVectors(this.v2, this.v1).normalize();
  }
  getTangentAt(t, e) {
    return this.getTangent(t, e);
  }
  copy(t) {
    return super.copy(t), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class bc extends gn {
  constructor(t = new xt(), e = new xt(), n = new xt()) {
    super(), this.isQuadraticBezierCurve = !0, this.type = "QuadraticBezierCurve", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new xt()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(
      ls(t, s.x, r.x, a.x),
      ls(t, s.y, r.y, a.y)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class i0 extends gn {
  constructor(t = new D(), e = new D(), n = new D()) {
    super(), this.isQuadraticBezierCurve3 = !0, this.type = "QuadraticBezierCurve3", this.v0 = t, this.v1 = e, this.v2 = n;
  }
  getPoint(t, e = new D()) {
    const n = e, s = this.v0, r = this.v1, a = this.v2;
    return n.set(
      ls(t, s.x, r.x, a.x),
      ls(t, s.y, r.y, a.y),
      ls(t, s.z, r.z, a.z)
    ), n;
  }
  copy(t) {
    return super.copy(t), this.v0.copy(t.v0), this.v1.copy(t.v1), this.v2.copy(t.v2), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.v0 = this.v0.toArray(), t.v1 = this.v1.toArray(), t.v2 = this.v2.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.v0.fromArray(t.v0), this.v1.fromArray(t.v1), this.v2.fromArray(t.v2), this;
  }
}
class Ec extends gn {
  constructor(t = []) {
    super(), this.isSplineCurve = !0, this.type = "SplineCurve", this.points = t;
  }
  getPoint(t, e = new xt()) {
    const n = e, s = this.points, r = (s.length - 1) * t, a = Math.floor(r), o = r - a, c = s[a === 0 ? a : a - 1], l = s[a], h = s[a > s.length - 2 ? s.length - 1 : a + 1], u = s[a > s.length - 3 ? s.length - 1 : a + 2];
    return n.set(
      dl(o, c.x, l.x, h.x, u.x),
      dl(o, c.y, l.y, h.y, u.y)
    ), n;
  }
  copy(t) {
    super.copy(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.points = [];
    for (let e = 0, n = this.points.length; e < n; e++) {
      const s = this.points[e];
      t.points.push(s.toArray());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.points = [];
    for (let e = 0, n = t.points.length; e < n; e++) {
      const s = t.points[e];
      this.points.push(new xt().fromArray(s));
    }
    return this;
  }
}
var _o = /* @__PURE__ */ Object.freeze({
  __proto__: null,
  ArcCurve: Ym,
  CatmullRomCurve3: Bo,
  CubicBezierCurve: Mc,
  CubicBezierCurve3: e0,
  EllipseCurve: Fo,
  LineCurve: Sc,
  LineCurve3: n0,
  QuadraticBezierCurve: bc,
  QuadraticBezierCurve3: i0,
  SplineCurve: Ec
});
class s0 extends gn {
  constructor() {
    super(), this.type = "CurvePath", this.curves = [], this.autoClose = !1;
  }
  add(t) {
    this.curves.push(t);
  }
  closePath() {
    const t = this.curves[0].getPoint(0), e = this.curves[this.curves.length - 1].getPoint(1);
    if (!t.equals(e)) {
      const n = t.isVector2 === !0 ? "LineCurve" : "LineCurve3";
      this.curves.push(new _o[n](e, t));
    }
    return this;
  }
  // To get accurate point with reference to
  // entire path distance at time t,
  // following has to be done:
  // 1. Length of each sub path have to be known
  // 2. Locate and identify type of curve
  // 3. Get t for the curve
  // 4. Return curve.getPointAt(t')
  getPoint(t, e) {
    const n = t * this.getLength(), s = this.getCurveLengths();
    let r = 0;
    for (; r < s.length; ) {
      if (s[r] >= n) {
        const a = s[r] - n, o = this.curves[r], c = o.getLength(), l = c === 0 ? 0 : 1 - a / c;
        return o.getPointAt(l, e);
      }
      r++;
    }
    return null;
  }
  // We cannot use the default THREE.Curve getPoint() with getLength() because in
  // THREE.Curve, getLength() depends on getPoint() but in THREE.CurvePath
  // getPoint() depends on getLength
  getLength() {
    const t = this.getCurveLengths();
    return t[t.length - 1];
  }
  // cacheLengths must be recalculated.
  updateArcLengths() {
    this.needsUpdate = !0, this.cacheLengths = null, this.getCurveLengths();
  }
  // Compute lengths and cache them
  // We cannot overwrite getLengths() because UtoT mapping uses it.
  getCurveLengths() {
    if (this.cacheLengths && this.cacheLengths.length === this.curves.length)
      return this.cacheLengths;
    const t = [];
    let e = 0;
    for (let n = 0, s = this.curves.length; n < s; n++)
      e += this.curves[n].getLength(), t.push(e);
    return this.cacheLengths = t, t;
  }
  getSpacedPoints(t = 40) {
    const e = [];
    for (let n = 0; n <= t; n++)
      e.push(this.getPoint(n / t));
    return this.autoClose && e.push(e[0]), e;
  }
  getPoints(t = 12) {
    const e = [];
    let n;
    for (let s = 0, r = this.curves; s < r.length; s++) {
      const a = r[s], o = a.isEllipseCurve ? t * 2 : a.isLineCurve || a.isLineCurve3 ? 1 : a.isSplineCurve ? t * a.points.length : t, c = a.getPoints(o);
      for (let l = 0; l < c.length; l++) {
        const h = c[l];
        n && n.equals(h) || (e.push(h), n = h);
      }
    }
    return this.autoClose && e.length > 1 && !e[e.length - 1].equals(e[0]) && e.push(e[0]), e;
  }
  copy(t) {
    super.copy(t), this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(s.clone());
    }
    return this.autoClose = t.autoClose, this;
  }
  toJSON() {
    const t = super.toJSON();
    t.autoClose = this.autoClose, t.curves = [];
    for (let e = 0, n = this.curves.length; e < n; e++) {
      const s = this.curves[e];
      t.curves.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.autoClose = t.autoClose, this.curves = [];
    for (let e = 0, n = t.curves.length; e < n; e++) {
      const s = t.curves[e];
      this.curves.push(new _o[s.type]().fromJSON(s));
    }
    return this;
  }
}
let Cn = class extends s0 {
  constructor(t) {
    super(), this.type = "Path", this.currentPoint = new xt(), t && this.setFromPoints(t);
  }
  setFromPoints(t) {
    this.moveTo(t[0].x, t[0].y);
    for (let e = 1, n = t.length; e < n; e++)
      this.lineTo(t[e].x, t[e].y);
    return this;
  }
  moveTo(t, e) {
    return this.currentPoint.set(t, e), this;
  }
  lineTo(t, e) {
    const n = new Sc(this.currentPoint.clone(), new xt(t, e));
    return this.curves.push(n), this.currentPoint.set(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    const r = new bc(
      this.currentPoint.clone(),
      new xt(t, e),
      new xt(n, s)
    );
    return this.curves.push(r), this.currentPoint.set(n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, a) {
    const o = new Mc(
      this.currentPoint.clone(),
      new xt(t, e),
      new xt(n, s),
      new xt(r, a)
    );
    return this.curves.push(o), this.currentPoint.set(r, a), this;
  }
  splineThru(t) {
    const e = [this.currentPoint.clone()].concat(t), n = new Ec(e);
    return this.curves.push(n), this.currentPoint.copy(t[t.length - 1]), this;
  }
  arc(t, e, n, s, r, a) {
    const o = this.currentPoint.x, c = this.currentPoint.y;
    return this.absarc(
      t + o,
      e + c,
      n,
      s,
      r,
      a
    ), this;
  }
  absarc(t, e, n, s, r, a) {
    return this.absellipse(t, e, n, n, s, r, a), this;
  }
  ellipse(t, e, n, s, r, a, o, c) {
    const l = this.currentPoint.x, h = this.currentPoint.y;
    return this.absellipse(t + l, e + h, n, s, r, a, o, c), this;
  }
  absellipse(t, e, n, s, r, a, o, c) {
    const l = new Fo(t, e, n, s, r, a, o, c);
    if (this.curves.length > 0) {
      const u = l.getPoint(0);
      u.equals(this.currentPoint) || this.lineTo(u.x, u.y);
    }
    this.curves.push(l);
    const h = l.getPoint(1);
    return this.currentPoint.copy(h), this;
  }
  copy(t) {
    return super.copy(t), this.currentPoint.copy(t.currentPoint), this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.currentPoint = this.currentPoint.toArray(), t;
  }
  fromJSON(t) {
    return super.fromJSON(t), this.currentPoint.fromArray(t.currentPoint), this;
  }
};
class ko extends qe {
  constructor(t = 1, e = 1, n = 1, s = 32, r = 1, a = !1, o = 0, c = Math.PI * 2) {
    super(), this.type = "CylinderGeometry", this.parameters = {
      radiusTop: t,
      radiusBottom: e,
      height: n,
      radialSegments: s,
      heightSegments: r,
      openEnded: a,
      thetaStart: o,
      thetaLength: c
    };
    const l = this;
    s = Math.floor(s), r = Math.floor(r);
    const h = [], u = [], f = [], p = [];
    let g = 0;
    const x = [], m = n / 2;
    let d = 0;
    w(), a === !1 && (t > 0 && y(!0), e > 0 && y(!1)), this.setIndex(h), this.setAttribute("position", new be(u, 3)), this.setAttribute("normal", new be(f, 3)), this.setAttribute("uv", new be(p, 2));
    function w() {
      const v = new D(), L = new D();
      let T = 0;
      const b = (e - t) / n;
      for (let U = 0; U <= r; U++) {
        const M = [], E = U / r, V = E * (e - t) + t;
        for (let G = 0; G <= s; G++) {
          const tt = G / s, F = tt * c + o, $ = Math.sin(F), J = Math.cos(F);
          L.x = V * $, L.y = -E * n + m, L.z = V * J, u.push(L.x, L.y, L.z), v.set($, b, J).normalize(), f.push(v.x, v.y, v.z), p.push(tt, 1 - E), M.push(g++);
        }
        x.push(M);
      }
      for (let U = 0; U < s; U++)
        for (let M = 0; M < r; M++) {
          const E = x[M][U], V = x[M + 1][U], G = x[M + 1][U + 1], tt = x[M][U + 1];
          h.push(E, V, tt), h.push(V, G, tt), T += 6;
        }
      l.addGroup(d, T, 0), d += T;
    }
    function y(v) {
      const L = g, T = new xt(), b = new D();
      let U = 0;
      const M = v === !0 ? t : e, E = v === !0 ? 1 : -1;
      for (let G = 1; G <= s; G++)
        u.push(0, m * E, 0), f.push(0, E, 0), p.push(0.5, 0.5), g++;
      const V = g;
      for (let G = 0; G <= s; G++) {
        const F = G / s * c + o, $ = Math.cos(F), J = Math.sin(F);
        b.x = M * J, b.y = m * E, b.z = M * $, u.push(b.x, b.y, b.z), f.push(0, E, 0), T.x = $ * 0.5 + 0.5, T.y = J * 0.5 * E + 0.5, p.push(T.x, T.y), g++;
      }
      for (let G = 0; G < s; G++) {
        const tt = L + G, F = V + G;
        v === !0 ? h.push(F, F + 1, tt) : h.push(F + 1, F, tt), U += 3;
      }
      l.addGroup(d, U, v === !0 ? 1 : 2), d += U;
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new ko(t.radiusTop, t.radiusBottom, t.height, t.radialSegments, t.heightSegments, t.openEnded, t.thetaStart, t.thetaLength);
  }
}
class ui extends Cn {
  constructor(t) {
    super(t), this.uuid = Rn(), this.type = "Shape", this.holes = [];
  }
  getPointsHoles(t) {
    const e = [];
    for (let n = 0, s = this.holes.length; n < s; n++)
      e[n] = this.holes[n].getPoints(t);
    return e;
  }
  // get points of shape and holes (keypoints based on segments parameter)
  extractPoints(t) {
    return {
      shape: this.getPoints(t),
      holes: this.getPointsHoles(t)
    };
  }
  copy(t) {
    super.copy(t), this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const s = t.holes[e];
      this.holes.push(s.clone());
    }
    return this;
  }
  toJSON() {
    const t = super.toJSON();
    t.uuid = this.uuid, t.holes = [];
    for (let e = 0, n = this.holes.length; e < n; e++) {
      const s = this.holes[e];
      t.holes.push(s.toJSON());
    }
    return t;
  }
  fromJSON(t) {
    super.fromJSON(t), this.uuid = t.uuid, this.holes = [];
    for (let e = 0, n = t.holes.length; e < n; e++) {
      const s = t.holes[e];
      this.holes.push(new Cn().fromJSON(s));
    }
    return this;
  }
}
const r0 = {
  triangulate: function(i, t, e = 2) {
    const n = t && t.length, s = n ? t[0] * e : i.length;
    let r = wc(i, 0, s, e, !0);
    const a = [];
    if (!r || r.next === r.prev) return a;
    let o, c, l, h, u, f, p;
    if (n && (r = h0(i, t, r, e)), i.length > 80 * e) {
      o = l = i[0], c = h = i[1];
      for (let g = e; g < s; g += e)
        u = i[g], f = i[g + 1], u < o && (o = u), f < c && (c = f), u > l && (l = u), f > h && (h = f);
      p = Math.max(l - o, h - c), p = p !== 0 ? 32767 / p : 0;
    }
    return ms(r, a, e, o, c, p, 0), a;
  }
};
function wc(i, t, e, n, s) {
  let r, a;
  if (s === M0(i, t, e, n) > 0)
    for (r = t; r < e; r += n) a = pl(r, i[r], i[r + 1], a);
  else
    for (r = e - n; r >= t; r -= n) a = pl(r, i[r], i[r + 1], a);
  return a && ur(a, a.next) && (xs(a), a = a.next), a;
}
function di(i, t) {
  if (!i) return i;
  t || (t = i);
  let e = i, n;
  do
    if (n = !1, !e.steiner && (ur(e, e.next) || ve(e.prev, e, e.next) === 0)) {
      if (xs(e), e = t = e.prev, e === e.next) break;
      n = !0;
    } else
      e = e.next;
  while (n || e !== t);
  return t;
}
function ms(i, t, e, n, s, r, a) {
  if (!i) return;
  !a && r && m0(i, n, s, r);
  let o = i, c, l;
  for (; i.prev !== i.next; ) {
    if (c = i.prev, l = i.next, r ? a0(i, n, s, r) : o0(i)) {
      t.push(c.i / e | 0), t.push(i.i / e | 0), t.push(l.i / e | 0), xs(i), i = l.next, o = l.next;
      continue;
    }
    if (i = l, i === o) {
      a ? a === 1 ? (i = l0(di(i), t, e), ms(i, t, e, n, s, r, 2)) : a === 2 && c0(i, t, e, n, s, r) : ms(di(i), t, e, n, s, r, 1);
      break;
    }
  }
}
function o0(i) {
  const t = i.prev, e = i, n = i.next;
  if (ve(t, e, n) >= 0) return !1;
  const s = t.x, r = e.x, a = n.x, o = t.y, c = e.y, l = n.y, h = s < r ? s < a ? s : a : r < a ? r : a, u = o < c ? o < l ? o : l : c < l ? c : l, f = s > r ? s > a ? s : a : r > a ? r : a, p = o > c ? o > l ? o : l : c > l ? c : l;
  let g = n.next;
  for (; g !== t; ) {
    if (g.x >= h && g.x <= f && g.y >= u && g.y <= p && ki(s, o, r, c, a, l, g.x, g.y) && ve(g.prev, g, g.next) >= 0) return !1;
    g = g.next;
  }
  return !0;
}
function a0(i, t, e, n) {
  const s = i.prev, r = i, a = i.next;
  if (ve(s, r, a) >= 0) return !1;
  const o = s.x, c = r.x, l = a.x, h = s.y, u = r.y, f = a.y, p = o < c ? o < l ? o : l : c < l ? c : l, g = h < u ? h < f ? h : f : u < f ? u : f, x = o > c ? o > l ? o : l : c > l ? c : l, m = h > u ? h > f ? h : f : u > f ? u : f, d = vo(p, g, t, e, n), w = vo(x, m, t, e, n);
  let y = i.prevZ, v = i.nextZ;
  for (; y && y.z >= d && v && v.z <= w; ) {
    if (y.x >= p && y.x <= x && y.y >= g && y.y <= m && y !== s && y !== a && ki(o, h, c, u, l, f, y.x, y.y) && ve(y.prev, y, y.next) >= 0 || (y = y.prevZ, v.x >= p && v.x <= x && v.y >= g && v.y <= m && v !== s && v !== a && ki(o, h, c, u, l, f, v.x, v.y) && ve(v.prev, v, v.next) >= 0)) return !1;
    v = v.nextZ;
  }
  for (; y && y.z >= d; ) {
    if (y.x >= p && y.x <= x && y.y >= g && y.y <= m && y !== s && y !== a && ki(o, h, c, u, l, f, y.x, y.y) && ve(y.prev, y, y.next) >= 0) return !1;
    y = y.prevZ;
  }
  for (; v && v.z <= w; ) {
    if (v.x >= p && v.x <= x && v.y >= g && v.y <= m && v !== s && v !== a && ki(o, h, c, u, l, f, v.x, v.y) && ve(v.prev, v, v.next) >= 0) return !1;
    v = v.nextZ;
  }
  return !0;
}
function l0(i, t, e) {
  let n = i;
  do {
    const s = n.prev, r = n.next.next;
    !ur(s, r) && Tc(s, n, n.next, r) && gs(s, r) && gs(r, s) && (t.push(s.i / e | 0), t.push(n.i / e | 0), t.push(r.i / e | 0), xs(n), xs(n.next), n = i = r), n = n.next;
  } while (n !== i);
  return di(n);
}
function c0(i, t, e, n, s, r) {
  let a = i;
  do {
    let o = a.next.next;
    for (; o !== a.prev; ) {
      if (a.i !== o.i && _0(a, o)) {
        let c = Ac(a, o);
        a = di(a, a.next), c = di(c, c.next), ms(a, t, e, n, s, r, 0), ms(c, t, e, n, s, r, 0);
        return;
      }
      o = o.next;
    }
    a = a.next;
  } while (a !== i);
}
function h0(i, t, e, n) {
  const s = [];
  let r, a, o, c, l;
  for (r = 0, a = t.length; r < a; r++)
    o = t[r] * n, c = r < a - 1 ? t[r + 1] * n : i.length, l = wc(i, o, c, n, !1), l === l.next && (l.steiner = !0), s.push(x0(l));
  for (s.sort(u0), r = 0; r < s.length; r++)
    e = f0(s[r], e);
  return e;
}
function u0(i, t) {
  return i.x - t.x;
}
function f0(i, t) {
  const e = d0(i, t);
  if (!e)
    return t;
  const n = Ac(e, i);
  return di(n, n.next), di(e, e.next);
}
function d0(i, t) {
  let e = t, n = -1 / 0, s;
  const r = i.x, a = i.y;
  do {
    if (a <= e.y && a >= e.next.y && e.next.y !== e.y) {
      const f = e.x + (a - e.y) * (e.next.x - e.x) / (e.next.y - e.y);
      if (f <= r && f > n && (n = f, s = e.x < e.next.x ? e : e.next, f === r))
        return s;
    }
    e = e.next;
  } while (e !== t);
  if (!s) return null;
  const o = s, c = s.x, l = s.y;
  let h = 1 / 0, u;
  e = s;
  do
    r >= e.x && e.x >= c && r !== e.x && ki(a < l ? r : n, a, c, l, a < l ? n : r, a, e.x, e.y) && (u = Math.abs(a - e.y) / (r - e.x), gs(e, i) && (u < h || u === h && (e.x > s.x || e.x === s.x && p0(s, e))) && (s = e, h = u)), e = e.next;
  while (e !== o);
  return s;
}
function p0(i, t) {
  return ve(i.prev, i, t.prev) < 0 && ve(t.next, i, i.next) < 0;
}
function m0(i, t, e, n) {
  let s = i;
  do
    s.z === 0 && (s.z = vo(s.x, s.y, t, e, n)), s.prevZ = s.prev, s.nextZ = s.next, s = s.next;
  while (s !== i);
  s.prevZ.nextZ = null, s.prevZ = null, g0(s);
}
function g0(i) {
  let t, e, n, s, r, a, o, c, l = 1;
  do {
    for (e = i, i = null, r = null, a = 0; e; ) {
      for (a++, n = e, o = 0, t = 0; t < l && (o++, n = n.nextZ, !!n); t++)
        ;
      for (c = l; o > 0 || c > 0 && n; )
        o !== 0 && (c === 0 || !n || e.z <= n.z) ? (s = e, e = e.nextZ, o--) : (s = n, n = n.nextZ, c--), r ? r.nextZ = s : i = s, s.prevZ = r, r = s;
      e = n;
    }
    r.nextZ = null, l *= 2;
  } while (a > 1);
  return i;
}
function vo(i, t, e, n, s) {
  return i = (i - e) * s | 0, t = (t - n) * s | 0, i = (i | i << 8) & 16711935, i = (i | i << 4) & 252645135, i = (i | i << 2) & 858993459, i = (i | i << 1) & 1431655765, t = (t | t << 8) & 16711935, t = (t | t << 4) & 252645135, t = (t | t << 2) & 858993459, t = (t | t << 1) & 1431655765, i | t << 1;
}
function x0(i) {
  let t = i, e = i;
  do
    (t.x < e.x || t.x === e.x && t.y < e.y) && (e = t), t = t.next;
  while (t !== i);
  return e;
}
function ki(i, t, e, n, s, r, a, o) {
  return (s - a) * (t - o) >= (i - a) * (r - o) && (i - a) * (n - o) >= (e - a) * (t - o) && (e - a) * (r - o) >= (s - a) * (n - o);
}
function _0(i, t) {
  return i.next.i !== t.i && i.prev.i !== t.i && !v0(i, t) && // dones't intersect other edges
  (gs(i, t) && gs(t, i) && y0(i, t) && // locally visible
  (ve(i.prev, i, t.prev) || ve(i, t.prev, t)) || // does not create opposite-facing sectors
  ur(i, t) && ve(i.prev, i, i.next) > 0 && ve(t.prev, t, t.next) > 0);
}
function ve(i, t, e) {
  return (t.y - i.y) * (e.x - t.x) - (t.x - i.x) * (e.y - t.y);
}
function ur(i, t) {
  return i.x === t.x && i.y === t.y;
}
function Tc(i, t, e, n) {
  const s = qs(ve(i, t, e)), r = qs(ve(i, t, n)), a = qs(ve(e, n, i)), o = qs(ve(e, n, t));
  return !!(s !== r && a !== o || s === 0 && Xs(i, e, t) || r === 0 && Xs(i, n, t) || a === 0 && Xs(e, i, n) || o === 0 && Xs(e, t, n));
}
function Xs(i, t, e) {
  return t.x <= Math.max(i.x, e.x) && t.x >= Math.min(i.x, e.x) && t.y <= Math.max(i.y, e.y) && t.y >= Math.min(i.y, e.y);
}
function qs(i) {
  return i > 0 ? 1 : i < 0 ? -1 : 0;
}
function v0(i, t) {
  let e = i;
  do {
    if (e.i !== i.i && e.next.i !== i.i && e.i !== t.i && e.next.i !== t.i && Tc(e, e.next, i, t)) return !0;
    e = e.next;
  } while (e !== i);
  return !1;
}
function gs(i, t) {
  return ve(i.prev, i, i.next) < 0 ? ve(i, t, i.next) >= 0 && ve(i, i.prev, t) >= 0 : ve(i, t, i.prev) < 0 || ve(i, i.next, t) < 0;
}
function y0(i, t) {
  let e = i, n = !1;
  const s = (i.x + t.x) / 2, r = (i.y + t.y) / 2;
  do
    e.y > r != e.next.y > r && e.next.y !== e.y && s < (e.next.x - e.x) * (r - e.y) / (e.next.y - e.y) + e.x && (n = !n), e = e.next;
  while (e !== i);
  return n;
}
function Ac(i, t) {
  const e = new yo(i.i, i.x, i.y), n = new yo(t.i, t.x, t.y), s = i.next, r = t.prev;
  return i.next = t, t.prev = i, e.next = s, s.prev = e, n.next = e, e.prev = n, r.next = n, n.prev = r, n;
}
function pl(i, t, e, n) {
  const s = new yo(i, t, e);
  return n ? (s.next = n.next, s.prev = n, n.next.prev = s, n.next = s) : (s.prev = s, s.next = s), s;
}
function xs(i) {
  i.next.prev = i.prev, i.prev.next = i.next, i.prevZ && (i.prevZ.nextZ = i.nextZ), i.nextZ && (i.nextZ.prevZ = i.prevZ);
}
function yo(i, t, e) {
  this.i = i, this.x = t, this.y = e, this.prev = null, this.next = null, this.z = 0, this.prevZ = null, this.nextZ = null, this.steiner = !1;
}
function M0(i, t, e, n) {
  let s = 0;
  for (let r = t, a = e - n; r < e; r += n)
    s += (i[a] - i[r]) * (i[r + 1] + i[a + 1]), a = r;
  return s;
}
class Yn {
  // calculate area of the contour polygon
  static area(t) {
    const e = t.length;
    let n = 0;
    for (let s = e - 1, r = 0; r < e; s = r++)
      n += t[s].x * t[r].y - t[r].x * t[s].y;
    return n * 0.5;
  }
  static isClockWise(t) {
    return Yn.area(t) < 0;
  }
  static triangulateShape(t, e) {
    const n = [], s = [], r = [];
    ml(t), gl(n, t);
    let a = t.length;
    e.forEach(ml);
    for (let c = 0; c < e.length; c++)
      s.push(a), a += e[c].length, gl(n, e[c]);
    const o = r0.triangulate(n, s);
    for (let c = 0; c < o.length; c += 3)
      r.push(o.slice(c, c + 3));
    return r;
  }
}
function ml(i) {
  const t = i.length;
  t > 2 && i[t - 1].equals(i[0]) && i.pop();
}
function gl(i, t) {
  for (let e = 0; e < t.length; e++)
    i.push(t[e].x), i.push(t[e].y);
}
class Go extends qe {
  constructor(t = new ui([new xt(0.5, 0.5), new xt(-0.5, 0.5), new xt(-0.5, -0.5), new xt(0.5, -0.5)]), e = {}) {
    super(), this.type = "ExtrudeGeometry", this.parameters = {
      shapes: t,
      options: e
    }, t = Array.isArray(t) ? t : [t];
    const n = this, s = [], r = [];
    for (let o = 0, c = t.length; o < c; o++) {
      const l = t[o];
      a(l);
    }
    this.setAttribute("position", new be(s, 3)), this.setAttribute("uv", new be(r, 2)), this.computeVertexNormals();
    function a(o) {
      const c = [], l = e.curveSegments !== void 0 ? e.curveSegments : 12, h = e.steps !== void 0 ? e.steps : 1, u = e.depth !== void 0 ? e.depth : 1;
      let f = e.bevelEnabled !== void 0 ? e.bevelEnabled : !0, p = e.bevelThickness !== void 0 ? e.bevelThickness : 0.2, g = e.bevelSize !== void 0 ? e.bevelSize : p - 0.1, x = e.bevelOffset !== void 0 ? e.bevelOffset : 0, m = e.bevelSegments !== void 0 ? e.bevelSegments : 3;
      const d = e.extrudePath, w = e.UVGenerator !== void 0 ? e.UVGenerator : S0;
      let y, v = !1, L, T, b, U;
      d && (y = d.getSpacedPoints(h), v = !0, f = !1, L = d.computeFrenetFrames(h, !1), T = new D(), b = new D(), U = new D()), f || (m = 0, p = 0, g = 0, x = 0);
      const M = o.extractPoints(l);
      let E = M.shape;
      const V = M.holes;
      if (!Yn.isClockWise(E)) {
        E = E.reverse();
        for (let R = 0, st = V.length; R < st; R++) {
          const H = V[R];
          Yn.isClockWise(H) && (V[R] = H.reverse());
        }
      }
      const tt = Yn.triangulateShape(E, V), F = E;
      for (let R = 0, st = V.length; R < st; R++) {
        const H = V[R];
        E = E.concat(H);
      }
      function $(R, st, H) {
        return st || console.error("THREE.ExtrudeGeometry: vec does not exist"), R.clone().addScaledVector(st, H);
      }
      const J = E.length, nt = tt.length;
      function X(R, st, H) {
        let K, j, ut;
        const B = R.x - st.x, _ = R.y - st.y, S = H.x - R.x, Y = H.y - R.y, gt = B * B + _ * _, _t = B * Y - _ * S;
        if (Math.abs(_t) > Number.EPSILON) {
          const yt = Math.sqrt(gt), zt = Math.sqrt(S * S + Y * Y), Rt = st.x - _ / yt, Ft = st.y + B / yt, Vt = H.x - Y / zt, qt = H.y + S / zt, bt = ((Vt - Rt) * Y - (qt - Ft) * S) / (B * Y - _ * S);
          K = Rt + B * bt - R.x, j = Ft + _ * bt - R.y;
          const Qt = K * K + j * j;
          if (Qt <= 2)
            return new xt(K, j);
          ut = Math.sqrt(Qt / 2);
        } else {
          let yt = !1;
          B > Number.EPSILON ? S > Number.EPSILON && (yt = !0) : B < -Number.EPSILON ? S < -Number.EPSILON && (yt = !0) : Math.sign(_) === Math.sign(Y) && (yt = !0), yt ? (K = -_, j = B, ut = Math.sqrt(gt)) : (K = B, j = _, ut = Math.sqrt(gt / 2));
        }
        return new xt(K / ut, j / ut);
      }
      const et = [];
      for (let R = 0, st = F.length, H = st - 1, K = R + 1; R < st; R++, H++, K++)
        H === st && (H = 0), K === st && (K = 0), et[R] = X(F[R], F[H], F[K]);
      const it = [];
      let Mt, wt = et.concat();
      for (let R = 0, st = V.length; R < st; R++) {
        const H = V[R];
        Mt = [];
        for (let K = 0, j = H.length, ut = j - 1, B = K + 1; K < j; K++, ut++, B++)
          ut === j && (ut = 0), B === j && (B = 0), Mt[K] = X(H[K], H[ut], H[B]);
        it.push(Mt), wt = wt.concat(Mt);
      }
      for (let R = 0; R < m; R++) {
        const st = R / m, H = p * Math.cos(st * Math.PI / 2), K = g * Math.sin(st * Math.PI / 2) + x;
        for (let j = 0, ut = F.length; j < ut; j++) {
          const B = $(F[j], et[j], K);
          C(B.x, B.y, -H);
        }
        for (let j = 0, ut = V.length; j < ut; j++) {
          const B = V[j];
          Mt = it[j];
          for (let _ = 0, S = B.length; _ < S; _++) {
            const Y = $(B[_], Mt[_], K);
            C(Y.x, Y.y, -H);
          }
        }
      }
      const dt = g + x;
      for (let R = 0; R < J; R++) {
        const st = f ? $(E[R], wt[R], dt) : E[R];
        v ? (b.copy(L.normals[0]).multiplyScalar(st.x), T.copy(L.binormals[0]).multiplyScalar(st.y), U.copy(y[0]).add(b).add(T), C(U.x, U.y, U.z)) : C(st.x, st.y, 0);
      }
      for (let R = 1; R <= h; R++)
        for (let st = 0; st < J; st++) {
          const H = f ? $(E[st], wt[st], dt) : E[st];
          v ? (b.copy(L.normals[R]).multiplyScalar(H.x), T.copy(L.binormals[R]).multiplyScalar(H.y), U.copy(y[R]).add(b).add(T), C(U.x, U.y, U.z)) : C(H.x, H.y, u / h * R);
        }
      for (let R = m - 1; R >= 0; R--) {
        const st = R / m, H = p * Math.cos(st * Math.PI / 2), K = g * Math.sin(st * Math.PI / 2) + x;
        for (let j = 0, ut = F.length; j < ut; j++) {
          const B = $(F[j], et[j], K);
          C(B.x, B.y, u + H);
        }
        for (let j = 0, ut = V.length; j < ut; j++) {
          const B = V[j];
          Mt = it[j];
          for (let _ = 0, S = B.length; _ < S; _++) {
            const Y = $(B[_], Mt[_], K);
            v ? C(Y.x, Y.y + y[h - 1].y, y[h - 1].x + H) : C(Y.x, Y.y, u + H);
          }
        }
      }
      z(), O();
      function z() {
        const R = s.length / 3;
        if (f) {
          let st = 0, H = J * st;
          for (let K = 0; K < nt; K++) {
            const j = tt[K];
            rt(j[2] + H, j[1] + H, j[0] + H);
          }
          st = h + m * 2, H = J * st;
          for (let K = 0; K < nt; K++) {
            const j = tt[K];
            rt(j[0] + H, j[1] + H, j[2] + H);
          }
        } else {
          for (let st = 0; st < nt; st++) {
            const H = tt[st];
            rt(H[2], H[1], H[0]);
          }
          for (let st = 0; st < nt; st++) {
            const H = tt[st];
            rt(H[0] + J * h, H[1] + J * h, H[2] + J * h);
          }
        }
        n.addGroup(R, s.length / 3 - R, 0);
      }
      function O() {
        const R = s.length / 3;
        let st = 0;
        I(F, st), st += F.length;
        for (let H = 0, K = V.length; H < K; H++) {
          const j = V[H];
          I(j, st), st += j.length;
        }
        n.addGroup(R, s.length / 3 - R, 1);
      }
      function I(R, st) {
        let H = R.length;
        for (; --H >= 0; ) {
          const K = H;
          let j = H - 1;
          j < 0 && (j = R.length - 1);
          for (let ut = 0, B = h + m * 2; ut < B; ut++) {
            const _ = J * ut, S = J * (ut + 1), Y = st + K + _, gt = st + j + _, _t = st + j + S, yt = st + K + S;
            A(Y, gt, _t, yt);
          }
        }
      }
      function C(R, st, H) {
        c.push(R), c.push(st), c.push(H);
      }
      function rt(R, st, H) {
        N(R), N(st), N(H);
        const K = s.length / 3, j = w.generateTopUV(n, s, K - 3, K - 2, K - 1);
        q(j[0]), q(j[1]), q(j[2]);
      }
      function A(R, st, H, K) {
        N(R), N(st), N(K), N(st), N(H), N(K);
        const j = s.length / 3, ut = w.generateSideWallUV(n, s, j - 6, j - 3, j - 2, j - 1);
        q(ut[0]), q(ut[1]), q(ut[3]), q(ut[1]), q(ut[2]), q(ut[3]);
      }
      function N(R) {
        s.push(c[R * 3 + 0]), s.push(c[R * 3 + 1]), s.push(c[R * 3 + 2]);
      }
      function q(R) {
        r.push(R.x), r.push(R.y);
      }
    }
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  toJSON() {
    const t = super.toJSON(), e = this.parameters.shapes, n = this.parameters.options;
    return b0(e, n, t);
  }
  static fromJSON(t, e) {
    const n = [];
    for (let r = 0, a = t.shapes.length; r < a; r++) {
      const o = e[t.shapes[r]];
      n.push(o);
    }
    const s = t.options.extrudePath;
    return s !== void 0 && (t.options.extrudePath = new _o[s.type]().fromJSON(s)), new Go(n, t.options);
  }
}
const S0 = {
  generateTopUV: function(i, t, e, n, s) {
    const r = t[e * 3], a = t[e * 3 + 1], o = t[n * 3], c = t[n * 3 + 1], l = t[s * 3], h = t[s * 3 + 1];
    return [
      new xt(r, a),
      new xt(o, c),
      new xt(l, h)
    ];
  },
  generateSideWallUV: function(i, t, e, n, s, r) {
    const a = t[e * 3], o = t[e * 3 + 1], c = t[e * 3 + 2], l = t[n * 3], h = t[n * 3 + 1], u = t[n * 3 + 2], f = t[s * 3], p = t[s * 3 + 1], g = t[s * 3 + 2], x = t[r * 3], m = t[r * 3 + 1], d = t[r * 3 + 2];
    return Math.abs(o - h) < Math.abs(a - l) ? [
      new xt(a, 1 - c),
      new xt(l, 1 - u),
      new xt(f, 1 - g),
      new xt(x, 1 - d)
    ] : [
      new xt(o, 1 - c),
      new xt(h, 1 - u),
      new xt(p, 1 - g),
      new xt(m, 1 - d)
    ];
  }
};
function b0(i, t, e) {
  if (e.shapes = [], Array.isArray(i))
    for (let n = 0, s = i.length; n < s; n++) {
      const r = i[n];
      e.shapes.push(r.uuid);
    }
  else
    e.shapes.push(i.uuid);
  return e.options = Object.assign({}, t), t.extrudePath !== void 0 && (e.options.extrudePath = t.extrudePath.toJSON()), e;
}
class fr extends qe {
  constructor(t = 1, e = 32, n = 16, s = 0, r = Math.PI * 2, a = 0, o = Math.PI) {
    super(), this.type = "SphereGeometry", this.parameters = {
      radius: t,
      widthSegments: e,
      heightSegments: n,
      phiStart: s,
      phiLength: r,
      thetaStart: a,
      thetaLength: o
    }, e = Math.max(3, Math.floor(e)), n = Math.max(2, Math.floor(n));
    const c = Math.min(a + o, Math.PI);
    let l = 0;
    const h = [], u = new D(), f = new D(), p = [], g = [], x = [], m = [];
    for (let d = 0; d <= n; d++) {
      const w = [], y = d / n;
      let v = 0;
      d === 0 && a === 0 ? v = 0.5 / e : d === n && c === Math.PI && (v = -0.5 / e);
      for (let L = 0; L <= e; L++) {
        const T = L / e;
        u.x = -t * Math.cos(s + T * r) * Math.sin(a + y * o), u.y = t * Math.cos(a + y * o), u.z = t * Math.sin(s + T * r) * Math.sin(a + y * o), g.push(u.x, u.y, u.z), f.copy(u).normalize(), x.push(f.x, f.y, f.z), m.push(T + v, 1 - y), w.push(l++);
      }
      h.push(w);
    }
    for (let d = 0; d < n; d++)
      for (let w = 0; w < e; w++) {
        const y = h[d][w + 1], v = h[d][w], L = h[d + 1][w], T = h[d + 1][w + 1];
        (d !== 0 || a > 0) && p.push(y, v, T), (d !== n - 1 || c < Math.PI) && p.push(v, L, T);
      }
    this.setIndex(p), this.setAttribute("position", new be(g, 3)), this.setAttribute("normal", new be(x, 3)), this.setAttribute("uv", new be(m, 2));
  }
  copy(t) {
    return super.copy(t), this.parameters = Object.assign({}, t.parameters), this;
  }
  static fromJSON(t) {
    return new fr(t.radius, t.widthSegments, t.heightSegments, t.phiStart, t.phiLength, t.thetaStart, t.thetaLength);
  }
}
class Rc extends gi {
  constructor(t) {
    super(), this.isShadowMaterial = !0, this.type = "ShadowMaterial", this.color = new Gt(0), this.transparent = !0, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.fog = t.fog, this;
  }
}
class Cc extends gi {
  constructor(t) {
    super(), this.isMeshStandardMaterial = !0, this.defines = { STANDARD: "" }, this.type = "MeshStandardMaterial", this.color = new Gt(16777215), this.roughness = 1, this.metalness = 0, this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Gt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Co, this.normalScale = new xt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.roughnessMap = null, this.metalnessMap = null, this.alphaMap = null, this.envMap = null, this.envMapIntensity = 1, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.defines = { STANDARD: "" }, this.color.copy(t.color), this.roughness = t.roughness, this.metalness = t.metalness, this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.roughnessMap = t.roughnessMap, this.metalnessMap = t.metalnessMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.envMapIntensity = t.envMapIntensity, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
class E0 extends Cc {
  constructor(t) {
    super(), this.isMeshPhysicalMaterial = !0, this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.type = "MeshPhysicalMaterial", this.anisotropyRotation = 0, this.anisotropyMap = null, this.clearcoatMap = null, this.clearcoatRoughness = 0, this.clearcoatRoughnessMap = null, this.clearcoatNormalScale = new xt(1, 1), this.clearcoatNormalMap = null, this.ior = 1.5, Object.defineProperty(this, "reflectivity", {
      get: function() {
        return Le(2.5 * (this.ior - 1) / (this.ior + 1), 0, 1);
      },
      set: function(e) {
        this.ior = (1 + 0.4 * e) / (1 - 0.4 * e);
      }
    }), this.iridescenceMap = null, this.iridescenceIOR = 1.3, this.iridescenceThicknessRange = [100, 400], this.iridescenceThicknessMap = null, this.sheenColor = new Gt(0), this.sheenColorMap = null, this.sheenRoughness = 1, this.sheenRoughnessMap = null, this.transmissionMap = null, this.thickness = 0, this.thicknessMap = null, this.attenuationDistance = 1 / 0, this.attenuationColor = new Gt(1, 1, 1), this.specularIntensity = 1, this.specularIntensityMap = null, this.specularColor = new Gt(1, 1, 1), this.specularColorMap = null, this._anisotropy = 0, this._clearcoat = 0, this._iridescence = 0, this._sheen = 0, this._transmission = 0, this.setValues(t);
  }
  get anisotropy() {
    return this._anisotropy;
  }
  set anisotropy(t) {
    this._anisotropy > 0 != t > 0 && this.version++, this._anisotropy = t;
  }
  get clearcoat() {
    return this._clearcoat;
  }
  set clearcoat(t) {
    this._clearcoat > 0 != t > 0 && this.version++, this._clearcoat = t;
  }
  get iridescence() {
    return this._iridescence;
  }
  set iridescence(t) {
    this._iridescence > 0 != t > 0 && this.version++, this._iridescence = t;
  }
  get sheen() {
    return this._sheen;
  }
  set sheen(t) {
    this._sheen > 0 != t > 0 && this.version++, this._sheen = t;
  }
  get transmission() {
    return this._transmission;
  }
  set transmission(t) {
    this._transmission > 0 != t > 0 && this.version++, this._transmission = t;
  }
  copy(t) {
    return super.copy(t), this.defines = {
      STANDARD: "",
      PHYSICAL: ""
    }, this.anisotropy = t.anisotropy, this.anisotropyRotation = t.anisotropyRotation, this.anisotropyMap = t.anisotropyMap, this.clearcoat = t.clearcoat, this.clearcoatMap = t.clearcoatMap, this.clearcoatRoughness = t.clearcoatRoughness, this.clearcoatRoughnessMap = t.clearcoatRoughnessMap, this.clearcoatNormalMap = t.clearcoatNormalMap, this.clearcoatNormalScale.copy(t.clearcoatNormalScale), this.ior = t.ior, this.iridescence = t.iridescence, this.iridescenceMap = t.iridescenceMap, this.iridescenceIOR = t.iridescenceIOR, this.iridescenceThicknessRange = [...t.iridescenceThicknessRange], this.iridescenceThicknessMap = t.iridescenceThicknessMap, this.sheen = t.sheen, this.sheenColor.copy(t.sheenColor), this.sheenColorMap = t.sheenColorMap, this.sheenRoughness = t.sheenRoughness, this.sheenRoughnessMap = t.sheenRoughnessMap, this.transmission = t.transmission, this.transmissionMap = t.transmissionMap, this.thickness = t.thickness, this.thicknessMap = t.thicknessMap, this.attenuationDistance = t.attenuationDistance, this.attenuationColor.copy(t.attenuationColor), this.specularIntensity = t.specularIntensity, this.specularIntensityMap = t.specularIntensityMap, this.specularColor.copy(t.specularColor), this.specularColorMap = t.specularColorMap, this;
  }
}
class w0 extends gi {
  constructor(t) {
    super(), this.isMeshLambertMaterial = !0, this.type = "MeshLambertMaterial", this.color = new Gt(16777215), this.map = null, this.lightMap = null, this.lightMapIntensity = 1, this.aoMap = null, this.aoMapIntensity = 1, this.emissive = new Gt(0), this.emissiveIntensity = 1, this.emissiveMap = null, this.bumpMap = null, this.bumpScale = 1, this.normalMap = null, this.normalMapType = Co, this.normalScale = new xt(1, 1), this.displacementMap = null, this.displacementScale = 1, this.displacementBias = 0, this.specularMap = null, this.alphaMap = null, this.envMap = null, this.combine = Ao, this.reflectivity = 1, this.refractionRatio = 0.98, this.wireframe = !1, this.wireframeLinewidth = 1, this.wireframeLinecap = "round", this.wireframeLinejoin = "round", this.flatShading = !1, this.fog = !0, this.setValues(t);
  }
  copy(t) {
    return super.copy(t), this.color.copy(t.color), this.map = t.map, this.lightMap = t.lightMap, this.lightMapIntensity = t.lightMapIntensity, this.aoMap = t.aoMap, this.aoMapIntensity = t.aoMapIntensity, this.emissive.copy(t.emissive), this.emissiveMap = t.emissiveMap, this.emissiveIntensity = t.emissiveIntensity, this.bumpMap = t.bumpMap, this.bumpScale = t.bumpScale, this.normalMap = t.normalMap, this.normalMapType = t.normalMapType, this.normalScale.copy(t.normalScale), this.displacementMap = t.displacementMap, this.displacementScale = t.displacementScale, this.displacementBias = t.displacementBias, this.specularMap = t.specularMap, this.alphaMap = t.alphaMap, this.envMap = t.envMap, this.combine = t.combine, this.reflectivity = t.reflectivity, this.refractionRatio = t.refractionRatio, this.wireframe = t.wireframe, this.wireframeLinewidth = t.wireframeLinewidth, this.wireframeLinecap = t.wireframeLinecap, this.wireframeLinejoin = t.wireframeLinejoin, this.flatShading = t.flatShading, this.fog = t.fog, this;
  }
}
const xl = {
  enabled: !1,
  files: {},
  add: function(i, t) {
    this.enabled !== !1 && (this.files[i] = t);
  },
  get: function(i) {
    if (this.enabled !== !1)
      return this.files[i];
  },
  remove: function(i) {
    delete this.files[i];
  },
  clear: function() {
    this.files = {};
  }
};
class T0 {
  constructor(t, e, n) {
    const s = this;
    let r = !1, a = 0, o = 0, c;
    const l = [];
    this.onStart = void 0, this.onLoad = t, this.onProgress = e, this.onError = n, this.itemStart = function(h) {
      o++, r === !1 && s.onStart !== void 0 && s.onStart(h, a, o), r = !0;
    }, this.itemEnd = function(h) {
      a++, s.onProgress !== void 0 && s.onProgress(h, a, o), a === o && (r = !1, s.onLoad !== void 0 && s.onLoad());
    }, this.itemError = function(h) {
      s.onError !== void 0 && s.onError(h);
    }, this.resolveURL = function(h) {
      return c ? c(h) : h;
    }, this.setURLModifier = function(h) {
      return c = h, this;
    }, this.addHandler = function(h, u) {
      return l.push(h, u), this;
    }, this.removeHandler = function(h) {
      const u = l.indexOf(h);
      return u !== -1 && l.splice(u, 2), this;
    }, this.getHandler = function(h) {
      for (let u = 0, f = l.length; u < f; u += 2) {
        const p = l[u], g = l[u + 1];
        if (p.global && (p.lastIndex = 0), p.test(h))
          return g;
      }
      return null;
    };
  }
}
const A0 = /* @__PURE__ */ new T0();
class Ho {
  constructor(t) {
    this.manager = t !== void 0 ? t : A0, this.crossOrigin = "anonymous", this.withCredentials = !1, this.path = "", this.resourcePath = "", this.requestHeader = {};
  }
  load() {
  }
  loadAsync(t, e) {
    const n = this;
    return new Promise(function(s, r) {
      n.load(t, s, e, r);
    });
  }
  parse() {
  }
  setCrossOrigin(t) {
    return this.crossOrigin = t, this;
  }
  setWithCredentials(t) {
    return this.withCredentials = t, this;
  }
  setPath(t) {
    return this.path = t, this;
  }
  setResourcePath(t) {
    return this.resourcePath = t, this;
  }
  setRequestHeader(t) {
    return this.requestHeader = t, this;
  }
}
Ho.DEFAULT_MATERIAL_NAME = "__DEFAULT";
const bn = {};
class R0 extends Error {
  constructor(t, e) {
    super(t), this.response = e;
  }
}
class C0 extends Ho {
  constructor(t) {
    super(t);
  }
  load(t, e, n, s) {
    t === void 0 && (t = ""), this.path !== void 0 && (t = this.path + t), t = this.manager.resolveURL(t);
    const r = xl.get(t);
    if (r !== void 0)
      return this.manager.itemStart(t), setTimeout(() => {
        e && e(r), this.manager.itemEnd(t);
      }, 0), r;
    if (bn[t] !== void 0) {
      bn[t].push({
        onLoad: e,
        onProgress: n,
        onError: s
      });
      return;
    }
    bn[t] = [], bn[t].push({
      onLoad: e,
      onProgress: n,
      onError: s
    });
    const a = new Request(t, {
      headers: new Headers(this.requestHeader),
      credentials: this.withCredentials ? "include" : "same-origin"
      // An abort controller could be added within a future PR
    }), o = this.mimeType, c = this.responseType;
    fetch(a).then((l) => {
      if (l.status === 200 || l.status === 0) {
        if (l.status === 0 && console.warn("THREE.FileLoader: HTTP Status 0 received."), typeof ReadableStream > "u" || l.body === void 0 || l.body.getReader === void 0)
          return l;
        const h = bn[t], u = l.body.getReader(), f = l.headers.get("Content-Length") || l.headers.get("X-File-Size"), p = f ? parseInt(f) : 0, g = p !== 0;
        let x = 0;
        const m = new ReadableStream({
          start(d) {
            w();
            function w() {
              u.read().then(({ done: y, value: v }) => {
                if (y)
                  d.close();
                else {
                  x += v.byteLength;
                  const L = new ProgressEvent("progress", { lengthComputable: g, loaded: x, total: p });
                  for (let T = 0, b = h.length; T < b; T++) {
                    const U = h[T];
                    U.onProgress && U.onProgress(L);
                  }
                  d.enqueue(v), w();
                }
              });
            }
          }
        });
        return new Response(m);
      } else
        throw new R0(`fetch for "${l.url}" responded with ${l.status}: ${l.statusText}`, l);
    }).then((l) => {
      switch (c) {
        case "arraybuffer":
          return l.arrayBuffer();
        case "blob":
          return l.blob();
        case "document":
          return l.text().then((h) => new DOMParser().parseFromString(h, o));
        case "json":
          return l.json();
        default:
          if (o === void 0)
            return l.text();
          {
            const u = /charset="?([^;"\s]*)"?/i.exec(o), f = u && u[1] ? u[1].toLowerCase() : void 0, p = new TextDecoder(f);
            return l.arrayBuffer().then((g) => p.decode(g));
          }
      }
    }).then((l) => {
      xl.add(t, l);
      const h = bn[t];
      delete bn[t];
      for (let u = 0, f = h.length; u < f; u++) {
        const p = h[u];
        p.onLoad && p.onLoad(l);
      }
    }).catch((l) => {
      const h = bn[t];
      if (h === void 0)
        throw this.manager.itemError(t), l;
      delete bn[t];
      for (let u = 0, f = h.length; u < f; u++) {
        const p = h[u];
        p.onError && p.onError(l);
      }
      this.manager.itemError(t);
    }).finally(() => {
      this.manager.itemEnd(t);
    }), this.manager.itemStart(t);
  }
  setResponseType(t) {
    return this.responseType = t, this;
  }
  setMimeType(t) {
    return this.mimeType = t, this;
  }
}
class Pc extends Ne {
  constructor(t, e = 1) {
    super(), this.isLight = !0, this.type = "Light", this.color = new Gt(t), this.intensity = e;
  }
  dispose() {
  }
  copy(t, e) {
    return super.copy(t, e), this.color.copy(t.color), this.intensity = t.intensity, this;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.object.color = this.color.getHex(), e.object.intensity = this.intensity, this.groundColor !== void 0 && (e.object.groundColor = this.groundColor.getHex()), this.distance !== void 0 && (e.object.distance = this.distance), this.angle !== void 0 && (e.object.angle = this.angle), this.decay !== void 0 && (e.object.decay = this.decay), this.penumbra !== void 0 && (e.object.penumbra = this.penumbra), this.shadow !== void 0 && (e.object.shadow = this.shadow.toJSON()), e;
  }
}
class P0 extends Pc {
  constructor(t, e, n) {
    super(t, n), this.isHemisphereLight = !0, this.type = "HemisphereLight", this.position.copy(Ne.DEFAULT_UP), this.updateMatrix(), this.groundColor = new Gt(e);
  }
  copy(t, e) {
    return super.copy(t, e), this.groundColor.copy(t.groundColor), this;
  }
}
const Kr = /* @__PURE__ */ new he(), _l = /* @__PURE__ */ new D(), vl = /* @__PURE__ */ new D();
class L0 {
  constructor(t) {
    this.camera = t, this.bias = 0, this.normalBias = 0, this.radius = 1, this.blurSamples = 8, this.mapSize = new xt(512, 512), this.map = null, this.mapPass = null, this.matrix = new he(), this.autoUpdate = !0, this.needsUpdate = !1, this._frustum = new Uo(), this._frameExtents = new xt(1, 1), this._viewportCount = 1, this._viewports = [
      new we(0, 0, 1, 1)
    ];
  }
  getViewportCount() {
    return this._viewportCount;
  }
  getFrustum() {
    return this._frustum;
  }
  updateMatrices(t) {
    const e = this.camera, n = this.matrix;
    _l.setFromMatrixPosition(t.matrixWorld), e.position.copy(_l), vl.setFromMatrixPosition(t.target.matrixWorld), e.lookAt(vl), e.updateMatrixWorld(), Kr.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse), this._frustum.setFromProjectionMatrix(Kr), n.set(
      0.5,
      0,
      0,
      0.5,
      0,
      0.5,
      0,
      0.5,
      0,
      0,
      0.5,
      0.5,
      0,
      0,
      0,
      1
    ), n.multiply(Kr);
  }
  getViewport(t) {
    return this._viewports[t];
  }
  getFrameExtents() {
    return this._frameExtents;
  }
  dispose() {
    this.map && this.map.dispose(), this.mapPass && this.mapPass.dispose();
  }
  copy(t) {
    return this.camera = t.camera.clone(), this.bias = t.bias, this.radius = t.radius, this.mapSize.copy(t.mapSize), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  toJSON() {
    const t = {};
    return this.bias !== 0 && (t.bias = this.bias), this.normalBias !== 0 && (t.normalBias = this.normalBias), this.radius !== 1 && (t.radius = this.radius), (this.mapSize.x !== 512 || this.mapSize.y !== 512) && (t.mapSize = this.mapSize.toArray()), t.camera = this.camera.toJSON(!1).object, delete t.camera.matrix, t;
  }
}
class I0 extends L0 {
  constructor() {
    super(new uc(-5, 5, 5, -5, 0.5, 500)), this.isDirectionalLightShadow = !0;
  }
}
class yl extends Pc {
  constructor(t, e) {
    super(t, e), this.isDirectionalLight = !0, this.type = "DirectionalLight", this.position.copy(Ne.DEFAULT_UP), this.updateMatrix(), this.target = new Ne(), this.shadow = new I0();
  }
  dispose() {
    this.shadow.dispose();
  }
  copy(t) {
    return super.copy(t), this.target = t.target.clone(), this.shadow = t.shadow.clone(), this;
  }
}
class Lc extends qe {
  constructor() {
    super(), this.isInstancedBufferGeometry = !0, this.type = "InstancedBufferGeometry", this.instanceCount = 1 / 0;
  }
  copy(t) {
    return super.copy(t), this.instanceCount = t.instanceCount, this;
  }
  toJSON() {
    const t = super.toJSON();
    return t.instanceCount = this.instanceCount, t.isInstancedBufferGeometry = !0, t;
  }
}
class D0 extends Wm {
  constructor(t, e, n = 1) {
    super(t, e), this.isInstancedInterleavedBuffer = !0, this.meshPerAttribute = n;
  }
  copy(t) {
    return super.copy(t), this.meshPerAttribute = t.meshPerAttribute, this;
  }
  clone(t) {
    const e = super.clone(t);
    return e.meshPerAttribute = this.meshPerAttribute, e;
  }
  toJSON(t) {
    const e = super.toJSON(t);
    return e.isInstancedInterleavedBuffer = !0, e.meshPerAttribute = this.meshPerAttribute, e;
  }
}
class U0 {
  constructor(t, e, n = 0, s = 1 / 0) {
    this.ray = new Lo(t, e), this.near = n, this.far = s, this.camera = null, this.layers = new Io(), this.params = {
      Mesh: {},
      Line: { threshold: 1 },
      LOD: {},
      Points: { threshold: 1 },
      Sprite: {}
    };
  }
  set(t, e) {
    this.ray.set(t, e);
  }
  setFromCamera(t, e) {
    e.isPerspectiveCamera ? (this.ray.origin.setFromMatrixPosition(e.matrixWorld), this.ray.direction.set(t.x, t.y, 0.5).unproject(e).sub(this.ray.origin).normalize(), this.camera = e) : e.isOrthographicCamera ? (this.ray.origin.set(t.x, t.y, (e.near + e.far) / (e.near - e.far)).unproject(e), this.ray.direction.set(0, 0, -1).transformDirection(e.matrixWorld), this.camera = e) : console.error("THREE.Raycaster: Unsupported camera type: " + e.type);
  }
  intersectObject(t, e = !0, n = []) {
    return Mo(t, this, n, e), n.sort(Ml), n;
  }
  intersectObjects(t, e = !0, n = []) {
    for (let s = 0, r = t.length; s < r; s++)
      Mo(t[s], this, n, e);
    return n.sort(Ml), n;
  }
}
function Ml(i, t) {
  return i.distance - t.distance;
}
function Mo(i, t, e, n) {
  if (i.layers.test(t.layers) && i.raycast(t, e), n === !0) {
    const s = i.children;
    for (let r = 0, a = s.length; r < a; r++)
      Mo(s[r], t, e, !0);
  }
}
class hs {
  constructor(t = 1, e = 0, n = 0) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  set(t, e, n) {
    return this.radius = t, this.phi = e, this.theta = n, this;
  }
  copy(t) {
    return this.radius = t.radius, this.phi = t.phi, this.theta = t.theta, this;
  }
  // restrict phi to be between EPS and PI-EPS
  makeSafe() {
    return this.phi = Math.max(1e-6, Math.min(Math.PI - 1e-6, this.phi)), this;
  }
  setFromVector3(t) {
    return this.setFromCartesianCoords(t.x, t.y, t.z);
  }
  setFromCartesianCoords(t, e, n) {
    return this.radius = Math.sqrt(t * t + e * e + n * n), this.radius === 0 ? (this.theta = 0, this.phi = 0) : (this.theta = Math.atan2(t, n), this.phi = Math.acos(Le(e / this.radius, -1, 1))), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
}
const Sl = /* @__PURE__ */ new xt();
class Ic {
  constructor(t = new xt(1 / 0, 1 / 0), e = new xt(-1 / 0, -1 / 0)) {
    this.isBox2 = !0, this.min = t, this.max = e;
  }
  set(t, e) {
    return this.min.copy(t), this.max.copy(e), this;
  }
  setFromPoints(t) {
    this.makeEmpty();
    for (let e = 0, n = t.length; e < n; e++)
      this.expandByPoint(t[e]);
    return this;
  }
  setFromCenterAndSize(t, e) {
    const n = Sl.copy(e).multiplyScalar(0.5);
    return this.min.copy(t).sub(n), this.max.copy(t).add(n), this;
  }
  clone() {
    return new this.constructor().copy(this);
  }
  copy(t) {
    return this.min.copy(t.min), this.max.copy(t.max), this;
  }
  makeEmpty() {
    return this.min.x = this.min.y = 1 / 0, this.max.x = this.max.y = -1 / 0, this;
  }
  isEmpty() {
    return this.max.x < this.min.x || this.max.y < this.min.y;
  }
  getCenter(t) {
    return this.isEmpty() ? t.set(0, 0) : t.addVectors(this.min, this.max).multiplyScalar(0.5);
  }
  getSize(t) {
    return this.isEmpty() ? t.set(0, 0) : t.subVectors(this.max, this.min);
  }
  expandByPoint(t) {
    return this.min.min(t), this.max.max(t), this;
  }
  expandByVector(t) {
    return this.min.sub(t), this.max.add(t), this;
  }
  expandByScalar(t) {
    return this.min.addScalar(-t), this.max.addScalar(t), this;
  }
  containsPoint(t) {
    return !(t.x < this.min.x || t.x > this.max.x || t.y < this.min.y || t.y > this.max.y);
  }
  containsBox(t) {
    return this.min.x <= t.min.x && t.max.x <= this.max.x && this.min.y <= t.min.y && t.max.y <= this.max.y;
  }
  getParameter(t, e) {
    return e.set(
      (t.x - this.min.x) / (this.max.x - this.min.x),
      (t.y - this.min.y) / (this.max.y - this.min.y)
    );
  }
  intersectsBox(t) {
    return !(t.max.x < this.min.x || t.min.x > this.max.x || t.max.y < this.min.y || t.min.y > this.max.y);
  }
  clampPoint(t, e) {
    return e.copy(t).clamp(this.min, this.max);
  }
  distanceToPoint(t) {
    return this.clampPoint(t, Sl).distanceTo(t);
  }
  intersect(t) {
    return this.min.max(t.min), this.max.min(t.max), this.isEmpty() && this.makeEmpty(), this;
  }
  union(t) {
    return this.min.min(t.min), this.max.max(t.max), this;
  }
  translate(t) {
    return this.min.add(t), this.max.add(t), this;
  }
  equals(t) {
    return t.min.equals(this.min) && t.max.equals(this.max);
  }
}
class ni {
  constructor() {
    this.type = "ShapePath", this.color = new Gt(), this.subPaths = [], this.currentPath = null;
  }
  moveTo(t, e) {
    return this.currentPath = new Cn(), this.subPaths.push(this.currentPath), this.currentPath.moveTo(t, e), this;
  }
  lineTo(t, e) {
    return this.currentPath.lineTo(t, e), this;
  }
  quadraticCurveTo(t, e, n, s) {
    return this.currentPath.quadraticCurveTo(t, e, n, s), this;
  }
  bezierCurveTo(t, e, n, s, r, a) {
    return this.currentPath.bezierCurveTo(t, e, n, s, r, a), this;
  }
  splineThru(t) {
    return this.currentPath.splineThru(t), this;
  }
  toShapes(t) {
    function e(d) {
      const w = [];
      for (let y = 0, v = d.length; y < v; y++) {
        const L = d[y], T = new ui();
        T.curves = L.curves, w.push(T);
      }
      return w;
    }
    function n(d, w) {
      const y = w.length;
      let v = !1;
      for (let L = y - 1, T = 0; T < y; L = T++) {
        let b = w[L], U = w[T], M = U.x - b.x, E = U.y - b.y;
        if (Math.abs(E) > Number.EPSILON) {
          if (E < 0 && (b = w[T], M = -M, U = w[L], E = -E), d.y < b.y || d.y > U.y) continue;
          if (d.y === b.y) {
            if (d.x === b.x) return !0;
          } else {
            const V = E * (d.x - b.x) - M * (d.y - b.y);
            if (V === 0) return !0;
            if (V < 0) continue;
            v = !v;
          }
        } else {
          if (d.y !== b.y) continue;
          if (U.x <= d.x && d.x <= b.x || b.x <= d.x && d.x <= U.x) return !0;
        }
      }
      return v;
    }
    const s = Yn.isClockWise, r = this.subPaths;
    if (r.length === 0) return [];
    let a, o, c;
    const l = [];
    if (r.length === 1)
      return o = r[0], c = new ui(), c.curves = o.curves, l.push(c), l;
    let h = !s(r[0].getPoints());
    h = t ? !h : h;
    const u = [], f = [];
    let p = [], g = 0, x;
    f[g] = void 0, p[g] = [];
    for (let d = 0, w = r.length; d < w; d++)
      o = r[d], x = o.getPoints(), a = s(x), a = t ? !a : a, a ? (!h && f[g] && g++, f[g] = { s: new ui(), p: x }, f[g].s.curves = o.curves, h && g++, p[g] = []) : p[g].push({ h: o, p: x[0] });
    if (!f[0]) return e(r);
    if (f.length > 1) {
      let d = !1, w = 0;
      for (let y = 0, v = f.length; y < v; y++)
        u[y] = [];
      for (let y = 0, v = f.length; y < v; y++) {
        const L = p[y];
        for (let T = 0; T < L.length; T++) {
          const b = L[T];
          let U = !0;
          for (let M = 0; M < f.length; M++)
            n(b.p, f[M].p) && (y !== M && w++, U ? (U = !1, u[M].push(b)) : d = !0);
          U && u[y].push(b);
        }
      }
      w > 0 && d === !1 && (p = u);
    }
    let m;
    for (let d = 0, w = f.length; d < w; d++) {
      c = f[d].s, l.push(c), m = p[d];
      for (let y = 0, v = m.length; y < v; y++)
        c.holes.push(m[y].h);
    }
    return l;
  }
}
typeof __THREE_DEVTOOLS__ < "u" && __THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register", { detail: {
  revision: "160"
} }));
typeof window < "u" && (window.__THREE__ ? console.warn("WARNING: Multiple instances of Three.js being imported.") : window.__THREE__ = "160");
const bl = { type: "change" }, Jr = { type: "start" }, El = { type: "end" }, Ys = new Lo(), wl = new kn(), N0 = Math.cos(70 * Fh.DEG2RAD);
class O0 extends mi {
  constructor(t, e) {
    super(), this.object = t, this.domElement = e, this.domElement.style.touchAction = "none", this.enabled = !0, this.target = new D(), this.cursor = new D(), this.minDistance = 0, this.maxDistance = 1 / 0, this.minZoom = 0, this.maxZoom = 1 / 0, this.minTargetRadius = 0, this.maxTargetRadius = 1 / 0, this.minPolarAngle = 0, this.maxPolarAngle = Math.PI, this.minAzimuthAngle = -1 / 0, this.maxAzimuthAngle = 1 / 0, this.enableDamping = !1, this.dampingFactor = 0.05, this.enableZoom = !0, this.zoomSpeed = 1, this.enableRotate = !0, this.rotateSpeed = 1, this.enablePan = !0, this.panSpeed = 1, this.screenSpacePanning = !0, this.keyPanSpeed = 7, this.zoomToCursor = !1, this.autoRotate = !1, this.autoRotateSpeed = 2, this.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" }, this.mouseButtons = { LEFT: xi.ROTATE, MIDDLE: xi.DOLLY, RIGHT: xi.PAN }, this.touches = { ONE: _i.ROTATE, TWO: _i.DOLLY_PAN }, this.target0 = this.target.clone(), this.position0 = this.object.position.clone(), this.zoom0 = this.object.zoom, this._domElementKeyEvents = null, this.getPolarAngle = function() {
      return o.phi;
    }, this.getAzimuthalAngle = function() {
      return o.theta;
    }, this.getDistance = function() {
      return this.object.position.distanceTo(this.target);
    }, this.listenToKeyEvents = function(k) {
      k.addEventListener("keydown", yt), this._domElementKeyEvents = k;
    }, this.stopListenToKeyEvents = function() {
      this._domElementKeyEvents.removeEventListener("keydown", yt), this._domElementKeyEvents = null;
    }, this.saveState = function() {
      n.target0.copy(n.target), n.position0.copy(n.object.position), n.zoom0 = n.object.zoom;
    }, this.reset = function() {
      n.target.copy(n.target0), n.object.position.copy(n.position0), n.object.zoom = n.zoom0, n.object.updateProjectionMatrix(), n.dispatchEvent(bl), n.update(), r = s.NONE;
    }, this.update = (function() {
      const k = new D(), Tt = new De().setFromUnitVectors(t.up, new D(0, 1, 0)), Ct = Tt.clone().invert(), At = new D(), Ht = new De(), se = new D(), ae = 2 * Math.PI;
      return function(Dt = null) {
        const Z = n.object.position;
        k.copy(Z).sub(n.target), k.applyQuaternion(Tt), o.setFromVector3(k), n.autoRotate && r === s.NONE && V(M(Dt)), n.enableDamping ? (o.theta += c.theta * n.dampingFactor, o.phi += c.phi * n.dampingFactor) : (o.theta += c.theta, o.phi += c.phi);
        let Pt = n.minAzimuthAngle, Lt = n.maxAzimuthAngle;
        isFinite(Pt) && isFinite(Lt) && (Pt < -Math.PI ? Pt += ae : Pt > Math.PI && (Pt -= ae), Lt < -Math.PI ? Lt += ae : Lt > Math.PI && (Lt -= ae), Pt <= Lt ? o.theta = Math.max(Pt, Math.min(Lt, o.theta)) : o.theta = o.theta > (Pt + Lt) / 2 ? Math.max(Pt, o.theta) : Math.min(Lt, o.theta)), o.phi = Math.max(n.minPolarAngle, Math.min(n.maxPolarAngle, o.phi)), o.makeSafe(), n.enableDamping === !0 ? n.target.addScaledVector(h, n.dampingFactor) : n.target.add(h), n.target.sub(n.cursor), n.target.clampLength(n.minTargetRadius, n.maxTargetRadius), n.target.add(n.cursor), n.zoomToCursor && T || n.object.isOrthographicCamera ? o.radius = et(o.radius) : o.radius = et(o.radius * l), k.setFromSpherical(o), k.applyQuaternion(Ct), Z.copy(n.target).add(k), n.object.lookAt(n.target), n.enableDamping === !0 ? (c.theta *= 1 - n.dampingFactor, c.phi *= 1 - n.dampingFactor, h.multiplyScalar(1 - n.dampingFactor)) : (c.set(0, 0, 0), h.set(0, 0, 0));
        let Yt = !1;
        if (n.zoomToCursor && T) {
          let Wt = null;
          if (n.object.isPerspectiveCamera) {
            const W = k.length();
            Wt = et(W * l);
            const at = W - Wt;
            n.object.position.addScaledVector(v, at), n.object.updateMatrixWorld();
          } else if (n.object.isOrthographicCamera) {
            const W = new D(L.x, L.y, 0);
            W.unproject(n.object), n.object.zoom = Math.max(n.minZoom, Math.min(n.maxZoom, n.object.zoom / l)), n.object.updateProjectionMatrix(), Yt = !0;
            const at = new D(L.x, L.y, 0);
            at.unproject(n.object), n.object.position.sub(at).add(W), n.object.updateMatrixWorld(), Wt = k.length();
          } else
            console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."), n.zoomToCursor = !1;
          Wt !== null && (this.screenSpacePanning ? n.target.set(0, 0, -1).transformDirection(n.object.matrix).multiplyScalar(Wt).add(n.object.position) : (Ys.origin.copy(n.object.position), Ys.direction.set(0, 0, -1).transformDirection(n.object.matrix), Math.abs(n.object.up.dot(Ys.direction)) < N0 ? t.lookAt(n.target) : (wl.setFromNormalAndCoplanarPoint(n.object.up, n.target), Ys.intersectPlane(wl, n.target))));
        } else n.object.isOrthographicCamera && (n.object.zoom = Math.max(n.minZoom, Math.min(n.maxZoom, n.object.zoom / l)), n.object.updateProjectionMatrix(), Yt = !0);
        return l = 1, T = !1, Yt || At.distanceToSquared(n.object.position) > a || 8 * (1 - Ht.dot(n.object.quaternion)) > a || se.distanceToSquared(n.target) > 0 ? (n.dispatchEvent(bl), At.copy(n.object.position), Ht.copy(n.object.quaternion), se.copy(n.target), !0) : !1;
      };
    })(), this.dispose = function() {
      n.domElement.removeEventListener("contextmenu", Ft), n.domElement.removeEventListener("pointerdown", B), n.domElement.removeEventListener("pointercancel", S), n.domElement.removeEventListener("wheel", _t), n.domElement.removeEventListener("pointermove", _), n.domElement.removeEventListener("pointerup", S), n._domElementKeyEvents !== null && (n._domElementKeyEvents.removeEventListener("keydown", yt), n._domElementKeyEvents = null);
    };
    const n = this, s = {
      NONE: -1,
      ROTATE: 0,
      DOLLY: 1,
      PAN: 2,
      TOUCH_ROTATE: 3,
      TOUCH_PAN: 4,
      TOUCH_DOLLY_PAN: 5,
      TOUCH_DOLLY_ROTATE: 6
    };
    let r = s.NONE;
    const a = 1e-6, o = new hs(), c = new hs();
    let l = 1;
    const h = new D(), u = new xt(), f = new xt(), p = new xt(), g = new xt(), x = new xt(), m = new xt(), d = new xt(), w = new xt(), y = new xt(), v = new D(), L = new xt();
    let T = !1;
    const b = [], U = {};
    function M(k) {
      return k !== null ? 2 * Math.PI / 60 * n.autoRotateSpeed * k : 2 * Math.PI / 60 / 60 * n.autoRotateSpeed;
    }
    function E(k) {
      const Tt = Math.abs(k) / (100 * (window.devicePixelRatio | 0));
      return Math.pow(0.95, n.zoomSpeed * Tt);
    }
    function V(k) {
      c.theta -= k;
    }
    function G(k) {
      c.phi -= k;
    }
    const tt = (function() {
      const k = new D();
      return function(Ct, At) {
        k.setFromMatrixColumn(At, 0), k.multiplyScalar(-Ct), h.add(k);
      };
    })(), F = (function() {
      const k = new D();
      return function(Ct, At) {
        n.screenSpacePanning === !0 ? k.setFromMatrixColumn(At, 1) : (k.setFromMatrixColumn(At, 0), k.crossVectors(n.object.up, k)), k.multiplyScalar(Ct), h.add(k);
      };
    })(), $ = (function() {
      const k = new D();
      return function(Ct, At) {
        const Ht = n.domElement;
        if (n.object.isPerspectiveCamera) {
          const se = n.object.position;
          k.copy(se).sub(n.target);
          let ae = k.length();
          ae *= Math.tan(n.object.fov / 2 * Math.PI / 180), tt(2 * Ct * ae / Ht.clientHeight, n.object.matrix), F(2 * At * ae / Ht.clientHeight, n.object.matrix);
        } else n.object.isOrthographicCamera ? (tt(Ct * (n.object.right - n.object.left) / n.object.zoom / Ht.clientWidth, n.object.matrix), F(At * (n.object.top - n.object.bottom) / n.object.zoom / Ht.clientHeight, n.object.matrix)) : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."), n.enablePan = !1);
      };
    })();
    function J(k) {
      n.object.isPerspectiveCamera || n.object.isOrthographicCamera ? l /= k : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), n.enableZoom = !1);
    }
    function nt(k) {
      n.object.isPerspectiveCamera || n.object.isOrthographicCamera ? l *= k : (console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."), n.enableZoom = !1);
    }
    function X(k, Tt) {
      if (!n.zoomToCursor)
        return;
      T = !0;
      const Ct = n.domElement.getBoundingClientRect(), At = k - Ct.left, Ht = Tt - Ct.top, se = Ct.width, ae = Ct.height;
      L.x = At / se * 2 - 1, L.y = -(Ht / ae) * 2 + 1, v.set(L.x, L.y, 1).unproject(n.object).sub(n.object.position).normalize();
    }
    function et(k) {
      return Math.max(n.minDistance, Math.min(n.maxDistance, k));
    }
    function it(k) {
      u.set(k.clientX, k.clientY);
    }
    function Mt(k) {
      X(k.clientX, k.clientX), d.set(k.clientX, k.clientY);
    }
    function wt(k) {
      g.set(k.clientX, k.clientY);
    }
    function dt(k) {
      f.set(k.clientX, k.clientY), p.subVectors(f, u).multiplyScalar(n.rotateSpeed);
      const Tt = n.domElement;
      V(2 * Math.PI * p.x / Tt.clientHeight), G(2 * Math.PI * p.y / Tt.clientHeight), u.copy(f), n.update();
    }
    function z(k) {
      w.set(k.clientX, k.clientY), y.subVectors(w, d), y.y > 0 ? J(E(y.y)) : y.y < 0 && nt(E(y.y)), d.copy(w), n.update();
    }
    function O(k) {
      x.set(k.clientX, k.clientY), m.subVectors(x, g).multiplyScalar(n.panSpeed), $(m.x, m.y), g.copy(x), n.update();
    }
    function I(k) {
      X(k.clientX, k.clientY), k.deltaY < 0 ? nt(E(k.deltaY)) : k.deltaY > 0 && J(E(k.deltaY)), n.update();
    }
    function C(k) {
      let Tt = !1;
      switch (k.code) {
        case n.keys.UP:
          k.ctrlKey || k.metaKey || k.shiftKey ? G(2 * Math.PI * n.rotateSpeed / n.domElement.clientHeight) : $(0, n.keyPanSpeed), Tt = !0;
          break;
        case n.keys.BOTTOM:
          k.ctrlKey || k.metaKey || k.shiftKey ? G(-2 * Math.PI * n.rotateSpeed / n.domElement.clientHeight) : $(0, -n.keyPanSpeed), Tt = !0;
          break;
        case n.keys.LEFT:
          k.ctrlKey || k.metaKey || k.shiftKey ? V(2 * Math.PI * n.rotateSpeed / n.domElement.clientHeight) : $(n.keyPanSpeed, 0), Tt = !0;
          break;
        case n.keys.RIGHT:
          k.ctrlKey || k.metaKey || k.shiftKey ? V(-2 * Math.PI * n.rotateSpeed / n.domElement.clientHeight) : $(-n.keyPanSpeed, 0), Tt = !0;
          break;
      }
      Tt && (k.preventDefault(), n.update());
    }
    function rt(k) {
      if (b.length === 1)
        u.set(k.pageX, k.pageY);
      else {
        const Tt = Qt(k), Ct = 0.5 * (k.pageX + Tt.x), At = 0.5 * (k.pageY + Tt.y);
        u.set(Ct, At);
      }
    }
    function A(k) {
      if (b.length === 1)
        g.set(k.pageX, k.pageY);
      else {
        const Tt = Qt(k), Ct = 0.5 * (k.pageX + Tt.x), At = 0.5 * (k.pageY + Tt.y);
        g.set(Ct, At);
      }
    }
    function N(k) {
      const Tt = Qt(k), Ct = k.pageX - Tt.x, At = k.pageY - Tt.y, Ht = Math.sqrt(Ct * Ct + At * At);
      d.set(0, Ht);
    }
    function q(k) {
      n.enableZoom && N(k), n.enablePan && A(k);
    }
    function R(k) {
      n.enableZoom && N(k), n.enableRotate && rt(k);
    }
    function st(k) {
      if (b.length == 1)
        f.set(k.pageX, k.pageY);
      else {
        const Ct = Qt(k), At = 0.5 * (k.pageX + Ct.x), Ht = 0.5 * (k.pageY + Ct.y);
        f.set(At, Ht);
      }
      p.subVectors(f, u).multiplyScalar(n.rotateSpeed);
      const Tt = n.domElement;
      V(2 * Math.PI * p.x / Tt.clientHeight), G(2 * Math.PI * p.y / Tt.clientHeight), u.copy(f);
    }
    function H(k) {
      if (b.length === 1)
        x.set(k.pageX, k.pageY);
      else {
        const Tt = Qt(k), Ct = 0.5 * (k.pageX + Tt.x), At = 0.5 * (k.pageY + Tt.y);
        x.set(Ct, At);
      }
      m.subVectors(x, g).multiplyScalar(n.panSpeed), $(m.x, m.y), g.copy(x);
    }
    function K(k) {
      const Tt = Qt(k), Ct = k.pageX - Tt.x, At = k.pageY - Tt.y, Ht = Math.sqrt(Ct * Ct + At * At);
      w.set(0, Ht), y.set(0, Math.pow(w.y / d.y, n.zoomSpeed)), J(y.y), d.copy(w);
      const se = (k.pageX + Tt.x) * 0.5, ae = (k.pageY + Tt.y) * 0.5;
      X(se, ae);
    }
    function j(k) {
      n.enableZoom && K(k), n.enablePan && H(k);
    }
    function ut(k) {
      n.enableZoom && K(k), n.enableRotate && st(k);
    }
    function B(k) {
      n.enabled !== !1 && (b.length === 0 && (n.domElement.setPointerCapture(k.pointerId), n.domElement.addEventListener("pointermove", _), n.domElement.addEventListener("pointerup", S)), Vt(k), k.pointerType === "touch" ? zt(k) : Y(k));
    }
    function _(k) {
      n.enabled !== !1 && (k.pointerType === "touch" ? Rt(k) : gt(k));
    }
    function S(k) {
      qt(k), b.length === 0 && (n.domElement.releasePointerCapture(k.pointerId), n.domElement.removeEventListener("pointermove", _), n.domElement.removeEventListener("pointerup", S)), n.dispatchEvent(El), r = s.NONE;
    }
    function Y(k) {
      let Tt;
      switch (k.button) {
        case 0:
          Tt = n.mouseButtons.LEFT;
          break;
        case 1:
          Tt = n.mouseButtons.MIDDLE;
          break;
        case 2:
          Tt = n.mouseButtons.RIGHT;
          break;
        default:
          Tt = -1;
      }
      switch (Tt) {
        case xi.DOLLY:
          if (n.enableZoom === !1) return;
          Mt(k), r = s.DOLLY;
          break;
        case xi.ROTATE:
          if (k.ctrlKey || k.metaKey || k.shiftKey) {
            if (n.enablePan === !1) return;
            wt(k), r = s.PAN;
          } else {
            if (n.enableRotate === !1) return;
            it(k), r = s.ROTATE;
          }
          break;
        case xi.PAN:
          if (k.ctrlKey || k.metaKey || k.shiftKey) {
            if (n.enableRotate === !1) return;
            it(k), r = s.ROTATE;
          } else {
            if (n.enablePan === !1) return;
            wt(k), r = s.PAN;
          }
          break;
        default:
          r = s.NONE;
      }
      r !== s.NONE && n.dispatchEvent(Jr);
    }
    function gt(k) {
      switch (r) {
        case s.ROTATE:
          if (n.enableRotate === !1) return;
          dt(k);
          break;
        case s.DOLLY:
          if (n.enableZoom === !1) return;
          z(k);
          break;
        case s.PAN:
          if (n.enablePan === !1) return;
          O(k);
          break;
      }
    }
    function _t(k) {
      n.enabled === !1 || n.enableZoom === !1 || r !== s.NONE || (k.preventDefault(), n.dispatchEvent(Jr), I(k), n.dispatchEvent(El));
    }
    function yt(k) {
      n.enabled === !1 || n.enablePan === !1 || C(k);
    }
    function zt(k) {
      switch (bt(k), b.length) {
        case 1:
          switch (n.touches.ONE) {
            case _i.ROTATE:
              if (n.enableRotate === !1) return;
              rt(k), r = s.TOUCH_ROTATE;
              break;
            case _i.PAN:
              if (n.enablePan === !1) return;
              A(k), r = s.TOUCH_PAN;
              break;
            default:
              r = s.NONE;
          }
          break;
        case 2:
          switch (n.touches.TWO) {
            case _i.DOLLY_PAN:
              if (n.enableZoom === !1 && n.enablePan === !1) return;
              q(k), r = s.TOUCH_DOLLY_PAN;
              break;
            case _i.DOLLY_ROTATE:
              if (n.enableZoom === !1 && n.enableRotate === !1) return;
              R(k), r = s.TOUCH_DOLLY_ROTATE;
              break;
            default:
              r = s.NONE;
          }
          break;
        default:
          r = s.NONE;
      }
      r !== s.NONE && n.dispatchEvent(Jr);
    }
    function Rt(k) {
      switch (bt(k), r) {
        case s.TOUCH_ROTATE:
          if (n.enableRotate === !1) return;
          st(k), n.update();
          break;
        case s.TOUCH_PAN:
          if (n.enablePan === !1) return;
          H(k), n.update();
          break;
        case s.TOUCH_DOLLY_PAN:
          if (n.enableZoom === !1 && n.enablePan === !1) return;
          j(k), n.update();
          break;
        case s.TOUCH_DOLLY_ROTATE:
          if (n.enableZoom === !1 && n.enableRotate === !1) return;
          ut(k), n.update();
          break;
        default:
          r = s.NONE;
      }
    }
    function Ft(k) {
      n.enabled !== !1 && k.preventDefault();
    }
    function Vt(k) {
      b.push(k.pointerId);
    }
    function qt(k) {
      delete U[k.pointerId];
      for (let Tt = 0; Tt < b.length; Tt++)
        if (b[Tt] == k.pointerId) {
          b.splice(Tt, 1);
          return;
        }
    }
    function bt(k) {
      let Tt = U[k.pointerId];
      Tt === void 0 && (Tt = new xt(), U[k.pointerId] = Tt), Tt.set(k.pageX, k.pageY);
    }
    function Qt(k) {
      const Tt = k.pointerId === b[0] ? b[1] : b[0];
      return U[Tt];
    }
    n.domElement.addEventListener("contextmenu", Ft), n.domElement.addEventListener("pointerdown", B), n.domElement.addEventListener("pointercancel", S), n.domElement.addEventListener("wheel", _t, { passive: !1 }), this.update();
  }
}
const is = new D();
function tn(i, t, e, n, s, r) {
  const a = 2 * Math.PI * s / 4, o = Math.max(r - 2 * s, 0), c = Math.PI / 4;
  is.copy(t), is[n] = 0, is.normalize();
  const l = 0.5 * a / (a + o), h = 1 - is.angleTo(i) / c;
  return Math.sign(is[e]) === 1 ? h * l : o / (a + o) + l + l * (1 - h);
}
class F0 extends In {
  constructor(t = 1, e = 1, n = 1, s = 2, r = 0.1) {
    if (s = s * 2 + 1, r = Math.min(t / 2, e / 2, n / 2, r), super(1, 1, 1, s, s, s), s === 1) return;
    const a = this.toNonIndexed();
    this.index = null, this.attributes.position = a.attributes.position, this.attributes.normal = a.attributes.normal, this.attributes.uv = a.attributes.uv;
    const o = new D(), c = new D(), l = new D(t, e, n).divideScalar(2).subScalar(r), h = this.attributes.position.array, u = this.attributes.normal.array, f = this.attributes.uv.array, p = h.length / 6, g = new D(), x = 0.5 / s;
    for (let m = 0, d = 0; m < h.length; m += 3, d += 2)
      switch (o.fromArray(h, m), c.copy(o), c.x -= Math.sign(c.x) * x, c.y -= Math.sign(c.y) * x, c.z -= Math.sign(c.z) * x, c.normalize(), h[m + 0] = l.x * Math.sign(o.x) + c.x * r, h[m + 1] = l.y * Math.sign(o.y) + c.y * r, h[m + 2] = l.z * Math.sign(o.z) + c.z * r, u[m + 0] = c.x, u[m + 1] = c.y, u[m + 2] = c.z, Math.floor(m / p)) {
        case 0:
          g.set(1, 0, 0), f[d + 0] = tn(g, c, "z", "y", r, n), f[d + 1] = 1 - tn(g, c, "y", "z", r, e);
          break;
        case 1:
          g.set(-1, 0, 0), f[d + 0] = 1 - tn(g, c, "z", "y", r, n), f[d + 1] = 1 - tn(g, c, "y", "z", r, e);
          break;
        case 2:
          g.set(0, 1, 0), f[d + 0] = 1 - tn(g, c, "x", "z", r, t), f[d + 1] = tn(g, c, "z", "x", r, n);
          break;
        case 3:
          g.set(0, -1, 0), f[d + 0] = 1 - tn(g, c, "x", "z", r, t), f[d + 1] = 1 - tn(g, c, "z", "x", r, n);
          break;
        case 4:
          g.set(0, 0, 1), f[d + 0] = 1 - tn(g, c, "x", "y", r, t), f[d + 1] = 1 - tn(g, c, "y", "x", r, e);
          break;
        case 5:
          g.set(0, 0, -1), f[d + 0] = tn(g, c, "x", "y", r, t), f[d + 1] = 1 - tn(g, c, "y", "x", r, e);
          break;
      }
  }
}
function sr(i, t = Math.PI / 3) {
  const e = Math.cos(t), n = (1 + 1e-10) * 100, s = [new D(), new D(), new D()], r = new D(), a = new D(), o = new D(), c = new D();
  function l(x) {
    const m = ~~(x.x * n), d = ~~(x.y * n), w = ~~(x.z * n);
    return `${m},${d},${w}`;
  }
  const h = i.index ? i.toNonIndexed() : i, u = h.attributes.position, f = {};
  for (let x = 0, m = u.count / 3; x < m; x++) {
    const d = 3 * x, w = s[0].fromBufferAttribute(u, d + 0), y = s[1].fromBufferAttribute(u, d + 1), v = s[2].fromBufferAttribute(u, d + 2);
    r.subVectors(v, y), a.subVectors(w, y);
    const L = new D().crossVectors(r, a).normalize();
    for (let T = 0; T < 3; T++) {
      const b = s[T], U = l(b);
      U in f || (f[U] = []), f[U].push(L);
    }
  }
  const p = new Float32Array(u.count * 3), g = new Ge(p, 3, !1);
  for (let x = 0, m = u.count / 3; x < m; x++) {
    const d = 3 * x, w = s[0].fromBufferAttribute(u, d + 0), y = s[1].fromBufferAttribute(u, d + 1), v = s[2].fromBufferAttribute(u, d + 2);
    r.subVectors(v, y), a.subVectors(w, y), o.crossVectors(r, a).normalize();
    for (let L = 0; L < 3; L++) {
      const T = s[L], b = l(T), U = f[b];
      c.set(0, 0, 0);
      for (let M = 0, E = U.length; M < E; M++) {
        const V = U[M];
        o.dot(V) > e && c.add(V);
      }
      c.normalize(), g.setXYZ(d + L, c.x, c.y, c.z);
    }
  }
  return h.setAttribute("normal", g), h;
}
const Ie = Math.PI / 180, It = (i, t, e) => Math.min(e, Math.max(t, i)), xe = (i, t, e) => i + (t - i) * e;
function Yi(i) {
  const t = i.index ? i.toNonIndexed() : i;
  for (const e of Object.keys(t.attributes))
    e !== "position" && e !== "normal" && t.deleteAttribute(e);
  return t.clearGroups(), t;
}
function ji(i, t) {
  const e = new qe();
  return e.setAttribute("position", new be(i, 3)), t ? e.setAttribute("normal", new be(t, 3)) : e.computeVertexNormals(), e;
}
function z0(i, t, e, n = 0) {
  const s = Yi(new In(i, t, e)), r = Math.min(n, Math.min(i, t, e) * 0.45);
  return r >= 0.12 ? { geo: Yi(new F0(i, t, e, 2, r)), lineGeo: s } : { geo: s, lineGeo: s };
}
function B0(i, t, e) {
  const n = Yi(new ko(t, t, e, i, 1));
  return n.computeVertexNormals(), n;
}
function k0(i, t, e) {
  const n = i.length;
  if (t <= 0.05 || n < 3) return i;
  const s = [];
  for (let r = 0; r < n; r++) {
    const a = i[r];
    if (!e && (r === 0 || r === n - 1) || a[0] < 1e-3) {
      s.push(a);
      continue;
    }
    const o = i[(r - 1 + n) % n], c = i[(r + 1) % n], l = o[0] - a[0], h = o[1] - a[1], u = c[0] - a[0], f = c[1] - a[1], p = Math.hypot(l, h), g = Math.hypot(u, f);
    if (p < 1e-4 || g < 1e-4 || (l * u + h * f) / (p * g) < -0.8) {
      s.push(a);
      continue;
    }
    const x = Math.min(t, p * 0.4, g * 0.4), m = [a[0] + l / p * x, a[1] + h / p * x], d = [a[0] + u / g * x, a[1] + f / g * x];
    s.push(m, [m[0] * 0.25 + a[0] * 0.5 + d[0] * 0.25, m[1] * 0.25 + a[1] * 0.5 + d[1] * 0.25], d);
  }
  return s;
}
function Ue(i, t, e, n, s, r, a) {
  const o = [];
  for (let c = 0; c <= a; c++) {
    const l = xe(s, r, c / a) * Ie;
    o.push([i + Math.cos(l) * e, t + Math.sin(l) * n]);
  }
  return o;
}
function So(i, t = {}) {
  const { segs: e = 48, arc: n = 360, start: s = 0, closed: r = !1, smooth: a = 34 } = t;
  let o = [];
  for (const U of i) {
    const M = Math.max(0, U[0]), E = o[o.length - 1];
    (!E || Math.hypot(E[0] - M, E[1] - U[1]) > 1e-4) && o.push([M, U[1]]);
  }
  if (r && o.length > 2) {
    const U = o[0], M = o[o.length - 1];
    Math.hypot(U[0] - M[0], U[1] - M[1]) < 1e-4 && o.pop();
  }
  const c = () => {
    if (r) return o;
    const U = [...o], M = o[o.length - 1], E = o[0];
    return M[0] > 1e-4 && U.push([0, M[1]]), E[0] > 1e-4 && U.push([0, E[1]]), U;
  };
  let l = 0;
  const h = c();
  h.forEach((U, M) => {
    const E = h[(M + 1) % h.length];
    l += U[0] * E[1] - E[0] * U[1];
  }), l < 0 && (o = o.reverse());
  const u = r ? o.length : o.length - 1, f = [];
  for (let U = 0; U < u; U++) {
    const M = o[U], E = o[(U + 1) % o.length], V = Math.hypot(E[0] - M[0], E[1] - M[1]) || 1;
    f.push([(E[1] - M[1]) / V, -(E[0] - M[0]) / V]);
  }
  const p = Math.cos(a * Ie), g = (U, M) => {
    let E = M ? U + 1 : U - 1;
    r && (E = (E + u) % u);
    const V = f[U], G = f[E];
    if (!G || V[0] * G[0] + V[1] * G[1] < p) return V;
    const tt = V[0] + G[0], F = V[1] + G[1], $ = Math.hypot(tt, F) || 1;
    return [tt / $, F / $];
  }, x = n >= 359.5, m = Math.min(n, 360), d = Math.max(3, Math.round(e * m / 360)), w = [], y = [];
  for (let U = 0; U <= d; U++) {
    const M = (s + (x && U === d ? 0 : m * U / d)) * Ie;
    w.push(Math.cos(M)), y.push(Math.sin(M));
  }
  const v = [], L = [], T = (U, M, E) => {
    v.push(U[0] * w[E], U[1], U[0] * y[E]), L.push(M[0] * w[E], M[1], M[0] * y[E]);
  };
  for (let U = 0; U < u; U++) {
    const M = o[U], E = o[(U + 1) % o.length], V = g(U, 0), G = g(U, 1);
    for (let tt = 0; tt < d; tt++)
      M[0] > 1e-5 && (T(M, V, tt), T(E, G, tt), T(M, V, tt + 1)), E[0] > 1e-5 && (T(E, G, tt), T(E, G, tt + 1), T(M, V, tt + 1));
  }
  let b = null;
  if (!x) {
    const U = c().map((G) => new xt(G[0], G[1])), M = Yn.triangulateShape(U, []), E = [], V = [];
    for (const G of [0, 1]) {
      const tt = G ? d : 0, F = G ? -y[tt] : y[tt], $ = G ? w[tt] : -w[tt];
      for (const J of M) {
        let [nt, X, et] = J;
        const it = U[nt], Mt = U[X], wt = U[et];
        (Mt.x - it.x) * (wt.y - it.y) - (Mt.y - it.y) * (wt.x - it.x) > 0 !== !!G && ([X, et] = [et, X]);
        for (const z of [nt, X, et])
          E.push(U[z].x * w[tt], U[z].y, U[z].x * y[tt]), V.push(F, 0, $);
      }
    }
    b = ji(E, V);
  }
  return { geo: ji(v, L), caps: b };
}
function Tl(i, t, e = 0, n = 12) {
  const s = Math.min(e, t * 0.35), r = new Go(i, {
    depth: Math.max(0.01, t - s * 2),
    steps: 1,
    curveSegments: n,
    bevelEnabled: s > 0.02,
    bevelThickness: s,
    bevelSize: s,
    bevelOffset: -s,
    bevelSegments: 1
  });
  return r.translate(0, 0, -(t - s * 2) / 2), r.rotateX(-Math.PI / 2), sr(Yi(r), 0.55);
}
function si(i) {
  return new ui(i.map((t) => new xt(t[0], t[1])));
}
function zn(i, t, e) {
  const n = new Cn();
  return n.absarc(i, t, e, 0, Math.PI * 2, !0), n;
}
function Al(i, t, e) {
  const n = i / 2, s = t / 2, r = Math.min(e, n * 0.95, s * 0.95), a = new ui();
  return a.moveTo(-n + r, -s), a.lineTo(n - r, -s), a.absarc(n - r, -s + r, r, -Math.PI / 2, 0, !1), a.lineTo(n, s - r), a.absarc(n - r, s - r, r, 0, Math.PI / 2, !1), a.lineTo(-n + r, s), a.absarc(-n + r, s - r, r, Math.PI / 2, Math.PI, !1), a.lineTo(-n, -s + r), a.absarc(-n + r, -s + r, r, Math.PI, Math.PI * 1.5, !1), a;
}
function G0(i, t) {
  const e = 2 * i / t, n = i + e * 0.95, s = i - e * 1.12, r = Math.PI * 2 / t, a = [], o = (c, l) => a.push([Math.cos(l) * c, Math.sin(l) * c]);
  for (let c = 0; c < t; c++) {
    const l = c * r;
    o(s, l - r * 0.35), o(i - e * 0.4, l - r * 0.29), o(i, l - r * 0.245), o(n, l - r * 0.12), o(n, l + r * 0.12), o(i, l + r * 0.245), o(i - e * 0.4, l + r * 0.29), o(s, l + r * 0.35);
  }
  return a;
}
function js(i, t, e) {
  for (let n = 0; n < t.length - 1; n++)
    for (let s = 0; s < t[0].length - 1; s++) {
      const r = t[n][s], a = t[n + 1][s], o = t[n][s + 1], c = t[n + 1][s + 1], l = e ? [r, o, a, a, o, c] : [r, a, o, a, c, o];
      for (const h of l) i.push(h.x, h.y, h.z);
    }
}
function Rl(i) {
  const { r0: t, r1: e, chord0: n, chord1: s, pitch0: r, pitch1: a, sweep: o = 0, camber: c = 0.07, thick: l = 0.05, ns: h = 8, nc: u = 6 } = i, f = [];
  for (let v = 0; v <= h; v++) {
    const L = v / h, T = xe(t, e, L), b = xe(n, s, L), U = xe(r, a, L) * Ie, M = [];
    for (let E = 0; E <= u; E++) {
      const V = E / u - 0.5, G = V * b * Math.cos(U), tt = -V * b * Math.sin(U) + c * b * (1 - 4 * V * V), F = o * Ie * Math.pow(L, 1.3) + G / T;
      M.push(new D(Math.cos(F) * T, tt, Math.sin(F) * T));
    }
    f.push(M);
  }
  const p = [], g = [], x = new D(), m = new D();
  for (let v = 0; v <= h; v++) {
    p.push([]), g.push([]);
    const L = xe(n, s, v / h);
    for (let T = 0; T <= u; T++) {
      x.subVectors(f[Math.min(h, v + 1)][T], f[Math.max(0, v - 1)][T]), m.subVectors(f[v][Math.min(u, T + 1)], f[v][Math.max(0, T - 1)]);
      const b = x.clone().cross(m).normalize(), U = T / u * 2 - 1, M = l * L * 0.5 * Math.sqrt(Math.max(0, 1 - U * U * 0.96)) + 0.06;
      p[v].push(f[v][T].clone().addScaledVector(b, M)), g[v].push(f[v][T].clone().addScaledVector(b, -M));
    }
  }
  const d = [];
  js(d, p, !1), js(d, g, !0);
  const w = [];
  for (let v = 0; v <= u; v++) w.push([0, v]);
  for (let v = 1; v <= h; v++) w.push([v, u]);
  for (let v = u - 1; v >= 0; v--) w.push([h, v]);
  for (let v = h - 1; v >= 0; v--) w.push([v, 0]);
  js(d, [w.map(([v, L]) => g[v][L]), w.map(([v, L]) => p[v][L])], !0);
  const y = [];
  return js(y, f, !1), {
    geo: sr(ji(d), 0.8),
    lineGeo: sr(ji(y), 0.8)
  };
}
function _s(i) {
  const t = [];
  for (const e of i)
    (!t.length || t[t.length - 1].distanceTo(e) > 1e-3) && t.push(e.clone());
  return t;
}
function Cl(i, t, e = 13) {
  const n = _s(i);
  if (n.length < 3 || t <= 0.01) return n;
  const s = [n[0].clone()];
  for (let r = 1; r < n.length - 1; r++) {
    const a = n[r], o = n[r - 1].clone().sub(a), c = n[r + 1].clone().sub(a), l = o.length(), h = c.length();
    o.divideScalar(l), c.divideScalar(h);
    const u = Math.PI - Math.acos(It(o.dot(c), -1, 1));
    if (u < 0.05) {
      s.push(a.clone());
      continue;
    }
    const f = Math.min(t, l * 0.48, h * 0.48), p = a.clone().addScaledVector(o, f), g = a.clone().addScaledVector(c, f), x = Math.max(3, Math.round(e * u / (Math.PI / 2)));
    for (let m = 0; m <= x; m++) {
      const d = m / x;
      s.push(
        p.clone().multiplyScalar((1 - d) * (1 - d)).addScaledVector(a, 2 * d * (1 - d)).addScaledVector(g, d * d)
      );
    }
  }
  return s.push(n[n.length - 1].clone()), _s(s);
}
function Pl(i, t = 14) {
  const e = _s(i);
  return e.length < 2 ? e : e.length === 2 ? Array.from({ length: t + 1 }, (n, s) => e[0].clone().lerp(e[1], s / t)) : _s(new Bo(e, !1, "centripetal").getPoints((e.length - 1) * t));
}
class vs {
  constructor(t) {
    this.pts = _s(t), this.pts.length === 1 && this.pts.push(this.pts[0].clone().add(new D(0, 0.1, 0)));
    const e = this.pts.length;
    this.len = [0];
    for (let o = 1; o < e; o++) this.len.push(this.len[o - 1] + this.pts[o].distanceTo(this.pts[o - 1]));
    this.total = this.len[e - 1] || 1, this.tan = [], this.nor = [], this.bin = [];
    for (let o = 0; o < e; o++)
      this.tan.push(this.pts[Math.min(e - 1, o + 1)].clone().sub(this.pts[Math.max(0, o - 1)]).normalize());
    const n = this.tan[0], s = Math.abs(n.y) < 0.8 ? new D(0, 1, 0) : new D(1, 0, 0);
    let r = s.sub(n.clone().multiplyScalar(s.dot(n))).normalize();
    const a = new De();
    for (let o = 0; o < e; o++)
      o > 0 && (r = r.clone().applyQuaternion(a.setFromUnitVectors(this.tan[o - 1], this.tan[o])).normalize()), this.nor.push(r), this.bin.push(this.tan[o].clone().cross(r).normalize());
  }
  at(t, e) {
    const n = It(t, 0, 1) * this.total;
    let s = 0, r = this.len.length - 1;
    for (; r - s > 1; ) {
      const o = s + r >> 1;
      this.len[o] <= n ? s = o : r = o;
    }
    const a = (n - this.len[s]) / (this.len[r] - this.len[s] || 1);
    return e.p.lerpVectors(this.pts[s], this.pts[r], a), e.t.lerpVectors(this.tan[s], this.tan[r], a).normalize(), e.n.lerpVectors(this.nor[s], this.nor[r], a).normalize(), e.b.lerpVectors(this.bin[s], this.bin[r], a).normalize(), e;
  }
  nearest(t) {
    let e = 1 / 0, n = 0;
    const s = new D(), r = new D();
    for (let a = 0; a < this.pts.length - 1; a++) {
      s.subVectors(this.pts[a + 1], this.pts[a]), r.subVectors(t, this.pts[a]);
      const o = It(r.dot(s) / (s.lengthSq() || 1), 0, 1), c = r.addScaledVector(s, -o).length();
      c < e && (e = c, n = (this.len[a] + o * (this.len[a + 1] - this.len[a])) / this.total);
    }
    return { u: n, d: e };
  }
  slice(t, e) {
    const n = e < t, s = Math.min(t, e), r = Math.max(t, e), a = { p: new D(), t: new D(), n: new D(), b: new D() }, o = [this.at(s, a).p.clone()];
    return this.pts.forEach((c, l) => {
      const h = this.len[l] / this.total;
      h > s + 1e-4 && h < r - 1e-4 && o.push(c.clone());
    }), o.push(this.at(r, a).p.clone()), new vs(n ? o.reverse() : o);
  }
}
function Ll(i, t, e = 16, n = !0) {
  const s = typeof t == "function" ? t : () => t, r = i.pts.length, a = [], o = [], c = [];
  for (let h = 0; h < r; h++) {
    const u = s(h / (r - 1)), f = [];
    for (let p = 0; p <= e; p++) {
      const g = p % e / e * Math.PI * 2, x = Math.cos(g), m = Math.sin(g), d = i.nor[h].clone().multiplyScalar(x).addScaledVector(i.bin[h], m);
      f.push([i.pts[h].clone().addScaledVector(d, u), d]);
    }
    c.push(f);
  }
  const l = (h) => {
    a.push(h[0].x, h[0].y, h[0].z), o.push(h[1].x, h[1].y, h[1].z);
  };
  for (let h = 0; h < r - 1; h++)
    for (let u = 0; u < e; u++) {
      const f = c[h][u], p = c[h][u + 1], g = c[h + 1][u], x = c[h + 1][u + 1];
      l(f), l(p), l(g), l(p), l(x), l(g);
    }
  if (n)
    for (const [h, u] of [[0, -1], [r - 1, 1]]) {
      const f = i.pts[h], p = i.tan[h].clone().multiplyScalar(u);
      for (let g = 0; g < e; g++) {
        const x = c[h][g][0], m = c[h][g + 1][0];
        for (const d of u > 0 ? [f, x, m] : [f, m, x])
          a.push(d.x, d.y, d.z), o.push(p.x, p.y, p.z);
      }
    }
  return ji(a, o);
}
function Qr(i, t, e, n, s) {
  const r = [], a = (o, c) => i[o].clone().addScaledVector(t[o], c[0]).addScaledVector(e[o], c[1]);
  for (let o = 0; o < i.length - 1; o++) {
    const c = n(o), l = n(o + 1);
    for (const [h, u] of s) {
      const f = a(o, c[h]), p = a(o, c[u]), g = a(o + 1, l[h]), x = a(o + 1, l[u]);
      for (const m of [f, p, g, p, x, g]) r.push(m.x, m.y, m.z);
    }
  }
  return sr(ji(r), 0.6);
}
const H0 = Pe;
class rr extends Ho {
  constructor(t) {
    super(t), this.defaultDPI = 90, this.defaultUnit = "px";
  }
  load(t, e, n, s) {
    const r = this, a = new C0(r.manager);
    a.setPath(r.path), a.setRequestHeader(r.requestHeader), a.setWithCredentials(r.withCredentials), a.load(t, function(o) {
      try {
        e(r.parse(o));
      } catch (c) {
        s ? s(c) : console.error(c), r.manager.itemError(t);
      }
    }, n, s);
  }
  parse(t) {
    const e = this;
    function n(z, O) {
      if (z.nodeType !== 1) return;
      const I = v(z);
      let C = !1, rt = null;
      switch (z.nodeName) {
        case "svg":
          O = g(z, O);
          break;
        case "style":
          r(z);
          break;
        case "g":
          O = g(z, O);
          break;
        case "path":
          O = g(z, O), z.hasAttribute("d") && (rt = s(z));
          break;
        case "rect":
          O = g(z, O), rt = c(z);
          break;
        case "polygon":
          O = g(z, O), rt = l(z);
          break;
        case "polyline":
          O = g(z, O), rt = h(z);
          break;
        case "circle":
          O = g(z, O), rt = u(z);
          break;
        case "ellipse":
          O = g(z, O), rt = f(z);
          break;
        case "line":
          O = g(z, O), rt = p(z);
          break;
        case "defs":
          C = !0;
          break;
        case "use":
          O = g(z, O);
          const q = (z.getAttributeNS("http://www.w3.org/1999/xlink", "href") || "").substring(1), R = z.viewportElement.getElementById(q);
          R ? n(R, O) : console.warn("SVGLoader: 'use node' references non-existent node id: " + q);
          break;
      }
      rt && (O.fill !== void 0 && O.fill !== "none" && rt.color.setStyle(O.fill, H0), T(rt, Mt), G.push(rt), rt.userData = { node: z, style: O });
      const A = z.childNodes;
      for (let N = 0; N < A.length; N++) {
        const q = A[N];
        C && q.nodeName !== "style" && q.nodeName !== "defs" || n(q, O);
      }
      I && (F.pop(), F.length > 0 ? Mt.copy(F[F.length - 1]) : Mt.identity());
    }
    function s(z) {
      const O = new ni(), I = new xt(), C = new xt(), rt = new xt();
      let A = !0, N = !1;
      const q = z.getAttribute("d");
      if (q === "" || q === "none") return null;
      const R = q.match(/[a-df-z][^a-df-z]*/ig);
      for (let st = 0, H = R.length; st < H; st++) {
        const K = R[st], j = K.charAt(0), ut = K.slice(1).trim();
        A === !0 && (N = !0, A = !1);
        let B;
        switch (j) {
          case "M":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 2)
              I.x = B[_ + 0], I.y = B[_ + 1], C.x = I.x, C.y = I.y, _ === 0 ? O.moveTo(I.x, I.y) : O.lineTo(I.x, I.y), _ === 0 && rt.copy(I);
            break;
          case "H":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _++)
              I.x = B[_], C.x = I.x, C.y = I.y, O.lineTo(I.x, I.y), _ === 0 && N === !0 && rt.copy(I);
            break;
          case "V":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _++)
              I.y = B[_], C.x = I.x, C.y = I.y, O.lineTo(I.x, I.y), _ === 0 && N === !0 && rt.copy(I);
            break;
          case "L":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 2)
              I.x = B[_ + 0], I.y = B[_ + 1], C.x = I.x, C.y = I.y, O.lineTo(I.x, I.y), _ === 0 && N === !0 && rt.copy(I);
            break;
          case "C":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 6)
              O.bezierCurveTo(
                B[_ + 0],
                B[_ + 1],
                B[_ + 2],
                B[_ + 3],
                B[_ + 4],
                B[_ + 5]
              ), C.x = B[_ + 2], C.y = B[_ + 3], I.x = B[_ + 4], I.y = B[_ + 5], _ === 0 && N === !0 && rt.copy(I);
            break;
          case "S":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 4)
              O.bezierCurveTo(
                x(I.x, C.x),
                x(I.y, C.y),
                B[_ + 0],
                B[_ + 1],
                B[_ + 2],
                B[_ + 3]
              ), C.x = B[_ + 0], C.y = B[_ + 1], I.x = B[_ + 2], I.y = B[_ + 3], _ === 0 && N === !0 && rt.copy(I);
            break;
          case "Q":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 4)
              O.quadraticCurveTo(
                B[_ + 0],
                B[_ + 1],
                B[_ + 2],
                B[_ + 3]
              ), C.x = B[_ + 0], C.y = B[_ + 1], I.x = B[_ + 2], I.y = B[_ + 3], _ === 0 && N === !0 && rt.copy(I);
            break;
          case "T":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 2) {
              const Y = x(I.x, C.x), gt = x(I.y, C.y);
              O.quadraticCurveTo(
                Y,
                gt,
                B[_ + 0],
                B[_ + 1]
              ), C.x = Y, C.y = gt, I.x = B[_ + 0], I.y = B[_ + 1], _ === 0 && N === !0 && rt.copy(I);
            }
            break;
          case "A":
            B = m(ut, [3, 4], 7);
            for (let _ = 0, S = B.length; _ < S; _ += 7) {
              if (B[_ + 5] == I.x && B[_ + 6] == I.y) continue;
              const Y = I.clone();
              I.x = B[_ + 5], I.y = B[_ + 6], C.x = I.x, C.y = I.y, a(
                O,
                B[_],
                B[_ + 1],
                B[_ + 2],
                B[_ + 3],
                B[_ + 4],
                Y,
                I
              ), _ === 0 && N === !0 && rt.copy(I);
            }
            break;
          case "m":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 2)
              I.x += B[_ + 0], I.y += B[_ + 1], C.x = I.x, C.y = I.y, _ === 0 ? O.moveTo(I.x, I.y) : O.lineTo(I.x, I.y), _ === 0 && rt.copy(I);
            break;
          case "h":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _++)
              I.x += B[_], C.x = I.x, C.y = I.y, O.lineTo(I.x, I.y), _ === 0 && N === !0 && rt.copy(I);
            break;
          case "v":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _++)
              I.y += B[_], C.x = I.x, C.y = I.y, O.lineTo(I.x, I.y), _ === 0 && N === !0 && rt.copy(I);
            break;
          case "l":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 2)
              I.x += B[_ + 0], I.y += B[_ + 1], C.x = I.x, C.y = I.y, O.lineTo(I.x, I.y), _ === 0 && N === !0 && rt.copy(I);
            break;
          case "c":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 6)
              O.bezierCurveTo(
                I.x + B[_ + 0],
                I.y + B[_ + 1],
                I.x + B[_ + 2],
                I.y + B[_ + 3],
                I.x + B[_ + 4],
                I.y + B[_ + 5]
              ), C.x = I.x + B[_ + 2], C.y = I.y + B[_ + 3], I.x += B[_ + 4], I.y += B[_ + 5], _ === 0 && N === !0 && rt.copy(I);
            break;
          case "s":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 4)
              O.bezierCurveTo(
                x(I.x, C.x),
                x(I.y, C.y),
                I.x + B[_ + 0],
                I.y + B[_ + 1],
                I.x + B[_ + 2],
                I.y + B[_ + 3]
              ), C.x = I.x + B[_ + 0], C.y = I.y + B[_ + 1], I.x += B[_ + 2], I.y += B[_ + 3], _ === 0 && N === !0 && rt.copy(I);
            break;
          case "q":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 4)
              O.quadraticCurveTo(
                I.x + B[_ + 0],
                I.y + B[_ + 1],
                I.x + B[_ + 2],
                I.y + B[_ + 3]
              ), C.x = I.x + B[_ + 0], C.y = I.y + B[_ + 1], I.x += B[_ + 2], I.y += B[_ + 3], _ === 0 && N === !0 && rt.copy(I);
            break;
          case "t":
            B = m(ut);
            for (let _ = 0, S = B.length; _ < S; _ += 2) {
              const Y = x(I.x, C.x), gt = x(I.y, C.y);
              O.quadraticCurveTo(
                Y,
                gt,
                I.x + B[_ + 0],
                I.y + B[_ + 1]
              ), C.x = Y, C.y = gt, I.x = I.x + B[_ + 0], I.y = I.y + B[_ + 1], _ === 0 && N === !0 && rt.copy(I);
            }
            break;
          case "a":
            B = m(ut, [3, 4], 7);
            for (let _ = 0, S = B.length; _ < S; _ += 7) {
              if (B[_ + 5] == 0 && B[_ + 6] == 0) continue;
              const Y = I.clone();
              I.x += B[_ + 5], I.y += B[_ + 6], C.x = I.x, C.y = I.y, a(
                O,
                B[_],
                B[_ + 1],
                B[_ + 2],
                B[_ + 3],
                B[_ + 4],
                Y,
                I
              ), _ === 0 && N === !0 && rt.copy(I);
            }
            break;
          case "Z":
          case "z":
            O.currentPath.autoClose = !0, O.currentPath.curves.length > 0 && (I.copy(rt), O.currentPath.currentPoint.copy(I), A = !0);
            break;
          default:
            console.warn(K);
        }
        N = !1;
      }
      return O;
    }
    function r(z) {
      if (!(!z.sheet || !z.sheet.cssRules || !z.sheet.cssRules.length))
        for (let O = 0; O < z.sheet.cssRules.length; O++) {
          const I = z.sheet.cssRules[O];
          if (I.type !== 1) continue;
          const C = I.selectorText.split(/,/gm).filter(Boolean).map((rt) => rt.trim());
          for (let rt = 0; rt < C.length; rt++) {
            const A = Object.fromEntries(
              Object.entries(I.style).filter(([, N]) => N !== "")
            );
            tt[C[rt]] = Object.assign(
              tt[C[rt]] || {},
              A
            );
          }
        }
    }
    function a(z, O, I, C, rt, A, N, q) {
      if (O == 0 || I == 0) {
        z.lineTo(q.x, q.y);
        return;
      }
      C = C * Math.PI / 180, O = Math.abs(O), I = Math.abs(I);
      const R = (N.x - q.x) / 2, st = (N.y - q.y) / 2, H = Math.cos(C) * R + Math.sin(C) * st, K = -Math.sin(C) * R + Math.cos(C) * st;
      let j = O * O, ut = I * I;
      const B = H * H, _ = K * K, S = B / j + _ / ut;
      if (S > 1) {
        const bt = Math.sqrt(S);
        O = bt * O, I = bt * I, j = O * O, ut = I * I;
      }
      const Y = j * _ + ut * B, gt = (j * ut - Y) / Y;
      let _t = Math.sqrt(Math.max(0, gt));
      rt === A && (_t = -_t);
      const yt = _t * O * K / I, zt = -_t * I * H / O, Rt = Math.cos(C) * yt - Math.sin(C) * zt + (N.x + q.x) / 2, Ft = Math.sin(C) * yt + Math.cos(C) * zt + (N.y + q.y) / 2, Vt = o(1, 0, (H - yt) / O, (K - zt) / I), qt = o((H - yt) / O, (K - zt) / I, (-H - yt) / O, (-K - zt) / I) % (Math.PI * 2);
      z.currentPath.absellipse(Rt, Ft, O, I, Vt, Vt + qt, A === 0, C);
    }
    function o(z, O, I, C) {
      const rt = z * I + O * C, A = Math.sqrt(z * z + O * O) * Math.sqrt(I * I + C * C);
      let N = Math.acos(Math.max(-1, Math.min(1, rt / A)));
      return z * C - O * I < 0 && (N = -N), N;
    }
    function c(z) {
      const O = y(z.getAttribute("x") || 0), I = y(z.getAttribute("y") || 0), C = y(z.getAttribute("rx") || z.getAttribute("ry") || 0), rt = y(z.getAttribute("ry") || z.getAttribute("rx") || 0), A = y(z.getAttribute("width")), N = y(z.getAttribute("height")), q = 1 - 0.551915024494, R = new ni();
      return R.moveTo(O + C, I), R.lineTo(O + A - C, I), (C !== 0 || rt !== 0) && R.bezierCurveTo(
        O + A - C * q,
        I,
        O + A,
        I + rt * q,
        O + A,
        I + rt
      ), R.lineTo(O + A, I + N - rt), (C !== 0 || rt !== 0) && R.bezierCurveTo(
        O + A,
        I + N - rt * q,
        O + A - C * q,
        I + N,
        O + A - C,
        I + N
      ), R.lineTo(O + C, I + N), (C !== 0 || rt !== 0) && R.bezierCurveTo(
        O + C * q,
        I + N,
        O,
        I + N - rt * q,
        O,
        I + N - rt
      ), R.lineTo(O, I + rt), (C !== 0 || rt !== 0) && R.bezierCurveTo(O, I + rt * q, O + C * q, I, O + C, I), R;
    }
    function l(z) {
      function O(A, N, q) {
        const R = y(N), st = y(q);
        rt === 0 ? C.moveTo(R, st) : C.lineTo(R, st), rt++;
      }
      const I = /([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g, C = new ni();
      let rt = 0;
      return z.getAttribute("points").replace(I, O), C.currentPath.autoClose = !0, C;
    }
    function h(z) {
      function O(A, N, q) {
        const R = y(N), st = y(q);
        rt === 0 ? C.moveTo(R, st) : C.lineTo(R, st), rt++;
      }
      const I = /([+-]?\d*\.?\d+(?:e[+-]?\d+)?)(?:,|\s)([+-]?\d*\.?\d+(?:e[+-]?\d+)?)/g, C = new ni();
      let rt = 0;
      return z.getAttribute("points").replace(I, O), C.currentPath.autoClose = !1, C;
    }
    function u(z) {
      const O = y(z.getAttribute("cx") || 0), I = y(z.getAttribute("cy") || 0), C = y(z.getAttribute("r") || 0), rt = new Cn();
      rt.absarc(O, I, C, 0, Math.PI * 2);
      const A = new ni();
      return A.subPaths.push(rt), A;
    }
    function f(z) {
      const O = y(z.getAttribute("cx") || 0), I = y(z.getAttribute("cy") || 0), C = y(z.getAttribute("rx") || 0), rt = y(z.getAttribute("ry") || 0), A = new Cn();
      A.absellipse(O, I, C, rt, 0, Math.PI * 2);
      const N = new ni();
      return N.subPaths.push(A), N;
    }
    function p(z) {
      const O = y(z.getAttribute("x1") || 0), I = y(z.getAttribute("y1") || 0), C = y(z.getAttribute("x2") || 0), rt = y(z.getAttribute("y2") || 0), A = new ni();
      return A.moveTo(O, I), A.lineTo(C, rt), A.currentPath.autoClose = !1, A;
    }
    function g(z, O) {
      O = Object.assign({}, O);
      let I = {};
      if (z.hasAttribute("class")) {
        const N = z.getAttribute("class").split(/\s/).filter(Boolean).map((q) => q.trim());
        for (let q = 0; q < N.length; q++)
          I = Object.assign(I, tt["." + N[q]]);
      }
      z.hasAttribute("id") && (I = Object.assign(I, tt["#" + z.getAttribute("id")]));
      function C(N, q, R) {
        R === void 0 && (R = function(H) {
          return H.startsWith("url") && console.warn("SVGLoader: url access in attributes is not implemented."), H;
        }), z.hasAttribute(N) && (O[q] = R(z.getAttribute(N))), I[N] && (O[q] = R(I[N])), z.style && z.style[N] !== "" && (O[q] = R(z.style[N]));
      }
      function rt(N) {
        return Math.max(0, Math.min(1, y(N)));
      }
      function A(N) {
        return Math.max(0, y(N));
      }
      return C("fill", "fill"), C("fill-opacity", "fillOpacity", rt), C("fill-rule", "fillRule"), C("opacity", "opacity", rt), C("stroke", "stroke"), C("stroke-opacity", "strokeOpacity", rt), C("stroke-width", "strokeWidth", A), C("stroke-linejoin", "strokeLineJoin"), C("stroke-linecap", "strokeLineCap"), C("stroke-miterlimit", "strokeMiterLimit", A), C("visibility", "visibility"), O;
    }
    function x(z, O) {
      return z - (O - z);
    }
    function m(z, O, I) {
      if (typeof z != "string")
        throw new TypeError("Invalid input: " + typeof z);
      const C = {
        WHITESPACE: /[ \t\r\n]/,
        DIGIT: /[\d]/,
        SIGN: /[-+]/,
        POINT: /\./,
        COMMA: /,/,
        EXP: /e/i,
        FLAGS: /[01]/
      }, rt = 0, A = 1, N = 2, q = 3;
      let R = rt, st = !0, H = "", K = "";
      const j = [];
      function ut(Y, gt, _t) {
        const yt = new SyntaxError('Unexpected character "' + Y + '" at index ' + gt + ".");
        throw yt.partial = _t, yt;
      }
      function B() {
        H !== "" && (K === "" ? j.push(Number(H)) : j.push(Number(H) * Math.pow(10, Number(K)))), H = "", K = "";
      }
      let _;
      const S = z.length;
      for (let Y = 0; Y < S; Y++) {
        if (_ = z[Y], Array.isArray(O) && O.includes(j.length % I) && C.FLAGS.test(_)) {
          R = A, H = _, B();
          continue;
        }
        if (R === rt) {
          if (C.WHITESPACE.test(_))
            continue;
          if (C.DIGIT.test(_) || C.SIGN.test(_)) {
            R = A, H = _;
            continue;
          }
          if (C.POINT.test(_)) {
            R = N, H = _;
            continue;
          }
          C.COMMA.test(_) && (st && ut(_, Y, j), st = !0);
        }
        if (R === A) {
          if (C.DIGIT.test(_)) {
            H += _;
            continue;
          }
          if (C.POINT.test(_)) {
            H += _, R = N;
            continue;
          }
          if (C.EXP.test(_)) {
            R = q;
            continue;
          }
          C.SIGN.test(_) && H.length === 1 && C.SIGN.test(H[0]) && ut(_, Y, j);
        }
        if (R === N) {
          if (C.DIGIT.test(_)) {
            H += _;
            continue;
          }
          if (C.EXP.test(_)) {
            R = q;
            continue;
          }
          C.POINT.test(_) && H[H.length - 1] === "." && ut(_, Y, j);
        }
        if (R === q) {
          if (C.DIGIT.test(_)) {
            K += _;
            continue;
          }
          if (C.SIGN.test(_)) {
            if (K === "") {
              K += _;
              continue;
            }
            K.length === 1 && C.SIGN.test(K) && ut(_, Y, j);
          }
        }
        C.WHITESPACE.test(_) ? (B(), R = rt, st = !1) : C.COMMA.test(_) ? (B(), R = rt, st = !0) : C.SIGN.test(_) ? (B(), R = A, H = _) : C.POINT.test(_) ? (B(), R = N, H = _) : ut(_, Y, j);
      }
      return B(), j;
    }
    const d = ["mm", "cm", "in", "pt", "pc", "px"], w = {
      mm: {
        mm: 1,
        cm: 0.1,
        in: 1 / 25.4,
        pt: 72 / 25.4,
        pc: 6 / 25.4,
        px: -1
      },
      cm: {
        mm: 10,
        cm: 1,
        in: 1 / 2.54,
        pt: 72 / 2.54,
        pc: 6 / 2.54,
        px: -1
      },
      in: {
        mm: 25.4,
        cm: 2.54,
        in: 1,
        pt: 72,
        pc: 6,
        px: -1
      },
      pt: {
        mm: 25.4 / 72,
        cm: 2.54 / 72,
        in: 1 / 72,
        pt: 1,
        pc: 6 / 72,
        px: -1
      },
      pc: {
        mm: 25.4 / 6,
        cm: 2.54 / 6,
        in: 1 / 6,
        pt: 72 / 6,
        pc: 1,
        px: -1
      },
      px: {
        px: 1
      }
    };
    function y(z) {
      let O = "px";
      if (typeof z == "string" || z instanceof String)
        for (let C = 0, rt = d.length; C < rt; C++) {
          const A = d[C];
          if (z.endsWith(A)) {
            O = A, z = z.substring(0, z.length - A.length);
            break;
          }
        }
      let I;
      return O === "px" && e.defaultUnit !== "px" ? I = w.in[e.defaultUnit] / e.defaultDPI : (I = w[O][e.defaultUnit], I < 0 && (I = w[O].in * e.defaultDPI)), I * parseFloat(z);
    }
    function v(z) {
      if (!(z.hasAttribute("transform") || z.nodeName === "use" && (z.hasAttribute("x") || z.hasAttribute("y"))))
        return null;
      const O = L(z);
      return F.length > 0 && O.premultiply(F[F.length - 1]), Mt.copy(O), F.push(O), O;
    }
    function L(z) {
      const O = new Kt(), I = $;
      if (z.nodeName === "use" && (z.hasAttribute("x") || z.hasAttribute("y"))) {
        const C = y(z.getAttribute("x")), rt = y(z.getAttribute("y"));
        O.translate(C, rt);
      }
      if (z.hasAttribute("transform")) {
        const C = z.getAttribute("transform").split(")");
        for (let rt = C.length - 1; rt >= 0; rt--) {
          const A = C[rt].trim();
          if (A === "") continue;
          const N = A.indexOf("("), q = A.length;
          if (N > 0 && N < q) {
            const R = A.slice(0, N), st = m(A.slice(N + 1));
            switch (I.identity(), R) {
              case "translate":
                if (st.length >= 1) {
                  const H = st[0];
                  let K = 0;
                  st.length >= 2 && (K = st[1]), I.translate(H, K);
                }
                break;
              case "rotate":
                if (st.length >= 1) {
                  let H = 0, K = 0, j = 0;
                  H = st[0] * Math.PI / 180, st.length >= 3 && (K = st[1], j = st[2]), J.makeTranslation(-K, -j), nt.makeRotation(H), X.multiplyMatrices(nt, J), J.makeTranslation(K, j), I.multiplyMatrices(J, X);
                }
                break;
              case "scale":
                if (st.length >= 1) {
                  const H = st[0];
                  let K = H;
                  st.length >= 2 && (K = st[1]), I.scale(H, K);
                }
                break;
              case "skewX":
                st.length === 1 && I.set(
                  1,
                  Math.tan(st[0] * Math.PI / 180),
                  0,
                  0,
                  1,
                  0,
                  0,
                  0,
                  1
                );
                break;
              case "skewY":
                st.length === 1 && I.set(
                  1,
                  0,
                  0,
                  Math.tan(st[0] * Math.PI / 180),
                  1,
                  0,
                  0,
                  0,
                  1
                );
                break;
              case "matrix":
                st.length === 6 && I.set(
                  st[0],
                  st[2],
                  st[4],
                  st[1],
                  st[3],
                  st[5],
                  0,
                  0,
                  1
                );
                break;
            }
          }
          O.premultiply(I);
        }
      }
      return O;
    }
    function T(z, O) {
      function I(N) {
        it.set(N.x, N.y, 1).applyMatrix3(O), N.set(it.x, it.y);
      }
      function C(N) {
        const q = N.xRadius, R = N.yRadius, st = Math.cos(N.aRotation), H = Math.sin(N.aRotation), K = new D(q * st, q * H, 0), j = new D(-R * H, R * st, 0), ut = K.applyMatrix3(O), B = j.applyMatrix3(O), _ = $.set(
          ut.x,
          B.x,
          0,
          ut.y,
          B.y,
          0,
          0,
          0,
          1
        ), S = J.copy(_).invert(), _t = nt.copy(S).transpose().multiply(S).elements, yt = V(_t[0], _t[1], _t[4]), zt = Math.sqrt(yt.rt1), Rt = Math.sqrt(yt.rt2);
        if (N.xRadius = 1 / zt, N.yRadius = 1 / Rt, N.aRotation = Math.atan2(yt.sn, yt.cs), !((N.aEndAngle - N.aStartAngle) % (2 * Math.PI) < Number.EPSILON)) {
          const Vt = J.set(
            zt,
            0,
            0,
            0,
            Rt,
            0,
            0,
            0,
            1
          ), qt = nt.set(
            yt.cs,
            yt.sn,
            0,
            -yt.sn,
            yt.cs,
            0,
            0,
            0,
            1
          ), bt = Vt.multiply(qt).multiply(_), Qt = (k) => {
            const { x: Tt, y: Ct } = new D(Math.cos(k), Math.sin(k), 0).applyMatrix3(bt);
            return Math.atan2(Ct, Tt);
          };
          N.aStartAngle = Qt(N.aStartAngle), N.aEndAngle = Qt(N.aEndAngle), b(O) && (N.aClockwise = !N.aClockwise);
        }
      }
      function rt(N) {
        const q = M(O), R = E(O);
        N.xRadius *= q, N.yRadius *= R;
        const st = q > Number.EPSILON ? Math.atan2(O.elements[1], O.elements[0]) : Math.atan2(-O.elements[3], O.elements[4]);
        N.aRotation += st, b(O) && (N.aStartAngle *= -1, N.aEndAngle *= -1, N.aClockwise = !N.aClockwise);
      }
      const A = z.subPaths;
      for (let N = 0, q = A.length; N < q; N++) {
        const st = A[N].curves;
        for (let H = 0; H < st.length; H++) {
          const K = st[H];
          K.isLineCurve ? (I(K.v1), I(K.v2)) : K.isCubicBezierCurve ? (I(K.v0), I(K.v1), I(K.v2), I(K.v3)) : K.isQuadraticBezierCurve ? (I(K.v0), I(K.v1), I(K.v2)) : K.isEllipseCurve && (et.set(K.aX, K.aY), I(et), K.aX = et.x, K.aY = et.y, U(O) ? C(K) : rt(K));
        }
      }
    }
    function b(z) {
      const O = z.elements;
      return O[0] * O[4] - O[1] * O[3] < 0;
    }
    function U(z) {
      const O = z.elements, I = O[0] * O[3] + O[1] * O[4];
      if (I === 0) return !1;
      const C = M(z), rt = E(z);
      return Math.abs(I / (C * rt)) > Number.EPSILON;
    }
    function M(z) {
      const O = z.elements;
      return Math.sqrt(O[0] * O[0] + O[1] * O[1]);
    }
    function E(z) {
      const O = z.elements;
      return Math.sqrt(O[3] * O[3] + O[4] * O[4]);
    }
    function V(z, O, I) {
      let C, rt, A, N, q;
      const R = z + I, st = z - I, H = Math.sqrt(st * st + 4 * O * O);
      return R > 0 ? (C = 0.5 * (R + H), q = 1 / C, rt = z * q * I - O * q * O) : R < 0 ? rt = 0.5 * (R - H) : (C = 0.5 * H, rt = -0.5 * H), st > 0 ? A = st + H : A = st - H, Math.abs(A) > 2 * Math.abs(O) ? (q = -2 * O / A, N = 1 / Math.sqrt(1 + q * q), A = q * N) : Math.abs(O) === 0 ? (A = 1, N = 0) : (q = -0.5 * A / O, A = 1 / Math.sqrt(1 + q * q), N = q * A), st > 0 && (q = A, A = -N, N = q), { rt1: C, rt2: rt, cs: A, sn: N };
    }
    const G = [], tt = {}, F = [], $ = new Kt(), J = new Kt(), nt = new Kt(), X = new Kt(), et = new xt(), it = new D(), Mt = new Kt(), wt = new DOMParser().parseFromString(t, "image/svg+xml");
    return n(wt.documentElement, {
      fill: "#000",
      fillOpacity: 1,
      strokeOpacity: 1,
      strokeWidth: 1,
      strokeLineJoin: "miter",
      strokeLineCap: "butt",
      strokeMiterLimit: 4
    }), { paths: G, xml: wt.documentElement };
  }
  static createShapes(t) {
    const n = {
      ORIGIN: 0,
      DESTINATION: 1,
      BETWEEN: 2,
      LEFT: 3,
      RIGHT: 4,
      BEHIND: 5,
      BEYOND: 6
    }, s = {
      loc: n.ORIGIN,
      t: 0
    };
    function r(x, m, d, w) {
      const y = x.x, v = m.x, L = d.x, T = w.x, b = x.y, U = m.y, M = d.y, E = w.y, V = (T - L) * (b - M) - (E - M) * (y - L), G = (v - y) * (b - M) - (U - b) * (y - L), tt = (E - M) * (v - y) - (T - L) * (U - b), F = V / tt, $ = G / tt;
      if (tt === 0 && V !== 0 || F <= 0 || F >= 1 || $ < 0 || $ > 1)
        return null;
      if (V === 0 && tt === 0) {
        for (let J = 0; J < 2; J++)
          if (a(J === 0 ? d : w, x, m), s.loc == n.ORIGIN) {
            const nt = J === 0 ? d : w;
            return { x: nt.x, y: nt.y, t: s.t };
          } else if (s.loc == n.BETWEEN) {
            const nt = +(y + s.t * (v - y)).toPrecision(10), X = +(b + s.t * (U - b)).toPrecision(10);
            return { x: nt, y: X, t: s.t };
          }
        return null;
      } else {
        for (let X = 0; X < 2; X++)
          if (a(X === 0 ? d : w, x, m), s.loc == n.ORIGIN) {
            const et = X === 0 ? d : w;
            return { x: et.x, y: et.y, t: s.t };
          }
        const J = +(y + F * (v - y)).toPrecision(10), nt = +(b + F * (U - b)).toPrecision(10);
        return { x: J, y: nt, t: F };
      }
    }
    function a(x, m, d) {
      const w = d.x - m.x, y = d.y - m.y, v = x.x - m.x, L = x.y - m.y, T = w * L - v * y;
      if (x.x === m.x && x.y === m.y) {
        s.loc = n.ORIGIN, s.t = 0;
        return;
      }
      if (x.x === d.x && x.y === d.y) {
        s.loc = n.DESTINATION, s.t = 1;
        return;
      }
      if (T < -Number.EPSILON) {
        s.loc = n.LEFT;
        return;
      }
      if (T > Number.EPSILON) {
        s.loc = n.RIGHT;
        return;
      }
      if (w * v < 0 || y * L < 0) {
        s.loc = n.BEHIND;
        return;
      }
      if (Math.sqrt(w * w + y * y) < Math.sqrt(v * v + L * L)) {
        s.loc = n.BEYOND;
        return;
      }
      let b;
      w !== 0 ? b = v / w : b = L / y, s.loc = n.BETWEEN, s.t = b;
    }
    function o(x, m) {
      const d = [], w = [];
      for (let y = 1; y < x.length; y++) {
        const v = x[y - 1], L = x[y];
        for (let T = 1; T < m.length; T++) {
          const b = m[T - 1], U = m[T], M = r(v, L, b, U);
          M !== null && d.find((E) => E.t <= M.t + Number.EPSILON && E.t >= M.t - Number.EPSILON) === void 0 && (d.push(M), w.push(new xt(M.x, M.y)));
        }
      }
      return w;
    }
    function c(x, m, d) {
      const w = new xt();
      m.getCenter(w);
      const y = [];
      return d.forEach((v) => {
        v.boundingBox.containsPoint(w) && o(x, v.points).forEach((T) => {
          y.push({ identifier: v.identifier, isCW: v.isCW, point: T });
        });
      }), y.sort((v, L) => v.point.x - L.point.x), y;
    }
    function l(x, m, d, w, y) {
      (y == null || y === "") && (y = "nonzero");
      const v = new xt();
      x.boundingBox.getCenter(v);
      const L = [new xt(d, v.y), new xt(w, v.y)], T = c(L, x.boundingBox, m);
      T.sort((G, tt) => G.point.x - tt.point.x);
      const b = [], U = [];
      T.forEach((G) => {
        G.identifier === x.identifier ? b.push(G) : U.push(G);
      });
      const M = b[0].point.x, E = [];
      let V = 0;
      for (; V < U.length && U[V].point.x < M; )
        E.length > 0 && E[E.length - 1] === U[V].identifier ? E.pop() : E.push(U[V].identifier), V++;
      if (E.push(x.identifier), y === "evenodd") {
        const G = E.length % 2 === 0, tt = E[E.length - 2];
        return { identifier: x.identifier, isHole: G, for: tt };
      } else if (y === "nonzero") {
        let G = !0, tt = null, F = null;
        for (let $ = 0; $ < E.length; $++) {
          const J = E[$];
          G ? (F = m[J].isCW, G = !1, tt = J) : F !== m[J].isCW && (F = m[J].isCW, G = !0);
        }
        return { identifier: x.identifier, isHole: G, for: tt };
      } else
        console.warn('fill-rule: "' + y + '" is currently not implemented.');
    }
    let h = 999999999, u = -999999999, f = t.subPaths.map((x) => {
      const m = x.getPoints();
      let d = -999999999, w = 999999999, y = -999999999, v = 999999999;
      for (let L = 0; L < m.length; L++) {
        const T = m[L];
        T.y > d && (d = T.y), T.y < w && (w = T.y), T.x > y && (y = T.x), T.x < v && (v = T.x);
      }
      return u <= y && (u = y + 1), h >= v && (h = v - 1), { curves: x.curves, points: m, isCW: Yn.isClockWise(m), identifier: -1, boundingBox: new Ic(new xt(v, w), new xt(y, d)) };
    });
    f = f.filter((x) => x.points.length > 1);
    for (let x = 0; x < f.length; x++)
      f[x].identifier = x;
    const p = f.map((x) => l(x, f, h, u, t.userData ? t.userData.style.fillRule : void 0)), g = [];
    return f.forEach((x) => {
      if (!p[x.identifier].isHole) {
        const d = new ui();
        d.curves = x.curves, p.filter((y) => y.isHole && y.for === x.identifier).forEach((y) => {
          const v = f[y.identifier], L = new Cn();
          L.curves = v.curves, d.holes.push(L);
        }), g.push(d);
      }
    }), g;
  }
  static getStrokeStyle(t, e, n, s, r) {
    return t = t !== void 0 ? t : 1, e = e !== void 0 ? e : "#000", n = n !== void 0 ? n : "miter", s = s !== void 0 ? s : "butt", r = r !== void 0 ? r : 4, {
      strokeColor: e,
      strokeWidth: t,
      strokeLineJoin: n,
      strokeLineCap: s,
      strokeMiterLimit: r
    };
  }
  static pointsToStroke(t, e, n, s) {
    const r = [], a = [], o = [];
    if (rr.pointsToStrokeWithBuffers(t, e, n, s, r, a, o) === 0)
      return null;
    const c = new qe();
    return c.setAttribute("position", new be(r, 3)), c.setAttribute("normal", new be(a, 3)), c.setAttribute("uv", new be(o, 2)), c;
  }
  static pointsToStrokeWithBuffers(t, e, n, s, r, a, o, c) {
    const l = new xt(), h = new xt(), u = new xt(), f = new xt(), p = new xt(), g = new xt(), x = new xt(), m = new xt(), d = new xt(), w = new xt(), y = new xt(), v = new xt(), L = new xt(), T = new xt(), b = new xt(), U = new xt(), M = new xt();
    n = n !== void 0 ? n : 12, s = s !== void 0 ? s : 1e-3, c = c !== void 0 ? c : 0, t = st(t);
    const E = t.length;
    if (E < 2) return 0;
    const V = t[0].equals(t[E - 1]);
    let G, tt = t[0], F;
    const $ = e.strokeWidth / 2, J = 1 / (E - 1);
    let nt = 0, X, et, it, Mt, wt = !1, dt = 0, z = c * 3, O = c * 2;
    I(t[0], t[1], l).multiplyScalar($), m.copy(t[0]).sub(l), d.copy(t[0]).add(l), w.copy(m), y.copy(d);
    for (let H = 1; H < E; H++) {
      G = t[H], H === E - 1 ? V ? F = t[1] : F = void 0 : F = t[H + 1];
      const K = l;
      if (I(tt, G, K), u.copy(K).multiplyScalar($), v.copy(G).sub(u), L.copy(G).add(u), X = nt + J, et = !1, F !== void 0) {
        I(G, F, h), u.copy(h).multiplyScalar($), T.copy(G).sub(u), b.copy(G).add(u), it = !0, u.subVectors(F, tt), K.dot(u) < 0 && (it = !1), H === 1 && (wt = it), u.subVectors(F, G), u.normalize();
        const j = Math.abs(K.dot(u));
        if (j > Number.EPSILON) {
          const ut = $ / j;
          u.multiplyScalar(-ut), f.subVectors(G, tt), p.copy(f).setLength(ut).add(u), U.copy(p).negate();
          const B = p.length(), _ = f.length();
          f.divideScalar(_), g.subVectors(F, G);
          const S = g.length();
          switch (g.divideScalar(S), f.dot(U) < _ && g.dot(U) < S && (et = !0), M.copy(p).add(G), U.add(G), Mt = !1, et ? it ? (b.copy(U), L.copy(U)) : (T.copy(U), v.copy(U)) : A(), e.strokeLineJoin) {
            case "bevel":
              N(it, et, X);
              break;
            case "round":
              q(it, et), it ? rt(G, v, T, X, 0) : rt(G, b, L, X, 1);
              break;
            default:
              const Y = $ * e.strokeMiterLimit / B;
              if (Y < 1)
                if (e.strokeLineJoin !== "miter-clip") {
                  N(it, et, X);
                  break;
                } else
                  q(it, et), it ? (g.subVectors(M, v).multiplyScalar(Y).add(v), x.subVectors(M, T).multiplyScalar(Y).add(T), C(v, X, 0), C(g, X, 0), C(G, X, 0.5), C(G, X, 0.5), C(g, X, 0), C(x, X, 0), C(G, X, 0.5), C(x, X, 0), C(T, X, 0)) : (g.subVectors(M, L).multiplyScalar(Y).add(L), x.subVectors(M, b).multiplyScalar(Y).add(b), C(L, X, 1), C(g, X, 1), C(G, X, 0.5), C(G, X, 0.5), C(g, X, 1), C(x, X, 1), C(G, X, 0.5), C(x, X, 1), C(b, X, 1));
              else
                et ? (it ? (C(d, nt, 1), C(m, nt, 0), C(M, X, 0), C(d, nt, 1), C(M, X, 0), C(U, X, 1)) : (C(d, nt, 1), C(m, nt, 0), C(M, X, 1), C(m, nt, 0), C(U, X, 0), C(M, X, 1)), it ? T.copy(M) : b.copy(M)) : it ? (C(v, X, 0), C(M, X, 0), C(G, X, 0.5), C(G, X, 0.5), C(M, X, 0), C(T, X, 0)) : (C(L, X, 1), C(M, X, 1), C(G, X, 0.5), C(G, X, 0.5), C(M, X, 1), C(b, X, 1)), Mt = !0;
              break;
          }
        } else
          A();
      } else
        A();
      !V && H === E - 1 && R(t[0], w, y, it, !0, nt), nt = X, tt = G, m.copy(T), d.copy(b);
    }
    if (!V)
      R(G, v, L, it, !1, X);
    else if (et && r) {
      let H = M, K = U;
      wt !== it && (H = U, K = M), it ? (Mt || wt) && (K.toArray(r, 0), K.toArray(r, 9), Mt && H.toArray(r, 3)) : (Mt || !wt) && (K.toArray(r, 3), K.toArray(r, 9), Mt && H.toArray(r, 0));
    }
    return dt;
    function I(H, K, j) {
      return j.subVectors(K, H), j.set(-j.y, j.x).normalize();
    }
    function C(H, K, j) {
      r && (r[z] = H.x, r[z + 1] = H.y, r[z + 2] = 0, a && (a[z] = 0, a[z + 1] = 0, a[z + 2] = 1), z += 3, o && (o[O] = K, o[O + 1] = j, O += 2)), dt += 3;
    }
    function rt(H, K, j, ut, B) {
      l.copy(K).sub(H).normalize(), h.copy(j).sub(H).normalize();
      let _ = Math.PI;
      const S = l.dot(h);
      Math.abs(S) < 1 && (_ = Math.abs(Math.acos(S))), _ /= n, u.copy(K);
      for (let Y = 0, gt = n - 1; Y < gt; Y++)
        f.copy(u).rotateAround(H, _), C(u, ut, B), C(f, ut, B), C(H, ut, 0.5), u.copy(f);
      C(f, ut, B), C(j, ut, B), C(H, ut, 0.5);
    }
    function A() {
      C(d, nt, 1), C(m, nt, 0), C(v, X, 0), C(d, nt, 1), C(v, X, 1), C(L, X, 0);
    }
    function N(H, K, j) {
      K ? H ? (C(d, nt, 1), C(m, nt, 0), C(v, X, 0), C(d, nt, 1), C(v, X, 0), C(U, X, 1), C(v, j, 0), C(T, j, 0), C(U, j, 0.5)) : (C(d, nt, 1), C(m, nt, 0), C(L, X, 1), C(m, nt, 0), C(U, X, 0), C(L, X, 1), C(L, j, 1), C(U, j, 0), C(b, j, 1)) : H ? (C(v, j, 0), C(T, j, 0), C(G, j, 0.5)) : (C(L, j, 1), C(b, j, 0), C(G, j, 0.5));
    }
    function q(H, K) {
      K && (H ? (C(d, nt, 1), C(m, nt, 0), C(v, X, 0), C(d, nt, 1), C(v, X, 0), C(U, X, 1), C(v, nt, 0), C(G, X, 0.5), C(U, X, 1), C(G, X, 0.5), C(T, nt, 0), C(U, X, 1)) : (C(d, nt, 1), C(m, nt, 0), C(L, X, 1), C(m, nt, 0), C(U, X, 0), C(L, X, 1), C(L, nt, 1), C(U, X, 0), C(G, X, 0.5), C(G, X, 0.5), C(U, X, 0), C(b, nt, 1)));
    }
    function R(H, K, j, ut, B, _) {
      switch (e.strokeLineCap) {
        case "round":
          B ? rt(H, j, K, _, 0.5) : rt(H, K, j, _, 0.5);
          break;
        case "square":
          if (B)
            l.subVectors(K, H), h.set(l.y, -l.x), u.addVectors(l, h).add(H), f.subVectors(h, l).add(H), ut ? (u.toArray(r, 3), f.toArray(r, 0), f.toArray(r, 9)) : (u.toArray(r, 3), u.toArray(r, 9), f.toArray(r, 0));
          else {
            l.subVectors(j, H), h.set(l.y, -l.x), u.addVectors(l, h).add(H), f.subVectors(h, l).add(H);
            const S = r.length;
            ut ? (u.toArray(r, S - 3), f.toArray(r, S - 6), f.toArray(r, S - 12)) : (f.toArray(r, S - 6), u.toArray(r, S - 3), f.toArray(r, S - 12));
          }
          break;
      }
    }
    function st(H) {
      let K = !1;
      for (let ut = 1, B = H.length - 1; ut < B; ut++)
        if (H[ut].distanceTo(H[ut + 1]) < s) {
          K = !0;
          break;
        }
      if (!K) return H;
      const j = [];
      j.push(H[0]);
      for (let ut = 1, B = H.length - 1; ut < B; ut++)
        H[ut].distanceTo(H[ut + 1]) >= s && j.push(H[ut]);
      return j.push(H[H.length - 1]), j;
    }
  }
}
const pi = {
  aluminium: { color: "#c2cad3", metalness: 0.9, roughness: 0.36 },
  steel: { color: "#98a2ae", metalness: 0.95, roughness: 0.3 },
  darksteel: { color: "#434b56", metalness: 0.85, roughness: 0.42 },
  iron: { color: "#6d757f", metalness: 0.6, roughness: 0.62 },
  copper: { color: "#cb7640", metalness: 1, roughness: 0.25 },
  brass: { color: "#cda552", metalness: 1, roughness: 0.28 },
  paint: { color: "#5a7088", metalness: 0.1, roughness: 0.44, clearcoat: 0.5 },
  plastic: { color: "#2a303a", metalness: 0, roughness: 0.48 },
  rubber: { color: "#202328", metalness: 0, roughness: 0.92 },
  ceramic: { color: "#dcd8cf", metalness: 0, roughness: 0.4 },
  pcb: { color: "#1b4a38", metalness: 0.1, roughness: 0.55 },
  glass: { color: "#a9c6da", metalness: 0, roughness: 0.08, opacity: 0.08 },
  water: { color: "#3b92d4", metalness: 0, roughness: 0.12, opacity: 0.45 },
  heat: { color: "#f2552c", metalness: 0, roughness: 0.5, emissive: 0.85 },
  section: { color: "#a8371f", metalness: 0, roughness: 1, env: 0.35 }
}, V0 = {
  standard: "paint",
  metallic: "steel",
  metal: "steel",
  glossy: "plastic",
  emissive: "heat",
  aluminum: "aluminium",
  stainless: "steel",
  castiron: "iron",
  cast_iron: "iron",
  bronze: "brass",
  gold: "brass",
  wood: "ceramic",
  concrete: "ceramic",
  hot: "heat",
  liquid: "water",
  silicon: "darksteel",
  nickel: "aluminium"
};
function Dc(i, t) {
  const e = String(i || "").trim().toLowerCase();
  return pi[e] ? e : V0[e] || t;
}
const ne = (i, t, e) => ({
  mat: i,
  color: t || pi[i].color,
  opacity: pi[i].opacity ?? 1,
  w: 1,
  ...e
}), ai = { w: 0.7, small: !0 };
function Uc(i, t = "y") {
  const e = {
    x: [1, 0, 0],
    "-x": [-1, 0, 0],
    y: [0, 1, 0],
    "-y": [0, -1, 0],
    z: [0, 0, 1],
    "-z": [0, 0, -1]
  }, n = new D(...e[t]), s = new D(...e[String(i || t).toLowerCase()] || e[t]);
  return t === "x" && s.y === 0 ? new De().setFromAxisAngle(new D(0, 1, 0), Math.atan2(-s.z, s.x)) : n.dot(s) < -0.99 ? new De().setFromAxisAngle(new D(1, 0, 0), Math.PI) : new De().setFromUnitVectors(n, s);
}
class Js {
  constructor(t) {
    this.view = t || new D(0.58, 0.41, 0.7), this.items = [], this.movers = [], this.strokes = [], this.axes = [], this.extent = null, this.g = -1, this.base = new he();
  }
  matrix(t = {}) {
    const e = Uc(t.axis);
    return t.rot && e.premultiply(new De().setFromEuler(new $n(t.rot[0] * Ie, t.rot[1] * Ie, t.rot[2] * Ie))), new he().compose(new D(...t.at || [0, 0, 0]), e, new D(1, 1, 1)).premultiply(this.base);
  }
  within(t, e) {
    const n = this.base;
    this.base = this.matrix(t), e(), this.base = n;
  }
  style(t, e = "paint", n) {
    const s = Dc(t.material, e);
    return ne(s, t.color, { opacity: t.opacity ?? pi[s].opacity ?? 1, ...n });
  }
  mesh(t, e, n, s) {
    this.items.push({ geo: t, lineGeo: e || t, style: n, m: this.matrix(s), g: this.g });
  }
  box(t, e, n, s, r = {}) {
    const a = z0(t, e, n, r.round || 0);
    this.mesh(a.geo, a.lineGeo, s, r);
  }
  lathe(t, e, n = {}) {
    const s = Math.max(...t.map((f) => f[0])), r = n.segs || It(Math.round(18 + s * 1.7), 18, 72), a = n.cut || 0;
    let o = 0;
    if (a) {
      const f = new De().setFromRotationMatrix(this.matrix(n)).invert(), p = this.view.clone().applyQuaternion(f);
      o = Math.atan2(p.z, p.x) / Ie + a / 2;
    }
    const c = { segs: r, closed: n.closed, arc: 360 - a, start: o }, l = So(t, c), h = n.fillet ?? 0.45, u = h > 0 ? So(k0(t, h, n.closed), c) : l;
    this.mesh(u.geo, l.geo, e, n), a && this.mesh(u.caps, l.caps, ne("section", void 0, { section: !0 }), n);
  }
  cyl(t, e, n, s = {}) {
    this.lathe([[0, -e / 2], [t, -e / 2], [s.r2 ?? t, e / 2], [0, e / 2]], n, s);
  }
  ring(t, e, n, s, r = {}) {
    this.lathe([[e, -n / 2], [t, -n / 2], [t, n / 2], [e, n / 2]], s, { ...r, closed: !0 });
  }
  extrude(t, e, n, s = {}) {
    const r = s.bevel || 0, a = Tl(t, e, 0, s.curve || 12);
    this.mesh(r ? Tl(t, e, r, s.curve || 12) : a, a, n, s);
  }
  prism(t, e, n, s, r) {
    this.mesh(B0(t, e, n), null, s, r);
  }
  stroke(t, e = {}) {
    const n = this.matrix(e), s = t.map((r) => new D(r[0], r[1], r[2]).applyMatrix4(n));
    e.closed && s.push(s[0].clone()), this.strokes.push({ pts: s, w: e.w ?? 0.7, g: this.g });
  }
  circle(t, e = {}) {
    const n = It(Math.round(16 + t * 1.4), 16, 60);
    this.stroke(Array.from({ length: n }, (s, r) => {
      const a = r / n * Math.PI * 2;
      return [Math.cos(a) * t, 0, Math.sin(a) * t];
    }), { ...e, closed: !0 });
  }
  spin(t, e) {
    this.movers.push({ axis: t.axis || "y", speed: t.speed ?? 5, phase: t.phase || 0 }), this.enter(e);
  }
  move(t, e) {
    this.movers.push({ update: t }), this.enter(e);
  }
  enter(t) {
    const e = this.g;
    this.g = this.movers.length - 1, t(), this.g = e;
  }
  axisLine(t, e) {
    this.axes.push([new D(...t).applyMatrix4(this.base), new D(...e).applyMatrix4(this.base)]);
  }
  // seat = เฉพาะผิวที่ใช้วางของได้จริง ไม่นับหัวน็อตหรืออุปกรณ์เล็กที่โผล่พ้นผิว
  bounds(t = !1) {
    if (this.extent) return this.extent.clone();
    const e = new Oe();
    for (const n of this.items) {
      if (t && n.style.small) continue;
      n.geo.boundingBox || n.geo.computeBoundingBox();
      const s = n.g >= 0 && this.movers[n.g].frame;
      e.union(n.geo.boundingBox.clone().applyMatrix4(s ? s.clone().multiply(n.m) : n.m));
    }
    for (const n of this.strokes) for (const s of n.pts) e.expandByPoint(s);
    return t && e.isEmpty() ? this.bounds() : (e.isEmpty() && e.set(new D(-1, -1, -1), new D(1, 1, 1)), e);
  }
}
function rs(i, t, e) {
  i.within(e, () => {
    i.cyl(t * 1.4, t * 0.3, ne("steel", void 0, ai), { at: [0, t * 0.15, 0], segs: 16, fillet: 0 }), i.prism(6, t, t * 0.8, ne("darksteel", "#59626d", ai), { at: [0, t * 0.7, 0] });
  });
}
function Fi(i, t, e, n, s) {
  i.within(s, () => {
    for (let r = 0; r < t; r++) {
      const a = (r + 0.5) / t * Math.PI * 2;
      rs(i, n, { at: [Math.cos(a) * e, 0, Math.sin(a) * e] });
    }
  });
}
function ss(i, t, e, n) {
  const s = t * 1.75, r = It(t * 0.34, 0.7, 2.6);
  i.within(n, () => {
    i.ring(s, t * 0.82, r, e, { at: [0, -r / 2, 0], fillet: 0.25 }), Fi(i, t > 4 ? 8 : 6, (s + t) / 2, It(t * 0.15, 0.42, 1.2), { at: [0, -r, 0], axis: "-y" });
  });
}
function W0(i) {
  let t = 2166136261;
  for (const e of String(i)) t = Math.imul(t ^ e.charCodeAt(0), 16777619);
  return () => (t = Math.imul(t ^ t >>> 15, 2246822507), t = Math.imul(t ^ t >>> 13, 3266489909), t ^= t >>> 16, (t >>> 0) / 4294967296);
}
function X0(i, t) {
  return Array.from({ length: 15 }, (e, n) => {
    const s = n / 14;
    return [i * Math.sin(Math.PI * Math.pow(s, 0.62)) * (1 - s * 0.35), t * s];
  });
}
function Il(i, t, e, n, s) {
  const r = e * 0.18;
  i.cyl(t, r, s, { at: [0, -e / 2 + r / 2, 0] }), i.lathe([[0, -e / 2], [t * 0.3, -e / 2], [t * 0.26, e * 0.1], [t * 0.12, e * 0.42], [0, e * 0.46]], s, { smooth: 40 });
  const a = 9, o = Math.max(0.35, t * 0.022), c = [], l = [];
  for (let f = 0; f <= a; f++) {
    const p = f / a, g = xe(t * 0.28, t * 0.97, p), x = -1.35 * Math.pow(p, 0.85);
    c.push([Math.cos(x + o / g) * g, Math.sin(x + o / g) * g]), l.push([Math.cos(x - o / g) * g, Math.sin(x - o / g) * g]);
  }
  const h = si([...c, ...l.reverse()]), u = e * 0.6;
  for (let f = 0; f < n; f++)
    i.extrude(h, u, s, { at: [0, -e / 2 + r + u / 2, 0], rot: [0, 360 / n * f, 0], curve: 1 });
}
const q0 = {
  box(i, t) {
    const [e, n, s] = t.size, r = i.style(t, "paint");
    if (i.box(e, n, s, r, { round: t.round ?? It(Math.min(e, n, s) * 0.1, 0.2, 2) }), t.bolts) {
      const a = It(Math.min(e, s) * 0.03, 0.7, 2), o = e / 2 - a * 2.8, c = s / 2 - a * 2.8;
      for (const [l, h] of [[-o, -c], [o, -c], [o, c], [-o, c]]) rs(i, a, { at: [l, n / 2, h] });
    }
    if (t.vents) {
      const a = It(Math.round(t.vents === !0 ? 6 : t.vents), 2, 14), o = e * 0.56, c = n * 0.56 / a;
      for (let l = 0; l < a; l++) {
        const h = (l - (a - 1) / 2) * c;
        i.stroke([[-o / 2, h, s / 2 + 0.04], [o / 2, h, s / 2 + 0.04]], { w: 1.1 });
      }
    }
  },
  cylinder(i, t) {
    const e = t.radius, n = t.height, s = t.radiusTop ?? e, r = t.inner || 0, a = r > 0 ? [[r, -n / 2], [e, -n / 2], [s, n / 2], [Math.min(r, s * 0.94), n / 2]] : [[0, -n / 2], [e, -n / 2], [s, n / 2], [0, n / 2]];
    i.lathe(a, i.style(t, "steel"), { closed: r > 0, cut: t.cut, fillet: It(e * 0.06, 0.15, 0.9) }), t.bolts && Fi(i, It(t.bolts === !0 ? 6 : t.bolts, 3, 16), xe(r || e * 0.4, e, 0.72), It(e * 0.06, 0.6, 1.8), { at: [0, n / 2, 0] }), e > 5 && i.axisLine([0, -n / 2 - e * 0.35, 0], [0, n / 2 + e * 0.35, 0]);
  },
  sphere(i, t) {
    const e = t.radius, n = Ue(0, 0, e, e, -90, 90, 20);
    if (t.cut) {
      const s = e - (t.wall || e * 0.1);
      i.lathe([...n, ...Ue(0, 0, s, s, 90, -90, 18)], i.style(t, "steel"), { closed: !0, cut: t.cut, fillet: 0 });
    } else i.lathe(n, i.style(t, "steel"), { fillet: 0 });
  },
  dome(i, t) {
    const e = t.radius, n = t.height;
    i.lathe([[0, -n / 2], ...Ue(0, -n / 2, e, n, 0, 90, 14)], i.style(t, "steel"), { cut: t.cut, fillet: 0 });
  },
  torus(i, t) {
    const e = t.tube;
    i.lathe(Ue(t.radius, 0, e, e, 0, 337.5, 15), i.style(t, "steel"), { closed: !0, cut: t.cut, fillet: 0, smooth: 40 });
  },
  tank(i, t) {
    const e = t.radius, n = t.height, s = t.wall || It(e * 0.07, 0.8, 2.2), r = Math.min(e * 0.45, n * 0.3), a = i.style(t, "steel"), o = [...Ue(0, -n / 2 + r, e, r, -90, 0, 9), ...Ue(0, n / 2 - r, e, r, 0, 90, 9)];
    if (t.cut) {
      const l = e - s, h = r - s, u = [...Ue(0, n / 2 - r, l, h, 90, 0, 9), ...Ue(0, -n / 2 + r, l, h, 0, -90, 9)];
      i.lathe([...o, ...u], a, { closed: !0, cut: t.cut, fillet: 0 });
    } else i.lathe(o, a, { fillet: 0 });
    if (t.level) {
      const l = (e - s) * 0.985, h = -n / 2 + s, u = xe(-n / 2 + r, n / 2 - r, It(t.level, 0.05, 1));
      i.lathe([...Ue(0, -n / 2 + r, l, r - s, -90, 0, 7), [l, u], [0, u]], ne("water", t.fluidColor, { ghost: !0 }), { fillet: 0 }), i.circle(l, { at: [0, Math.max(h, u), 0], w: 0.8 });
    }
    if (!t.cut) for (const l of [-n / 2 + r, n / 2 - r]) i.circle(e + 0.05, { at: [0, l, 0], w: 0.8 });
    const c = It(e * 0.16, 1.1, 4);
    if (i.cyl(c, c * 2.4, a, { at: [0, n / 2 + c * 0.8, 0] }), ss(i, c, ne("steel"), { at: [0, n / 2 + c * 2.1, 0] }), t.legs) {
      const h = e * 0.55 + r;
      for (let u = 0; u < 4; u++) {
        const f = (u + 0.5) / 4 * 360;
        i.within({ rot: [0, f, 0] }, () => {
          i.box(e * 0.14, h, e * 0.2, ne("darksteel"), { at: [e * 0.88, -n / 2 + r - h / 2, 0] }), i.box(e * 0.34, e * 0.06, e * 0.34, ne("darksteel"), { at: [e * 0.88, -n / 2 + r - h, 0] });
        });
      }
    }
    i.axisLine([0, -n / 2 - e * 0.4, 0], [0, n / 2 + e * 0.7, 0]);
  },
  lathe(i, t) {
    i.lathe(t.profile, i.style(t, "steel"), { closed: t.closed, cut: t.cut, fillet: t.round ?? 0.4 });
    const e = t.profile.map((n) => n[1]);
    i.axisLine([0, Math.min(...e) - 6, 0], [0, Math.max(...e) + 6, 0]);
  },
  extrude(i, t) {
    const e = t.plane === "xy" || t.plane === "front", n = e ? 1 : -1, s = si(t.outline.map((r) => [r[0], r[1] * n]));
    for (const r of t.holes || []) s.holes.push(zn(r[0], r[1] * n, r[2]));
    for (const r of t.cutouts || []) s.holes.push(new Cn(r.map((a) => new xt(a[0], a[1] * n))));
    i.extrude(s, t.depth, i.style(t, "paint"), { bevel: t.round ?? 0.4, rot: e ? [90, 0, 0] : void 0 });
  },
  gear(i, t) {
    const e = t.radius, n = t.teeth, s = t.height, r = t.bore || It(e * 0.18, 1, 7), a = i.style(t, "steel");
    i.spin({ speed: t.speed, phase: t.phase }, () => {
      const c = si(G0(e, n));
      c.holes.push(zn(0, 0, r));
      const l = r * 1.8, h = e - 2 * e / n * 1.12, u = (h - l) / 2;
      if (u > 2.4) {
        const f = (h + l) / 2, p = u * 0.6, g = It(Math.floor(Math.PI * 2 * f / (p * 2.9)), 4, 8);
        for (let x = 0; x < g; x++) {
          const m = x / g * Math.PI * 2;
          c.holes.push(zn(Math.cos(m) * f, Math.sin(m) * f, p));
        }
      }
      i.extrude(c, s, a, { bevel: Math.min(0.35, s * 0.08), curve: 10 }), i.ring(l, r, s * 1.45, a, { fillet: 0.3 }), t.shaft && i.cyl(r * 0.99, t.shaft, ne("steel", "#b7bfc8"), { fillet: 0.4 });
    });
    const o = Math.max(s, t.shaft || 0) / 2 + e * 0.25;
    i.axisLine([0, -o, 0], [0, o, 0]);
  },
  fan(i, t) {
    const e = t.radius, n = t.blades, s = t.height, r = !!(t.chord && t.chord < 0.25), a = e * (r ? 0.075 : 0.3), o = ne("plastic", t.frameColor || "#2b323d");
    if (t.frame === "square") {
      const f = e * 2.2, p = s * 0.16, g = Al(f, f, e * 0.17);
      g.holes.push(zn(0, 0, e * 1.03));
      const x = f / 2 - e * 0.15;
      for (const [m, d] of [[-x, -x], [x, -x], [x, x], [-x, x]]) g.holes.push(zn(m, d, e * 0.06));
      for (const m of [s / 2 - p / 2, -s / 2 + p / 2]) i.extrude(g, p, o, { at: [0, m, 0], bevel: 0.25, curve: 20 });
      i.ring(e * 1.08, e * 1.03, s - p * 2, { ...o, w: 0.8 }, { fillet: 0 });
    } else t.frame === "ring" && i.lathe(
      [[e * 1.03, -s / 2], [e * 1.09, -s / 2], [e * 1.09, s * 0.3], [e * 1.15, s / 2], [e * 1.1, s / 2], [e * 1.03, s * 0.28]],
      o,
      { closed: !0, fillet: 0.2, segs: 64 }
    );
    if (t.frame !== "none") {
      const f = -s / 2 + s * 0.07;
      i.cyl(a * 0.95, s * 0.14, o, { at: [0, f, 0] });
      for (let p = 0; p < 4; p++)
        i.within({ rot: [0, 45 + p * 90, 0] }, () => {
          i.box(e * 0.78, s * 0.12, e * 0.07, { ...o, w: 0.8 }, { at: [e * 0.66, f, 0], rot: [0, 0, 0] });
        });
    }
    const c = e * 0.68 * Math.PI * 2 / n, l = t.chord ? t.chord * e : Math.min(c * 0.98, e * 0.5), h = Rl({
      r0: a * 0.94,
      r1: e * 0.975,
      chord0: r ? l * 1.3 : l * 0.72,
      chord1: r ? l * 0.45 : l * 1.18,
      pitch0: r ? 32 : 44,
      pitch1: r ? 8 : 25,
      sweep: r ? 0 : 20,
      thick: 0.05
    }), u = i.style(t, "plastic");
    i.spin({ speed: t.speed }, () => {
      r ? i.lathe([[0, -s * 0.5], [a, -s * 0.5], [a * 1.02, s * 0.1], [a * 0.86, s * 0.55], [a * 0.5, s * 0.88], [0, s]], u, { fillet: 0.2, smooth: 44 }) : (i.lathe([[0, -s * 0.3], [a, -s * 0.3], [a, s * 0.2], [a * 0.9, s * 0.33], [0, s * 0.37]], { ...u, color: t.hubColor || "#39414d", mat: "plastic", opacity: 1 }, { fillet: 0.5 }), i.circle(a * 0.56, { at: [0, s * 0.365, 0], w: 0.6 }));
      for (let f = 0; f < n; f++) i.mesh(h.geo, h.lineGeo, u, { rot: [0, 360 / n * f, 0] });
    }), i.axisLine([0, -s * 1.1, 0], [0, s * 1.1, 0]);
  },
  rotor(i, t) {
    const e = t.radius, n = t.blades, s = t.height, r = t.hub || e * 0.45, a = i.style(t, "steel"), o = t.pitch || 52, c = s * 0.96 / Math.sin(o * Ie), l = Rl({
      r0: r * 0.97,
      r1: e,
      chord0: c,
      chord1: c * 0.92,
      pitch0: o,
      pitch1: o - 12,
      camber: 0.1,
      thick: 0.07,
      ns: 4,
      nc: 5
    }), h = () => {
      i.lathe([[0, -s / 2], [r, -s / 2], [r, s / 2], [0, s / 2]], a, { fillet: 0.3 });
      for (let u = 0; u < n; u++) i.mesh(l.geo, l.lineGeo, a, { rot: [0, 360 / n * u, 0] });
    };
    t.speed ? i.spin({ speed: t.speed }, h) : h(), t.shroud && i.ring(e * 1.07, e * 1.01, s * 1.1, ne("steel"), { cut: t.cut });
  },
  impeller(i, t) {
    const e = i.style(t, "brass");
    i.spin({ speed: t.speed }, () => Il(i, t.radius, t.height, t.blades, e)), i.axisLine([0, -t.height, 0], [0, t.height, 0]);
  },
  finStack(i, t) {
    const [e, n, s] = t.size, r = t.count, a = t.dir === "z", o = a ? s : e, c = a ? e : s, l = It(o / r * 0.2, 0.22, 1.4), h = i.style(t, "aluminium", { w: 0.62, fine: !0 }), u = Yi(a ? new In(c, n, l) : new In(l, n, c)), f = new fi(c, n);
    a || f.rotateY(Math.PI / 2);
    const p = Yi(f), g = t.base ? n * 0.14 : 0;
    i.within({ at: [0, g / 2, 0] }, () => {
      for (let x = 0; x < r; x++) {
        const m = -o / 2 + x / (r - 1) * o;
        i.mesh(u, p, h, { at: a ? [0, 0, m] : [m, 0, 0] });
      }
    }), g && i.box(e, g, s, i.style(t, "aluminium"), { at: [0, -n / 2, 0], round: 0.3 });
  },
  heatBlock(i, t) {
    const [e, n, s] = t.size;
    i.box(e, n, s, ne("heat", t.color, { pulse: t.pulseHeat !== !1, hot: !0 }), { round: It(n * 0.15, 0.15, 0.8) });
  },
  chip(i, t) {
    const [e, n, s] = t.size, r = n * 0.4;
    i.box(e, r, s, ne("pcb", t.color || "#20543f"), { at: [0, -n / 2 + r / 2, 0], round: 0.2 });
    const a = e * 0.6, o = s * 0.56, c = n - r;
    i.box(a, c, o, t.hot ? ne("heat", void 0, { pulse: !0, hot: !0 }) : ne("aluminium", "#aeb7c1"), { at: [0, r / 2, 0], round: 0.25 });
    const l = It(Math.min(e, s) * 0.045, 0.45, 1.3);
    for (let h = 0; h < 6; h++) {
      const u = (h - 2.5) * (e * 0.135);
      for (const f of [-1, 1]) i.box(l, l * 0.6, l * 1.7, ne("ceramic", "#b79a70", ai), { at: [u, -n / 2 + r + l * 0.3, f * s * 0.38] });
    }
    i.stroke([[-e * 0.44, -n / 2 + r + 0.04, s * 0.36], [-e * 0.44, -n / 2 + r + 0.04, s * 0.44], [-e * 0.36, -n / 2 + r + 0.04, s * 0.44]], { closed: !0, w: 0.6 });
  },
  pcb(i, t) {
    const [e, n, s] = t.size, r = n / 2, a = W0(t.id), o = t.avoid || [], c = Al(e, s, Math.min(e, s) * 0.04), l = It(Math.min(e, s) * 0.022, 0.8, 1.8), h = e / 2 - l * 2.6, u = s / 2 - l * 2.6, f = [[-h, -u], [h, -u], [h, u], [-h, u]];
    f.forEach(([m, d]) => c.holes.push(zn(m, d, l))), i.extrude(c, n, i.style(t, "pcb"), { bevel: 0.15 }), f.forEach(([m, d]) => i.circle(l * 1.7, { at: [m, r + 0.04, -d], w: 0.55 }));
    const p = (m, d, w, y) => Math.abs(m) + w < e / 2 - 1.2 && Math.abs(d) + y < s / 2 - 1.2 && !f.some(([v, L]) => Math.abs(v - m) < w + l * 2 && Math.abs(-L - d) < y + l * 2) && !o.some((v) => m + w > v[0] - 0.6 && m - w < v[1] + 0.6 && d + y > v[2] - 0.6 && d - y < v[3] + 0.6), g = It(Math.sqrt(e * s / 64), 7, 13), x = ne("plastic", "#20242b", { w: 0.8, small: !0 });
    for (let m = -e / 2 + g * 0.7; m < e / 2; m += g)
      for (let d = -s / 2 + g * 0.7; d < s / 2; d += g) {
        const w = a(), y = m + (a() - 0.5) * g * 0.2, v = d + (a() - 0.5) * g * 0.2, L = g * 0.36;
        if (w < 0.2 && p(y, v, L, L * 0.7))
          i.box(L * 2, 1.5, L * 1.3, x, { at: [y, r + 0.75, v], round: 0.15 }), i.circle(L * 0.12, { at: [y - L * 0.7, r + 1.54, v + L * 0.35], w: 0.5 });
        else if (w < 0.36 && p(y, v, L * 0.72, L * 0.72))
          i.box(L * 1.35, 2.7, L * 1.35, ne("iron", "#5a616b", { ...ai, w: 0.8 }), { at: [y, r + 1.35, v], round: 0.4 });
        else if (w < 0.52 && p(y, v, L * 0.5, L * 0.5))
          i.cyl(L * 0.42, 3.4, ne("aluminium", void 0, ai), { at: [y, r + 1.7, v], segs: 18, fillet: 0.3 });
        else if (w < 0.82)
          for (let T = 0; T < 3; T++) {
            const b = y + (T - 1) * L * 0.62;
            p(b, v, 0.7, 1.1) && i.box(0.9, 0.7, 1.7, ne("ceramic", T % 2 ? "#8d9298" : "#b79a70", ai), { at: [b, r + 0.35, v] });
          }
      }
    for (let m = 0; m < 9; m++) {
      const d = (a() - 0.5) * s * 0.86, w = (a() - 0.5) * e * 0.8, y = e * (0.12 + a() * 0.16), v = (a() - 0.5) * 9, L = [[w, d], [w + y, d], [w + y + Math.abs(v), d + v], [w + y * 1.7, d + v]];
      L.every(([T, b]) => p(T, b, 0.4, 0.4)) && i.stroke(L.map(([T, b]) => [T, r + 0.04, b]), { w: 0.5 });
    }
    if (t.fingers) {
      const d = e * 0.5 / 22;
      for (let w = 0; w < 22; w++) i.box(d * 0.62, n * 1.06, s * 0.055, ne("brass", void 0, ai), { at: [-e * 0.16 + (w - 22 / 2) * d, 0, s / 2 - s * 0.02] });
    }
  },
  coil(i, t) {
    const e = Math.round(t.turns * 22), n = [];
    for (let s = 0; s <= e; s++) {
      const r = s / e * t.turns * Math.PI * 2;
      n.push(new D(Math.cos(r) * t.radius, -t.height / 2 + s / e * t.height, Math.sin(r) * t.radius));
    }
    i.mesh(Ll(new vs(n), t.tube, 10), null, i.style(t, "copper")), i.axisLine([0, -t.height * 0.6, 0], [0, t.height * 0.6, 0]);
  },
  glassBox(i, t) {
    const [e, n, s] = t.size;
    i.box(e, n, s, ne("glass", t.color, { opacity: Math.min(t.opacity ?? 0.07, 0.24), ghost: !0, w: 0.85 }), { round: It(Math.min(e, n, s) * 0.08, 0.3, 2) });
  },
  bolt(i, t) {
    const e = t.height;
    i.within({ at: [0, 0, 0] }, () => {
      e > 0 && i.cyl(t.radius * 0.6, e, ne("steel"), { at: [0, -e / 2, 0], segs: 18 }), rs(i, t.radius, {});
    });
  },
  bearing(i, t) {
    const e = t.radius, n = t.bore, s = t.height, r = i.style(t, "steel"), a = (e - n) * 0.26, o = (e + n) / 2;
    i.ring(e, e - a, s, r, { fillet: 0.3, cut: t.cut }), i.ring(n + a, n, s, r, { fillet: 0.3 });
    const c = Math.min((e - n) * 0.27, s * 0.42), l = It(Math.floor(Math.PI * 2 * o / (c * 2.5)), 6, 16), h = Ue(0, 0, c, c, -90, 90, 10);
    i.spin({ speed: t.speed || 0 }, () => {
      for (let u = 0; u < l; u++) {
        const f = u / l * Math.PI * 2;
        i.lathe(h, ne("steel", "#c9d0d8", { w: 0.8 }), { at: [Math.cos(f) * o, 0, Math.sin(f) * o], segs: 18, fillet: 0 });
      }
    }), i.axisLine([0, -s * 1.3, 0], [0, s * 1.3, 0]);
  },
  motor(i, t) {
    const e = t.radius, n = t.length, s = i.style(t, "paint"), r = ne("darksteel"), a = n * 0.6, o = -n * 0.05, c = e * 0.9;
    i.cyl(c, a, s, { axis: "x", at: [o, 0, 0], fillet: 0.3 });
    const l = 26;
    for (let f = 0; f < l; f++) {
      const p = f / l * 360;
      t.feet && Math.abs(p - 180) < 28 || Math.min(p, 360 - p) < 26 || i.box(a * 0.92, e * 0.13, e * 0.035, { ...s, w: 0.6, fine: !0 }, { at: [o, Math.cos(p * Ie) * (c + e * 0.05), Math.sin(p * Ie) * (c + e * 0.05)], rot: [p, 0, 0] });
    }
    const h = o + a / 2, u = o - a / 2;
    i.lathe([[0, 0], [e, 0], [e, n * 0.05], [e * 0.82, n * 0.08], [e * 0.4, n * 0.095], [e * 0.34, n * 0.13], [0, n * 0.13]], s, { axis: "x", at: [h, 0, 0] }), Fi(i, 4, e * 0.88, e * 0.055, { axis: "x", at: [h + n * 0.05, 0, 0] }), i.lathe([[0, 0], [e * 1.02, 0], [e * 1.02, n * 0.13], [e * 0.9, n * 0.16], [0, n * 0.16]], r, { axis: "-x", at: [u, 0, 0], fillet: 0.8 });
    for (const f of [0.28, 0.46, 0.64]) i.circle(e * f, { axis: "-x", at: [u - n * 0.16 - 0.05, 0, 0], w: 0.8 });
    if (i.spin({ axis: "x", speed: t.speed }, () => {
      const f = n * 0.24, p = e * 0.17;
      i.cyl(p, f, ne("steel", "#c0c8d0"), { axis: "x", at: [h + n * 0.13 + f / 2 - 0.5, 0, 0], fillet: 0.3 }), i.box(f * 0.55, p * 0.36, p * 0.42, r, { at: [h + n * 0.13 + f * 0.6, p, 0] });
    }), i.box(n * 0.24, e * 0.36, e * 0.72, s, { at: [o + n * 0.06, e * 1.04, 0], round: 0.8 }), i.box(n * 0.26, e * 0.08, e * 0.78, r, { at: [o + n * 0.06, e * 1.25, 0], round: 0.3 }), t.feet)
      for (const f of [-1, 1]) {
        i.box(a * 0.78, e * 0.44, e * 0.18, s, { at: [o, -e * 0.84, f * e * 0.52], round: 0.3 }), i.box(a * 0.86, e * 0.13, e * 0.5, s, { at: [o, -e * 1.05, f * e * 0.72], round: 0.3 });
        for (const p of [-1, 1]) rs(i, e * 0.07, { at: [o + p * a * 0.34, -e * 0.985, f * e * 0.84] });
      }
    i.axisLine([u - n * 0.26, 0, 0], [h + n * 0.46, 0, 0]);
  },
  pump(i, t) {
    const e = t.radius, n = t.cut !== 0, s = i.style(t, "paint"), r = ne("steel"), a = e * 0.2, o = e * 0.44, c = Math.max(0.7, e * 0.06), l = 24, h = 46, u = [], f = [], p = [], g = [], x = (v) => e * 1.02 + v * 0.86;
    for (let v = 0; v <= h; v++) {
      const L = v / h, T = xe(l, 360, L) * Ie, b = xe(a, o, L);
      u.push(new D(0, x(b) * Math.sin(T), x(b) * Math.cos(T))), f.push(new D(0, Math.sin(T), Math.cos(T))), p.push(new D(1, 0, 0)), g.push(b);
    }
    const m = e * 2, d = x(o);
    for (let v = 1; v <= 4; v++)
      u.push(new D(0, m * v / 4, d)), f.push(new D(0, 0, 1)), p.push(new D(1, 0, 0)), g.push(o);
    const w = 14, y = (v, L, T) => Ue(0, 0, v, v, L, T, w);
    if (n) {
      const v = (b) => [...y(g[b], 180, 360), ...y(g[b] - c, 360, 180)], L = [], T = 2 * (w + 1);
      for (let b = 0; b < T; b++) b !== w && b !== T - 1 && L.push([b, b + 1]);
      i.mesh(Qr(u, f, p, v, L), null, s), i.mesh(Qr(u, f, p, v, [[w, w + 1], [T - 1, 0]]), null, ne("section", void 0, { section: !0 }));
    } else {
      const v = (T) => y(g[T], 0, 360);
      i.mesh(Qr(u, f, p, v, Array.from({ length: w }, (T, b) => [b, b + 1])), null, s);
      const L = [[e * 0.5, 0], [e * 1.04, 0], [e * 1, e * 0.2], [e * 0.52, e * 0.34], [e * 0.5, e * 0.95], [e * 0.38, e * 0.95], [e * 0.38, 0]];
      i.lathe(L, s, { closed: !0, axis: "x", at: [e * 0.05, 0, 0] }), ss(i, e * 0.5, r, { axis: "x", at: [e * 1.05, 0, 0] });
    }
    i.cyl(e * 1.1, e * 0.08, s, { axis: "x", at: [-e * 0.24, 0, 0] }), i.ring(o * 1.7, o - c, e * 0.12, r, { at: [0, m, d], fillet: 0.3 }), Fi(i, 8, o * 1.36, e * 0.055, { at: [0, m + e * 0.06, d] }), i.lathe([[0, 0], [e * 0.62, 0], [e * 0.62, e * 0.14], [e * 0.4, e * 0.3], [e * 0.36, e * 1], [e * 0.46, e * 1.04], [e * 0.46, e * 1.22], [0, e * 1.22]], s, { axis: "-x", at: [-e * 0.27, 0, 0] }), Fi(i, 8, e * 0.53, e * 0.045, { axis: "-x", at: [-e * 0.41, 0, 0] }), i.box(e * 0.5, e * 1.34, e * 0.34, s, { at: [-e * 1, -e * 1, 0], round: 0.6 }), i.box(e * 0.78, e * 0.14, e * 1.1, s, { at: [-e * 1, -e * 1.7, 0], round: 0.4 });
    for (const v of [-0.42, 0.42]) rs(i, e * 0.06, { at: [-e * 0.78, -e * 1.63, e * v] });
    i.spin({ axis: "x", speed: -t.speed }, () => {
      i.within({ axis: "x", at: [e * 0.02, 0, 0] }, () => Il(i, e * 0.96, e * 0.44, t.blades, ne("brass"))), i.cyl(e * 0.13, e * 0.9, ne("steel", "#c0c8d0"), { axis: "x", at: [-e * 1.75, 0, 0] });
    }), i.axisLine([-e * 2.5, 0, 0], [e * 1.3, 0, 0]);
  },
  pistonCrank(i, t) {
    const e = t.radius, n = t.stroke / 2, s = t.rod, r = t.phase || 0, a = e * 0.32, o = ne("steel"), c = (h) => r + t.speed * h, l = (h) => n * Math.cos(h) + Math.sqrt(Math.max(1, s * s - n * n * Math.sin(h) ** 2));
    i.move((h, u) => h.position.set(0, l(c(u)), 0), () => {
      const h = e * 1.2, u = e * 0.62, f = e * 0.05, p = [[0, u - h], [e * 0.97, u - h], [e * 0.97, u - h * 0.42]];
      for (let g = 0; g < 3; g++) {
        const x = u - h * 0.38 + g * h * 0.13;
        p.push([e * 0.97, x], [e * 0.9, x], [e * 0.9, x + f], [e * 0.97, x + f]);
      }
      p.push([e * 0.97, u], [e * 0.7, u], [e * 0.62, u - e * 0.06], [0, u - e * 0.06]), i.lathe(p, ne("aluminium", t.color), { fillet: 0.12 }), i.cyl(e * 0.2, e * 1.5, o, { axis: "x" });
    }), i.move((h, u) => {
      const f = c(u);
      h.position.set(0, l(f), 0), h.rotation.x = -Math.asin(It(n * Math.sin(f) / s, -1, 1));
    }, () => {
      const h = e * 0.34, u = e * 0.52, f = e * 0.17, p = e * 0.25, g = si([...Ue(0, 0, h, h, 30, 330, 14), [s * 0.3, -f], [s * 0.7, -p], ...Ue(s, 0, u, u, 210, 510, 16), [s * 0.7, p], [s * 0.3, f]]);
      g.holes.push(zn(0, 0, e * 0.19), zn(s, 0, e * 0.3)), i.extrude(g, a, ne("steel", "#a9b3be"), { axis: "x", bevel: 0.25 });
    }), i.move((h, u) => {
      h.rotation.x = c(u);
    }, () => {
      const h = si([...Ue(-n, 0, e * 0.46, e * 0.46, 120, 240, 10), ...Ue(n * 0.35, 0, e * 0.95, e * 0.95, -62, 62, 14)]);
      for (const u of [-1, 1])
        i.extrude(h, a * 0.62, ne("iron"), { axis: "x", at: [u * a * 0.9, 0, 0], bevel: 0.3 }), i.cyl(e * 0.34, e * 0.8, o, { axis: "x", at: [u * (a * 1.2 + e * 0.4), 0, 0] });
      i.cyl(e * 0.3, a * 1.8, o, { axis: "x", at: [0, n, 0] });
    }), i.axisLine([-e * 1.9, 0, 0], [e * 1.9, 0, 0]), i.extent = new Oe(new D(-e * 1.1, -n - e, -e), new D(e * 1.1, n + s + e * 0.62, e));
  },
  valve(i, t) {
    const e = t.radius, n = i.style(t, "paint"), s = ne("darksteel");
    i.lathe(Ue(0, 0, e * 1.55, e * 1.55, -90, 90, 14), n, { fillet: 0 }), i.cyl(e * 1.02, e * 5, n, { axis: "x" }), ss(i, e, ne("steel"), { axis: "x", at: [e * 2.6, 0, 0] }), ss(i, e, ne("steel"), { axis: "-x", at: [-e * 2.6, 0, 0] }), i.lathe([[0, 0], [e * 0.95, 0], [e * 0.95, e * 0.9], [e * 1.3, e * 0.9], [e * 1.3, e * 1.25], [e * 0.6, e * 1.3], [e * 0.45, e * 2.3], [0, e * 2.3]], n, { at: [0, e * 1.05, 0] }), Fi(i, 6, e * 1.1, e * 0.1, { at: [0, e * 2.3, 0] }), i.cyl(e * 0.16, e * 1.8, ne("steel"), { at: [0, e * 4, 0], segs: 18 }), i.within({ at: [0, e * 4.5, 0] }, () => {
      i.lathe(Ue(e * 1.45, 0, e * 0.15, e * 0.15, 0, 330, 11), ne("paint", t.wheelColor || "#b8382a"), { closed: !0, fillet: 0, smooth: 40 });
      for (let r = 0; r < 4; r++) i.box(e * 1.4, e * 0.12, e * 0.16, s, { at: [0, 0, 0], rot: [0, r * 45, 0] });
      i.cyl(e * 0.3, e * 0.3, s, { segs: 18 });
    });
  },
  airfoil(i, t) {
    const [e, , n] = t.size, s = It(t.thickness || 0.14, 0.05, 0.3), r = t.camber ?? 0.03, a = [], o = [];
    for (let c = 0; c <= 26; c++) {
      const l = (1 - Math.cos(c / 26 * Math.PI)) / 2, h = 5 * s * (0.2969 * Math.sqrt(l) - 0.126 * l - 0.3516 * l * l + 0.2843 * l ** 3 - 0.1036 * l ** 4), u = r * 4 * l * (1 - l);
      a.push([(l - 0.5) * e, (u + h) * e]), o.push([(l - 0.5) * e, (u - h) * e]);
    }
    i.extrude(si([...a, ...o.reverse().slice(1, -1)]), n, i.style(t, "aluminium"), { rot: [90, 0, 0], curve: 1 });
  },
  radiator(i, t) {
    const [e, n, s] = t.size, r = i.style(t, "darksteel"), a = It(e * 0.06, 2, 6), o = e - a * 2;
    for (const u of [-1, 1]) i.box(a, n, s * 1.15, r, { at: [u * (e - a) / 2, 0, 0], round: 0.8 });
    for (const u of [-1, 1]) i.box(o, n * 0.04, s, r, { at: [0, u * n * 0.96 / 2, 0] });
    const c = It(Math.round(n / 5), 5, 14), l = n * 0.92 / c;
    for (let u = 1; u < c; u++) i.box(o, 0.7, s * 0.86, ne("aluminium", void 0, { w: 0.7, fine: !0 }), { at: [0, -n * 0.46 + u * l, 0] });
    const h = It(Math.round(o / 2.6), 10, 44);
    for (let u = 0; u < c; u++) {
      const f = -n * 0.46 + (u + 0.5) * l, p = [];
      for (let g = 0; g <= h; g++) p.push([-o / 2 + g / h * o, f + (g % 2 ? 1 : -1) * (l / 2 - 0.4), s * 0.4]);
      i.stroke(p, { w: 0.5 });
    }
    i.box(o, n * 0.92, s * 0.3, ne("plastic", "#15181d", { fine: !0 }), {});
  },
  flame(i, t) {
    const e = t.radius, n = t.height;
    [[1, "#ff6a1f", 0.55], [0.62, "#ffb02e", 0.75], [0.32, "#fff0b8", 0.95]].forEach(([s, r, a], o) => {
      i.move((c, l) => c.scale.set(1 + Math.sin(l * 9 + o * 2) * 0.06, 1 + Math.sin(l * 13 + o) * 0.12, 1), () => {
        i.lathe(X0(e * s, n * s), ne("heat", r, { opacity: a, hot: !0, ghost: !0, crease: 178, noLine: o > 0 }), { at: [0, -n / 2, 0], fillet: 0, segs: 28 });
      });
    });
  },
  pipe(i, t) {
    const e = i.style(t, "copper");
    i.mesh(Ll(t.path, t.radius, 18, !0), null, e);
    const n = t.path.pts.length - 1, s = [[0, -1], [n, 1]];
    if (t.ends !== "none")
      for (const [r, a] of s) {
        const o = t.path.tan[r].clone().multiplyScalar(a), c = new De().setFromUnitVectors(new D(0, 1, 0), o), l = i.base;
        i.base = l.clone().multiply(new he().compose(t.path.pts[r], c, new D(1, 1, 1))), t.ends === "flange" ? ss(i, t.radius, ne("steel"), {}) : i.ring(t.radius * 1.22, t.radius * 0.7, t.radius * 0.8, { ...e, opacity: Math.max(e.opacity, 0.9) }, { at: [0, -t.radius * 0.4, 0], fillet: 0.15 }), i.base = l;
      }
  },
  svgPart(i, t) {
    if (typeof DOMParser > "u") return;
    const e = Dc(t.material, "steel");
    Y0(t.text).forEach(({ outline: n, cutouts: s, color: r }, a) => {
      const o = si(n);
      s.forEach((c) => o.holes.push(new Cn(c.map((l) => new xt(l[0], l[1]))))), i.extrude(o, t.depth, ne(e, r, { opacity: pi[e].opacity ? 0.4 : 1 }), { rot: [90, 0, 0], at: [0, 0, a * 0.06], bevel: 0.5, curve: 1 });
    });
  },
  // วัตถุจากคลังวัตถุดิบ: ตัวแปลแบบเป็นผู้ประกอบชิ้นย่อยให้
  object() {
  }
}, Vo = {
  box: { size: [30, 12, 30] },
  cylinder: { radius: 12, height: 30, native: "y" },
  sphere: { radius: 14, native: "y" },
  dome: { radius: 16, height: 12, native: "y" },
  torus: { radius: 18, tube: 2.6, native: "y" },
  tank: { radius: 18, height: 52, legs: !0, native: "y" },
  lathe: { native: "y" },
  extrude: { depth: 6 },
  gear: { radius: 20, teeth: 24, height: 7, speed: 1.2, native: "y" },
  fan: { radius: 26, blades: 9, speed: 7, frame: "ring", native: "y" },
  rotor: { radius: 24, blades: 20, height: 9, speed: 5, native: "y" },
  impeller: { radius: 20, blades: 6, height: 9, speed: 4, native: "y" },
  finStack: { size: [40, 16, 40], count: 18 },
  heatBlock: { size: [24, 4, 24] },
  chip: { size: [24, 4, 24] },
  pcb: { size: [100, 2.4, 64] },
  coil: { radius: 10, height: 30, turns: 8, tube: 1.3, native: "y" },
  glassBox: { size: [60, 30, 50] },
  bolt: { radius: 2, height: 0, native: "y" },
  bearing: { radius: 12, bore: 6, height: 6, speed: 0, native: "y" },
  motor: { radius: 17, length: 58, speed: 6, feet: !0, native: "x" },
  pump: { radius: 20, blades: 6, speed: 4, native: "x" },
  pistonCrank: { radius: 12, stroke: 22, speed: 2.4, native: "x" },
  valve: { radius: 5, native: "x" },
  airfoil: { size: [60, 8, 40] },
  radiator: { size: [70, 46, 8] },
  flame: { radius: 7, height: 22, native: "y" },
  pipe: { radius: 2.2 },
  svgPart: { depth: 10 },
  object: {}
};
function to(i, t) {
  return q0[t.type](i, t), i;
}
function Y0(i) {
  const t = new rr().parse(i), e = [], n = new Ic();
  if (t.paths.forEach((c) => {
    c.userData?.style?.fill !== "none" && rr.createShapes(c).forEach((l) => {
      const h = l.extractPoints(12);
      h.shape.forEach((u) => n.expandByPoint(u)), e.push({ e: h, color: "#" + c.color.getHexString() });
    });
  }), !e.length) return [];
  const s = n.getCenter(new xt()), r = n.getSize(new xt()), a = 65 / (Math.max(r.x, r.y) || 1), o = (c) => [(c.x - s.x) * a, -(c.y - s.y) * a];
  return e.map(({ e: c, color: l }) => ({ color: l, outline: c.shape.map(o), cutouts: c.holes.map((h) => h.map(o)) }));
}
const Nc = new D(135, 95, 165).normalize(), j0 = {
  heatsink: "finStack",
  fins: "finStack",
  fin: "finStack",
  finarray: "finStack",
  heater: "heatBlock",
  heatsource: "heatBlock",
  glass: "glassBox",
  shroud: "glassBox",
  enclosure: "glassBox",
  housing: "glassBox",
  casing: "glassBox",
  cube: "box",
  block: "box",
  plate: "box",
  slab: "box",
  base: "box",
  panel: "box",
  bracket: "box",
  roundedbox: "box",
  rod: "cylinder",
  shaft: "cylinder",
  disc: "cylinder",
  disk: "cylinder",
  drum: "cylinder",
  tube: "cylinder",
  cone: "cylinder",
  ring: "cylinder",
  ball: "sphere",
  hemisphere: "dome",
  donut: "torus",
  oring: "torus",
  vessel: "tank",
  boiler: "tank",
  revolve: "lathe",
  nozzle: "lathe",
  extrusion: "extrude",
  gearwheel: "gear",
  cog: "gear",
  propeller: "fan",
  axialfan: "fan",
  turbine: "rotor",
  compressor: "rotor",
  bladedisk: "rotor",
  spring: "coil",
  helix: "coil",
  cpu: "chip",
  gpu: "chip",
  ic: "chip",
  circuitboard: "pcb",
  board: "pcb",
  screw: "bolt",
  nut: "bolt",
  electricmotor: "motor",
  centrifugalpump: "pump",
  piston: "pistonCrank",
  crank: "pistonCrank",
  crankshaft: "pistonCrank",
  wing: "airfoil",
  fire: "flame",
  burner: "flame",
  generator: "motor",
  alternator: "motor",
  dynamo: "motor",
  condenser: "tank",
  heatexchanger: "tank",
  reservoir: "tank",
  evaporator: "radiator",
  wheel: "cylinder",
  pulley: "cylinder",
  flywheel: "cylinder",
  saved: "object",
  savedobject: "object",
  asset: "object",
  propellor: "fan",
  blower: "fan",
  windturbine: "fan",
  transistor: "chip",
  plug: "cylinder",
  pedestal: "box",
  stand: "box",
  support: "box",
  foundation: "box"
}, $0 = Object.fromEntries(Object.keys(Vo).map((i) => [i.toLowerCase(), i])), Z0 = [
  "radius",
  "radiusTop",
  "inner",
  "height",
  "length",
  "blades",
  "teeth",
  "count",
  "turns",
  "tube",
  "bore",
  "hub",
  "shaft",
  "stroke",
  "rod",
  "depth",
  "level",
  "wall",
  "speed",
  "phase",
  "chord",
  "pitch",
  "thickness",
  "camber",
  "opacity",
  "round"
], K0 = ["bolts", "vents", "legs", "feet", "base", "hot", "closed", "shroud", "fingers", "pulseHeat"], J0 = /* @__PURE__ */ new Set([
  "pos",
  "size",
  "radius",
  "radiusTop",
  "inner",
  "height",
  "length",
  "tube",
  "bore",
  "hub",
  "shaft",
  "stroke",
  "rod",
  "depth",
  "wall",
  "outline",
  "holes",
  "cutouts",
  "profile",
  "points",
  "at",
  "step",
  "camPos",
  "target",
  "defaultCam",
  "spread",
  "round"
]), ce = (i, t) => {
  const e = typeof i == "string" ? parseFloat(i) : i;
  return typeof e == "number" && Number.isFinite(e) ? e : t;
}, Tn = (i, t) => Array.isArray(i) && i.length && !i.some((e) => typeof e == "string" && Number.isNaN(parseFloat(e))) ? [0, 1, 2].map((e) => ce(i[e], t ? t[e] : 0)) : i && typeof i == "object" && !Array.isArray(i) && ("x" in i || "y" in i) ? [ce(i.x, 0), ce(i.y, 0), ce(i.z, 0)] : t, ln = (i) => Array.isArray(i) ? i.filter((t) => t && typeof t == "object") : [], Ze = (i, t) => {
  const e = String(i ?? "").trim().replace(/\s+/g, " ");
  return e.length > t ? e.slice(0, t - 1).trimEnd() + "…" : e;
}, os = (i) => {
  const t = String(i || "").trim();
  if (/^#([0-9a-f]{3}|[0-9a-f]{6})$/i.test(t)) return t;
  const e = Gt.NAMES[t.toLowerCase()];
  return e === void 0 ? void 0 : "#" + e.toString(16).padStart(6, "0");
};
function bo(i, t) {
  const e = (n) => Array.isArray(n) ? n.map(e) : typeof n == "number" ? n * t : n;
  for (const n of Object.keys(i || {}))
    J0.has(n) ? i[n] = e(i[n]) : Array.isArray(i[n]) ? i[n].forEach((s) => s && typeof s == "object" && bo(s, t)) : i[n] && typeof i[n] == "object" && bo(i[n], t);
}
function Q0(i) {
  const t = (r) => {
    let a = 0;
    const o = (c) => Array.isArray(c) ? c.forEach(o) : typeof c == "number" && Number.isFinite(c) && (a = Math.max(a, Math.abs(c)));
    return o(r), a;
  }, e = [
    ...ln(i.parts).map((r) => t([r.pos, Array.isArray(r.size) ? r.size.map((a) => a / 2) : r.size, r.radius, r.outline, r.profile])),
    ...[...ln(i.tubes), ...ln(i.flows)].map((r) => t(r.points))
  ].filter((r) => r > 0).sort((r, a) => r - a);
  if (!e.length) return 0;
  const n = e[e.length - 1], s = e[Math.floor((e.length - 1) * 0.8)];
  return n > s * 6 ? s : n;
}
const tg = {
  round: [0, 20],
  tube: [0.15, 60],
  bore: [0.2, 120],
  hub: [0.3, 160],
  shaft: [0, 400],
  wall: [0.2, 40],
  stroke: [1, 200],
  rod: [1, 400],
  depth: [0.2, 200],
  turns: [1, 18],
  level: [0, 1],
  chord: [0.04, 1],
  pitch: [18, 84],
  thickness: [0.04, 0.4],
  camber: [-0.2, 0.2],
  radiusTop: [0, 200],
  inner: [0, 200],
  length: [1, 400],
  phase: [-100, 100]
};
function Eo(i, t, e, n) {
  const s = String(i.type || "box").replace(/[^a-z0-9]/gi, "").toLowerCase();
  let r = $0[s] || j0[s];
  (!r || r === "pipe" || r === "svgPart") && (r !== "pipe" && n.push({ level: "fix", text: `ไม่รู้จักชนิด "${Ze(i.type, 20)}" จึงวาดเป็นกล่องแทน` }), r = "box");
  const a = Vo[r], o = { ...a, type: r, src: i };
  for (const g of Z0) i[g] !== void 0 && (o[g] = ce(i[g], o[g]));
  for (const [g, [x, m]] of Object.entries(tg)) o[g] !== void 0 && (o[g] = Number.isFinite(o[g]) ? It(o[g], x, m) : a[g]);
  for (const g of K0) i[g] !== void 0 && (o[g] = i[g]);
  for (const g of ["material", "dir", "plane", "frame", "axis", "on", "in", "face", "meshWith", "sameShaft"]) typeof i[g] == "string" && (o[g] = i[g]);
  for (const g of ["color", "frameColor", "hubColor", "wheelColor", "fluidColor"]) o[g] = os(i[g]);
  const c = typeof i.size == "number" ? [i.size, i.size, i.size] : Tn(i.size);
  if (a.size) {
    const g = ce(i.radius);
    o.size = (c || (g ? [g * 2, ce(i.height, g), g * 2] : a.size)).map((x) => It(Math.abs(x) || 1, 0.3, 400));
  } else c && (i.radius === void 0 && (o.radius = Math.max(c[0], c[2]) / 2 || o.radius), i.height === void 0 && "height" in a && (o.height = c[1] || o.height), r === "motor" && i.length === void 0 && (o.length = Math.max(...c)));
  o.radius !== void 0 && (o.radius = It(Math.abs(o.radius) || 1, 0.3, 200));
  const l = o.radius, h = (g) => i[g] !== void 0 || g === "height" && c;
  r === "cylinder" && (s === "cone" && !h("radiusTop") && (o.radiusTop = l * 0.2), (s === "ring" || s === "tube") && !h("inner") && (o.inner = l * 0.8), o.inner = It(o.inner || 0, 0, l * 0.96), h("height") || (o.height = s === "ring" ? l * 0.4 : l * 1.6)), r === "fan" && (o.blades = It(Math.round(o.blades), 2, 16), h("height") || (o.height = o.chord && o.chord < 0.25 ? It(l * 0.13, 1.2, 9) : It(l * 0.36, 2.5, 16)), i.frame || (o.frame = o.blades <= 4 ? "none" : "ring")), r === "rotor" && (o.blades = It(Math.round(o.blades), 6, 40), h("height") || (o.height = l * 0.34), o.hub && (o.hub = It(o.hub, l * 0.15, l * 0.88))), r === "impeller" && (o.blades = It(Math.round(o.blades), 3, 12), h("height") || (o.height = l * 0.42)), r === "pump" && (o.blades = It(Math.round(o.blades), 3, 10)), r === "gear" && (o.teeth = It(Math.round(o.teeth), 8, 80), h("height") || (o.height = It(l * 0.3, 2, 14)), o.shaft === 1 && (o.shaft = l * 2)), r === "finStack" && (o.count = It(Math.round(o.count), 3, 48)), r === "coil" && (o.turns = It(o.turns, 1, 18), h("tube") || (o.tube = It(l * 0.12, 0.4, 3))), r === "torus" && !h("tube") && (o.tube = It(l * 0.13, 0.5, 6)), r === "bearing" && (o.bore = It(h("bore") ? o.bore : l * 0.5, l * 0.2, l * 0.75), h("height") || (o.height = (l - o.bore) * 0.9)), r === "dome" && !h("height") && (o.height = l * 0.8), r === "tank" && !h("height") && (o.height = l * 2.8), r === "flame" && !h("height") && (o.height = l * 2.7), r === "motor" && !h("length") && !c && (o.length = l * 3.3), r === "pistonCrank" && (o.rod = Math.max(h("rod") ? o.rod : o.stroke * 1.75, o.stroke * 0.8)), o.height !== void 0 && (o.height = It(Math.abs(o.height), r === "bolt" ? 0 : 0.3, 400)), o.speed !== void 0 && (o.speed = It(o.speed, -14, 14)), o.opacity !== void 0 && (o.opacity = It(o.opacity, 0.05, 1)), r === "pump" ? o.cut = i.cut === !1 || i.cut === 0 ? 0 : 1 : o.cut = i.cut === !0 ? 100 : i.cut ? It(ce(i.cut, 0), 0, 210) : 0;
  const u = (g, x) => Array.isArray(g) ? g.filter((m) => Array.isArray(m) && m.length >= x && m.slice(0, x).every((d) => Number.isFinite(ce(d)))).map((m) => m.map((d) => ce(d, 0))) : [];
  if (r === "lathe") {
    if (o.profile = u(i.profile, 2), o.profile.length < 2) return Eo({ ...i, type: "cylinder" }, t, e, n);
    const g = o.profile[0], x = o.profile[o.profile.length - 1];
    o.profile.length > 3 && Math.hypot(g[0] - x[0], g[1] - x[1]) < 0.01 && (o.closed = !0);
  }
  if (r === "extrude" && (o.outline = u(i.outline, 2), o.holes = u(i.holes, 3), o.cutouts = (Array.isArray(i.cutouts) ? i.cutouts : []).map((g) => u(g, 2)).filter((g) => g.length > 2), o.outline.length < 3))
    return Eo({ ...i, type: "box" }, t, e, n);
  let f = String(i.id || `${r}_${t + 1}`).trim();
  for (; e.has(f); ) f += "_b";
  e.add(f), o.id = f, r === "object" && (o.object = String(i.object || i.ref || i.key || "").trim()), o.label = Ze(i.label, 46), o.sub = Ze(i.sub, 90), o.at = Array.isArray(i.at) ? i.at.map((g) => It(ce(g, 0), -420, 420)) : null, o.pos = Tn(i.pos)?.map((g) => It(g, -420, 420)), o.angle = ce(i.angle), o.offset = ce(i.offset, 0);
  let p = Tn(i.rot, [0, 0, 0]);
  return o.quat = new De().setFromEuler(new $n(p[0] * Ie, p[1] * Ie, p[2] * Ie)), a.native && o.quat.multiply(Uc(o.axis, a.native)), o.repeat = i.repeat && typeof i.repeat == "object" ? i.repeat : null, o.mirror = i.mirror === "x" || i.mirror === "z" ? i.mirror : null, o;
}
const eo = { top: [1, 1], bottom: [1, -1], right: [0, 1], left: [0, -1], front: [2, 1], back: [2, -1] };
function no(i) {
  const t = (r, a, o) => new he().makeTranslation(r, a, o), e = t(...i.pos).multiply(new he().makeRotationFromQuaternion(i.quat));
  let n = [e];
  const s = i.repeat;
  if (s)
    if (Array.isArray(s.grid)) {
      const r = It(Math.round(ce(s.grid[0], 1)), 1, 12), a = It(Math.round(ce(s.grid[1], 1)), 1, 12), o = ce(s.step?.[0], 10), c = ce(s.step?.[s.step?.length > 2 ? 2 : 1], 10);
      n = [];
      for (let l = 0; l < r; l++) for (let h = 0; h < a; h++) n.push(t((l - (r - 1) / 2) * o, 0, (h - (a - 1) / 2) * c).multiply(e));
    } else {
      const r = It(Math.round(ce(s.count, 1)), 1, 48), a = It(ce(s.radius, 0), 0, 300);
      if (a > 0) {
        const o = { x: [1, 0, 0], y: [0, 1, 0], z: [0, 0, 1] }[s.axis] || [0, 1, 0], c = o[0] ? [0, a, 0] : [a, 0, 0], l = new he().makeRotationFromQuaternion(i.quat);
        n = Array.from({ length: r }, (h, u) => t(...i.pos).multiply(new he().makeRotationAxis(new D(...o), (ce(s.start, 0) + u * ce(s.arc, 360) / r) * Ie)).multiply(t(...c)).multiply(l));
      } else {
        const o = Tn(s.step, [12, 0, 0]).map((c) => It(c, -200, 200));
        n = Array.from({ length: r }, (c, l) => t(o[0] * l, o[1] * l, o[2] * l).multiply(e));
      }
    }
  if (i.mirror) {
    const r = i.mirror === "x" ? [-1, 1, 1] : [1, 1, -1];
    n = n.concat(n.map((a) => new he().makeScale(...r).multiply(a)));
  }
  return n;
}
function Bn(i, t) {
  const e = i.kit.bounds(t), n = new Oe();
  for (const s of i.instances) n.union(e.clone().applyMatrix4(s));
  return n;
}
const $s = (i, t, e) => Math.max(i.min[e] - t.max[e], t.min[e] - i.max[e]);
function eg(i, t, e, n) {
  const s = Wo({ parts: i.parts, tubes: i.tubes, strokes: i.strokes, objects: i.objects }, e, n + 1), r = s.box.getSize(new D()), a = s.box.getCenter(new D()), o = t.src.height ?? (Array.isArray(t.src.size) ? t.src.size[1] : void 0), c = It(o !== void 0 ? ce(o, r.y) / (r.y || 1) : ce(t.src.scale, 1), 0.04, 12), l = new he().makeScale(c, c, c).multiply(new he().makeTranslation(-a.x, -a.y, -a.z)), h = new Js(e);
  for (const u of s.parts)
    for (const f of u.instances) {
      const p = l.clone().multiply(f), g = h.movers.length;
      u.kit.movers.forEach((x) => h.movers.push({ ...x, frame: x.frame ? p.clone().multiply(x.frame) : p })), u.kit.items.forEach((x) => h.items.push({ ...x, m: x.g < 0 ? p.clone().multiply(x.m) : x.m, g: x.g < 0 ? -1 : g + x.g })), u.kit.strokes.forEach((x) => h.strokes.push({ ...x, pts: x.g < 0 ? x.pts.map((m) => m.clone().applyMatrix4(p)) : x.pts, g: x.g < 0 ? -1 : g + x.g })), u.kit.axes.forEach(([x, m]) => h.axes.push([x.clone().applyMatrix4(p), m.clone().applyMatrix4(p)]));
    }
  return s.strokes.forEach((u) => h.strokes.push({ pts: u.pts.map((f) => f.clone().applyMatrix4(l)), w: 0.8, g: -1 })), r.multiplyScalar(c / 2), h.extent = new Oe(r.clone().negate(), r), h;
}
function Wo(i, t = Nc, e = 0) {
  const n = [], s = JSON.parse(JSON.stringify(i && typeof i == "object" ? i : {})), r = Q0(s);
  r > 0 && (r < 14 || r > 360) && (bo(s, 95 / r), n.push({ level: "fix", text: "ปรับสเกลทั้งแบบให้พอดีกับพื้นที่วาด" }));
  const a = Tn(s.defaultCam), o = a && Math.hypot(...a) > 1 ? new D(...a).normalize() : t.clone();
  o.y < 0.12 && o.setY(0.35).normalize();
  const c = ln(s.parts).filter((A) => Array.isArray(A.points) && A.points.length > 1 && /pipe|tube|hose|cable|wire/i.test(String(A.type)));
  c.length && (s.parts = s.parts.filter((A) => !c.includes(A)), s.tubes = [...ln(s.tubes), ...c]);
  const l = /* @__PURE__ */ new Set(), h = ln(s.parts).slice(0, 90).map((A, N) => Eo(A, N, l, n)), u = new Map(h.map((A) => [A.id, A])), f = /* @__PURE__ */ new Map(), p = s.objects && typeof s.objects == "object" ? s.objects : {};
  for (const [A, N] of Object.entries(p))
    if (!(!N || typeof N != "object"))
      for (const q of [A, N.key, N.name]) q && f.set(String(q).trim().toLowerCase(), N);
  let g = 0;
  const x = /* @__PURE__ */ new Set(), m = (A) => {
    const N = A.type === "object" && e < 3 ? f.get(A.object.toLowerCase()) : null;
    if (N) {
      if (N.upright !== !1) {
        const q = new $n().setFromQuaternion(A.quat, "YXZ");
        Math.abs(q.x) + Math.abs(q.z) > 0.02 && g++, A.quat.setFromEuler(new $n(0, q.y, 0));
      }
      A.kit = eg(N, A, o.clone().applyQuaternion(A.quat.clone().invert()), e), x.add(N.name || A.object);
      return;
    }
    if (A.type === "object") {
      n.push({ level: "warn", text: `ไม่พบวัตถุ "${Ze(A.object, 30)}" ในคลัง จึงวาดกล่องแทนไว้ก่อน` });
      const q = It(ce(A.src.height, 16), 2, 120);
      Object.assign(A, { type: "box", size: [q * 0.8, q, q * 0.8] });
    }
    A.kit = to(new Js(o.clone().applyQuaternion(A.quat.clone().invert())), A);
  }, d = (A) => A.items.every((N) => {
    const q = N.geo.attributes.position.array;
    for (let R = 0; R < q.length; R += 31) if (!Number.isFinite(q[R])) return !1;
    return N.m.elements.every(Number.isFinite);
  }), w = (A) => {
    try {
      if (m(A), d(A.kit) && A.kit.items.length) return;
    } catch {
    }
    const N = It(ce(A.radius, 8), 1, 60);
    n.push({ level: "fix", text: `ค่าของ ${Ze(A.label || A.id, 30)} ใช้สร้างรูปไม่ได้ จึงวาดเป็นกล่องแทน` }), Object.assign(A, { type: "box", size: [N * 2, N * 1.2, N * 2], round: void 0, bolts: !1, vents: !1 }), m(A);
  };
  let y = 0;
  const v = (A) => {
    if (A.settled) return;
    if (A.busy) {
      A.pos = A.pos || [0, 0, 0];
      return;
    }
    A.busy = !0;
    const N = u.get(A.on) || u.get(A.in), q = A.type === "gear" && A.meshWith ? u.get(A.meshWith) : null;
    if (q && q !== A && q.type === "gear") {
      v(q);
      const H = 2 * q.radius / q.teeth;
      A.radius = H * A.teeth / 2, A.quat = q.quat.clone(), A.axis = q.axis;
      const K = q.quat.clone().invert(), j = new D(...q.pos);
      let ut = A.angle === void 0 ? 0 : -A.angle * Ie, B = 0;
      if (A.pos) {
        const _t = new D(...A.pos).sub(j).applyQuaternion(K);
        B = Math.abs(_t.y) < 0.6 * A.height ? 0 : _t.y, A.angle === void 0 && Math.hypot(_t.x, _t.z) > 0.5 && (ut = Math.atan2(-_t.z, _t.x));
      }
      const _ = q.radius + A.radius;
      A.pos = new D(Math.cos(ut) * _, B, -Math.sin(ut) * _).applyQuaternion(q.quat).add(j).toArray(), A.speed = -q.speed * q.teeth / A.teeth;
      const S = Math.PI * 2 / q.teeth, Y = Math.PI * 2 / A.teeth, gt = ((ut - (q.phase || 0)) / S % 1 + 1) % 1;
      A.phase = ut + Math.PI - Y * (0.5 - gt), A.fixed = !0;
    }
    const R = A.sameShaft ? u.get(A.sameShaft) : null;
    if (R && R !== A && !q) {
      v(R), A.quat = R.quat.clone(), A.axis = R.axis, A.speed = R.speed ?? A.speed;
      const H = Vo[R.type].native === "x" ? new D(1, 0, 0) : new D(0, 1, 0);
      A.pos = H.applyQuaternion(R.quat).multiplyScalar(A.offset).add(new D(...R.pos)).toArray(), A.fixed = !0;
    }
    w(A);
    const st = A.kit.bounds(!0).applyMatrix4(new he().makeRotationFromQuaternion(A.quat));
    if (N && N !== A && !q && !R) {
      v(N);
      const H = N.seat.getCenter(new D()).toArray(), K = A.at || [];
      if (u.get(A.on) === N) {
        const [j, ut] = eo[String(A.face || "top").toLowerCase()] || eo.top, B = A.pos ? [...A.pos] : [...H];
        K.length >= 3 ? K.forEach((Y, gt) => {
          gt < 3 && (B[gt] += Y);
        }) : [0, 1, 2].filter((gt) => gt !== j).forEach((gt, _t) => {
          B[gt] += K[_t] || 0;
        });
        const _ = st.min.toArray()[j], S = st.max.toArray()[j];
        B[j] = (ut > 0 ? N.seat.max.toArray()[j] - _ : N.seat.min.toArray()[j] - S) + (K.length >= 3 ? K[j] : 0), A.pos = B;
      } else A.pos = H.map((j, ut) => j + (K[ut] || 0));
      A.fixed = !0, y++;
    }
    A.pos || (A.pos = [0, 0, 0]), A.instances = no(A), A.box = Bn(A), A.seat = Bn(A, !0), A.settled = !0, A.busy = !1;
  };
  h.forEach(v), x.size && n.push({ level: "info", text: `ใช้รูปทรงจากคลังวัตถุดิบ: ${[...x].join(", ")}` }), g && n.push({ level: "fix", text: `ตั้งวัตถุจากคลังให้ตรงตามกติกา ${g} ชิ้น` }), y && n.push({ level: "info", text: `คำนวณจุดสัมผัสให้ชิ้นส่วนแตะกันพอดี ${y} จุด` });
  const L = /* @__PURE__ */ new Set(["fan", "rotor", "impeller", "glassBox", "flame", "gear", "pistonCrank", "airfoil"]);
  let T = 0;
  [...h].sort((A, N) => A.box.min.y - N.box.min.y).forEach((A) => {
    if (A.fixed || L.has(A.type) || A.repeat || A.mirror) return;
    let N = 1 / 0;
    for (const q of h) {
      if (q === A || q.type === "glassBox" || $s(A.seat, q.seat, "x") > -0.5 || $s(A.seat, q.seat, "z") > -0.5) continue;
      const R = A.seat.min.y - q.seat.max.y;
      R < 0.08 ? $s(A.seat, q.seat, "y") < 0.08 && (N = 0) : N = Math.min(N, R);
    }
    N > 0.08 && N <= 4 && (A.pos = [A.pos[0], A.pos[1] - N, A.pos[2]], A.instances = no(A), A.box = Bn(A), A.seat = Bn(A, !0), T++);
  }), T && n.push({ level: "fix", text: `ปิดช่องว่างระหว่างชิ้นส่วนที่ลอยอยู่ ${T} จุด` }), h.filter((A) => A.type === "pcb").forEach((A) => {
    const N = A.instances[0].clone().invert(), q = A.size[1] / 2;
    A.avoid = h.filter((R) => R !== A).map((R) => R.box.clone().applyMatrix4(N)).filter((R) => R.min.y < q + 4.5 && R.max.y > q).map((R) => [R.min.x, R.max.x, R.min.z, R.max.z]), w(A);
  });
  const b = (A) => {
    const [N, q] = String(A).split("."), R = u.get(N);
    if (!R) return null;
    const st = R.seat, H = st.getCenter(new D()), K = eo[q];
    return K && H.setComponent(K[0], K[1] > 0 ? st.max.getComponent(K[0]) : st.min.getComponent(K[0])), H;
  };
  let U = 0;
  const M = (A) => (Array.isArray(A) ? A : []).map((N) => {
    if (typeof N == "string") return b(N) || (U++, null);
    if (Array.isArray(N) && typeof N[0] == "string" && Number.isNaN(parseFloat(N[0]))) {
      const R = b(N[0]);
      return R ? R.add(new D(ce(N[1], 0), ce(N[2], 0), ce(N[3], 0))) : (U++, null);
    }
    if (N && typeof N == "object" && !Array.isArray(N) && N.at) {
      const R = b(N.at), st = Tn(N.off, [0, 0, 0]);
      return R ? R.add(new D(...st)) : null;
    }
    const q = Tn(N);
    return q ? new D(...q.map((R) => It(R, -520, 520))) : null;
  }).filter(Boolean), E = ln(s.flows).slice(0, 24), V = [];
  ln(s.tubes).slice(0, 40).forEach((A, N) => {
    const q = M(A.points);
    if (q.length < 2) return;
    let R = String(A.id || `tube_${N + 1}`);
    for (; l.has(R); ) R += "_b";
    l.add(R);
    const st = It(ce(A.radius, 2.2), 0.3, 30), H = new vs(A.smooth ? Pl(q, 12) : Cl(q, ce(A.bend, st * 3.4))), K = E.some((ut) => String(ut.along || "") === R), j = {
      id: R,
      type: "pipe",
      src: A,
      radius: st,
      path: H,
      raw: q,
      color: os(A.color),
      material: A.material || "copper",
      ends: A.ends || (A.flange ? "flange" : "collar"),
      opacity: ce(A.opacity, K ? 0.4 : 1),
      label: Ze(A.label, 46),
      sub: Ze(A.sub, 90),
      quat: new De(),
      pos: [0, 0, 0]
    };
    j.kit = to(new Js(o), j), j.instances = [new he()], j.box = Bn(j), j.seat = Bn(j, !0), V.push(j), u.set(R, j);
  });
  let G = 0;
  const tt = [], F = h.filter((A) => A.type === "fan" || A.type === "rotor");
  E.forEach((A) => {
    const N = !/drop|liquid|bubble|particle|fluid/i.test(String(A.style || (ce(A.spread, 0) > 0 ? "arrow" : "droplet")));
    let q = V.find((j) => j.id === A.along), R = null;
    if (q) R = A.reverse ? q.path.slice(1, 0) : q.path;
    else {
      const j = M(A.points);
      if (j.length < 2) return;
      if (!N || !ce(A.spread, 0)) {
        let ut = null;
        for (const B of V) {
          const _ = j.map((gt) => B.path.nearest(gt)), S = _.reduce((gt, _t) => gt + _t.d, 0) / _.length, Y = Math.abs(_[_.length - 1].u - _[0].u);
          S < Math.max(4.5, B.radius * 2.2) && Y > 0.25 && (!ut || S < ut.avg) && (ut = { t: B, avg: S, hit: _ });
        }
        ut && (q = ut.t, R = q.path.slice(ut.hit[0].u, ut.hit[ut.hit.length - 1].u), ut.avg > 0.4 && G++);
      }
      if (!R) {
        for (const ut of j)
          for (const B of F) {
            const _ = B.box.getCenter(new D());
            B.instances.length === 1 && ut.distanceTo(_) < B.radius * 0.35 && ut.copy(_);
          }
        R = new vs(N ? Pl(j) : Cl(j, 6));
      }
    }
    if (R.total < 2) return;
    const st = os(A.colorStart) || "#38bdf8", H = os(A.colorEnd) || st, K = It(ce(A.size, 2), 0.5, 6);
    tt.push({
      name: Ze(A.name, 60),
      arrow: N,
      path: R,
      tube: q ? q.radius : 0,
      count: It(Math.round(ce(A.count, 16)), 2, 48),
      size: q ? Math.min(K, q.radius * 0.7) : K,
      speed: It(ce(A.speed, 0.4), 0.02, 1.8),
      spread: q ? 0 : It(ce(A.spread, 0), 0, 70),
      colorStart: st,
      colorEnd: H
    });
  }), G && n.push({ level: "fix", text: `จัดเส้นไหลให้วิ่งตรงกลางท่อ ${G} เส้น` }), U && n.push({ level: "warn", text: `มีจุดอ้างอิงถึงชิ้นส่วนที่ไม่มีอยู่ ${U} จุด (ข้ามให้แล้ว)` });
  const $ = s.svgPart;
  if ($ && String($.text || "").includes("<svg")) {
    const A = new Oe();
    [...h, ...V].forEach((q) => A.union(q.box));
    const N = {
      id: "svg_part",
      type: "svgPart",
      src: {},
      text: $.text,
      depth: It(ce($.depth, 10), 1, 60),
      material: $.material,
      quat: new De(),
      pos: [0, A.isEmpty() ? 0 : A.max.y + 38, 0]
    };
    try {
      N.kit = to(new Js(o), N), N.instances = no(N), N.box = Bn(N), N.seat = Bn(N, !0), N.kit.items.length ? h.push(N) : n.push({ level: "warn", text: "ไฟล์ SVG ไม่มีรูปทรงทึบให้ขึ้นรูป" });
    } catch (q) {
      n.push({ level: "warn", text: "แปลง SVG ไม่สำเร็จ: " + q.message });
    }
  }
  const J = [...h, ...V], nt = new Oe();
  J.forEach((A) => nt.union(A.box));
  const X = nt.clone();
  tt.forEach((A) => A.path.pts.forEach((N) => X.expandByPoint(N))), nt.isEmpty() && (X.isEmpty() && X.set(new D(-20, -20, -20), new D(20, 20, 20)), nt.copy(X));
  const et = [], it = /* @__PURE__ */ new Set(), Mt = (A, N, q, R) => {
    !A || it.has(A) || (it.add(A), et.push({ title: A, sub: N, at: q, part: R }));
  };
  J.forEach((A) => A.label && Mt(A.label, A.sub, null, A.id)), ln(s.extraLabels).forEach((A) => {
    const N = M([A.pos])[0];
    N && Mt(Ze(A.title, 46), Ze(A.sub, 90), N, null);
  }), et.length > 10 && (n.push({ level: "fix", text: `ลดป้ายจาก ${et.length} เหลือ 10 ป้าย ให้แบบอ่านง่าย` }), et.length = 10);
  const wt = ln(s.strokes).slice(0, 40).map((A) => ({
    pts: M(A.points),
    kind: String(A.kind || "thin"),
    closed: !!A.closed,
    arrow: !!A.arrow,
    smooth: !!A.smooth
  })).filter((A) => A.pts.length > 1), dt = ln(s.stages).slice(0, 8).map((A, N) => ({
    name: Ze(A.name || `ขั้นตอนที่ ${N + 1}`, 70),
    desc: Ze(A.desc, 600),
    focus: (Array.isArray(A.focus) ? A.focus : A.focus ? [A.focus] : []).map(String).filter((q) => u.has(q)),
    camPos: Tn(A.camPos),
    target: Tn(A.target)
  })), z = [], O = nt.min.y;
  h.forEach((A) => {
    if (A.type === "svgPart" || A.type === "flame" || A.type === "glassBox") return;
    !J.some((R) => R !== A && ["x", "y", "z"].every((st) => $s(A.box, R.box, st) < 1.2)) && A.box.min.y > O + 1.5 && J.length > 1 && z.push({ id: A.id, code: "float", en: `part "${A.id}" floats: it touches nothing` }), h.some((R) => R !== A && !R.cut && R.type === "box" && (R.opacity ?? 1) > 0.6 && R.box.containsBox(A.box)) && z.push({ id: A.id, code: "buried", en: `part "${A.id}" is completely buried inside a solid box; use a glassBox or a cut shell` });
  }), tt.forEach((A, N) => {
    A.path.pts.some((R) => J.some((st) => st.box.distanceToPoint(R) < 6)) || z.push({ id: A.name || `flow ${N + 1}`, code: "stray", en: `flow "${A.name || N + 1}" does not pass through any part` });
  });
  const I = z.filter((A) => A.code === "float").length, C = z.filter((A) => A.code === "buried").length, rt = z.filter((A) => A.code === "stray").length;
  return I && n.push({ level: "warn", text: `มีชิ้นส่วนลอยไม่แตะอะไรเลย ${I} ชิ้น` }), C && n.push({ level: "warn", text: `มีชิ้นส่วนถูกฝังในกล่องทึบจนมองไม่เห็น ${C} ชิ้น` }), rt && n.push({ level: "warn", text: `มีเส้นไหลที่ไม่ผ่านชิ้นส่วนใดเลย ${rt} เส้น` }), J.length && J.length < 7 && z.push({ id: "", code: "sparse", en: "too few parts; add secondary structure (brackets, bolts, bearings, casings)" }), J.length && !et.length && z.push({ id: "", code: "labels", en: "no labels at all" }), {
    title: Ze(s.title, 160) || "แบบจำลองวิศวกรรม 3D",
    bg: os(s.bg),
    view: o,
    parts: J,
    flows: tt,
    labels: et,
    strokes: wt,
    stages: dt,
    box: nt,
    reach: X,
    issues: z,
    notes: n.filter((A, N) => n.findIndex((q) => q.text === A.text) === N),
    stats: { parts: J.length, pieces: J.reduce((A, N) => A + N.kit.items.length * N.instances.length, 0), flows: tt.length, stages: dt.length }
  };
}
const mn = 18, Dl = /* @__PURE__ */ new WeakMap();
function ng(i) {
  const t = i.count, e = 1 << Math.ceil(Math.log2(t * 2 + 16)), n = e - 1, s = new Int32Array(e).fill(-1), r = new Int32Array(t), a = new Int32Array(t), o = new Int32Array(t), c = new Int32Array(t), l = [];
  for (let h = 0; h < t; h++) {
    const u = Math.round(i.getX(h) * 260), f = Math.round(i.getY(h) * 260), p = Math.round(i.getZ(h) * 260);
    let g = (Math.imul(u, 73856093) ^ Math.imul(f, 19349663) ^ Math.imul(p, 83492791)) & n;
    for (; ; ) {
      const x = s[g];
      if (x < 0) {
        const m = l.length;
        s[g] = m, r[h] = m, a[m] = u, o[m] = f, c[m] = p, l.push(h);
        break;
      }
      if (a[x] === u && o[x] === f && c[x] === p) {
        r[h] = x;
        break;
      }
      g = g + 1 & n;
    }
  }
  return { ids: r, first: l };
}
function ig(i, t = 27) {
  const e = Dl.get(i);
  if (e) return e;
  const n = i.attributes.position, { ids: s, first: r } = ng(n), a = r.length, o = /* @__PURE__ */ new Map(), c = [], l = new D(), h = new D(), u = new D();
  for (let U = 0; U < n.count; U += 3) {
    const M = s[U], E = s[U + 1], V = s[U + 2];
    if (M === E || E === V || M === V) continue;
    l.fromBufferAttribute(n, U), h.fromBufferAttribute(n, U + 1).sub(l), u.fromBufferAttribute(n, U + 2).sub(l);
    const G = h.cross(u).clone();
    if (G.lengthSq() < 1e-14) continue;
    const tt = c.push(G.normalize()) - 1;
    for (const [F, $] of [[M, E], [E, V], [V, M]]) {
      const J = F < $ ? F * a + $ : $ * a + F, nt = o.get(J);
      nt ? (nt.count === 1 && (nt.n1 = tt), nt.count++) : o.set(J, { p: F, q: $, n0: tt, n1: -1, count: 1 });
    }
  }
  const f = Math.cos(t * Math.PI / 180), p = [], g = [];
  for (const U of o.values()) {
    if (U.count === 1) {
      U.kind = 2, p.push(U);
      continue;
    }
    const M = c[U.n0].dot(c[U.n1]);
    M > 0.99985 || (U.kind = M < f || U.count > 2 ? 0 : 1, (U.kind === 1 ? g : p).push(U));
  }
  const x = /* @__PURE__ */ new Map();
  p.forEach((U, M) => {
    for (const E of [U.p, U.q])
      x.has(E) || x.set(E, []), x.get(E).push(M);
  });
  const m = new Uint8Array(p.length), d = [], w = (U, M) => {
    const E = [];
    let V = M;
    for (; ; ) {
      m[U] = 1;
      const G = p[U], tt = G.p === V ? G.q : G.p;
      E.push([G, V, tt]);
      const F = x.get(tt);
      if (F.length !== 2) break;
      const $ = F[0] === U ? F[1] : F[0];
      if (m[$]) break;
      U = $, V = tt;
    }
    d.push(E);
  };
  p.forEach((U, M) => {
    for (const E of [U.p, U.q]) !m[M] && x.get(E).length !== 2 && w(M, E);
  }), p.forEach((U, M) => {
    m[M] || w(M, U.p);
  });
  const y = new Float32Array((p.length + g.length) * mn), v = new D();
  let L = 0;
  const T = (U, M, E, V, G, tt, F) => {
    l.fromBufferAttribute(n, r[U]), h.fromBufferAttribute(n, r[M]);
    const $ = E.kind === 2 ? v : c[E.n0], J = E.kind === 2 ? v : c[E.n1];
    y.set([l.x, l.y, l.z, h.x, h.y, h.z, $.x, $.y, $.z, J.x, J.y, J.z, E.kind, V, G, tt, F, 1], L), L += mn;
  };
  d.forEach((U, M) => {
    const E = [0];
    U.forEach(([, tt, F]) => {
      l.fromBufferAttribute(n, r[tt]), h.fromBufferAttribute(n, r[F]), E.push(E[E.length - 1] + l.distanceTo(h));
    });
    const V = E[E.length - 1] || 1, G = d.length;
    U.forEach(([tt, F, $], J) => T(F, $, tt, E[J], E[J + 1], (M + E[J] / V) / G, (M + E[J + 1] / V) / G));
  }), g.forEach((U, M) => {
    const E = M / g.length;
    T(U.p, U.q, U, 0, 0, E * 0.8, E * 0.8 + 0.2);
  });
  const b = { n: p.length + g.length, data: y };
  return Dl.set(i, b), b;
}
function Ul(i, t, e, n) {
  const s = i.map((u) => ({ set: ig(u.lineGeo, u.style.crease), it: u })), r = t.reduce((u, f) => u + f.pts.length - 1, 0), a = new Float32Array((s.reduce((u, f) => u + f.set.n, 0) + r) * mn), o = new D(), c = s.length + t.length, l = n - e;
  let h = 0;
  return s.forEach(({ set: u, it: f }, p) => {
    const g = e + l * 0.68 * p / c, x = g + l * 0.32, m = new Kt().setFromMatrix4(f.m), d = u.data;
    for (let w = 0; w < u.n; w++) {
      const y = w * mn;
      for (let v = 0; v < 4; v++)
        o.set(d[y + v * 3], d[y + v * 3 + 1], d[y + v * 3 + 2]), v < 2 ? o.applyMatrix4(f.m) : o.applyMatrix3(m), a[h + v * 3] = o.x, a[h + v * 3 + 1] = o.y, a[h + v * 3 + 2] = o.z;
      a[h + 12] = d[y + 12], a[h + 13] = d[y + 13], a[h + 14] = d[y + 14], a[h + 15] = g + d[y + 15] * (x - g), a[h + 16] = g + d[y + 16] * (x - g), a[h + 17] = f.style.w ?? 1, h += mn;
    }
  }), t.forEach((u, f) => {
    const p = e + l * 0.68 * (s.length + f) / c, g = u.pts.length - 1;
    let x = 0;
    for (let m = 0; m < g; m++) {
      const d = u.pts[m], w = u.pts[m + 1], y = d.distanceTo(w);
      a.set([d.x, d.y, d.z, w.x, w.y, w.z, 0, 0, 0, 0, 0, 0, 2, x, x + y, p + l * 0.3 * m / g, p + l * 0.3 * (m + 1) / g, u.w], h), x += y, h += mn;
    }
  }), a;
}
function Nl(i, t, e, n, s, r) {
  const a = [e, n, s];
  let o = 0;
  for (let c = 0; c < 3 && o < 2; c++) {
    const l = (c + 1) % 3;
    if (a[c] > 0 == a[l] > 0) continue;
    const h = a[c] / (a[c] - a[l]);
    for (let u = 0; u < 3; u++) r[o * 3 + u] = i[t + c * 3 + u] + (i[t + l * 3 + u] - i[t + c * 3 + u]) * h;
    o++;
  }
  return o === 2;
}
const Oi = new Float64Array(6), io = new Float64Array(6);
function sg(i, t, e, n, s, r, a, o, c) {
  const l = (G, tt, F, $, J, nt) => {
    const X = F[$] * (G[tt] - J[nt]) + F[$ + 1] * (G[tt + 1] - J[nt + 1]) + F[$ + 2] * (G[tt + 2] - J[nt + 2]);
    return Math.abs(X) < 2e-3 ? 0 : X;
  }, h = l(i, t, a, o, s, r), u = l(i, t + 3, a, o, s, r), f = l(i, t + 6, a, o, s, r);
  if (h > 0 && u > 0 && f > 0 || h <= 0 && u <= 0 && f <= 0) return;
  const p = l(s, r, e, n, i, t), g = l(s, r + 3, e, n, i, t), x = l(s, r + 6, e, n, i, t);
  if (p > 0 && g > 0 && x > 0 || p <= 0 && g <= 0 && x <= 0 || !Nl(i, t, h, u, f, Oi) || !Nl(s, r, p, g, x, io)) return;
  const m = e[n + 1] * a[o + 2] - e[n + 2] * a[o + 1], d = e[n + 2] * a[o] - e[n] * a[o + 2], w = e[n] * a[o + 1] - e[n + 1] * a[o], y = Math.hypot(m, d, w);
  if (y < 0.03) return;
  const v = (G, tt) => (G[tt] * m + G[tt + 1] * d + G[tt + 2] * w) / y, L = v(Oi, 0), T = v(Oi, 3), b = v(io, 0), U = v(io, 3), M = Math.max(Math.min(L, T), Math.min(b, U)), E = Math.min(Math.max(L, T), Math.max(b, U));
  if (E - M < 4e-3 || Math.abs(T - L) < 1e-6) return;
  const V = (G, tt) => Oi[tt] + (Oi[3 + tt] - Oi[tt]) * (G - L) / (T - L);
  c(V(M, 0), V(M, 1), V(M, 2), V(E, 0), V(E, 1), V(E, 2), E - M);
}
function rg(i, t, e, n = 16e3) {
  const s = i.map(({ geo: h, m: u, part: f }) => {
    const p = h.attributes.position, g = p.count, x = new Float32Array(g * 3), m = new Float32Array(g), d = new Oe(), w = new D(), y = new D(), v = new D(), L = new D();
    for (let T = 0; T < g; T++)
      w.fromBufferAttribute(p, T).applyMatrix4(u), x[T * 3] = w.x, x[T * 3 + 1] = w.y, x[T * 3 + 2] = w.z, d.expandByPoint(w);
    for (let T = 0; T < g; T += 3)
      y.fromArray(x, T * 3), v.fromArray(x, T * 3 + 3).sub(y), L.fromArray(x, T * 3 + 6).sub(y), v.cross(L).normalize(), m[T] = v.x, m[T + 1] = v.y, m[T + 2] = v.z;
    return { T: x, N: m, box: d, part: f, tris: g / 3 };
  }).sort((h, u) => h.box.min.x - u.box.min.x), r = /* @__PURE__ */ new Map();
  let a = 0;
  const o = (h, u) => {
    const f = [];
    for (let p = 0; p < h.tris; p++) {
      const g = p * 9, x = h.T;
      Math.max(x[g], x[g + 3], x[g + 6]) < u.min.x || Math.min(x[g], x[g + 3], x[g + 6]) > u.max.x || Math.max(x[g + 1], x[g + 4], x[g + 7]) < u.min.y || Math.min(x[g + 1], x[g + 4], x[g + 7]) > u.max.y || Math.max(x[g + 2], x[g + 5], x[g + 8]) < u.min.z || Math.min(x[g + 2], x[g + 5], x[g + 8]) > u.max.z || f.push(p);
    }
    return f;
  }, c = new Oe(), l = new D(0.01, 0.01, 0.01);
  for (let h = 0; h < s.length; h++)
    for (let u = h + 1; u < s.length && s[u].box.min.x <= s[h].box.max.x; u++) {
      const f = s[h], p = s[u];
      if (!f.box.intersectsBox(p.box)) continue;
      c.copy(f.box).intersect(p.box).expandByVector(l);
      const g = o(f, c), x = o(p, c);
      if (!g.length || !x.length || g.length * x.length > 9e4) continue;
      const m = f.part.id < p.part.id ? `${f.part.id}|${p.part.id}` : `${p.part.id}|${f.part.id}`;
      r.has(m) || r.set(m, { a: f.part, b: p.part, rows: [] });
      const { rows: d } = r.get(m);
      for (const w of g)
        for (const y of x)
          sg(f.T, w * 9, f.N, w * 3, p.T, y * 9, p.N, y * 3, (v, L, T, b, U, M, E) => {
            const V = t + (e - t) * 0.8 * (a++ % 97 / 97);
            d.push([v, L, T, b, U, M, 0, 0, 0, 0, 0, 0, 2, 0, E, V, V + (e - t) * 0.2, 0.85]);
          });
      a > n && (h = u = s.length);
    }
  return [...r.values()].filter((h) => h.rows.length).map(({ a: h, b: u, rows: f }) => ({ a: h, b: u, data: new Float32Array(f.flat()) }));
}
const dr = `
float ldHash(vec3 p){ p=fract(p*.3183099+vec3(.11,.17,.13)); p*=17.; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
float ldNoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.-2.*f);
  return mix(mix(mix(ldHash(i),ldHash(i+vec3(1.,0.,0.)),f.x),mix(ldHash(i+vec3(0.,1.,0.)),ldHash(i+vec3(1.,1.,0.)),f.x),f.y),
             mix(mix(ldHash(i+vec3(0.,0.,1.)),ldHash(i+vec3(1.,0.,1.)),f.x),mix(ldHash(i+vec3(0.,1.,1.)),ldHash(i+vec3(1.,1.,1.)),f.x),f.y),f.z); }
`, Oc = `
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
`, Fc = `
varying vec4 vS;
float ldCover(){
  float o=max(max(-vS.x,vS.x-vS.z),0.);
  return clamp(vS.w+.5-length(vec2(o,vS.y)),0.,1.);
}
`, og = `
attribute vec3 iA; attribute vec3 iB; attribute vec3 iN0; attribute vec3 iN1; attribute vec4 iMeta; attribute vec2 iTime;
uniform vec3 uWidth; uniform float uReveal, uOver, uPass, uDim, uPhantom;
varying float vDash;
${dr}${Oc}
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
}`, ag = `
uniform vec3 uInk, uPaper, uHot; uniform float uSpot, uSpotOn, uDim, uPass, uGrain, uInkA, uUnit, uPhantom;
varying float vDash;
${Fc}${dr}
void main(){
  float a=ldCover();
  if(uPass>.5) a*=step(fract(vDash*uUnit/7.),.56)*.8;
  else if(uPhantom>.5){ float q=fract(vDash*uUnit/26.); a*=(q<.66||(q>.74&&q<.81)||(q>.88&&q<.95))?.75:0.; }
  if(uGrain>0.) a*=1.-uGrain*ldNoise(vec3(gl_FragCoord.xy*.62,1.7));
  if(a<.02) discard;
  vec3 c=mix(uInk,uHot,uSpot*uSpotOn);
  gl_FragColor=vec4(mix(c,uPaper,uDim*.68),a*uInkA);
  #include <colorspace_fragment>
}`, lg = `
attribute vec3 iA; attribute vec3 iB; attribute vec3 iCol; attribute vec4 iMeta;
uniform float uScale, uLift;
varying vec3 vC; varying float vL; varying float vP;
${dr}${Oc}
void main(){
  vec3 a=(modelViewMatrix*vec4(iA,1.)).xyz, b=(modelViewMatrix*vec4(iB,1.)).xyz;
  vC=iCol; vL=0.; vP=iMeta.w;
  if(uScale<=0.||!ldClip(a,b)){ ldHide(); return; }
  a-=normalize(a)*uLift; b-=normalize(b)*uLift;
  float s; ldPlace(a,b,max(.5*iMeta.z*uScale*uDpr,.34),0.,iA,iB,s);
  vL=mix(iMeta.x,iMeta.y,s);
}`, cg = `
uniform vec4 uDash; uniform float uAlpha, uGrain;
varying vec3 vC; varying float vL; varying float vP;
${Fc}${dr}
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
}`, zc = `
varying vec3 vPo; varying vec3 vNo; varying vec3 vNw;
`, hg = `
uniform vec3 uPaper, uShadeInk, uHot, uSun; uniform float uHatch, uGap, uTone, uDim, uInvert, uSpot, uSpotOn, uProbe, uShade, uHatchW;
${zc}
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
function ug(i, t, e) {
  i.onBeforeCompile = (n) => {
    Object.assign(n.uniforms, t, e), n.vertexShader = n.vertexShader.replace(
      "void main() {",
      `${zc} void main() { vPo = position; vNo = normal; vNw = mat3(modelMatrix) * normal;`
    ), n.fragmentShader = n.fragmentShader.replace("void main() {", `${hg} void main() {`).replace("gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );", "gl_FragColor = ldPaper( 1.0 - getShadowMask() );");
  };
}
const dn = {
  ink: { label: "หมึกดำ", paper: "#f2f3f0", ink: "#14171c", hot: "#cc3a1a", cold: "#1d5bb5", invert: 0, wobble: 0, grain: 0, over: 0 },
  blueprint: { label: "พิมพ์เขียว", paper: "#113f70", ink: "#eaf3fb", hot: "#ffb48f", cold: "#8edbff", shade: "#7fc0f2", invert: 1, tone: 0.62, wobble: 0, grain: 0, over: 0 },
  pencil: { label: "ดินสอ", paper: "#e7e8e5", ink: "#33363b", hot: "#b2432a", cold: "#2d62a0", invert: 0, wobble: 1, grain: 0.62, over: 5 },
  night: { label: "พื้นดำ", paper: "#0b0f15", ink: "#e2e8ef", hot: "#ff8050", cold: "#66c9f7", shade: "#8fa9c6", invert: 1, tone: 0.62, wobble: 0, grain: 0, over: 0 }
};
class fg {
  constructor() {
    const t = (e) => ({ value: e });
    this.shared = {
      uRes: t(new xt(1, 1)),
      uDpr: t(1),
      uBias: t(2e-3),
      uWobble: t(0),
      uBoil: t(0),
      uWidth: t(new D(2, 1, 0.8)),
      uReveal: t(1.2),
      uOver: t(0),
      uGrain: t(0),
      uInkA: t(1),
      uUnit: t(2),
      uInk: t(new Gt("#111")),
      uPaper: t(new Gt("#fff")),
      uHot: t(new Gt("#c30")),
      uShadeInk: t(new Gt("#111")),
      uSpotOn: t(1),
      uSun: t(new D(-0.42, 0.78, 0.46).normalize()),
      uHatch: t(1),
      uGap: t(7),
      uHatchW: t(1),
      uInvert: t(0),
      uProbe: t(0),
      uShade: t(0.74)
    }, this.quad = this.makeQuad(1), this.quadFine = this.makeQuad(7);
  }
  makeQuad(t) {
    const e = [], n = [];
    for (let s = 0; s <= t; s++)
      e.push(-1, s / t, 0, 1, s / t, 0), s < t && n.push(s * 2, s * 2 + 1, s * 2 + 2, s * 2 + 1, s * 2 + 3, s * 2 + 2);
    return { position: new be(e, 3), index: new Ge(new Uint16Array(n), 1) };
  }
  edgeGeometry(t) {
    const e = new Lc(), n = t.length / mn, s = new D0(t, mn, 1), r = (c, l, h) => e.setAttribute(c, new Oo(s, l, h));
    r("iA", 3, 0), r("iB", 3, 3), r("iN0", 3, 6), r("iN1", 3, 9);
    const a = new Float32Array(n * 4), o = new Float32Array(n * 2);
    for (let c = 0; c < n; c++) {
      const l = c * mn + 12;
      a.set([t[l], t[l + 1], t[l + 2], t[l + 5]], c * 4), o.set([t[l + 3], t[l + 4]], c * 2);
    }
    return e.setAttribute("iMeta", new ps(a, 4)), e.setAttribute("iTime", new ps(o, 2)), e.instanceCount = n, e.userData.edges = t, this.fit(e, !1), e;
  }
  fit(t, e) {
    const n = e ? this.quadFine : this.quad;
    t.setAttribute("position", n.position), t.setIndex(n.index);
  }
  edgeMaterial(t, e) {
    return new fn({
      uniforms: { ...this.shared, uPass: { value: e ? 1 : 0 }, uPhantom: { value: 0 }, ...t },
      vertexShader: og,
      fragmentShader: ag,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      side: ke,
      depthFunc: e ? Gl : us
    });
  }
  paperMaterial(t, e) {
    const n = new Rc();
    return n.toneMapped = !1, n.transparent = e === "ground", n.depthWrite = e !== "ground", n.side = e === "ground" ? Pn : ke, n.shadowSide = ke, e !== "ground" && Object.assign(n, { polygonOffset: !0, polygonOffsetFactor: 1.2, polygonOffsetUnits: 2 }), n.defines = e === "ground" ? { GROUND: 1 } : e === "section" ? { SECTION: 1 } : {}, ug(n, this.shared, { uTone: { value: 0 }, uDim: { value: 0 }, uSpot: { value: 0 }, ...t }), n;
  }
  dispose() {
    this.quad = this.quadFine = null;
  }
}
class wo {
  constructor(t, e) {
    const n = new Lc();
    this.max = e, this.a = new Float32Array(e * 3), this.b = new Float32Array(e * 3), this.c = new Float32Array(e * 3), this.m = new Float32Array(e * 4), [["iA", this.a, 3], ["iB", this.b, 3], ["iCol", this.c, 3], ["iMeta", this.m, 4]].forEach(([r, a, o]) => {
      n.setAttribute(r, new ps(a, o).setUsage(Nh));
    }), t.fit(n, !1);
    const s = t.shared;
    this.u = { uDash: { value: new we(1, 1, 0, 0) }, uAlpha: { value: 1 }, uScale: { value: 1 }, uLift: { value: 0 } }, this.mesh = new Me(n, new fn({
      uniforms: { uRes: s.uRes, uDpr: s.uDpr, uBias: s.uBias, uWobble: s.uWobble, uBoil: s.uBoil, uGrain: s.uGrain, ...this.u },
      vertexShader: lg,
      fragmentShader: cg,
      transparent: !0,
      depthWrite: !1,
      toneMapped: !1,
      side: ke
    })), this.mesh.frustumCulled = !1, this.mesh.renderOrder = 4, this.n = 0;
  }
  begin() {
    this.n = 0;
  }
  add(t, e, n, s, r, a, o, c, l, h, u = 0) {
    if (this.n >= this.max) return;
    const f = this.n * 3, p = this.n * 4;
    this.a[f] = t, this.a[f + 1] = e, this.a[f + 2] = n, this.b[f] = s, this.b[f + 1] = r, this.b[f + 2] = a, this.c[f] = o.r, this.c[f + 1] = o.g, this.c[f + 2] = o.b, this.m[p] = c, this.m[p + 1] = l, this.m[p + 2] = h, this.m[p + 3] = u, this.n++;
  }
  end() {
    const t = this.mesh.geometry;
    t.instanceCount = this.n;
    for (const e of ["iA", "iB", "iCol", "iMeta"]) t.attributes[e].needsUpdate = !0;
  }
  dispose() {
    this.mesh.geometry.dispose(), this.mesh.material.dispose();
  }
}
class dg {
  constructor({ camera: t, width: e, height: n, depth: s, dw: r, dh: a, bias: o }) {
    Object.assign(this, { camera: t, W: e, H: n, depth: s, dw: r, dh: a, bias: o }), this.groups = /* @__PURE__ */ new Map(), this.v = new D();
  }
  depthAt(t, e) {
    const n = Math.round(t / this.W * this.dw), s = Math.round((1 - e / this.H) * this.dh);
    let r = 0;
    for (let a = -1; a <= 1; a++)
      for (let o = -1; o <= 1; o++) {
        const c = n + o, l = s + a;
        if (c < 0 || l < 0 || c >= this.dw || l >= this.dh) return 1;
        r = Math.max(r, this.depth[l * this.dw + c]);
      }
    return r;
  }
  toScreen(t, e = 0) {
    const n = this.v.copy(t);
    return n.z > -0.6 ? null : (e && n.addScaledVector(n.clone().normalize(), -e), n.multiplyScalar(1 - this.bias).applyMatrix4(this.camera.projectionMatrix), [(n.x * 0.5 + 0.5) * this.W, (0.5 - n.y * 0.5) * this.H, n.z * 0.5 + 0.5]);
  }
  put(t, e) {
    this.groups.has(t) || this.groups.set(t, []), this.groups.get(t).push(e);
  }
  segment(t, e, n, s, r) {
    const a = Math.hypot(e[0] - t[0], e[1] - t[1]);
    if (a < 0.05) return;
    const o = Math.max(1, Math.ceil(a / 2)), c = (f) => [t[0] + (e[0] - t[0]) * f, t[1] + (e[1] - t[1]) * f];
    let l = 0, h = null;
    const u = (f) => {
      h && f > l && this.put(h, [...c(l), ...c(f)]);
    };
    for (let f = 0; f < o; f++) {
      const p = (f + 0.5) / o, g = c(p), x = g[0] > -2 && g[1] > -2 && g[0] < this.W + 2 && g[1] < this.H + 2, m = x && t[2] + (e[2] - t[2]) * p <= this.depthAt(g[0], g[1]) + 2e-6, d = !x || r && !r(p) ? null : m ? n : s || null;
      d !== h && (u(f / o), l = f / o, h = d);
    }
    u(1);
  }
  edges(t, { cls: e = "", hidden: n = !1, reveal: s = 2, phantom: r = !1 } = {}) {
    const a = t.geometry.userData.edges, o = new he().multiplyMatrices(this.camera.matrixWorldInverse, t.matrixWorld), c = new Kt().getNormalMatrix(o), l = new D(), h = new D(), u = new D();
    for (let f = 0; f < a.length; f += mn) {
      if (a[f + 15] >= s) continue;
      l.set(a[f], a[f + 1], a[f + 2]).applyMatrix4(o), h.set(a[f + 3], a[f + 4], a[f + 5]).applyMatrix4(o);
      const p = a[f + 12], g = u.set(a[f + 6], a[f + 7], a[f + 8]).applyMatrix3(c).dot(l) < 0, x = u.set(a[f + 9], a[f + 10], a[f + 11]).applyMatrix3(c).dot(l) < 0, m = p === 2 || (p === 1 ? g !== x : g || x), d = n && p === 0 && a[f + 17] > 0.95;
      if (!m && !d) continue;
      const w = this.toScreen(l), y = this.toScreen(h);
      if (!w || !y) continue;
      const v = a[f + 17];
      if (r) {
        this.segment(w, y, "phantom" + e, null);
        continue;
      }
      const L = p !== 2 && g !== x ? v < 0.8 ? "inner" : "outline" : v < 0.8 ? "fine" : "inner";
      this.segment(w, y, m ? L + e : null, d ? "hidden" : null);
    }
  }
  strokes(t, e, n) {
    const s = this.camera.matrixWorldInverse, r = new D(), a = new D(), o = new Gt(), [c, l, h, u] = t.u.uDash.value.toArray();
    for (let f = 0; f < t.n; f++) {
      const p = this.toScreen(r.fromArray(t.a, f * 3).applyMatrix4(s), n), g = this.toScreen(a.fromArray(t.b, f * 3).applyMatrix4(s), n);
      if (!p || !g) continue;
      const x = t.m[f * 4], m = t.m[f * 4 + 1], d = t.m[f * 4 + 3], w = u < 0.5 ? null : (y) => {
        const v = (((x + (m - x) * y - h) / c - d) % 1 + 1) % 1;
        return u > 2.5 ? v < l : u > 1.5 ? v < 0.64 || v > 0.77 && v < 0.87 : v > 1 - l * 0.75;
      };
      this.segment(p, g, `${e}|#${o.fromArray(t.c, f * 3).getHexString()}`, null, w);
    }
  }
  hatch(t, e, n, s) {
    const r = (o, c) => {
      const l = Math.round(o / this.W * this.dw), h = Math.round((1 - c / this.H) * this.dh);
      return l < 0 || h < 0 || l >= this.dw || h >= this.dh ? 0 : t[h * this.dw + l];
    }, a = (o, c) => {
      for (let l = -this.H; l < this.W + this.H; l += e * 1.414) {
        let h = null, u = null;
        const f = Math.ceil(this.H / 1.5);
        for (let p = 0; p <= f; p++) {
          const g = p / f * this.H, x = l + o * g;
          let m = r(x, g);
          n && m > 0 && (m = 1 - m);
          const d = p === f || m < c ? null : m > c + 0.2 ? "hatch2" : "hatch1";
          d !== u && (u && this.put(u, [h[0], h[1], x, g]), h = [x, g], u = d);
        }
      }
    };
    s <= 0 || (a(-1, 0.58), a(1, 0.88));
  }
  // ต่อส่วนที่ปลายชนกันให้เป็นเส้นเดียว ไฟล์จะเล็กลงและแก้ต่อในโปรแกรมเวกเตอร์ได้ง่าย
  path(t) {
    const e = this.groups.get(t) || [], n = (l, h) => Math.round(l * 5) + "," + Math.round(h * 5), s = /* @__PURE__ */ new Map();
    e.forEach((l, h) => {
      for (const u of [n(l[0], l[1]), n(l[2], l[3])])
        s.has(u) || s.set(u, []), s.get(u).push(h);
    });
    const r = new Uint8Array(e.length), a = (l) => +l.toFixed(1);
    let o = "";
    const c = (l, h) => {
      const u = [];
      let [f, p] = h;
      for (; ; ) {
        const g = (s.get(n(f, p)) || []).find((m) => !r[m]);
        if (g === void 0) break;
        const x = e[g];
        r[g] = 1, [f, p] = n(x[0], x[1]) === n(f, p) ? [x[2], x[3]] : [x[0], x[1]], u.push([f, p]);
      }
      return u;
    };
    return e.forEach((l, h) => {
      if (r[h]) return;
      r[h] = 1;
      const u = [...c(h, [l[0], l[1]]).reverse(), [l[0], l[1]], [l[2], l[3]], ...c(h, [l[2], l[3]])], f = u.filter((p, g) => {
        if (g === 0 || g === u.length - 1) return !0;
        const x = u[g - 1], m = u[g + 1];
        return Math.abs((p[0] - x[0]) * (m[1] - x[1]) - (p[1] - x[1]) * (m[0] - x[0])) > 0.04 * It(Math.hypot(m[0] - x[0], m[1] - x[1]), 1, 40);
      });
      o += "M" + f.map((p) => `${a(p[0])} ${a(p[1])}`).join("L");
    }), o;
  }
}
const so = "http://www.w3.org/2000/svg", pg = `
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
function To(i) {
  const t = i.firstChild;
  if (!t || t.nodeType !== 3) return [];
  const e = document.createRange(), n = [];
  let s = null, r = "";
  for (let a = 0; a < t.length; a++) {
    e.setStart(t, a), e.setEnd(t, a + 1);
    const o = e.getClientRects()[0];
    o && o.height && (s !== null && o.top - s > 6 && (n.push(r.trim()), r = ""), s = o.top), r += t.data[a];
  }
  return n.push(r.trim()), n.filter(Boolean);
}
class or {
  constructor(t) {
    this.el = document.createElement("div"), this.el.className = "ld-over", this.svg = document.createElementNS(so, "svg"), this.svg.setAttribute("aria-hidden", "true"), this.el.appendChild(this.svg), t.appendChild(this.el), this.items = [], this.col = 0, this.compact = !1, this.v = new D();
  }
  static column(t) {
    return Math.round(It(t * 0.17, 142, 208));
  }
  set(t) {
    this.items.forEach((e) => {
      e.node.remove(), e.num.remove(), e.path.remove(), e.dot.remove();
    }), this.items = t.map((e, n) => {
      const s = document.createElement("div");
      s.className = "ld-label";
      const r = document.createElement("b");
      if (r.textContent = e.title, s.appendChild(r), e.sub) {
        const l = document.createElement("span");
        l.textContent = e.sub, s.appendChild(l);
      }
      const a = document.createElement("div");
      a.className = "ld-num", a.textContent = String(n + 1);
      const o = document.createElementNS(so, "path"), c = document.createElementNS(so, "circle");
      return c.setAttribute("r", "3"), this.svg.append(o, c), this.el.append(s, a), { ...e, node: s, num: a, path: o, dot: c, side: 0, x: 0, y: 0, w: 0, h: 0, ax: 0, ay: 0, k: 1, fresh: !0 };
    }), this.col = 0;
  }
  measure() {
    for (const t of this.items)
      t.w = t.node.offsetWidth, t.h = t.node.offsetHeight;
  }
  // assign = true เมื่อกล้องนิ่ง จึงค่อยสลับฝั่งป้าย ป้ายจะไม่กระโดดระหว่างหมุนดู
  layout(t, e, n, { assign: s, bottom: r, dt: a, fade: o, dimOf: c }) {
    const l = this.items.length;
    if (this.el.style.opacity = o, !l) return;
    const h = e < 760, u = or.column(e);
    (h !== this.compact || u !== this.col) && (this.compact = h, this.col = u, this.el.style.setProperty("--ld-col", u + "px"), this.items.forEach((p) => {
      p.node.style.display = h ? "none" : "", p.num.style.display = h ? "" : "none", p.path.style.display = h ? "none" : "", p.dot.style.display = h ? "none" : "", p.fresh = !0;
    }), this.el.classList.remove("ld-dense"), this.measure(), this.items.reduce((p, g) => p + g.h + 10, 0) > (n - 60) * 1.7 && (this.el.classList.add("ld-dense"), this.measure()), s = !0);
    for (const p of this.items)
      this.v.copy(p.anchor).project(t), p.ax = (this.v.x * 0.5 + 0.5) * e, p.ay = (0.5 - this.v.y * 0.5) * n, p.k = xe(p.k, c(p) ? 0.32 : 1, 1 - Math.exp(-a * 9));
    if (h) {
      const p = this.items.map((g) => ({ q: g, x: It(g.ax, 16, e - 16), y: It(g.ay, 16, n - 16) }));
      for (let g = 0; g < 6; g++)
        for (let x = 0; x < l; x++)
          for (let m = x + 1; m < l; m++) {
            const d = p[m].x - p[x].x, w = p[m].y - p[x].y, y = Math.hypot(d, w) || 0.01;
            if (y < 26) {
              const v = (26 - y) / 2 / y;
              p[x].x -= d * v, p[x].y -= w * v, p[m].x += d * v, p[m].y += w * v;
            }
          }
      p.forEach(({ q: g, x, y: m }) => {
        g.x = g.fresh ? x : xe(g.x, x, 0.35), g.y = g.fresh ? m : xe(g.y, m, 0.35), g.fresh = !1, g.num.style.transform = `translate(${g.x.toFixed(1)}px,${g.y.toFixed(1)}px)`, g.num.style.opacity = g.k;
      });
      return;
    }
    if (s) {
      const p = [...this.items].sort((m, d) => m.ax - d.ax), g = e / 2;
      let x = p.filter((m) => m.ax < g).length;
      x = It(x, Math.floor(l / 2) - 1, Math.ceil(l / 2) + 1), p.forEach((m, d) => {
        const w = d < x ? -1 : 1;
        m.side !== w && (m.node.dataset.side = w < 0 ? "l" : "r"), m.side = w;
      });
    }
    for (const p of [-1, 1]) {
      const g = this.items.filter((v) => v.side === p).sort((v, L) => v.ay - L.ay), x = 24, m = n - (p > 0 ? r : 24), d = 10;
      let w = x;
      g.forEach((v) => {
        v.ty = Math.max(w, v.ay - v.h / 2), w = v.ty + v.h + d;
      });
      let y = m;
      for (let v = g.length - 1; v >= 0; v--)
        g[v].ty = Math.max(x, Math.min(g[v].ty, y - g[v].h)), y = g[v].ty - d;
    }
    const f = 1 - Math.exp(-a * 11);
    for (const p of this.items) {
      const g = p.side < 0 ? 22 + this.col - p.w : e - 22 - this.col;
      p.x = p.fresh ? g : xe(p.x, g, f), p.y = p.fresh ? p.ty : xe(p.y, p.ty, f), p.fresh = !1, p.node.style.transform = `translate(${p.x.toFixed(1)}px,${p.y.toFixed(1)}px)`, p.node.style.opacity = p.k, p.path.style.opacity = p.dot.style.opacity = p.k, p.d = this.leader(p), p.path.setAttribute("d", p.d), p.dot.setAttribute("cx", p.ax.toFixed(1)), p.dot.setAttribute("cy", p.ay.toFixed(1));
    }
  }
  leader(t) {
    const e = t.side < 0 ? t.x + t.w : t.x, n = t.y + 11, s = e - t.side * 16;
    return `M${e.toFixed(1)} ${n.toFixed(1)}L${s.toFixed(1)} ${n.toFixed(1)}L${t.ax.toFixed(1)} ${t.ay.toFixed(1)}`;
  }
  // ข้อมูลสำหรับวาดซ้ำลง SVG หรือ PNG
  snapshot() {
    return this.compact ? this.items.map((t, e) => ({ num: e + 1, x: t.x, y: t.y, k: t.k })) : this.items.map((t) => {
      const [e, n] = t.node.children, s = this.el.classList.contains("ld-dense");
      return {
        k: t.k,
        d: t.d,
        ax: t.ax,
        ay: t.ay,
        left: t.side < 0,
        x: t.side < 0 ? t.x + t.w - 6 : t.x + 6,
        y: t.y + 2,
        title: To(e),
        sub: n && !s ? To(n) : []
      };
    });
  }
  dispose() {
    this.set([]), this.el.remove();
  }
}
class mg {
  constructor(t) {
    this.frame = document.createElement("div"), this.frame.className = "ld-frame", this.el = document.createElement("div"), this.el.className = "ld-sheet", t.append(this.frame, this.el), this.shown = !1;
  }
  set(t) {
    this.el.textContent = "", t.forEach(([e, n], s) => {
      const r = document.createElement("div"), a = document.createElement("b");
      if (s) {
        const o = document.createElement("i");
        o.textContent = e, r.appendChild(o);
      }
      a.textContent = n, r.appendChild(a), this.el.appendChild(r);
    });
  }
  show(t, e) {
    this.shown = t && !e, this.el.style.display = this.shown ? "" : "none", this.frame.style.display = t ? "" : "none";
  }
  height() {
    return this.shown ? this.el.offsetHeight + 10 : 0;
  }
  snapshot(t) {
    const e = t.getBoundingClientRect(), n = [], s = [], r = (a) => {
      const o = a.getBoundingClientRect();
      return { x: o.left - e.left, y: o.top - e.top, w: o.width, h: o.height };
    };
    return this.frame.style.display !== "none" && n.push(r(this.frame)), this.shown && (n.push({ ...r(this.el), fill: !0 }), [...this.el.children].forEach((a) => {
      n.push(r(a)), [...a.children].forEach((o) => {
        const c = r(o), l = !a.previousElementSibling, h = o.tagName === "I", u = h ? 15 : l ? 19 : 17;
        let f = To(o);
        !l && !h && f[0] && o.scrollWidth > o.clientWidth && (f = [f[0].slice(0, Math.max(3, Math.floor(f[0].length * o.clientWidth / o.scrollWidth) - 1)) + "…"]), f.forEach((p, g) => s.push({ s: p, x: c.x, y: c.y + u * g + u * 0.74, size: h ? 11 : l ? 13 : 12, bold: !h, soft: h }));
      });
    })), { boxes: n, texts: s };
  }
  dispose() {
    this.el.remove(), this.frame.remove();
  }
}
const ar = (i, t, e) => {
  const n = It((e - i) / (t - i), 0, 1);
  return n * n * (3 - 2 * n);
};
function Ol(i, t) {
  let e = 0;
  for (const l of i) e += l[t].attributes.position.count;
  const n = new Float32Array(e * 3), s = new Float32Array(e * 3), r = new D(), a = new Kt();
  let o = 0;
  for (const l of i) {
    const h = l[t].attributes.position, u = l[t].attributes.normal;
    a.setFromMatrix4(l.m);
    for (let f = 0; f < h.count; f++, o += 3)
      r.fromBufferAttribute(h, f).applyMatrix4(l.m).toArray(n, o), r.fromBufferAttribute(u, f).applyMatrix3(a).normalize().toArray(s, o);
  }
  const c = new qe();
  return c.setAttribute("position", new Ge(n, 3)), c.setAttribute("normal", new Ge(s, 3)), c;
}
function gg(i) {
  const t = pi[i.mat] || pi.paint, e = t.clearcoat ? E0 : Cc, n = new e({
    color: i.color,
    metalness: t.metalness,
    roughness: t.roughness,
    side: ke,
    transparent: i.opacity < 0.995,
    opacity: i.opacity,
    depthWrite: i.opacity > 0.6
  });
  return t.clearcoat && Object.assign(n, { clearcoat: t.clearcoat, clearcoatRoughness: 0.3 }), t.emissive && (n.emissive.set(i.color), n.emissiveIntensity = t.emissive), n.envMapIntensity = t.env ?? 1, n.userData = { color: n.color.clone(), opacity: n.opacity, glow: t.emissive || 0, transparent: n.transparent, env: n.envMapIntensity }, n;
}
function xg(i) {
  const t = new yc();
  t.add(new Me(new fr(60, 24, 16), new fn({
    side: Xe,
    vertexShader: "varying vec3 v; void main(){ v=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }",
    fragmentShader: "varying vec3 v; void main(){ vec3 c=mix(vec3(.07,.075,.09),vec3(.42,.46,.53),smoothstep(-.35,.85,v.y)); gl_FragColor=vec4(c,1.); }"
  })));
  const e = (r, a, o, c, l, h) => {
    const u = new Me(new fi(r, a), new Do({ color: new Gt(h, h, h), side: ke }));
    u.position.set(o, c, l), u.lookAt(0, 0, 0), t.add(u);
  };
  e(34, 20, -14, 34, 16, 7.5), e(9, 40, 38, 10, 14, 5), e(9, 36, -40, 8, -6, 3.4), e(44, 6, 0, 10, -40, 4.2);
  const n = new go(i), s = n.fromScene(t, 0.03);
  return n.dispose(), t.traverse((r) => {
    r.geometry?.dispose(), r.material?.dispose();
  }), s.texture;
}
const Fl = (i) => It(0.5 + (i.r - i.b) * 0.9, 0, 1);
class _g {
  constructor(t, e, n) {
    this.f = t;
    const s = t.count, r = t.spread > 0 ? It(Math.round(s / 3), 3, 8) : 1;
    this.per = Math.max(1, Math.ceil(s / r)), this.lanes = Array.from({ length: r }, (h, u) => {
      const f = r === 1 ? 0 : t.spread * Math.sqrt((u + 0.4) / r), p = u * 2.39996 + 0.6;
      return { a: Math.cos(p) * f, b: Math.sin(p) * f, ph: u * 0.381966 % 1 };
    }), this.count = r * this.per, this.cs = new Gt(t.colorStart), this.ce = new Gt(t.colorEnd), this.is = new Gt(), this.ie = new Gt(), this.active = 1, this.fr = { p: new D(), t: new D(), n: new D(), b: new D() };
    const a = t.size, o = t.arrow ? So([[0, -3.6 * a], [0.2 * a, -0.35 * a], [0.62 * a, -0.35 * a], [0, 1.25 * a]], { segs: 12, smooth: 20 }).geo : new fr(a * 0.72, 14, 10), c = new w0({ transparent: !0, toneMapped: !1 });
    c.onBeforeCompile = (h) => {
      h.fragmentShader = h.fragmentShader.replace("#include <emissivemap_fragment>", `#include <emissivemap_fragment>
 diffuseColor.rgb *= .3; totalEmissiveRadiance += vColor * .55;`);
    }, this.solid = new qm(o, c, this.count), this.solid.setColorAt(0, this.cs), this.solid.frustumCulled = !1, this.solid.renderOrder = 3;
    const l = It(Math.round(t.path.total / 4), 16, 64);
    this.seg = l, this.guide = t.tube ? null : new wo(e, r * l), this.heads = new wo(e, this.count * (t.arrow ? 2 : 9)), this.guide && (this.guide.mesh.renderOrder = 3), this.radius = n;
  }
  objects() {
    return [this.solid, this.heads.mesh, ...this.guide ? [this.guide.mesh] : []];
  }
  recolor(t, e, n) {
    if (!n)
      this.is.copy(this.cs), this.ie.copy(this.ce);
    else if (!e)
      this.is.set(t.ink), this.ie.set(t.ink);
    else {
      const c = new Gt(t.cold), l = new Gt(t.hot);
      this.is.copy(c).lerp(l, ar(0.3, 0.7, Fl(this.cs))), this.ie.copy(c).lerp(l, ar(0.3, 0.7, Fl(this.ce)));
    }
    if (!this.guide) return;
    const s = this.guide, r = new Gt(), a = this.fr, o = this.f.path.total;
    s.begin();
    for (const c of this.lanes) {
      let l, h, u;
      for (let f = 0; f <= this.seg; f++) {
        const p = f / this.seg;
        this.point(p, c), f && s.add(l, h, u, a.p.x, a.p.y, a.p.z, r.copy(this.is).lerp(this.ie, p), (f - 1) / this.seg * o, p * o, 1.25, c.ph), l = a.p.x, h = a.p.y, u = a.p.z;
      }
    }
    s.end();
  }
  point(t, e) {
    const n = this.f.path.at(t, this.fr);
    return (e.a || e.b) && n.p.addScaledVector(n.n, e.a).addScaledVector(n.b, e.b), n;
  }
  update(t, e, n, s, r) {
    const { f: a, fr: o } = this, c = a.path.total, l = new Gt(), h = r * xe(0.16, 1, this.active);
    if (this.solid.visible = !n, this.heads.mesh.visible = n && h > 0.02, this.guide) {
      const m = this.guide;
      m.mesh.visible = h > 0.02, m.u.uAlpha.value = n ? h : 0.3 * h, m.u.uScale.value = s, m.u.uDash.value.set(c / this.per, n ? 0.74 : 1, t * a.speed * c, n ? 1 : 0);
    }
    if (!n) {
      const m = new he(), d = new De(), w = new D(), y = new D(0, 1, 0);
      this.solid.material.opacity = h;
      let v = 0;
      for (const L of this.lanes)
        for (let T = 0; T < this.per; T++, v++) {
          const b = (((T + L.ph) / this.per + t * a.speed) % 1 + 1) % 1;
          this.point(b, L);
          const U = It(Math.min(b, 1 - b) * 9, 0.05, 1);
          m.compose(o.p, d.setFromUnitVectors(y, o.t), w.set(U, a.arrow ? U : U * 1.25, U)), this.solid.setMatrixAt(v, m), this.solid.setColorAt(v, l.copy(this.cs).lerp(this.ce, b));
        }
      this.solid.instanceMatrix.needsUpdate = !0, this.solid.instanceColor.needsUpdate = !0;
      return;
    }
    const u = this.heads, f = new D(), p = new D(), g = new D().setFromMatrixColumn(e.matrixWorld, 0), x = new D().setFromMatrixColumn(e.matrixWorld, 1);
    u.u.uAlpha.value = h, u.u.uScale.value = s, u.begin();
    for (const m of this.lanes)
      for (let d = 0; d < this.per; d++) {
        const w = (((d + m.ph) / this.per + t * a.speed) % 1 + 1) % 1;
        this.point(w, m);
        const y = It(Math.min(w, 1 - w) * 12, 0, 1);
        if (y < 0.08) continue;
        l.copy(this.is).lerp(this.ie, w);
        const v = o.p, L = o.t;
        if (a.tube) {
          p.subVectors(e.position, v);
          const T = p.length(), b = f.crossVectors(L, p.divideScalar(T)).length();
          v.addScaledVector(p, Math.min(T * 0.5, a.tube * 1.08 / Math.max(0.2, b) + 0.4));
        }
        if (a.arrow) {
          const T = a.size * 1.15 * y;
          p.subVectors(e.position, v), f.crossVectors(L, p).normalize();
          for (const b of [-1, 1])
            u.add(v.x, v.y, v.z, v.x - L.x * T * 1.75 + f.x * T * 0.68 * b, v.y - L.y * T * 1.75 + f.y * T * 0.68 * b, v.z - L.z * T * 1.75 + f.z * T * 0.68 * b, l, 0, 0, 1.7);
        } else {
          const T = a.size * 0.62 * y;
          for (let b = 0; b < 9; b++) {
            const U = b / 9 * Math.PI * 2, M = (b + 1) / 9 * Math.PI * 2, E = Math.cos(U) * T, V = Math.sin(U) * T, G = Math.cos(M) * T, tt = Math.sin(M) * T;
            u.add(
              v.x + g.x * E + x.x * V,
              v.y + g.y * E + x.y * V,
              v.z + g.z * E + x.z * V,
              v.x + g.x * G + x.x * tt,
              v.y + g.y * G + x.y * tt,
              v.z + g.z * G + x.z * tt,
              l,
              0,
              0,
              1.35
            );
          }
        }
      }
    u.end();
  }
  dispose() {
    this.solid.geometry.dispose(), this.solid.material.dispose(), this.solid.dispose(), this.heads.dispose(), this.guide?.dispose();
  }
}
function vg(i, t = {}) {
  const e = typeof matchMedia == "function" && matchMedia("(prefers-reduced-motion: reduce)").matches, n = {
    mode: "solid",
    paper: "ink",
    weight: 1,
    hatch: !0,
    spot: !0,
    xray: !1,
    labels: !0,
    speed: 1,
    playing: !0,
    stage: -1,
    parallel: !1,
    author: "",
    ...t
  };
  if (!document.getElementById("ld-style")) {
    const W = document.createElement("style");
    W.id = "ld-style", W.textContent = pg, document.head.appendChild(W);
  }
  const s = document.createElement("div");
  s.className = "ld-root", i.appendChild(s);
  const r = new vc({ antialias: !0, alpha: !0, powerPreference: "high-performance" });
  r.shadowMap.enabled = !0, r.shadowMap.type = kl, r.toneMapping = Hl, r.toneMappingExposure = 1.02, s.appendChild(r.domElement);
  const a = new yc();
  a.environment = xg(r);
  const o = 34, c = 5, l = new nn(o, 1, 1, 4e3), h = new O0(l, r.domElement);
  h.enableDamping = !e, h.dampingFactor = 0.08, h.zoomSpeed = 0.8, a.add(new P0("#dfe9f6", "#1d1a18", 0.42));
  const u = new yl("#fff6ea", 2.5);
  u.castShadow = !0, u.shadow.mapSize.set(2048, 2048), u.shadow.bias = -6e-4, a.add(u, u.target);
  const f = new yl("#8fc6ff", 0.9);
  a.add(f, f.target);
  const p = new fg(), g = p.shared, x = new Vn();
  a.add(x);
  const m = new fi(1, 1);
  m.rotateX(-Math.PI / 2);
  const d = new Me(m, new Rc({ opacity: 0.42, color: "#000308" }));
  d.receiveShadow = !0;
  const w = new fi(1, 1), y = new Me(w, p.paperMaterial({}, "ground"));
  y.rotation.x = -Math.PI / 2, y.receiveShadow = !0, y.renderOrder = -1;
  const v = new Me(m, new fn({
    transparent: !0,
    depthWrite: !1,
    uniforms: { uR: { value: 200 }, uC: { value: new Gt("#8fa9c9") } },
    vertexShader: "varying vec3 w; void main(){ w=(modelMatrix*vec4(position,1.)).xyz; gl_Position=projectionMatrix*viewMatrix*vec4(w,1.); }",
    fragmentShader: `varying vec3 w; uniform float uR; uniform vec3 uC;
      float g(vec2 p,float s){ vec2 q=abs(fract(p/s-.5)-.5)*s/fwidth(p); return 1.-min(min(q.x,q.y),1.); }
      void main(){ float d=length(w.xz)/uR; float a=(g(w.xz,10.)*.09+g(w.xz,50.)*.15)*(1.-smoothstep(.25,1.,d)); gl_FragColor=vec4(uC,a); }`
  }));
  a.add(d, y, v);
  const L = new or(s), T = new mg(s);
  let b = null, U = [], M = [], E = [], V = [], G = [], tt = [], F = [], $ = [], J = [], nt = [], X = null, et = 1, it = 1, Mt = 1, wt = 0, dt = performance.now(), z = 0, O = 1.2, I = null, C = 0, rt = !0, A = !1;
  const N = [], q = () => n.mode === "line";
  function R() {
    M.forEach((W) => W.dispose()), $.forEach((W) => W.dispose()), N.splice(0).forEach((W) => W.dispose()), x.clear(), U = [], M = [], E = [], V = [], G = [], tt = [], F = [], $ = [], J = [], nt = [], L.set([]), b = null;
  }
  function st(W) {
    const at = W.kit;
    W.dim = { value: 0 }, W.mats = [], W.sheets = [], W.casters = [], W.groups = [-1, ...at.movers.keys()].map((St) => {
      const vt = at.items.filter((ft) => ft.g === St), ht = /* @__PURE__ */ new Map();
      for (const ft of vt) {
        const Et = ft.style, Ot = [Et.mat, Et.color, Et.opacity, Et.pulse ? 1 : 0].join("|");
        ht.has(Ot) || ht.set(Ot, []), ht.get(Ot).push(ft);
      }
      const pt = [...ht.values()].map((ft) => {
        const Et = Ol(ft, "geo"), Ot = gg(ft[0].style);
        return N.push(Et, Ot), W.mats.push(Ot), ft[0].style.pulse && F.push(Ot), { geo: Et, mat: Ot, glass: ft[0].style.opacity < 0.6 };
      });
      return { g: St, items: vt, merged: pt, strokes: at.strokes.filter((ft) => ft.g === St), holders: [] };
    }), W.nodes = W.instances.map((St) => {
      const vt = new Vn();
      vt.matrixAutoUpdate = !1, vt.matrix.copy(St);
      for (const ht of W.groups) {
        let pt = vt;
        if (ht.g >= 0) {
          const ft = at.movers[ht.g];
          if (pt = new Vn(), ft.frame) {
            const Et = new Vn();
            Et.matrixAutoUpdate = !1, Et.matrix.copy(ft.frame), Et.add(pt), vt.add(Et);
          } else vt.add(pt);
          U.push({ obj: pt, ...ft });
        }
        ht.holders.push(pt);
        for (const ft of ht.merged) {
          const Et = new Me(ft.geo, ft.mat);
          Et.castShadow = !ft.glass, Et.receiveShadow = !ft.glass, Et.userData = { part: W }, pt.add(Et), E.push(Et), ft.glass || W.casters.push(Et);
        }
      }
      return x.add(vt), vt;
    });
    for (const St of W.groups) {
      const vt = St.items.filter((ft) => ft.style.ghost && ft.style.mat === "glass");
      if (!vt.length && !St.strokes.length) continue;
      const ht = p.edgeGeometry(Ul(vt, St.strokes, 0, 0.01)), pt = p.edgeMaterial({ uDim: W.dim, uSpot: { value: 0 }, uInk: { value: new Gt("#c3d4e8") }, uInkA: { value: vt.length ? 0.5 : 0.34 }, uReveal: { value: 2 } }, !1);
      N.push(ht, pt);
      for (const ft of St.holders) {
        const Et = new Me(ht, pt);
        Et.frustumCulled = !1, Et.renderOrder = 2, ft.add(Et), J.push(Et);
      }
    }
  }
  function H() {
    if (!b || b.lined) return;
    b.lined = !0;
    const W = [], at = b.parts.map((ht) => 3 + Math.sqrt(ht.kit.items.length)), St = at.reduce((ht, pt) => ht + pt, 0);
    let vt = 0;
    b.parts.forEach((ht, pt) => {
      const ft = 0.8 * vt / St, Et = ft + Math.max(0.12, 0.8 * at[pt] / St + 0.08);
      vt += at[pt];
      for (const Ot of ht.groups) {
        for (const kt of ["ink", "hot", "phantom"]) {
          const jt = kt === "hot", fe = kt === "phantom", ue = Ot.items.filter((ot) => !ot.style.section && !ot.style.noLine && (ot.style.hot ? "hot" : ot.style.ghost ? "phantom" : "ink") === kt), me = kt === "ink" ? Ot.strokes : [];
          if (!ue.length && !me.length) continue;
          const re = p.edgeGeometry(Ul(ue, me, ft, Et)), te = { uDim: ht.dim, uSpot: { value: jt ? 1 : 0 }, uPhantom: { value: fe ? 1 : 0 } }, P = p.edgeMaterial(te, !1), Q = p.edgeMaterial(te, !0);
          N.push(re, P, Q);
          for (const ot of Ot.holders) {
            const ct = new Me(re, P), lt = new Me(re, Q);
            for (const mt of [ct, lt]) mt.frustumCulled = !1;
            ct.renderOrder = 2, lt.renderOrder = 1, ct.userData = { hot: jt, part: ht, phantom: fe }, ot.add(ct), G.push(ct), !fe && (ot.add(lt), tt.push(lt));
          }
        }
        const Zt = /* @__PURE__ */ new Map();
        for (const kt of Ot.items) {
          if (kt.style.ghost) continue;
          const jt = new Gt(kt.style.color).convertLinearToSRGB(), fe = jt.r * 0.3 + jt.g * 0.59 + jt.b * 0.11, ue = Math.round(It((0.6 - fe) * 0.4, -0.06, 0.18) * 20) / 20, me = kt.style.section ? "section" : `${kt.style.hot ? "hot" : "ink"}|${kt.style.fine ? "fine" : ue}`;
          Zt.has(me) || Zt.set(me, { items: [], tone: kt.style.fine ? -2 : ue, hot: kt.style.hot }), Zt.get(me).items.push(kt), Ot.g < 0 && !kt.style.section && !kt.style.small && ht.instances.forEach((re) => W.push({ geo: kt.lineGeo, m: re.clone().multiply(kt.m), part: ht }));
        }
        for (const [kt, jt] of Zt) {
          const fe = Ol(jt.items, "lineGeo"), ue = p.paperMaterial({ uDim: ht.dim, uTone: { value: jt.tone }, uSpot: { value: jt.hot ? 1 : 0 } }, kt === "section" ? "section" : "paper");
          N.push(fe, ue), ht.sheets.push(ue);
          for (const me of Ot.holders) {
            const re = new Me(fe, ue);
            re.castShadow = re.receiveShadow = !0, re.userData = { part: ht }, me.add(re), V.push(re), ht.casters.push(re);
          }
        }
      }
    }), nt = rg(W, 0.7, 0.98).map(({ a: ht, b: pt, data: ft }) => {
      const Et = { value: 0 }, Ot = p.edgeGeometry(ft), Zt = p.edgeMaterial({ uDim: Et, uSpot: { value: 0 } }, !1);
      N.push(Ot, Zt);
      const kt = new Me(Ot, Zt);
      return kt.frustumCulled = !1, kt.renderOrder = 2, kt.userData = { dim: Et }, x.add(kt), G.push(kt), { a: ht, b: pt, dim: Et };
    }), K();
  }
  function K() {
    const W = q() && dn[n.paper].wobble > 0, at = /* @__PURE__ */ new Set();
    G.forEach((St) => {
      at.has(St.geometry) || p.fit(St.geometry, W), at.add(St.geometry);
    });
  }
  function j() {
    const W = new D(), at = [];
    b.parts.forEach((vt) => vt.instances.forEach((ht) => vt.kit.axes.forEach(([pt, ft]) => at.push([pt.clone().applyMatrix4(ht), ft.clone().applyMatrix4(ht)]))));
    const St = /* @__PURE__ */ new Map([["axis", at.slice(0, 40).map((vt) => ({ pts: vt, w: 0.8 }))], ["line", []], ["dash", []], ["center", []]]);
    b.strokes.forEach((vt) => {
      let ht = vt.pts;
      vt.smooth && ht.length > 2 ? ht = new Bo(ht, vt.closed, "centripetal").getPoints(ht.length * 10) : vt.closed && (ht = [...ht, ht[0]]);
      const pt = /dash|hidden/.test(vt.kind) ? "dash" : /cent|axis/.test(vt.kind) ? "center" : "line";
      St.get(pt).push({ pts: ht, w: /bold|thick/.test(vt.kind) ? 2 : 1.1, arrow: vt.arrow });
    }), St.forEach((vt, ht) => {
      if (!vt.length) return;
      const pt = vt.reduce((Et, Ot) => Et + Ot.pts.length + 2, 0), ft = new wo(p, pt);
      ft.kind = ht, ft.lines = vt, ft.u.uDash.value.set(ht === "dash" ? 4 : 13, 0.6, 0, ht === "line" ? 0 : ht === "dash" ? 3 : 2), ft.paint = (Et) => {
        ft.begin(), vt.forEach((Ot) => {
          let Zt = 0;
          for (let kt = 1; kt < Ot.pts.length; kt++) {
            const jt = Ot.pts[kt - 1], fe = Ot.pts[kt], ue = jt.distanceTo(fe);
            ft.add(jt.x, jt.y, jt.z, fe.x, fe.y, fe.z, Et, Zt, Zt + ue, Ot.w), Zt += ue;
          }
          if (Ot.arrow) {
            const kt = Ot.pts[Ot.pts.length - 1], jt = kt.clone().sub(Ot.pts[Ot.pts.length - 2]).normalize(), fe = W.copy(jt).cross(Math.abs(jt.y) < 0.9 ? new D(0, 1, 0) : new D(1, 0, 0)).normalize();
            for (const ue of [-1, 1]) ft.add(kt.x, kt.y, kt.z, kt.x - jt.x * 4 + fe.x * 1.6 * ue, kt.y - jt.y * 4 + fe.y * 1.6 * ue, kt.z - jt.z * 4 + fe.z * 1.6 * ue, Et, 0, 0, Ot.w);
          }
        }), ft.end();
      }, x.add(ft.mesh), $.push(ft);
    });
  }
  function ut() {
    const W = b.box.getCenter(new D()), at = Math.max(20, b.box.getSize(new D()).length() / 2);
    b.center = W, b.radius = at;
    const St = Math.min(b.box.min.y, b.reach.min.y - 3) - 0.05;
    d.position.set(W.x, St, W.z), y.position.set(W.x, St, W.z), v.position.set(W.x, St - 0.05, W.z), d.scale.setScalar(at * 9), y.scale.setScalar(at * 9), v.scale.setScalar(at * 7), v.material.uniforms.uR.value = at * 3;
    const vt = Math.max(at, W.y - St) * 1.35;
    u.target.position.copy(W), u.position.copy(W).addScaledVector(g.uSun.value, vt * 2.4), f.target.position.copy(W), f.position.copy(W).add(new D(1.2, 0.5, -1.4).multiplyScalar(at));
    const ht = u.shadow.camera;
    Object.assign(ht, { left: -vt, right: vt, top: vt, bottom: -vt, near: vt * 0.4, far: vt * 5 }), ht.updateProjectionMatrix(), u.shadow.normalBias = at * 0.011, g.uGap.value = 7 * Mt, h.minDistance = at * 0.25, h.maxDistance = at * 60;
    const pt = w.attributes.position, ft = at * 9;
    y.scale.setScalar(1), pt.setXYZ(0, -ft / 2, ft / 2, 0), pt.setXYZ(1, ft / 2, ft / 2, 0), pt.setXYZ(2, -ft / 2, -ft / 2, 0), pt.setXYZ(3, ft / 2, -ft / 2, 0), pt.needsUpdate = !0, w.computeBoundingSphere();
  }
  function B() {
    x.updateMatrixWorld(!0), l.updateMatrixWorld();
    const W = 640, at = Math.max(64, Math.round(640 * it / et)), St = E.filter((ft) => ft.castShadow), vt = Lt(St, W, at), ht = new D(), pt = b.labels.map((ft) => {
      const Et = b.parts.find((re) => re.id === ft.part);
      if (ft.at || !Et) return { ...ft, anchor: ft.at || new D() };
      const Ot = [];
      Et.nodes.forEach((re) => re.traverse((te) => E.includes(te) && Ot.push(te)));
      const Zt = Ot.reduce((re, te) => re + te.geometry.attributes.position.count, 0), kt = Math.max(3, Math.floor(Zt / 5400) * 3), jt = [], fe = new D();
      for (const re of Ot) {
        const te = re.geometry.attributes.position;
        for (let P = 0; P + 2 < te.count; P += kt) {
          const Q = new D();
          for (let lt = 0; lt < 3; lt++) Q.add(ht.fromBufferAttribute(te, P + lt));
          Q.multiplyScalar(1 / 3).applyMatrix4(re.matrixWorld), ht.copy(Q).project(l);
          const ot = Math.round((ht.x * 0.5 + 0.5) * W), ct = Math.round((ht.y * 0.5 + 0.5) * at);
          ot < 1 || ct < 1 || ot >= W - 1 || ct >= at - 1 || (!re.castShadow || ht.z * 0.5 + 0.5 <= vt[ct * W + ot] + 2e-4) && (jt.push(Q), fe.add(Q));
        }
      }
      if (!jt.length) return { ...ft, anchor: Et.box.getCenter(new D()), buried: !0 };
      fe.multiplyScalar(1 / jt.length);
      let ue = jt[0], me = 1 / 0;
      for (const re of jt) {
        const te = re.distanceToSquared(fe);
        te < me && (me = te, ue = re);
      }
      return { ...ft, anchor: ue };
    });
    L.set(pt);
  }
  function _(W, at, St = 1) {
    const vt = W.reduce((te, P) => te.union(P), new Oe()), ht = vt.getCenter(new D()), pt = at.clone().normalize(), ft = new D(0, 1, 0).cross(pt).normalize(), Et = pt.clone().cross(ft), Ot = Math.tan(l.fov * Math.PI / 360), Zt = n.labels && b.labels.length > 0 && et >= 760, kt = q() && T.shown && et >= 760 ? T.height() * 0.7 : 0, jt = Zt ? It((et - 2 * or.column(et) - 72) / et, 0.42, 0.84) : 0.92, fe = q() ? 0.88 * (1 - kt / it) : 0.88, ue = [];
    for (const te of W) for (let P = 0; P < 8; P++) ue.push(new D(P & 1 ? te.max.x : te.min.x, P & 2 ? te.max.y : te.min.y, P & 4 ? te.max.z : te.min.z));
    let me = vt.getSize(new D()).length() * 2 + 1;
    const re = new D();
    for (let te = 0; te < 6; te++) {
      let P = 1 / 0, Q = -1 / 0, ot = 1 / 0, ct = -1 / 0;
      for (const lt of ue) {
        re.subVectors(lt, ht);
        const mt = Math.max(0.5, me - re.dot(pt)), Ut = re.dot(ft) / mt, Bt = re.dot(Et) / mt;
        P = Math.min(P, Ut), Q = Math.max(Q, Ut), ot = Math.min(ot, Bt), ct = Math.max(ct, Bt);
      }
      ht.addScaledVector(ft, (P + Q) / 2 * me).addScaledVector(Et, (ot + ct) / 2 * me), me *= Math.max((Q - P) / 2 / (Ot * l.aspect * jt), (ct - ot) / 2 / (Ot * fe));
    }
    return ht.addScaledVector(Et, -kt / it * Ot * me * St), { target: ht, pos: ht.clone().addScaledVector(pt, me * St) };
  }
  function S(W) {
    const at = n.parallel ? new D(1, 0.8165, 1).normalize() : b.view, St = b.parts.map((Et) => Et.box), vt = (Et, Ot) => new Oe().setFromCenterAndSize(new D(b.center.x, xe(b.box[Et].y, b.reach[Et].y, Ot), b.center.z), new D());
    St.push(vt("min", 0.7), vt("max", 0.7));
    const ht = b.stages[W];
    if (!ht) return _(St, at);
    const pt = _(St, at), ft = pt.pos.distanceTo(pt.target);
    if (ht.focus.length) {
      const Et = b.parts.filter((jt) => ht.focus.includes(jt.id)).map((jt) => jt.box);
      let Ot;
      ht.camPos && ht.target && (Ot = new D(...ht.camPos).sub(new D(...ht.target))), (!Ot || Ot.length() < 1) && (Ot = at.clone().applyAxisAngle(new D(0, 1, 0), [-0.3, 0.22, -0.12, 0.34][W % 4]));
      const Zt = _(Et, Ot, 1.16), kt = ft * 0.42;
      return Zt.pos.distanceTo(Zt.target) < kt && Zt.pos.copy(Zt.target).addScaledVector(Ot.normalize(), kt), Zt;
    }
    if (ht.camPos && ht.target) {
      const Et = new D(...ht.target), Ot = new D(...ht.camPos).sub(Et), Zt = It(Ot.length() * 1.25 * (Math.tan(o * Math.PI / 360) / Math.tan(l.fov * Math.PI / 360)), ft * 0.36, ft * 1.15);
      return { target: Et, pos: Et.clone().addScaledVector(Ot.normalize(), Zt) };
    }
    return pt;
  }
  function Y(W, at) {
    if (at || e) {
      l.position.copy(W.pos), h.target.copy(W.target), h.update(), I = null, C = 0;
      return;
    }
    const St = new hs().setFromVector3(l.position.clone().sub(h.target)), vt = new hs().setFromVector3(W.pos.clone().sub(W.target));
    let ht = (vt.theta - St.theta) % (Math.PI * 2);
    ht > Math.PI && (ht -= Math.PI * 2), ht < -Math.PI && (ht += Math.PI * 2), I = { t: 0, s0: St, s1: vt, turn: ht, a: h.target.clone(), b: W.target.clone() };
  }
  const gt = (W, at, St) => "#" + [1, 3, 5].map((vt) => Math.round(xe(parseInt(W.slice(vt, vt + 2), 16), parseInt(at.slice(vt, vt + 2), 16), St)).toString(16).padStart(2, "0")).join(""), _t = () => {
    if (q()) {
      const W = dn[n.paper];
      return { bg: W.paper, ink: W.ink, soft: gt(W.ink, W.paper, 0.26), line: gt(W.ink, W.paper, 0.46) };
    }
    return { bg: "#0b1019", ink: "#e9eef5", soft: "#a9b7c9", line: "#7f90a6" };
  };
  function yt() {
    return q() ? { a: dn[n.paper].paper, b: dn[n.paper].paper } : { a: b?.bg || "#1a2536", b: "#090d14" };
  }
  function zt(W) {
    W.mats.forEach((at) => {
      const St = at.userData, vt = n.xray && !St.glow && St.opacity > 0.3;
      at.opacity = W.ghosted ? Math.min(0.1, St.opacity) : vt ? 0.2 : St.opacity, at.depthWrite = W.ghosted || vt ? !1 : St.opacity > 0.6;
      const ht = !!(W.ghosted || vt || St.transparent);
      at.transparent !== ht && (at.transparent = ht, at.needsUpdate = !0);
    }), (W.sheets || []).forEach((at) => {
      at.colorWrite = at.depthWrite = !W.ghosted;
    }), W.casters.forEach((at) => {
      at.castShadow = !W.ghosted;
    });
  }
  function Rt() {
    const W = dn[n.paper] || dn.ink, at = q(), St = _t(), vt = yt();
    s.style.background = at ? W.paper : `radial-gradient(circle at 50% 38%, ${vt.a} 0%, ${vt.b} 78%)`;
    for (const [Et, Ot] of Object.entries(St)) s.style.setProperty("--ld-" + Et, Ot);
    g.uInk.value.set(at ? W.ink : "#05070b"), g.uPaper.value.set(at ? W.paper : "#1a2230"), g.uShadeInk.value.set(at ? W.shade || W.ink : "#05070b"), g.uHot.value.set(W.hot), g.uSpotOn.value = at && n.spot ? 1 : 0, g.uInvert.value = W.invert, g.uWobble.value = at ? W.wobble : 0, g.uGrain.value = at ? W.grain : 0, g.uOver.value = at ? W.over : 0, g.uInkA.value = at ? 1 : 0.72;
    const ht = n.weight * (at ? 1 : 0.8);
    g.uWidth.value.set(2.3 * ht, 1.05 * ht, 0.85 * ht), g.uHatchW.value = Mt * xe(0.8, 1.15, It(n.weight - 0.5, 0, 1)) * (W.tone ? 0.82 : 1), E.forEach((Et) => {
      Et.visible = !at;
    }), V.forEach((Et) => {
      Et.visible = at;
    }), G.forEach((Et) => {
      Et.visible = n.mode !== "solid";
    }), tt.forEach((Et) => {
      Et.visible = at && n.xray;
    }), J.forEach((Et) => {
      Et.visible = n.mode === "solid";
    }), d.visible = v.visible = !at, y.visible = at, b?.parts.forEach(zt), M.forEach((Et) => Et.recolor(W, n.spot, at));
    const pt = new Gt(at ? W.ink : "#b9c8da"), ft = pt.clone().lerp(new Gt(at ? W.paper : "#101722"), at ? 0.4 : 0.35);
    $.forEach((Et) => {
      Et.mesh.visible = at || Et.kind !== "axis", Et.u.uScale.value = n.weight, Et.paint(Et.kind === "line" ? pt : ft);
    }), L.el.style.display = n.labels ? "" : "none", Ft(), K(), rt = !0;
  }
  function Ft() {
    if (!b) return T.show(!1, !0);
    const W = b.stages[n.stage];
    T.set([["", b.title], ["ผู้เขียนแบบ", n.author || "ตัวอย่างในระบบ"], ["ชิ้นส่วน", String(b.stats.parts)], ["มุมมอง", W ? `ขั้นที่ ${n.stage + 1}` : "ภาพรวม"]]), T.show(q(), et < 760);
  }
  function Vt() {
    const W = Math.max(1, i.clientWidth), at = Math.max(1, i.clientHeight);
    if (W === et && at === it) return;
    const St = et === 1;
    et = W, it = at, Mt = Math.min(window.devicePixelRatio || 1, 2), r.setPixelRatio(Mt), r.setSize(et, it), l.aspect = et / it, l.updateProjectionMatrix(), qt(Mt), b && (T.show(q(), et < 760), (St || C === 0) && Y(S(n.stage), !0)), rt = !0;
  }
  function qt(W) {
    g.uRes.value.set(et * W, it * W), g.uDpr.value = W, g.uGap.value = 7 * W, g.uHatchW.value = W * xe(0.8, 1.15, It(n.weight - 0.5, 0, 1));
  }
  function bt() {
    const W = l.position.distanceTo(h.target), at = b?.radius || 100, St = Math.tan(l.fov * Math.PI / 360);
    l.near = Math.max(0.8, W - at * 5), l.far = W + at * 9, l.updateProjectionMatrix(), g.uBias.value = (11e-4 + g.uWidth.value.x * 1.1 * St / it) * (l.fov < 10 ? 0.3 : 1), g.uUnit.value = it / (2 * St * W);
  }
  function Qt(W) {
    if (I) {
      I.t = Math.min(1, I.t + W * 1.35);
      const pt = 1 - Math.pow(1 - I.t, 3), ft = new hs(
        xe(I.s0.radius, I.s1.radius, pt),
        xe(I.s0.phi, I.s1.phi, pt),
        I.s0.theta + I.turn * pt
      );
      h.target.lerpVectors(I.a, I.b, pt), l.position.setFromSpherical(ft).add(h.target), l.lookAt(h.target), I.t >= 1 && (I = null, rt = !0);
    } else h.update();
    n.playing && (wt += W * n.speed);
    for (const pt of U)
      pt.update ? pt.update(pt.obj, wt) : pt.obj.rotation[pt.axis] = (pt.phase || 0) + pt.speed * wt;
    for (const pt of F) pt.emissiveIntensity = pt.userData.glow * (0.85 + Math.sin(wt * 3.4) * 0.3);
    O < 1.15 && (O = Math.min(1.15, O + W / 2.7));
    const at = q() ? O : 1.15;
    g.uReveal.value = at < 1.1 ? 1.06 * (at < 0.5 ? 2 * at * at : 1 - Math.pow(-2 * at + 2, 2) / 2) + (at > 1 ? 0.1 : 0) : 1.2, g.uHatch.value = n.hatch ? ar(0.66, 1.06, at) * (dn[n.paper].tone || 1) : 0, g.uBoil.value = !e && n.playing && q() && dn[n.paper].wobble ? Math.floor(performance.now() / 260) % 4 * 9.7 : 0;
    const St = X || b?.stages[n.stage]?.focus || [];
    nt.forEach((pt) => {
      pt.dim.value = Math.max(pt.a.dim.value, pt.b.dim.value);
    }), b?.parts.forEach((pt) => {
      const ft = St.length && !St.includes(pt.id) ? 1 : 0;
      if (Math.abs(pt.dim.value - ft) < 4e-3) {
        if (pt.dim.value === ft) return;
        pt.dim.value = ft;
      } else pt.dim.value = xe(pt.dim.value, ft, 1 - Math.exp(-W * 7));
      !!pt.ghosted != pt.dim.value > 0.5 && (pt.ghosted = pt.dim.value > 0.5, zt(pt));
      const Et = new Gt(b.bg || "#141d2b").multiplyScalar(0.6);
      pt.mats.forEach((Ot) => {
        Ot.color.copy(Ot.userData.color).lerp(Et, pt.dim.value * 0.78), Ot.envMapIntensity = Ot.userData.env * (1 - pt.dim.value * 0.72);
      });
    }), bt(), l.updateMatrixWorld();
    const vt = q() ? ar(0.72, 1.08, at) : 1;
    M.forEach((pt) => {
      pt.active = xe(pt.active, pt.near(St) ? 1 : 0, 1 - Math.exp(-W * 7)), pt.update(wt, l, q(), n.weight, vt);
    }), $.forEach((pt) => {
      pt.u.uAlpha.value = vt;
    });
    const ht = !I && performance.now() - C > 260;
    n.labels && (L.layout(l, et, it, {
      assign: ht && rt,
      bottom: Math.max(24, T.height() + 16),
      dt: W,
      fade: vt,
      dimOf: (pt) => St.length > 0 && pt.part && !St.includes(pt.part)
    }), ht && (rt = !1));
  }
  function k() {
    r.render(a, l);
  }
  function Tt(W) {
    if (A) return;
    z = requestAnimationFrame(Tt);
    const at = Math.min(0.1, Math.max(0, (W - dt) / 1e3));
    dt = W, b && (Qt(at), k());
  }
  h.addEventListener("start", () => {
    I = null, C = performance.now();
  }), h.addEventListener("change", () => {
    I || (C && (C = performance.now()), rt = !0);
  });
  const Ct = new xt(), At = new U0(), Ht = r.domElement;
  Ht.addEventListener("pointerdown", (W) => Ct.set(W.clientX, W.clientY)), Ht.addEventListener("pointerup", (W) => {
    if (!X || !b || Math.hypot(W.clientX - Ct.x, W.clientY - Ct.y) > 6) return;
    const at = Ht.getBoundingClientRect();
    At.setFromCamera(new xt((W.clientX - at.left) / at.width * 2 - 1, 1 - (W.clientY - at.top) / at.height * 2), l);
    const St = At.intersectObjects(E, !1), vt = St.find((ht) => ht.object.castShadow) || St[0];
    vt && n.onPick?.(vt.object.userData.part.id);
  });
  const se = new ResizeObserver(Vt);
  se.observe(i);
  const ae = () => {
    L.col = 0, rt = !0;
  };
  document.fonts?.addEventListener?.("loadingdone", ae);
  function ie() {
    return { labels: n.labels ? L.snapshot() : [], sheet: T.snapshot(s), t: _t() };
  }
  function Dt(W) {
    const { labels: at, sheet: St, t: vt } = ie(), ht = getComputedStyle(s).fontFamily;
    W.lineWidth = 1;
    const pt = (ft, Et, Ot, Zt, kt, jt, fe) => {
      W.font = `${kt ? 600 : 400} ${Zt}px ${ht}`, W.textAlign = fe || "left", W.fillStyle = jt, W.fillText(ft, Et, Ot);
    };
    at.forEach((ft) => {
      if (W.globalAlpha = ft.k, W.strokeStyle = vt.line, ft.num) {
        W.beginPath(), W.arc(ft.x, ft.y, 11, 0, 7), W.fillStyle = vt.bg, W.fill(), W.strokeStyle = vt.ink, W.stroke(), pt(String(ft.num), ft.x, ft.y + 4, 12, !0, vt.ink, "center");
        return;
      }
      W.stroke(new Path2D(ft.d)), W.beginPath(), W.arc(ft.ax, ft.ay, 2.6, 0, 7), W.fillStyle = vt.ink, W.fill();
      let Et = ft.y + 13;
      ft.title.forEach((Ot) => {
        pt(Ot, ft.x, Et, 13, !0, vt.ink, ft.left ? "right" : "left"), Et += 18;
      }), Et -= 1, ft.sub.forEach((Ot) => {
        pt(Ot, ft.x, Et, 12, !1, vt.soft, ft.left ? "right" : "left"), Et += 17;
      });
    }), W.globalAlpha = 1, W.strokeStyle = vt.line, St.boxes.forEach((ft) => {
      ft.fill && (W.fillStyle = vt.bg, W.fillRect(ft.x, ft.y, ft.w, ft.h)), W.strokeRect(ft.x, ft.y, ft.w, ft.h);
    }), St.texts.forEach((ft) => pt(ft.s, ft.x, ft.y, ft.size, ft.bold, ft.soft ? vt.soft : vt.ink));
  }
  function Z(W = 2) {
    if (!b) return Promise.resolve(null);
    r.setPixelRatio(W), r.setSize(et, it, !1), qt(W), k();
    const at = document.createElement("canvas");
    at.width = et * W, at.height = it * W;
    const St = at.getContext("2d"), vt = yt();
    St.scale(W, W);
    const ht = St.createRadialGradient(et / 2, it * 0.38, 0, et / 2, it * 0.38, Math.hypot(et, it) * 0.62);
    return ht.addColorStop(0, vt.a), ht.addColorStop(1, vt.b), St.fillStyle = ht, St.fillRect(0, 0, et, it), St.drawImage(r.domElement, 0, 0, et, it), Dt(St), r.setPixelRatio(Mt), r.setSize(et, it), qt(Mt), k(), new Promise((pt) => at.toBlob(pt, "image/png"));
  }
  function Pt(W, at, St, vt) {
    const ht = new jn(at, St), pt = [...E, ...J, ...V, d, v, y, ...G, ...tt, ...M.flatMap((kt) => kt.objects()), ...$.map((kt) => kt.mesh)], ft = pt.map((kt) => kt.visible);
    pt.forEach((kt) => {
      kt.visible = vt.includes(kt);
    });
    const Et = r.getClearColor(new Gt()), Ot = r.getClearAlpha();
    r.setClearColor(W ? "#ffffff" : "#000000", 1), a.overrideMaterial = W, r.setRenderTarget(ht), r.clear(), r.render(a, l);
    const Zt = new Uint8Array(at * St * 4);
    return r.readRenderTargetPixels(ht, 0, 0, at, St, Zt), r.setRenderTarget(null), r.setClearColor(Et, Ot), a.overrideMaterial = null, pt.forEach((kt, jt) => {
      kt.visible = ft[jt];
    }), ht.dispose(), Zt;
  }
  function Lt(W, at, St) {
    const vt = new _c({ depthPacking: Jl, side: ke }), ht = Pt(vt, at, St, W), pt = new Float32Array(at * St), ft = 1 / 256;
    vt.dispose();
    for (let Et = 0; Et < pt.length; Et++) pt[Et] = (ht[Et * 4] / 16777216 + ht[Et * 4 + 1] / 65536 + ht[Et * 4 + 2] / 256 + ht[Et * 4 + 3]) * ft;
    return pt;
  }
  function Yt() {
    if (!b) return "";
    const W = n.mode, at = O;
    q() || (H(), n.mode = "line", Rt()), O = 1.15, Qt(0);
    const St = Math.min(2, 2e3 / Math.max(et, it)), vt = Math.round(et * St), ht = Math.round(it * St), pt = dn[n.paper], ft = Lt(V.filter((mt) => !mt.userData.part.ghosted), vt, ht), Et = new dg({ camera: l, width: et, height: it, depth: ft, dw: vt, dh: ht, bias: g.uBias.value });
    if (n.hatch) {
      g.uProbe.value = 1;
      const mt = Pt(null, vt, ht, [...V.filter((Bt) => !Bt.userData.part.ghosted), y]);
      g.uProbe.value = 0;
      const Ut = new Float32Array(vt * ht);
      for (let Bt = 0; Bt < Ut.length; Bt++) Ut[Bt] = mt[Bt * 4] / 255;
      Et.hatch(Ut, 5.5, pt.invert > 0, 1);
    }
    G.forEach((mt) => {
      const { hot: Ut, part: Bt, phantom: Xt, dim: $t } = mt.userData;
      Et.edges(mt, { cls: (Bt ? Bt.dim : $t).value > 0.5 ? "@dim" : Ut && n.spot ? "@hot" : "", hidden: n.xray, phantom: Xt });
    }), M.forEach((mt) => {
      mt.active < 0.5 || (mt.guide && Et.strokes(mt.guide, "flow", 0), Et.strokes(mt.heads, "head", mt.heads.u.uLift.value));
    }), $.forEach((mt) => Et.strokes(mt, "axis", 0));
    const Ot = (mt) => String(mt).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"), Zt = n.weight, kt = "#" + new Gt(pt.ink).lerp(new Gt(pt.paper), 0.68).getHexString(), jt = { outline: 2.3 * Zt, inner: 1.05 * Zt, fine: 0.7 * Zt, hidden: 0.7 * Zt, phantom: 0.75 * Zt, hatch1: 0.55, hatch2: 0.95, flow: 1.25 * Zt, head: 1.7 * Zt, axis: 0.8 * Zt }, fe = ["hatch1", "hatch2", "hidden", "phantom", "axis", "fine", "inner", "outline", "flow", "head"], ue = (mt) => fe.indexOf(mt.split(/[@|]/)[0]), me = [...Et.groups.keys()].sort((mt, Ut) => ue(mt) - ue(Ut)).map((mt) => {
      const [Ut, Bt] = mt.split(/[@|]/), Xt = Bt === "hot" ? pt.hot : Bt === "dim" ? kt : Bt || Ut.startsWith("hatch") && pt.shade || pt.ink, $t = Ut === "hidden" ? ' stroke-dasharray="4 3" stroke-opacity=".8"' : Ut === "phantom" ? ' stroke-dasharray="17 3 2 3 2 3" stroke-opacity=".75"' : Ut.startsWith("hatch") ? ` stroke-opacity="${pt.tone ? 0.45 : 0.8}"` : "";
      return `<path id="${Ot(mt.replace(/[@|#]/g, "-"))}" d="${Et.path(mt)}" stroke="${Xt}" stroke-width="${(jt[Ut] * (Bt === "dim" ? 0.7 : 1)).toFixed(2)}"${$t}/>`;
    }), { labels: re, sheet: te, t: P } = ie(), Q = (mt, Ut, Bt, Xt, $t, Jt, ee) => `<text x="${Ut.toFixed(1)}" y="${Bt.toFixed(1)}" font-size="${Xt}"${$t ? ' font-weight="600"' : ""} fill="${Jt}"${ee ? ` text-anchor="${ee}"` : ""}>${Ot(mt)}</text>`, ot = re.map((mt) => {
      if (mt.num) return `<circle cx="${mt.x.toFixed(1)}" cy="${mt.y.toFixed(1)}" r="11" fill="${P.bg}" stroke="${P.ink}"/>${Q(mt.num, mt.x, mt.y + 4, 12, !0, P.ink, "middle")}`;
      let Ut = mt.y + 13;
      const Bt = mt.left ? "end" : "", Xt = mt.title.map(($t) => {
        const Jt = Q($t, mt.x, Ut, 13, !0, P.ink, Bt);
        return Ut += 18, Jt;
      });
      return Ut -= 1, mt.sub.forEach(($t) => {
        Xt.push(Q($t, mt.x, Ut, 12, !1, P.soft, Bt)), Ut += 17;
      }), `<g opacity="${mt.k.toFixed(2)}"><path d="${mt.d}" fill="none" stroke="${P.line}"/><circle cx="${mt.ax.toFixed(1)}" cy="${mt.ay.toFixed(1)}" r="2.6" fill="${P.ink}"/>${Xt.join("")}</g>`;
    }), ct = te.boxes.map((mt) => `<rect x="${mt.x.toFixed(1)}" y="${mt.y.toFixed(1)}" width="${mt.w.toFixed(1)}" height="${mt.h.toFixed(1)}" fill="${mt.fill ? P.bg : "none"}" stroke="${P.line}"/>`).concat(te.texts.map((mt) => Q(mt.s, mt.x, mt.y, mt.size, mt.bold, mt.soft ? P.soft : P.ink))), lt = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${et} ${it}" width="${et}" height="${it}" font-family="'IBM Plex Sans Thai','Noto Sans Thai',sans-serif">
<title>${Ot(b.title)}</title>
<style>@import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600&amp;display=swap');</style>
<rect width="100%" height="100%" fill="${pt.paper}"/>
<g id="drawing" fill="none" stroke-linecap="round" stroke-linejoin="round">
${me.join(`
`)}
</g>
<g id="callouts">${ot.join(`
`)}</g>
<g id="title-block">${ct.join("")}</g>
</svg>`;
    return W !== "line" && (n.mode = W, Rt()), O = at, lt;
  }
  const Wt = {
    load(W, at = {}) {
      R();
      const St = Wo(W, Nc);
      if (!St.parts.length && !St.flows.length && !St.strokes.length)
        return k(), s.style.visibility = "hidden", St;
      s.style.visibility = "", b = St, at.author !== void 0 && (n.author = at.author), n.stage = -1, b.parts.forEach(st), b.flows.forEach((ht) => {
        const pt = new _g(ht, p);
        pt.near = (ft) => !ft.length || ht.path.pts.some((Et, Ot) => Ot % 3 === 0 && b.parts.some((Zt) => ft.includes(Zt.id) && Zt.box.distanceToPoint(Et) < 3)), pt.objects().forEach((ft) => x.add(ft)), M.push(pt);
      }), j(), ut(), n.mode !== "solid" && H();
      const vt = { pos: l.position.clone(), target: h.target.clone() };
      return Ft(), Y(S(-1), !0), bt(), B(), at.refit ? Y(_(b.parts.map((ht) => ht.box), vt.pos.sub(vt.target)), !0) : at.keepView && Y(vt, !0), C = 0, Rt(), at.keepTime || (wt = 0), Wt.redraw(), St;
    },
    set(W) {
      const at = { ...n };
      if (Object.assign(n, W), n.mode !== "solid" && H(), W.parallel !== void 0 && W.parallel !== at.parallel) {
        const St = Math.tan(l.fov * Math.PI / 360);
        l.fov = n.parallel ? c : o;
        const vt = St / Math.tan(l.fov * Math.PI / 360);
        l.position.sub(h.target).multiplyScalar(vt).add(h.target), b && (bt(), Y(S(n.stage), !0));
      }
      Rt(), W.mode && W.mode !== at.mode && q() && Wt.redraw();
    },
    setStage(W) {
      b && (n.stage = W, C = 0, Ft(), Y(S(W)), rt = !0);
    },
    resetCamera() {
      b && (C = 0, Y(S(n.stage)));
    },
    redraw() {
      O = e || !q() ? 1.15 : 0;
    },
    finishDrawing() {
      O = 1.15;
    },
    // null = ปิดโหมดเลือก, [] = เปิดแต่ยังไม่เลือก
    pick(W) {
      X = W, Ht.style.cursor = W ? "pointer" : "";
    },
    retitle(W) {
      b && (b.title = W, Ft());
    },
    // ถ่ายภาพชิ้นงานจากหลายมุมลงผืนเดียว ใช้ทำภาพย่อและให้ AI ตรวจรูปทรงด้วยตา
    capture({ size: W = 360, aspect: at = 1, angles: St = [[38, 20]], mode: vt = "mixed", paper: ht = "ink" } = {}) {
      if (!b) return null;
      const pt = { ...n }, ft = O, Et = X, Ot = et, Zt = it, kt = I, jt = { pos: l.position.clone(), target: h.target.clone(), fov: l.fov }, fe = b.parts.map((te) => [te, te.dim.value, te.ghosted]);
      fe.forEach(([te]) => {
        te.dim.value = 0, te.ghosted = !1;
      }), X = null, I = null, Object.assign(n, { mode: vt, paper: ht, labels: !1, xray: !1 }), vt !== "solid" && H(), Rt(), et = W, it = Math.round(W / at), r.setPixelRatio(1), r.setSize(et, it, !1), qt(1), l.fov = o, l.aspect = at, v.visible = d.visible = y.visible = !1, $.forEach((te) => {
        te.mesh.visible = !1;
      }), g.uReveal.value = 1.2, g.uHatch.value = 1;
      const ue = document.createElement("canvas"), me = ue.getContext("2d"), re = Math.PI / 180;
      return ue.width = et * St.length, ue.height = it, me.fillStyle = vt === "line" ? dn[ht].paper : "#dfe3e8", me.fillRect(0, 0, ue.width, ue.height), St.forEach(([te, P], Q) => {
        const ot = new D(Math.sin(te * re) * Math.cos(P * re), Math.sin(P * re), Math.cos(te * re) * Math.cos(P * re)), ct = _(b.parts.map((lt) => lt.box), ot);
        l.position.copy(ct.pos), h.target.copy(ct.target), l.lookAt(ct.target), bt(), l.updateMatrixWorld(), k(), me.drawImage(r.domElement, Q * et, 0);
      }), fe.forEach(([te, P, Q]) => {
        te.dim.value = P, te.ghosted = Q;
      }), Object.assign(n, pt), X = Et, I = kt, O = ft, et = Ot, it = Zt, r.setPixelRatio(Mt), r.setSize(et, it), qt(Mt), l.fov = jt.fov, l.aspect = et / it, l.position.copy(jt.pos), h.target.copy(jt.target), l.lookAt(jt.target), Rt(), Qt(0), k(), ue;
    },
    stats: () => ({ ...b?.stats, edges: G.reduce((W, at) => W + at.geometry.instanceCount, 0), calls: r.info.render.calls, tris: r.info.render.triangles }),
    toPNG: Z,
    toSVG: Yt,
    dispose() {
      A = !0, cancelAnimationFrame(z), se.disconnect(), document.fonts?.removeEventListener?.("loadingdone", ae), R(), h.dispose(), L.dispose(), T.dispose(), a.environment?.dispose(), r.dispose(), s.remove();
    }
  };
  return Vt(), z = requestAnimationFrame(Tt), Wt;
}
const zl = document.getElementById("engine-host");
if (!zl)
  console.error("Missing engine-host element");
else
  try {
    const t = vg(zl, {
      mode: "line",
      paper: "ink",
      weight: 1,
      hatch: !0,
      spot: !0,
      xray: !1,
      labels: !0,
      parallel: !1,
      speed: 1,
      playing: !1,
      author: ""
    });
    window.clipEngine = {
      engine: t,
      loadBlueprint: (e) => {
        try {
          const n = Wo(e);
          return t.load(e, { author: "renderer", keepView: !1, refit: !0, keepTime: !1 }), n;
        } catch (n) {
          throw console.error("Failed to load blueprint:", n), n;
        }
      },
      capture: () => t.capture({ size: 1920, aspect: 16 / 9, mode: "line" })
    }, console.log("Clip engine initialized");
  } catch (i) {
    console.error("Failed to initialize engine:", i);
  }
