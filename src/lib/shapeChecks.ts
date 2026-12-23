import type { Prepared, PreparedPart } from "../engine/engine.js";

const KINDS = ["ratio", "relative", "count", "value", "above", "below", "inside", "touch", "centred", "symmetric"] as const;
type Kind = (typeof KINDS)[number];

/** เกณฑ์ที่วัดได้จากรูปทรงจริง ผูกกับข้อความกติกาที่ผู้ใช้เขียน */
export interface ShapeCheck {
  rule: string;
  kind: Kind;
  part?: string;
  vs?: string;
  of?: string;
  type?: string;
  id?: string;
  key?: string;
  axis?: string;
  min?: number;
  max?: number;
}

export interface CheckResult {
  check: ShapeCheck;
  ok: boolean;
  measured: string;
}

type Box = PreparedPart["box"];
type Axis = "x" | "y" | "z";

const DIM: Record<string, Axis> = { w: "x", h: "y", d: "z" };
const KEY_NAME: Record<string, string> = { blades: "จำนวนใบ", teeth: "จำนวนฟัน", count: "จำนวนครีบ", turns: "จำนวนรอบขด" };
const DIM_NAME: Record<string, string> = { w: "กว้าง", h: "สูง", d: "ลึก" };
const span = (b: Box, a: Axis) => Math.max(0.01, b.max[a] - b.min[a]);
const mid = (b: Box, a: Axis) => (b.max[a] + b.min[a]) / 2;
const show = (n: number) => String(Math.round(n * 100) / 100);

export function readChecks(raw: unknown, rules: string[]): ShapeCheck[] {
  if (!Array.isArray(raw)) return [];
  return raw
    .filter((q) => q && KINDS.includes(q.kind) && rules[Number(q.rule) - 1])
    .slice(0, 30)
    .map((q) => ({ ...q, rule: rules[Number(q.rule) - 1], min: Number.isFinite(q.min) ? q.min : undefined, max: Number.isFinite(q.max) ? q.max : undefined }));
}

