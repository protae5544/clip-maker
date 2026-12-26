import { TYPE_ALIASES } from "../engine/blueprint.js";
import { materialName, PART_DEFAULTS } from "../engine/parts.js";
import type { RawBlueprint } from "./demos";

type Json = Record<string, unknown>;
const isObject = (v: unknown): v is Json => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const rows = (v: unknown): Json[] => (Array.isArray(v) ? v.filter(isObject) : []);

const GROUPS = ["parts", "tubes", "flows", "strokes", "extraLabels"] as const;

// engine แปลงชื่อชนิดให้ตัวพิมพ์เล็กและตัดอักขระพิเศษก่อนเทียบ
const norm = (v: unknown) => String(v ?? "").replace(/[^a-z0-9]/gi, "").toLowerCase();
const TYPES = new Set(Object.keys(PART_DEFAULTS).map((k) => k.toLowerCase()));

function partTypeOk(type: unknown): boolean {
  const key = norm(type);
  return TYPES.has(key) || Boolean(TYPE_ALIASES[key]);
}

function materialOk(material: unknown): boolean {
  if (material === undefined || material === null || material === "") return true;
  return materialName(material, "") !== "";
}

const isTriple = (v: unknown) => Array.isArray(v) && v.length === 3 && v.every((n) => Number.isFinite(n));
// ต้องรับทุกรูปแบบที่ readPoints ใน engine/blueprint.js แปลงได้ ไม่งั้นโมเดลซ่อมไม่ถูกแล้วรอบกูไม่จบ
const isPoint = (v: unknown) =>
  isTriple(v) ||
  (typeof v === "string" && v.trim().length > 0) ||
  (Array.isArray(v) && typeof v[0] === "string" && v.length >= 2 && v.length <= 4 && v.slice(1).every((n) => Number.isFinite(n))) ||
  (isObject(v) && typeof v.at === "string" && (v.off === undefined || isTriple(v.off)));
const POINT_FORMS = '[x,y,z], "id", "id.face", ["id.face",dx,dy,dz] or {"at":"id","off":[x,y,z]}';

/**
 * ด่านตรวจผลลัพธ์จาก AI ก่อนส่งเข้า prepareBlueprint
 * คืนรายการ error เป็นข้อความที่ส่งกลับให้โมเดลซ่อมได้โดยตรง
 * ว่าง = ผ่าน
 */
