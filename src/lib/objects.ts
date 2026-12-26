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

export type ScaleMode = "uniform" | "stretch";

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
  /** uniform = ล็อกสัดส่วนทุกแกน, stretch = ยืดตามแกนหลักได้ (เช่น ท่อ/เพลา) */
  scaleMode: ScaleMode;
  /** คำพ้อง/คำค้นเพิ่ม (ไทย-อังกฤษ) ช่วยให้จับคู่กับบรีฟได้กว้างขึ้น */
  aliases: string[];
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
    scaleMode: raw.scaleMode === "stretch" ? "stretch" : "uniform", aliases: lines(raw.aliases),
    versions: Array.isArray(raw.versions) ? (raw.versions as ObjectVersion[]) : [],
  };
}

export const blankObject = (patch: Partial<SavedObject> = {}): SavedObject => ({
  id: uid(), key: "", name: "", about: "", must: [], never: [], checks: [], verdicts: {}, shape: null, size: null, photo: "", thumb: "",
  ready: false, use: "match", upright: true, scaleMode: "uniform", aliases: [], versions: [], ...patch,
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
  return all.map((w) => w.toLowerCase()).filter((w) => w.length > 1);
}

// คำพ้องไทย-อังกฤษสำหรับชิ้นส่วนที่พบบ่อย เพื่อให้บรีฟจับคู่คลังได้แม้ใช้คนละคำ
const SYNONYMS: string[][] = [
  ["ปั๊ม", "pump", "ปั้มน้ำ", "ปั๊มหอยโข่ง"],
  ["เฟือง", "เกียร์", "gear", "cog", "ฟันเฟือง"],
  ["มอเตอร์", "motor", "เครื่องยนต์ไฟฟ้า", "electric motor"],
  ["เบรก", "brake", "ดิสก์เบรก", "คาลิปเปอร์", "caliper", "จานเบรก"],
  ["วาล์ว", "valve", "ลิ้น"],
  ["ถัง", "tank", "อ่าง", "reservoir"],
  ["ท่อ", "pipe", "tube", "สายท่อ", "ท่อยาง", "hose"],
  ["เพลา", "shaft", "แกน", "axle"],
  ["ใบพัด", "impeller", "fan", "propeller"],
  ["พัดลม", "fan", "blower"],
  ["ลูกปืน", "bearing"],
  ["โซ่", "chain"],
  ["ล้อ", "wheel"],
  ["สายพาน", "belt"],
  ["น็อต", "bolt", "สกรู", "screw"],
  ["สปริง", "spring"],
  ["กระบอก", "cylinder", "piston", "ลูกสูบ"],
  ["โครง", "frame", "housing", "case", "เสื้อ"],
  ["คัปปลิง", "coupling"],
  ["ข้อต่อ", "joint", "connector"],
  ["เทอร์ไบน์", "turbine"],
  ["พัดลมระบายความร้อน", "radiator", "ฮีตซิงก์", "heatsink"],
];

function aliasKeys(o: SavedObject): string[] {
  const keys = [o.name, o.key, o.about, ...o.aliases].map((s) => s.toLowerCase().trim()).filter(Boolean);
  const words = keys.flatMap(nameWords);
  const extra = new Set<string>();
  for (const k of keys) {
    for (const group of SYNONYMS) if (group.some((w) => k.includes(w))) group.forEach((w) => extra.add(w));
  }
  for (const w of words) {
    for (const group of SYNONYMS) if (group.includes(w)) group.forEach((x) => extra.add(x));
  }
  return [...new Set([...keys, ...words, ...extra])].filter((s) => s.length > 1);
}

/** วัตถุที่ AI ควรรู้จักสำหรับบรีฟนี้: ปักหมุดไว้ หรือชื่อ/คำพ้องไปตรงกับสิ่งที่บรีฟพูดถึง */
export function matchObjects(items: SavedObject[], brief: string): SavedObject[] {
  const text = brief.toLowerCase();
  const textWords = new Set(nameWords(brief));
  const fits = (o: SavedObject) => {
    if (o.use === "always") return true;
    if (o.use === "off" || !o.name.trim()) return false;
    const keys = aliasKeys(o);
    if (keys.some((k) => k.length > 2 && text.includes(k))) return true;
    const words = nameWords([o.name, ...o.aliases].join(" "));
    if (!words.length) return false;
    const hit = words.filter((w) => text.includes(w) || textWords.has(w) || SYNONYMS.some((g) => g.includes(w) && g.some((x) => text.includes(x))));
    return hit.length / words.length >= 0.5;
  };
  return items.filter((o) => (o.ready || rulesOf(o).length > 0) && fits(o)).slice(0, 8);
}

/** รวมคลังตั้งต้นเข้ากับของผู้ใช้ (ไม่ทับของผู้ใช้ที่มี key เดียวกัน) */
export function mergeStarterObjects(items: SavedObject[], starters: SavedObject[]): SavedObject[] {
  const have = new Set(items.map((o) => o.key.toLowerCase()));
  const extra = starters.filter((o) => !have.has(o.key.toLowerCase()));
  return extra.length ? [...items, ...extra] : items;
}

export function objectsForPrompt(items: SavedObject[]): string {
  if (!items.length) return "";
  const rules = (o: SavedObject) => `${o.must.length ? ` MUST: ${o.must.join("; ")}.` : ""}${o.never.length ? ` MUST NOT: ${o.never.join("; ")}.` : ""}`;
  const ready = items.filter((o) => o.ready && o.shape), notes = items.filter((o) => !(o.ready && o.shape));
  const out: string[] = [];
  if (ready.length) {
    out.push(`SAVED OBJECTS. Shapes the client has verified. Place them with {"id":"...","type":"object","object":"KEY","height":n} plus on/at/pos, rot[0,deg,0], repeat, label.
Never rebuild one from primitives, never add parts that alter it, never use it for anything other than what it is.
For uniform objects only height changes size and proportions are locked. For stretch objects you may also set length (or width/depth) to stretch along that axis while keeping the cross-section proportion.
${ready.map((o) => {
  const size = (o.size ?? [0, 0, 0]).map(Math.round).join("x");
  const scale = o.scaleMode === "stretch" ? "stretchable (length can differ from cross-section)" : "uniform (proportions locked)";
  const sub = (o.shape?.parts ?? []).slice(0, 12).map((pt) => {
    const id = String(pt.id ?? "");
    const label = String(pt.label ?? id);
    const pv = Array.isArray(pt.pivot) ? pt.pivot.map((n) => Math.round(Number(n) || 0)).join(",") : "";
    return id ? `${id} "${label}"${pv ? ` (pivot ${pv})` : ""}` : "";
  }).filter(Boolean);
  const subLine = sub.length ? `\n  Sub-parts (target individually in stage actions by id: spin/hide/highlight/explode): ${sub.join("; ")}${(o.shape?.parts.length ?? 0) > 12 ? `; +${(o.shape?.parts.length ?? 0) - 12} more` : ""}` : "";
  return `- KEY ${o.key} = "${o.name}"${o.about ? ` (${o.about})` : ""}, natural size ${size} (w x h x d), ${scale}, front faces +z.${rules(o)}${subLine}`;
}).join("\n")}`);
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
  return {
    ...spec,
    objects: {
      ...kept,
      ...Object.fromEntries(used.map((o) => [o.key, { name: o.name, upright: o.upright, stretch: o.scaleMode === "stretch", scaleMode: o.scaleMode, ...o.shape }])),
    },
  };
}
