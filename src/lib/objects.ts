import type { RawBlueprint } from "./demos";
import type { CheckResult, ShapeCheck } from "./shapeChecks";

type Json = Record<string, unknown>;

export interface ObjectShape {
  parts: Json[];
  tubes?: Json[];
  strokes?: Json[];
  objects?: Json;
}

export interface ObjectVersion {
  id: string;
  shape: ObjectShape;
  note: string;
  at: string;
  passed: number;
  total: number;
}

export interface SavedObject {
  id: string;
  key: string;
  name: string;
  about: string;
  must: string[];
  never: string[];
  checks: ShapeCheck[];
  verdicts: Record<string, { ok: boolean; why: string }>;
  shape: ObjectShape | null;
  size: [number, number, number] | null;
  photo: string;
  thumb: string;
  ready: boolean;
  use: "match" | "always" | "off";
  upright: boolean;
  versions: ObjectVersion[];
}

const STORAGE_KEY = "groq_3d_object_library_v1";
const uid = () => `ob_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const stamp = () => new Date().toLocaleString("th-TH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" });
const isObject = (v: unknown): v is Json => Boolean(v) && typeof v === "object" && !Array.isArray(v);
const lines = (v: unknown) => (Array.isArray(v) ? v.map((q) => String(q).trim()).filter(Boolean) : []);

export function reviveObject(raw: unknown): SavedObject | null {
  if (!isObject(raw)) return null;
  const shape = isObject(raw.shape) && Array.isArray(raw.shape.parts) ? (raw.shape as unknown as ObjectShape) : null;
  if (!shape && !raw.name) return null;
  return {
    id: String(raw.id || uid()), key: String(raw.key || ""), name: String(raw.name || "วัตถุไม่มีชื่อ"), about: String(raw.about || ""),
    must: lines(raw.must), never: lines(raw.never), checks: Array.isArray(raw.checks) ? (raw.checks as ShapeCheck[]) : [],
    verdicts: isObject(raw.verdicts) ? (raw.verdicts as SavedObject["verdicts"]) : {}, shape,
    size: Array.isArray(raw.size) ? (raw.size as [number, number, number]) : null, photo: String(raw.photo || ""), thumb: String(raw.thumb || ""),
    ready: Boolean(raw.ready && shape), use: raw.use === "always" || raw.use === "off" ? raw.use : "match", upright: raw.upright !== false,
    versions: Array.isArray(raw.versions) ? (raw.versions as ObjectVersion[]) : [],
  };
}

export const blankObject = (patch: Partial<SavedObject> = {}): SavedObject => ({
  id: uid(), key: "", name: "", about: "", must: [], never: [], checks: [], verdicts: {}, shape: null, size: null, photo: "", thumb: "",
  ready: false, use: "match", upright: true, versions: [], ...patch,
});

export function loadObjects(): SavedObject[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(data) ? data.map(reviveObject).filter((q) => q !== null) : [];
  } catch {
    return [];
  }
}

/** คืนค่า false เมื่อพื้นที่เก็บของเบราว์เซอร์เต็มหรือถูกปิดไว้ */
export function storeObjects(items: SavedObject[]): boolean {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return true;
  } catch {
    return false;
  }
}

export function freeKey(wish: string, name: string, items: SavedObject[], self: string): string {
  const base = (wish || name).toLowerCase().replace(/[^a-z0-9]+/g, "_").replace(/^_+|_+$/g, "").slice(0, 28) || "object";
  const taken = new Set(items.filter((q) => q.id !== self).map((q) => q.key));
  let key = base;
  for (let n = 2; taken.has(key); n++) key = `${base}_${n}`;
  return key;
}

export const rulesOf = (o: Pick<SavedObject, "must" | "never">) => [...o.must, ...o.never];

export type RuleState = "pass" | "fail" | "open";

/** ผลของกติกาหนึ่งข้อ: ผลวัดจริงมีน้ำหนักกว่าความเห็นของ AI เสมอ */
export function judgeRule(o: SavedObject, rule: string, results: CheckResult[]): { state: RuleState; detail: string } {
  const mine = results.filter((r) => r.check.rule === rule), bad = mine.filter((r) => !r.ok), said = o.verdicts[rule];
  if (bad.length) return { state: "fail", detail: bad.map((r) => r.measured).join(", ") };
  if (said && !said.ok) return { state: "fail", detail: said.why };
  if (mine.length) return { state: "pass", detail: mine.map((r) => r.measured).join(", ") };
  return said ? { state: "pass", detail: said.why } : { state: "open", detail: "ยังไม่ได้ตรวจ" };
}

export const score = (o: SavedObject, results: CheckResult[]) => {
  const rules = rulesOf(o);
  return { passed: rules.filter((r) => judgeRule(o, r, results).state === "pass").length, total: rules.length };
};

function nameWords(text: string): string[] {
  const Segmenter = (Intl as unknown as { Segmenter?: new (l: string, o: object) => { segment(s: string): Iterable<{ segment: string; isWordLike?: boolean }> } }).Segmenter;
  const all = Segmenter ? [...new Segmenter("th", { granularity: "word" }).segment(text)].filter((s) => s.isWordLike).map((s) => s.segment) : text.split(/\s+/);
  return all.map((w) => w.toLowerCase()).filter((w) => w.length > 2);
}

/** วัตถุที่ AI ควรรู้จักสำหรับบรีฟนี้: ปักหมุดไว้ หรือชื่อไปตรงกับสิ่งที่บรีฟพูดถึง */
export function matchObjects(items: SavedObject[], brief: string): SavedObject[] {
  const text = brief.toLowerCase();
  const fits = (o: SavedObject) => {
    if (o.use === "always") return true;
    if (o.use === "off" || !o.name.trim()) return false;
    if (text.includes(o.name.trim().toLowerCase())) return true;
    const words = nameWords(o.name);
    return words.length > 0 && words.filter((w) => text.includes(w)).length / words.length >= 0.6;
  };
  return items.filter((o) => (o.ready || rulesOf(o).length > 0) && fits(o)).slice(0, 6);
}

export function objectsForPrompt(items: SavedObject[]): string {
  if (!items.length) return "";
  const rules = (o: SavedObject) => `${o.must.length ? ` MUST: ${o.must.join("; ")}.` : ""}${o.never.length ? ` MUST NOT: ${o.never.join("; ")}.` : ""}`;
  const ready = items.filter((o) => o.ready && o.shape), notes = items.filter((o) => !(o.ready && o.shape));
  const out: string[] = [];
  if (ready.length) {
    out.push(`SAVED OBJECTS. Shapes the client has verified. Place them with {"id":"...","type":"object","object":"KEY","height":n} plus on/at/pos, rot[0,deg,0], repeat, label.