export function specErrors(spec: RawBlueprint): string[] {
  const errors: string[] = [];
  if (!isObject(spec)) return ["response is not a JSON object"];

  for (const g of GROUPS) {
    const v = spec[g];
    if (v !== undefined && !Array.isArray(v)) errors.push(`${g} must be an array`);
  }
  if (spec.stages !== undefined && !Array.isArray(spec.stages)) errors.push("stages must be an array");
  if (spec.objects !== undefined && !isObject(spec.objects)) errors.push("objects must be an object keyed by name");

  const ids = new Set<string>();
  rows(spec.parts).forEach((p, i) => {
    const at = `parts[${i}]`;
    const id = String(p.id ?? "").trim();
    if (!id) errors.push(`${at} has no id`);
    else if (ids.has(id)) errors.push(`${at} duplicates id "${id}"`);
    else ids.add(id);
    if (!partTypeOk(p.type)) errors.push(`${at} (${id || "no id"}) has unknown type "${String(p.type)}" — use a type from the PART LIBRARY or a known alias`);
    if (!materialOk(p.material)) errors.push(`${at} (${id || "no id"}) has unknown material "${String(p.material)}"`);
    if (norm(p.type) === "meshpart" || norm(p.type) === "mesh" || norm(p.type) === "obj") {
      const mesh = isObject(p.mesh) ? p.mesh : {};
      const pos = Array.isArray(mesh.positions) ? mesh.positions : [];
      if (pos.length < 9 || pos.length % 3 !== 0 || !pos.every((n) => Number.isFinite(Number(n)))) {
        errors.push(`${at} (${id || "no id"}) is meshPart but mesh.positions must be a flat [x,y,z,...] array with at least 9 finite numbers`);
      }
      if (mesh.normals !== undefined && (!Array.isArray(mesh.normals) || mesh.normals.length !== pos.length)) {
        errors.push(`${at} (${id || "no id"}) mesh.normals length must equal mesh.positions length`);
      }
      if (p.pivot !== undefined && !isTriple(p.pivot)) errors.push(`${at} (${id || "no id"}) pivot must be [x,y,z]`);
    }
    if (p.spinAxis !== undefined && !["x", "y", "z"].includes(String(p.spinAxis).toLowerCase())) {
      errors.push(`${at} (${id || "no id"}) spinAxis must be "x"|"y"|"z"`);
    }
    if (p.type === "object" || /^(saved|savedobject|asset)$/i.test(String(p.type ?? ""))) {
      const key = String(p.object ?? p.ref ?? p.key ?? "").trim();
      const stock = isObject(spec.objects) ? spec.objects : {};
      const known = Object.keys(stock).some((k) => k.toLowerCase() === key.toLowerCase()) || Object.values(stock).some((d) => isObject(d) && String((d as Json).name ?? "").toLowerCase() === key.toLowerCase());
      if (!key) errors.push(`${at} (${id || "no id"}) is type "object" but has no object key`);
      else if (!known) errors.push(`${at} (${id || "no id"}) references object "${key}" which is not in objects{}`);
    }
  });

  rows(spec.tubes).forEach((t, i) => {
    const at = `tubes[${i}] (${String(t.id ?? "no id")})`;
    if (!Array.isArray(t.points) || t.points.length < 2) errors.push(`${at} needs points with at least 2 entries`);
    else if (!t.points.every(isPoint)) errors.push(`${at} has a point that is neither ${POINT_FORMS}`);
    if (!materialOk(t.material)) errors.push(`${at} has unknown material "${String(t.material)}"`);
  });

  rows(spec.flows).forEach((f, i) => {
    const at = `flows[${i}] (${String(f.name ?? f.along ?? "no name")})`;
    if (f.along !== undefined && typeof f.along !== "string") errors.push(`${at} along must be a tube id string`);
    if (f.points !== undefined && (!Array.isArray(f.points) || !f.points.every(isPoint))) errors.push(`${at} has bad points — use ${POINT_FORMS}`);
    if (f.style !== undefined && f.style !== "droplet" && f.style !== "arrow") errors.push(`${at} style must be "droplet" or "arrow"`);
  });

  rows(spec.strokes).forEach((s, i) => {
    if (!Array.isArray(s.points) || s.points.length < 2 || !s.points.every(isPoint)) errors.push(`strokes[${i}] needs points with at least 2 entries`);
  });

  const ACTION_KINDS = new Set(["spin", "hide", "show", "highlight", "unhighlight", "explode", "opacity", "focus"]);
  rows(spec.stages).forEach((s, i) => {
    if (typeof s.name !== "string" || !s.name.trim()) errors.push(`stages[${i}] needs a name`);
    if (s.focus !== undefined && (!Array.isArray(s.focus) || s.focus.some((f) => typeof f !== "string"))) errors.push(`stages[${i}] focus must be an array of part id strings`);
    if (s.actions !== undefined) {
      if (!Array.isArray(s.actions)) errors.push(`stages[${i}] actions must be an array`);
      else s.actions.forEach((a, j) => {
        const at = `stages[${i}].actions[${j}]`;
        if (!ACTION_KINDS.has(String(a.action))) errors.push(`${at} action must be one of spin/hide/show/highlight/unhighlight/explode/opacity/focus`);
        if (!ids.has(String(a.part))) errors.push(`${at} part "${String(a.part)}" is not a part id in this blueprint`);
        if (a.axis !== undefined && !["x", "y", "z"].includes(String(a.axis).toLowerCase())) errors.push(`${at} axis must be "x"|"y"|"z"`);
      });
    }
  });

  if (isObject(spec.objects)) {
    for (const [key, def] of Object.entries(spec.objects)) {
      if (!isObject(def) || !Array.isArray(def.parts)) errors.push(`objects["${key}"] must contain a parts array`);
    }
  }

  return errors;
}

/** ข้อความส่งกลับให้โมเดลใช้ซ่อมแบบ */
export function repairInstruction(errors: string[]): string {
  return `FIX THESE STRUCTURAL ERRORS in the blueprint, nothing else. Keep everything that is already valid.\n${errors.map((e) => `- ${e}`).join("\n")}`;
}
