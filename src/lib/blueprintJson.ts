import type { RawBlueprint } from "./demos";

type Json = Record<string, unknown>;

const isObject = (v: unknown): v is Json => Boolean(v) && typeof v === "object" && !Array.isArray(v);

/** อ่าน JSON จากคำตอบของโมเดล ถ้าขาดกลางทางเพราะ token หมด จะตัดชิ้นที่ไม่ครบแล้วปิดวงเล็บให้ */
export function salvageJson(raw: string): { json: Json; cut: boolean } | null {
  const text = String(raw ?? "").replace(/<think>[\s\S]*?(<\/think>|$)/gi, "").replace(/```(?:json)?/gi, "");
  const start = text.indexOf("{");
  if (start < 0) return null;
  const body = text.slice(start);
  const attempt = (s: string) => {
    try {
      const v: unknown = JSON.parse(s);
      return isObject(v) ? v : null;
    } catch {
      return null;
    }
  };
  const end = body.lastIndexOf("}");
  const tidy = (s: string) => s.replace(/,\s*([}\]])/g, "$1");
  const whole = attempt(body) ?? (end > 0 ? attempt(body.slice(0, end + 1)) ?? attempt(tidy(body.slice(0, end + 1))) : null);
  if (whole) return { json: whole, cut: false };

  const stack: string[] = [];
  const cuts: { at: number; close: string }[] = [];
  let quoted = false;
  for (let i = 0; i < body.length; i++) {
    const c = body[i];
    if (quoted) {
      if (c === "\\") i++;
      else if (c === '"') quoted = false;
      continue;
    }
    if (c === '"') quoted = true;
    else if (c === "{" || c === "[") stack.push(c === "{" ? "}" : "]");
    else if (c === "}" || c === "]") {
      stack.pop();
      cuts.push({ at: i + 1, close: [...stack].reverse().join("") });
      if (!stack.length) break;
    }
  }
  for (const { at, close } of cuts.reverse().slice(0, 60)) {
    const v = attempt(tidy(body.slice(0, at) + close));
    if (v) return { json: v, cut: true };
  }
  return null;
}

const GROUPS = ["parts", "tubes", "flows", "strokes", "extraLabels"] as const;
const rows = (v: unknown): Json[] => (Array.isArray(v) ? v.filter(isObject) : []);
const nameOf = (q: Json) => String(q.id ?? q.name ?? q.title ?? "");

/** รวมรายการแก้จากรอบตรวจงานเข้ากับแบบเดิม */
export function applyPatch(spec: RawBlueprint, patch: Json): RawBlueprint {
  const next = structuredClone(spec) as RawBlueprint;
  const gone = new Set((Array.isArray(patch.remove) ? patch.remove : []).map(String));
  const add = isObject(patch.add) ? patch.add : {};
  for (const g of GROUPS) next[g] = rows(next[g]).filter((q) => !gone.has(nameOf(q)));
  const merge = (change: Json) => {
    const id = nameOf(change);
    for (const g of GROUPS) {
      const hit = rows(next[g]).find((q) => id && nameOf(q) === id);
      if (!hit) continue;
      for (const [k, v] of Object.entries(change)) {
        if (v === null) delete hit[k];
        else hit[k] = v;
      }
      return true;
    }
    return false;
  };
  rows(patch.update).forEach(merge);
  for (const g of GROUPS) for (const q of rows(add[g])) if (!merge(q)) (next[g] as Json[]).push(q);
  if (typeof patch.title === "string" && patch.title.trim() && !/^only if/i.test(patch.title)) next.title = patch.title;
  if (rows(patch.stages).length) next.stages = rows(patch.stages);
  return next;
}

/** ย่อแบบให้สั้นก่อนส่งกลับไปให้โมเดลอ่าน */
export function compactBlueprint(spec: RawBlueprint, maxChars = 9000): string {
  const slim = (v: unknown): unknown => {
    if (typeof v === "number") return Math.round(v * 10) / 10;
    if (Array.isArray(v)) return v.map(slim);
    if (isObject(v)) return Object.fromEntries(Object.entries(v).filter(([, q]) => q !== null && q !== "" && q !== undefined).map(([k, q]) => [k, slim(q)]));
    return v;
  };
  const pick = (drop: string[], limit: number) => {
    const out: Json = { title: spec.title };
    for (const g of GROUPS) {
      const list = rows(spec[g]).slice(0, limit).map((q) => Object.fromEntries(Object.entries(q).filter(([k]) => !drop.includes(k))));
      if (list.length) out[g] = list;
    }
    out.stages = rows(spec.stages).map((s) => ({ name: s.name, focus: s.focus }));
    return JSON.stringify(slim(out));
  };
  const full = pick([], 80);
  if (full.length <= maxChars) return full;
  const lean = pick(["sub", "color", "colorStart", "colorEnd", "name"], 40);
  return lean.length <= maxChars ? lean : pick(["sub", "label", "color", "colorStart", "colorEnd", "name", "opacity"], 18).slice(0, maxChars);
}
