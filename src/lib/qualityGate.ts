import type { RawBlueprint } from "./demos";

type Json = Record<string, unknown>;
const isObj = (v: unknown): v is Json => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const arr = (v: unknown): Json[] => (Array.isArray(v) ? v.filter(isObj) : []);
const num = (v: unknown) => (typeof v === "number" && Number.isFinite(v) ? v : undefined);

const FACE_ALIAS: Record<string, string> = {
  top: "top", bottom: "bottom", left: "left", right: "right", front: "front", back: "back",
  บน: "top", ล่าง: "bottom", ซ้าย: "left", ขวา: "right", หน้า: "front", หลัง: "back",
};

function clamp(n: number, lo: number, hi: number) {
  return Math.max(lo, Math.min(hi, n));
}

function normId(v: unknown) {
  return String(v ?? "").trim();
}

/**
 * แปลง "จุดเชื่อมต่อ" แบบอ่านง่ายให้เป็นฟิลด์ที่ engine เข้าใจ
 * รองรับ: connect/mount/attach/joint = {to, face, at, offset}
 */
function normalizeConnections(spec: RawBlueprint): { spec: RawBlueprint; notes: string[] } {
  const notes: string[] = [];
  const parts = arr(spec.parts).map((p) => {
    const out: Json = { ...p };
    const c = [out.connect, out.mount, out.attach, out.joint, out.anchor].find(isObj);
    if (c) {
      const to = normId(c.to ?? c.on ?? c.target ?? c.part);
      const face = FACE_ALIAS[String(c.face ?? c.side ?? "top").toLowerCase()];
      const at = Array.isArray(c.at) ? c.at : Array.isArray(c.offset) ? c.offset : undefined;
      if (to && !out.on && !out.in && !out.sameShaft && !out.meshWith) {
        out.on = to;
        if (face) out.face = face;
        if (at && !out.at) out.at = at;
        notes.push(`แปลงจุดเชื่อมต่อของ ${normId(out.id) || "ชิ้นส่วน"} ให้ยึดกับ ${to}`);
      }
      delete out.connect; delete out.mount; delete out.attach; delete out.joint; delete out.anchor;
    }
    // alias ที่พบบ่อย
    if (!out.on && typeof out.onPart === "string") { out.on = out.onPart; delete out.onPart; }
    if (!out.face && typeof out.onFace === "string") { out.face = out.onFace; delete out.onFace; }
    return out;
  });
  return { spec: { ...spec, parts }, notes };
}

