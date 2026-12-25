import type { DrawMode } from "../engine/engine.js";
import { describeForReview, prepareBlueprint } from "../engine/blueprint.js";
import { applyPatch, compactBlueprint, salvageJson } from "./blueprintJson";
import { repairInstruction, specErrors } from "./specCheck";
import type { RawBlueprint } from "./demos";
import { CRAFT, drafterPrompt, plannerPrompt, reviewerPrompt, type CraftLevel, type CraftPlan } from "./prompts";

export const GROQ_ENDPOINT = "https://api.groq.com/openai/v1/chat/completions";

export type StepId = "plan" | "draw" | "review";
export type StepStatus = "idle" | "running" | "done" | "cached" | "skipped" | "failed";
export type StepReport = (step: StepId, status: StepStatus, note?: string) => void;

export class StudioError extends Error {}

/** คำตอบถูกตัดกลางทาง (finish_reason = length) — ห้ามนำ JSON ที่ขาดไปใช้ต่อ */
export class TruncatedReplyError extends StudioError {}

export interface Credentials {
  apiKey: string;
  endpoint: string;
}

interface Call extends Credentials {
  model: string;
  system: string;
  user: string;
  maxTokens: number;
  temperature: number;
  effort: CraftPlan["effort"];
  signal: AbortSignal;
  onNote: (note: string) => void;
  /** ภาพแบบ data URL ใช้ได้เฉพาะโมเดลที่มองเห็นภาพ */
  images?: string[];
}

export const canSee = (model: string) => /qwen3\.8|muse-spark|llama-4|vision|-vl/i.test(model);

function reasoningFor(model: string, effort: CraftPlan["effort"]): Record<string, unknown> {
  if (/gpt-oss/i.test(model)) return { reasoning_effort: effort.oss, include_reasoning: false };
  if (/qwen3/i.test(model)) return { reasoning_effort: effort.qwen, reasoning_format: "hidden" };
  return {};
}

function secondsToWait(message: string, header: string | null): number {
  const h = Number(header);
  if (Number.isFinite(h) && h > 0) return h;
  const m = message.match(/try again in\s+(?:(\d+)h)?(?:(\d+)m(?!s))?(?:([\d.]+)s)?(?:([\d.]+)ms)?/i);
  if (!m) return 20;
  return Number(m[1] ?? 0) * 3600 + Number(m[2] ?? 0) * 60 + Number(m[3] ?? 0) + Number(m[4] ?? 0) / 1000 || 20;
}

const pause = (ms: number, signal: AbortSignal) =>
  new Promise<void>((resolve, reject) => {
    const stop = () => {
      clearTimeout(id);
      reject(new DOMException("aborted", "AbortError"));
    };
    const id = setTimeout(() => {
      signal.removeEventListener("abort", stop);
      resolve();
    }, ms);
    signal.addEventListener("abort", stop, { once: true });
  });

