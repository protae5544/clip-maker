import { describeForReview, prepareBlueprint } from "../engine/blueprint.js";
import { applyPatch, compactBlueprint } from "./blueprintJson";
import type { RawBlueprint } from "./demos";
import { callJson, canSee, StudioError, TruncatedReplyError, type Credentials } from "./groq";
import { freeKey, judgeRule, rulesOf, score, stamp, type ObjectShape, type SavedObject } from "./objects";
import { inspectPrompt, rulesPrompt, sculptPrompt, type CraftPlan } from "./prompts";
import { readChecks, runChecks } from "./shapeChecks";

type Json = Record<string, unknown>;

interface Sculpt extends Credentials {
  object: SavedObject;
  library: SavedObject[];
  model: string;
  effort: CraftPlan["effort"];
  rounds: number;
  signal: AbortSignal;
  /** ภาพชิ้นงานล่าสุดจากหลายมุม วางคู่กับรูปอ้างอิง */
  look: () => Promise<string>;
  /** บันทึกผลของรอบนี้และรอให้ขึ้นจอ */
  keep: (patch: Partial<SavedObject>) => Promise<void>;
  onNote: (text: string) => void;
}

const list = (v: unknown): Json[] => (Array.isArray(v) ? v.filter((q) => q && typeof q === "object") : []);
const shapeOf = (v: Json, old?: ObjectShape | null): ObjectShape => ({
  parts: list(v.parts), ...(list(v.tubes).length ? { tubes: list(v.tubes) } : {}), ...(list(v.strokes).length ? { strokes: list(v.strokes) } : {}), ...(old?.objects ? { objects: old.objects } : {}),
});

function brief(o: SavedObject): string {
  let n = 0;
  return `OBJECT: ${o.name}${o.about ? ` — ${o.about}` : ""}\nRULES\n${[...o.must.map((r) => `${++n}. MUST: ${r}`), ...o.never.map((r) => `${++n}. MUST NOT: ${r}`)].join("\n") || "(none written yet: use common knowledge of the real thing)"}`;
}