export function runChecks(prepared: Prepared, checks: ShapeCheck[]): CheckResult[] {
  const { parts, box } = prepared;
  const find = (id?: string): Box | null => {
    if (!id || id === "all") return box;
    return (parts.find((p) => p.id === id) ?? parts.find((p) => p.id.startsWith(id)))?.box ?? null;
  };
  const size = Math.max(span(box, "x"), span(box, "y"), span(box, "z"));
  const within = (v: number, c: ShapeCheck) => (c.min === undefined || v >= c.min - 0.005) && (c.max === undefined || v <= c.max + 0.005);
  const range = (c: ShapeCheck) =>
    c.min !== undefined && c.max !== undefined ? (c.min === c.max ? `ต้องเป็น ${show(c.min)}` : `เกณฑ์ ${show(c.min)}–${show(c.max)}`)
      : c.min !== undefined ? `อย่างน้อย ${show(c.min)}` : c.max !== undefined ? `ไม่เกิน ${show(c.max)}` : "ไม่ได้กำหนดเกณฑ์";
  const gap = (a: Box, b: Box) => Math.max(...(["x", "y", "z"] as Axis[]).map((k) => Math.max(a.min[k] - b.max[k], b.min[k] - a.max[k])));

  const judge = (c: ShapeCheck): Omit<CheckResult, "check"> => {
    if (c.kind === "count") {
      const want = String(c.type ?? "").toLowerCase();
      const n = parts.filter((p) => (want ? p.type.toLowerCase() === want : c.id ? p.id.startsWith(c.id) : false)).reduce((s, p) => s + p.instances.length, 0);
      return { ok: within(n, c), measured: `มี ${c.type ?? c.id} ${n} ชิ้น (${range(c)})` };
    }
    const a = find(c.part);
    if (!a) return { ok: false, measured: `ไม่พบชิ้น ${c.part}` };
    if (c.kind === "ratio") {
      const [p, q] = String(c.of ?? "h/w").split("/");
      if (!DIM[p] || !DIM[q]) return { ok: true, measured: "วัดไม่ได้" };
      const v = span(a, DIM[p]) / span(a, DIM[q]);
      return { ok: within(v, c), measured: `${DIM_NAME[p]}ต่อ${DIM_NAME[q]} ${show(v)} (${range(c)})` };
    }
    if (c.kind === "value") {
      const p = parts.find((q) => q.id === c.part) ?? parts.find((q) => q.id.startsWith(String(c.part)));
      const v = Number(p?.[String(c.key)]);
      if (!Number.isFinite(v)) return { ok: false, measured: `${c.part} ไม่มี${KEY_NAME[String(c.key)] ?? c.key}` };
      return { ok: within(v, c), measured: `${KEY_NAME[String(c.key)] ?? c.key}ของ ${c.part} คือ ${show(v)} (${range(c)})` };
    }
    if (c.kind === "symmetric") {
      const k: Axis = c.axis === "z" ? "z" : "x", o = mid(box, k), other: Axis = k === "x" ? "z" : "x";
      const lone = parts.filter((p) => !parts.some((q) =>
        Math.abs(2 * o - mid(p.box, k) - mid(q.box, k)) < size * 0.04 && Math.abs(mid(p.box, "y") - mid(q.box, "y")) < size * 0.04 && Math.abs(mid(p.box, other) - mid(q.box, other)) < size * 0.04 &&
        Math.abs(span(p.box, "y") - span(q.box, "y")) < size * 0.08 && Math.abs(span(p.box, k) - span(q.box, k)) < size * 0.08));
      return { ok: !lone.length, measured: lone.length ? `ไม่สมมาตรที่ ${lone.slice(0, 3).map((p) => p.id).join(", ")}` : "สมมาตร" };
    }
    const b = find(c.vs);
    if (!b) return { ok: false, measured: `ไม่พบชิ้น ${c.vs}` };
    switch (c.kind) {
      case "relative": {
        const k = DIM[String(c.of ?? "h")] ?? "y", v = span(a, k) / span(b, k);
        return { ok: within(v, c), measured: `${DIM_NAME[String(c.of ?? "h")] ?? "ขนาด"}ของ ${c.part} เป็น ${show(v)} เท่าของ ${c.vs} (${range(c)})` };
      }
      case "above":
        return { ok: mid(a, "y") > b.max.y - size * 0.03, measured: `${c.part} ${mid(a, "y") > b.max.y - size * 0.03 ? "อยู่เหนือ" : "ไม่อยู่เหนือ"} ${c.vs}` };
      case "below":
        return { ok: mid(a, "y") < b.min.y + size * 0.03, measured: `${c.part} ${mid(a, "y") < b.min.y + size * 0.03 ? "อยู่ใต้" : "ไม่อยู่ใต้"} ${c.vs}` };
      case "inside": {
        const t = size * 0.02, ok = (["x", "y", "z"] as Axis[]).every((k) => a.min[k] >= b.min[k] - t && a.max[k] <= b.max[k] + t);
        return { ok, measured: `${c.part} ${ok ? "อยู่ใน" : "ล้นออกนอก"} ${c.vs}` };
      }
      case "centred": {
        const k: Axis = c.axis === "y" || c.axis === "z" ? c.axis : "x", off = Math.abs(mid(a, k) - mid(b, k)), ok = off < size * 0.035;
        return { ok, measured: ok ? `${c.part} ตรงแนวกับ ${c.vs}` : `${c.part} เยื้องจาก ${c.vs} ${show(off)} หน่วย` };
      }
      default: {
        const g = gap(a, b), ok = g < Math.max(0.6, size * 0.012);
        return { ok, measured: ok ? `${c.part} แตะกับ ${c.vs}` : `${c.part} ห่างจาก ${c.vs} ${show(g)} หน่วย` };
      }
    }
  };
  return checks.map((check) => ({ check, ...judge(check) }));
}