export async function callJson(c: Call): Promise<Record<string, unknown>> {
  let maxTokens = c.maxTokens;
  let extras = reasoningFor(c.model, c.effort);
  let jsonMode = true;
  let waits = 0;
  let shrinks = 0;
  let retries = 0;
  const label = c.model.split("/").pop();
  for (;;) {
    let res: Response;
    try {
      res = await fetch(c.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${c.apiKey}` },
        signal: c.signal,
        body: JSON.stringify({
          model: c.model,
          temperature: c.temperature,
          max_completion_tokens: maxTokens,
          ...(jsonMode ? { response_format: { type: "json_object" } } : {}),
          ...extras,
          messages: [
            { role: "system", content: c.system },
            { role: "user", content: c.images?.length ? [{ type: "text", text: c.user }, ...c.images.map((url) => ({ type: "image_url", image_url: { url } }))] : c.user },
          ],
        }),
      });
    } catch (err) {
      if (c.signal.aborted) throw err;
      throw new StudioError("ต่อ Endpoint ไม่ได้ ตรวจ URL กับอินเทอร์เน็ตอีกครั้ง ถ้าใช้ Endpoint ของตัวเอง ต้องเปิด CORS ให้เบราว์เซอร์เรียกได้");
    }
    if (res.ok) {
      const data = await res.json();
      const choice = data?.choices?.[0];
      if (choice?.finish_reason === "length") {
        throw new TruncatedReplyError(`${label} ตอบยาวเกินโควตา คำตอบถูกตัดกลางทาง ระบบไม่ใช้ JSON ที่ขาดกลาง`);
      }
      const got = salvageJson(choice?.message?.content ?? "");
      if (!got) throw new StudioError(`${label} ตอบกลับมาแต่ไม่มี JSON ที่อ่านได้ ลองกดวาดอีกครั้ง หรือสลับโมเดลในการตั้งค่า`);
      if (got.cut) throw new StudioError(`${label} ส่ง JSON ที่ไม่สมบูรณ์ ระบบไม่เดาปิดวงเล็บให้ ลองกดวาดอีกครั้ง`);
      return got.json;
    }

    const body = await res.json().catch(() => null);
    const error = body?.error ?? {};
    const message = String(error.message ?? "");
    if (error.failed_generation) {
      const got = salvageJson(String(error.failed_generation));
      if (got && !got.cut) {
        c.onNote("กู้แบบจากคำตอบที่ขาดกลางทางได้");
        return got.json;
      }
    }
    if (res.status === 400 && jsonMode && /response_format|json_object|structured/i.test(message)) {
      jsonMode = false;
      continue;
    }
    if (res.status === 400 && Object.keys(extras).length && /reasoning|unsupported|unknown|unrecogni[sz]ed|not supported/i.test(message)) {
      extras = {};
      continue;
    }
    const limit = Number(message.match(/Limit (\d+)/)?.[1]);
    const asked = Number(message.match(/Requested (\d+)/)?.[1]);
    if (res.status === 413 || /too large/i.test(message)) {
      const fitted = maxTokens - (asked - limit) - 150;
      if (shrinks < 2 && fitted >= 1100) {
        shrinks++;
        maxTokens = fitted;
        c.onNote("ลดความยาวคำตอบให้พอดีโควตาบัญชี");
        continue;
      }
      throw new StudioError("คำสั่งนี้ใหญ่เกินโควตาต่อนาทีของบัญชี ลดระดับฝีมือลงหนึ่งขั้น ย่อบรีฟ หรือยกเลิกแบบอ้างอิงแล้วลองใหม่");
    }
    if (res.status === 429) {
      const wait = Math.ceil(secondsToWait(message, res.headers.get("retry-after")));
      if (/per day|TPD|RPD/i.test(message) || wait > 90 || waits >= 3) {
        throw new StudioError(`โควตาของ ${label} เต็มแล้ว${wait > 90 ? ` ใช้ได้อีกครั้งในราว ${Math.ceil(wait / 60)} นาที` : ""} ระหว่างนี้สลับโมเดลหรือเปิดแบบจากคลังแคชได้`);
      }
      waits++;
      for (let s = wait; s > 0; s--) {
        c.onNote(`โควตาต่อนาทีเต็ม รออีก ${s} วินาทีแล้วทำต่อเอง`);
        await pause(1000, c.signal);
      }
      c.onNote("");
      continue;
    }
    if (res.status >= 500 && retries < 1) {
      retries++;
      await pause(1500, c.signal);
      continue;
    }
    if (res.status === 401) throw new StudioError("API Key ใช้ไม่ได้ ตรวจว่าคัดลอกมาครบตั้งแต่ gsk_ และยังไม่ถูกยกเลิก");
    if (res.status === 404) throw new StudioError(`ไม่พบโมเดล ${c.model} หรือ URL ของ Endpoint ไม่ถูกต้อง`);
    throw new StudioError(`${label} แจ้งข้อผิดพลาด: ${message || `HTTP ${res.status}`}`);
  }
}

export interface DrawRequest extends Credentials {
  brief: string;
  level: CraftLevel;
  mode: DrawMode;
  workflow: "dual" | "single";
  planner: string;
  drafter: string;
  single: string;
  reference: { title: string; spec: RawBlueprint } | null;
  /** ข้อความบอก AI ว่ามีวัตถุอะไรในคลัง พร้อมกติกา */
  saved: string;
  signal: AbortSignal;
  report: StepReport;
}

const shortName = (model: string) => model.split("/").pop() ?? model;
const list = (v: unknown) => (Array.isArray(v) ? v : []);

function assertDrawable(spec: RawBlueprint, model: string) {
  if (!list(spec.parts).length && !list(spec.tubes).length && !list(spec.strokes).length) {
    throw new StudioError(`${shortName(model)} ส่งแบบที่ไม่มีชิ้นส่วนกลับมา ลองเขียนบรีฟให้เจาะจงขึ้น เช่น ระบุชิ้นส่วนหลัก 3–4 อย่าง`);
  }
}

export async function drawFromBrief(r: DrawRequest): Promise<{ spec: RawBlueprint; author: string; pipeline: string }> {
  const craft = CRAFT[r.level];
  const base = { apiKey: r.apiKey, endpoint: r.endpoint, signal: r.signal, effort: craft.effort };
  const memory = r.reference
    ? `\n\nREFERENCE BLUEPRINT "${r.reference.title}" (reuse its good structure, adapt it to the new brief):\n${compactBlueprint(r.reference.spec, r.level === "master" ? 9000 : 3000)}`
    : "";
  let spec: RawBlueprint;
  let author: string;
  let pipeline: string;

  if (r.workflow === "dual") {
    r.report("plan", "running");
    const plan = await callJson({
      ...base, model: r.planner, system: plannerPrompt(r.level, r.mode, r.saved), user: `BRIEF: ${r.brief}`,
      maxTokens: craft.planTokens, temperature: 0.4, onNote: (n) => r.report("plan", "running", n),
    });
    r.report("plan", "done");
    r.report("draw", "running");
    const drawn = await callJson({
      ...base, model: r.drafter, system: drafterPrompt(r.level, r.mode, true, r.saved),
      user: `BRIEF: ${r.brief}\n\nPLAN:\n${JSON.stringify(plan)}${memory}`,
      maxTokens: craft.drawTokens, temperature: 0.3, onNote: (n) => r.report("draw", "running", n),
    });
    spec = { ...drawn, title: String(plan.title || drawn.title || r.brief.slice(0, 70)), stages: list(plan.stages).length ? plan.stages : drawn.stages } as RawBlueprint;
    assertDrawable(spec, r.drafter);
    r.report("draw", "done");
    author = r.planner === r.drafter ? shortName(r.planner) : `${shortName(r.planner)} + ${shortName(r.drafter)}`;
    pipeline = `Dual (${shortName(r.planner)} → ${shortName(r.drafter)})`;
  } else {
    if (/prompt-guard/i.test(r.single)) throw new StudioError("llama-prompt-guard เป็นโมเดลคัดกรองข้อความ วาดแบบไม่ได้ เลือก openai/gpt-oss-120b หรือ qwen/qwen3.8-27b แทน");
    r.report("plan", "skipped");
    r.report("draw", "running");
    spec = (await callJson({
      ...base, model: r.single, system: drafterPrompt(r.level, r.mode, false, r.saved), user: `BRIEF: ${r.brief}${memory}`,
      maxTokens: craft.drawTokens + 700, temperature: 0.35, onNote: (n) => r.report("draw", "running", n),
    })) as RawBlueprint;
    assertDrawable(spec, r.single);
    spec.title = String(spec.title || r.brief.slice(0, 70));
    r.report("draw", "done");
    author = shortName(r.single);
    pipeline = `Single (${shortName(r.single)})`;
  }

  // ด่านโครงสร้าง: JSON ที่ผ่านการอ่านแล้วต้องมี parts/tubes/flows/stages ถูกชนิด
  // และชนิดชิ้นส่วน/วัสดุมีจริงใน engine — ผิดส่ง error เข้า reviseBlueprint ซ่อมสูงสุด 3 รอบ
  let errs = specErrors(spec);
  for (let attempt = 1; errs.length && attempt <= 3; attempt++) {
    r.report("review", "running", `แบบมีโครงสร้างผิด ${errs.length} จุด กำลังซ่อมรอบที่ ${attempt}/3`);
    try {
      spec = await reviseBlueprint({
        ...base, spec, mode: r.mode,
        model: r.workflow === "dual" ? r.drafter : r.single,
        instruction: repairInstruction(errs), saved: r.saved,
        maxTokens: craft.reviewTokens || 3200,
        onNote: (n) => r.report("review", "running", n),
      });
    } catch (err) {
      if (r.signal.aborted) throw err;
      r.report("review", "running", `รอบซ่อมที่ ${attempt} ไม่สำเร็จ ลองใหม่`);
      continue;
    }
    errs = specErrors(spec);
  }
  if (errs.length) {
    throw new StudioError(`โมเดลส่งแบบที่มีโครงสร้างผิด แก้ไม่สำเร็จใน 3 รอบ: ${errs.slice(0, 3).join("; ")}`);
  }

  if (!craft.reviewTokens) {
    r.report("review", "skipped");
    return { spec, author, pipeline };
  }
  r.report("review", "running");
  try {
    const model = r.workflow === "dual" ? r.planner : r.single;
    spec = await reviseBlueprint({ ...base, spec, mode: r.mode, model, instruction: "", saved: r.saved, maxTokens: craft.reviewTokens, onNote: (n) => r.report("review", "running", n) });
    r.report("review", "done");
  } catch (err) {
    if (r.signal.aborted) throw err;
    r.report("review", "failed", "ข้ามรอบเก็บงาน แต่แบบที่วาดไว้ใช้ได้ตามปกติ");
  }
  return { spec, author, pipeline };
}

export interface ReviseRequest extends Credentials {
  spec: RawBlueprint;
  mode: DrawMode;
  model: string;
  instruction: string;
  saved: string;
  maxTokens: number;
  effort: CraftPlan["effort"];
  signal: AbortSignal;
  onNote: (note: string) => void;
}

export async function reviseBlueprint(q: ReviseRequest): Promise<RawBlueprint> {
  const plain = { ...q.spec };
  delete plain.svgPart;
  const patch = await callJson({
    apiKey: q.apiKey, endpoint: q.endpoint, model: q.model, signal: q.signal, effort: q.effort, onNote: q.onNote,
    system: reviewerPrompt(q.mode, Boolean(q.instruction), q.saved),
    user: `${q.instruction ? `CLIENT REQUEST: ${q.instruction}\n\n` : ""}BLUEPRINT:\n${compactBlueprint(plain)}\n\n${describeForReview(prepareBlueprint(plain))}`,
    maxTokens: q.maxTokens, temperature: 0.3,
  });
  const next = applyPatch(q.spec, patch);
  assertDrawable(next, q.model);
  return next;
}