/** ปั้น → วัด → เทียบกติกา → แก้ วนจนผ่านทุกข้อหรือครบรอบ */
export async function sculptObject(s: Sculpt): Promise<{ done: boolean; failing: string[] }> {
  let o = s.object;
  const rules = rulesOf(o);
  const sees = canSee(s.model);
  const base = { apiKey: s.apiKey, endpoint: s.endpoint, model: s.model, effort: s.effort, signal: s.signal, temperature: 0.3 };
  const measure = () => runChecks(prepareBlueprint(o.shape), o.checks);
  const save = async (patch: Partial<SavedObject>, note: string) => {
    o = { ...o, ...patch };
    const { passed, total } = score(o, measure());
    const versions = patch.shape ? [{ id: `v${Date.now()}`, shape: patch.shape, note, at: stamp(), passed, total }, ...o.versions].slice(0, 10) : o.versions;
    o = { ...o, versions };
    await s.keep({ ...patch, versions });
  };
  if (o.photo && !sees) s.onNote(`${s.model.split("/").pop()} อ่านรูปไม่ได้ รอบนี้ใช้เฉพาะกติกาที่เขียนไว้`);

  if (!o.shape) {
    s.onNote("กำลังปั้นรูปทรงแรก");
    const made = await callJson({ ...base, system: sculptPrompt(Boolean(o.photo) && sees), user: brief(o), images: o.photo && sees ? [o.photo] : [], maxTokens: 3400, onNote: (n) => n && s.onNote(n) });
    const shape = shapeOf(made);
    if (!shape.parts.length && !shape.tubes?.length) throw new StudioError("AI ยังไม่ได้ส่งรูปทรงกลับมา เพิ่มคำอธิบายหรือกติกา \"ต้องเป็น\" อีกสัก 2–3 ข้อแล้วลองใหม่");
    await save({ shape, key: o.key || freeKey(String(made.key ?? ""), o.name, s.library, o.id), checks: readChecks(made.checks, rules), verdicts: {}, ready: false }, "รูปทรงแรกจาก AI");
  }

  for (let round = 1; round <= s.rounds; round++) {
    s.onNote(`รอบที่ ${round} จาก ${s.rounds}: เทียบรูปทรงกับกติกา`);
    const picture = sees ? await s.look() : "";
    const failed = measure().filter((r) => !r.ok);
    const said = rules.map((r, i) => (o.verdicts[r] && !o.verdicts[r].ok ? `${i + 1}. ${o.verdicts[r].why}` : "")).filter(Boolean);
    let answer: Record<string, unknown>;
    try {
      answer = await callJson({
        ...base, system: inspectPrompt(Boolean(picture), Boolean(o.photo)), images: picture ? [picture] : [], maxTokens: 2700, onNote: (n) => n && s.onNote(n),
        user: `${brief(o)}\n\n${describeForReview(prepareBlueprint(o.shape))}\n\nFAILED CHECKS\n${failed.map((r) => `- rule ${rules.indexOf(r.check.rule) + 1}: ${JSON.stringify({ ...r.check, rule: undefined })} measured: ${r.measured}`).join("\n") || "- none"}${said.length ? `\n\nSTILL WRONG LAST TIME\n${said.join("\n")}` : ""}\n\nCURRENT JSON\n${compactBlueprint(o.shape as unknown as RawBlueprint)}`,
      });
    } catch (err) {
      if (err instanceof TruncatedReplyError) {
        s.onNote(`รอบที่ ${round}: คำตอบถูกตัดกลางทาง ไม่นำไปใช้ ข้ามไปรอบถัดไป`);
        continue;
      }
      throw err;
    }
    const checks = readChecks(answer.checks, rules);
    const verdicts = Object.fromEntries(list(answer.verdict).filter((v) => rules[Number(v.rule) - 1]).map((v) => [rules[Number(v.rule) - 1], { ok: v.ok === true, why: String(v.why ?? "").slice(0, 120) }]));
    o = { ...o, verdicts, checks: checks.length ? checks : o.checks };
    const results = measure();
    const wrong = rules.filter((r) => judgeRule(o, r, results).state === "fail");
    const patch = (answer.patch && typeof answer.patch === "object" ? answer.patch : {}) as Json;
    const changes = list(patch.update).length + (Array.isArray(patch.remove) ? patch.remove.length : 0) + Object.values((patch.add ?? {}) as Json).reduce<number>((n, v) => n + list(v).length, 0);
    if ((rules.length > 0 && !wrong.length) || !changes) {
      await save({ verdicts: o.verdicts, checks: o.checks }, "");
      return { done: !wrong.length, failing: wrong };
    }
    s.onNote(`รอบที่ ${round} จาก ${s.rounds}: แก้ ${changes} จุด`);
    const shape = shapeOf(applyPatch(o.shape as unknown as RawBlueprint, patch), o.shape);
    // ข้อที่เคยตกต้องตรวจซ้ำหลังแก้ ห้ามถือว่าผ่านเอง
    const pending = Object.fromEntries(Object.entries(o.verdicts).filter(([, v]) => v.ok));
    await save({ shape, checks: o.checks, verdicts: pending, ready: false }, `แก้รอบที่ ${round}: ${wrong.slice(0, 2).join(", ") || "เก็บรายละเอียด"}`);
  }
  const last = measure();
  const failing = rules.filter((r) => judgeRule(o, r, last).state !== "pass");
  return { done: !failing.length, failing };
}

/** ร่างกติกาตั้งต้นให้ผู้ใช้แก้ต่อ */
export async function draftRules(s: Pick<Sculpt, "apiKey" | "endpoint" | "object" | "model" | "effort" | "signal" | "onNote">): Promise<Pick<SavedObject, "about" | "must" | "never">> {
  const o = s.object, look = Boolean(o.photo) && canSee(s.model);
  const got = await callJson({
    apiKey: s.apiKey, endpoint: s.endpoint, model: s.model, effort: s.effort, signal: s.signal, temperature: 0.4, maxTokens: 900, onNote: s.onNote,
    system: rulesPrompt(look), user: `OBJECT: ${o.name}${o.about ? ` — ${o.about}` : ""}`, images: look ? [o.photo] : [],
  });
  const lines = (v: unknown, old: string[]) => [...new Set([...old, ...(Array.isArray(v) ? v.map((q) => String(q).trim()).filter(Boolean) : [])])].slice(0, 9);
  const must = lines(got.must, o.must), never = lines(got.never, o.never).filter((r) => !must.includes(r));
  if (!must.length && !never.length) throw new StudioError("AI ร่างกติกาไม่สำเร็จ ลองอธิบายช่อง \"คืออะไร ใช้ตรงไหน\" เพิ่มอีกนิด");
  return { about: o.about || String(got.about ?? ""), must, never };
}