/** ด่านตรวจสัดส่วน/ตำแหน่งแบบเบื้องหลัง แล้วซ่อมเท่าที่ปลอดภัย */
export function repairSpec(raw: RawBlueprint): { spec: RawBlueprint; notes: string[] } {
  let spec: RawBlueprint = JSON.parse(JSON.stringify(raw && typeof raw === "object" ? raw : {}));
  const notes: string[] = [];

  const conn = normalizeConnections(spec);
  spec = conn.spec;
  notes.push(...conn.notes);

  const parts = arr(spec.parts);
  if (!parts.length) return { spec, notes };

  // 1) ซ่อมขนาดผิดปกติ (ติดลบ/ศูนย์/ใหญ่เกิน) และสัดส่วนสุดโต่ง
  const fixedParts = parts.map((p) => {
    const out: Json = { ...p };
    const size = Array.isArray(out.size) ? out.size.map((n) => num(n)) : null;
    if (size && size.length >= 3) {
      const s = size.map((n, i) => clamp(n ?? 10, 0.2, 600));
      // ถ้าบางด้านเล็กจิ๋วผิดสัดส่วนมากกับด้านอื่น ให้ดันขั้นต่ำแบบนุ่มนวล
      const max = Math.max(...s);
      for (let i = 0; i < 3; i++) if (s[i] < max * 0.015) s[i] = +(max * 0.03).toFixed(2);
      if (s.some((v, i) => v !== size[i])) { out.size = s; notes.push(`ปรับสัดส่วนขนาดของ ${normId(out.id) || "ชิ้นส่วน"} ให้ไม่ผิดรูป`); }
    }
    for (const k of ["radius", "r", "r2", "height", "length", "width", "depth", "thickness", "tube"]) {
      const v = num(out[k]);
      if (v !== undefined && v <= 0) { out[k] = Math.abs(v) || 1; notes.push(`แก้ค่า ${k} ของ ${normId(out.id) || "ชิ้นส่วน"} ให้เป็นค่าบวก`); }
    }
    if (num(out.radius) !== undefined && (out.radius as number) > 400) out.radius = 400;
    if (num(out.height) !== undefined && (out.height as number) > 800) out.height = 800;
    return out;
  });

  // 2) จุดเชื่อมต่อ/ตำแหน่ง: ชิ้นที่ลอย (ไม่มี pos/on/in/sameShaft/meshWith/at-to-ref) ให้ยึดกับฐาน
  const ids = new Set(fixedParts.map((p) => normId(p.id)).filter(Boolean));
  const anchor = fixedParts.find((p) => normId(p.id) && (p.pos || (!p.on && !p.in && !p.sameShaft && !p.meshWith))) || fixedParts[0];
  const anchorId = normId(anchor?.id);
  let grounded = 0;
  const placedParts = fixedParts.map((p, i) => {
    const out: Json = { ...p };
    const hasRef = [out.on, out.in, out.sameShaft, out.meshWith, out.parent].some((v) => ids.has(normId(v)));
    const hasPos = Array.isArray(out.pos) && out.pos.length >= 2;
    const hasConnect = hasRef || hasPos;
    if (!hasConnect && i > 0 && anchorId && normId(out.id) !== anchorId) {
      // ยึดกับฐานด้วยความสัมพันธ์ (จุดเชื่อมต่อ) แทนการปล่อยลอย
      out.on = anchorId;
      out.face = out.face || "top";
      out.at = Array.isArray(out.at) ? out.at : [0, 0, 0];
      grounded++;
    }
    // ถ้าอ้างอิงชิ้นที่ไม่มีจริง ให้ถอยมายึดฐาน
    for (const k of ["on", "in", "sameShaft", "meshWith", "parent"] as const) {
      const ref = normId(out[k]);
      if (ref && !ids.has(ref) && anchorId && ref !== normId(out.id)) {
        notes.push(`อ้างอิง ${k}="${ref}" ไม่พบ จึงยึด ${normId(out.id) || "ชิ้นส่วน"} กับฐานแทน`);
        out[k] = anchorId;
        if (k === "on" || k === "in") out.face = out.face || "top";
      }
    }
    return out;
  });
  if (grounded > 0) notes.push(`ยึดชิ้นส่วนที่ลอย ${grounded} ชิ้นเข้ากับฐานอัตโนมัติ (จุดเชื่อมต่อ)`);

  // 3) ตรวจสัดส่วนภาพรวม: ถ้าชิ้นใดใหญ่/เล็กผิดปกติเทียบกลุ่ม ให้บีบเข้าใกล้ช่วง
  const sizes: number[] = [];
  for (const p of placedParts) {
    const s = Array.isArray(p.size) ? (p.size as unknown[]).map((n) => num(n) ?? 0) : null;
    if (s) sizes.push(Math.max(...s));
    const r = num(p.radius); const h = num(p.height) ?? num(p.length);
    if (r) sizes.push(r * 2);
    if (h) sizes.push(h);
  }
  const median = sizes.length ? [...sizes].sort((a, b) => a - b)[Math.floor(sizes.length / 2)] : 20;
  const maxOk = Math.max(60, median * 10);
  const minOk = Math.max(0.2, median * 0.02);
  const scaledParts = placedParts.map((p) => {
    const out: Json = { ...p };
    const s = Array.isArray(out.size) ? (out.size as unknown[]).map((n) => num(n) ?? 0) : null;
    if (s) {
      const mx = Math.max(...s);
      if (mx > maxOk) { const f = maxOk / mx; out.size = s.map((n) => +(n * f).toFixed(2)); notes.push(`ลดขนาด ${normId(out.id) || "ชิ้นส่วน"} ที่ใหญ่ผิดสัดส่วน`); }
      else if (mx > 0 && mx < minOk) { const f = minOk / mx; out.size = s.map((n) => +(n * f).toFixed(2)); notes.push(`ขยายขนาด ${normId(out.id) || "ชิ้นส่วน"} ที่เล็กผิดสัดส่วน`); }
    }
    return out;
  });

  spec = { ...spec, parts: scaledParts };
  return { spec, notes };
}