Never rebuild one from primitives, never add parts that alter it, never use it for anything other than what it is. Only height changes its size; proportions, colours and upright stance are locked.
${ready.map((o) => `- KEY ${o.key} = "${o.name}"${o.about ? ` (${o.about})` : ""}, natural size ${(o.size ?? [0, 0, 0]).map(Math.round).join("x")} (w x h x d), front faces +z.${rules(o)}`).join("\n")}`);
  }
  if (notes.length) out.push(`SHAPE RULES. These things have no saved shape yet; if you draw them, obey the rules exactly.\n${notes.map((o) => `- "${o.name}"${o.about ? ` (${o.about})` : ""}.${rules(o)}`).join("\n")}`);
  return out.join("\n\n");
}

const refs = (spec: RawBlueprint) =>
  (Array.isArray(spec.parts) ? spec.parts : []).filter((p): p is Json => isObject(p) && /^(object|saved|savedobject|asset)$/i.test(String(p.type).replace(/[^a-z]/gi, "")));

export const usedObjects = (spec: RawBlueprint, items: SavedObject[]) => {
  const keys = new Set(refs(spec).map((p) => String(p.object ?? p.ref ?? p.key ?? "").trim().toLowerCase()));
  return items.filter((o) => keys.has(o.key.toLowerCase()) || keys.has(o.name.trim().toLowerCase()));
};

// โมเดลบางครั้งเรียกวัตถุด้วยชื่อที่แปลเอง จึงจับคู่กับรหัสจริงให้ก่อน
function repoint(spec: RawBlueprint, items: SavedObject[], offered: SavedObject[]): RawBlueprint {
  const ready = items.filter((o) => o.ready && o.shape), only = offered.filter((o) => o.ready && o.shape);
  const known = new Set(ready.flatMap((o) => [o.key, o.name.trim()]).map((k) => k.toLowerCase()));
  const mine = isObject(spec.objects) ? spec.objects : {}, targets = new Set(refs(spec));
  const parts = (Array.isArray(spec.parts) ? spec.parts : []).map((p: Json) => {
    const want = String(p?.object ?? p?.ref ?? p?.key ?? "").trim().toLowerCase();
    if (!targets.has(p) || known.has(want) || want in mine) return p;
    const tokens = want.split(/[^a-z0-9]+/).filter((t) => t.length > 2);
    const near = ready.find((o) => tokens.some((t) => o.key.includes(t))) ?? (only.length === 1 ? only[0] : null);
    return near ? { ...p, type: "object", object: near.key } : p;
  });
  return { ...spec, parts };
}

/** แนบรูปทรงของวัตถุที่ถูกใช้ไปกับแบบ แบบที่บันทึกหรือส่งออกจึงสมบูรณ์ในตัวเอง */
export function embedObjects(raw: RawBlueprint, items: SavedObject[], offered: SavedObject[] = []): RawBlueprint {
  const spec = repoint(raw, items, offered);
  const used = usedObjects(spec, items).filter((o) => o.shape);
  if (!used.length) return spec;
  const kept = isObject(spec.objects) ? spec.objects : {};
  return { ...spec, objects: { ...kept, ...Object.fromEntries(used.map((o) => [o.key, { name: o.name, upright: o.upright, ...o.shape }])) } };
}
