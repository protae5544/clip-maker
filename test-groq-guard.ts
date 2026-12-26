/**
 * ด่านความน่าเชื่อถือของผลจาก Groq:
 * 1. callJson ต้องไม่ใช้ JSON ที่ถูกตัดกลางทาง (finish_reason = length)
 * 2. ส่ง response_format json_object และถอยเองเมโมเดลไม่รองรับ
 * 3. specErrors จับชนิดข้อมูล/ชนิดชิ้นส่วน/วัสดุที่ไม่มีจริงก่อนเข้า prepareBlueprint
 * 4. ระบบที่ขยับชิ้นลอยให้เองต้องบันทึกไว้ใน prepared.moves
 */

import { callJson, TruncatedReplyError, StudioError } from "./src/lib/groq";
import { specErrors, repairInstruction } from "./src/lib/specCheck";
import { salvageJson } from "./src/lib/blueprintJson";
import { prepareBlueprint } from "./src/engine/blueprint.js";
import { DEMOS, type RawBlueprint } from "./src/lib/demos";

let failures = 0;
const ok = (cond: boolean, label: string, detail = "") => {
  if (cond) console.log(`✓ ${label}`);
  else {
    failures++;
    console.error(`✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
};

const baseCall = {
  apiKey: "test", endpoint: "https://example.test/chat", model: "test/model",
  system: "s", user: "u", maxTokens: 1000, temperature: 0.3,
  effort: { oss: "low" as const, qwen: "none" as const },
  signal: new AbortController().signal, onNote: () => {},
};

const reply = (content: string, finish = "stop") =>
  new Response(JSON.stringify({ choices: [{ finish_reason: finish, message: { content } }] }), { status: 200 });

// 1. finish_reason = length ต้องถูกปฏิเสธ ไม่ปิดวงเล็บเอง
{
  const real = globalThis.fetch;
  globalThis.fetch = (async () => reply('{"parts":[{"id":"a","type":"box"', "length")) as typeof fetch;
  let threw: unknown = null;
  try {
    await callJson(baseCall);
  } catch (err) {
    threw = err;
  }
  globalThis.fetch = real;
  ok(threw instanceof TruncatedReplyError, "finish_reason=length ถูกปฏิเสธเป็น TruncatedReplyError", String(threw));
}

// 2. JSON ปกติผ่าน และ body มี response_format json_object
{
  const real = globalThis.fetch;
  let sent: Record<string, unknown> = {};
  globalThis.fetch = (async (_url: unknown, init?: { body?: string }) => {
    sent = JSON.parse(String(init?.body ?? "{}"));
    return reply('{"parts":[{"id":"a","type":"box"}]}');
  }) as typeof fetch;
  const got = await callJson(baseCall);
  globalThis.fetch = real;
  ok(got.parts !== undefined, "callJson คืน JSON ที่อ่านได้");
  ok((sent.response_format as { type?: string })?.type === "json_object", "ส่ง response_format json_object");
}

// 3. โมเดลที่ไม่รองรับ json_object → ถอยแล้วลองใหม่โดยไม่มี response_format
{
  const real = globalThis.fetch;
  let calls = 0;
  let secondHadFormat = true;
  globalThis.fetch = (async (_url: unknown, init?: { body?: string }) => {
    calls++;
    const body = JSON.parse(String(init?.body ?? "{}"));
    if (calls === 1) {
      ok(Boolean(body.response_format), "ครั้งแรกส่ง json_object");
      return new Response(JSON.stringify({ error: { message: "response_format json_object is not supported" } }), { status: 400 });
    }
    secondHadFormat = Boolean(body.response_format);
    return reply('{"ok":true}');
  }) as typeof fetch;
  const got = await callJson(baseCall);
  globalThis.fetch = real;
  ok(calls === 2 && !secondHadFormat, "400 เรื่อง response_format → ถอยไปส่งแบบไม่มี json_object", `calls=${calls}`);
  ok(got.ok === true, "ได้ผลหลังถอยโหมด");
}

// 4. JSON ขาดกลางแต่ finish_reason ไม่ใช่ length → ห้ามเดาปิดวงเล็บ
{
  const real = globalThis.fetch;
  globalThis.fetch = (async () => reply('{"parts":[{"id":"a","type":"box"')) as typeof fetch;
  let threw: unknown = null;
  try {
    await callJson(baseCall);
  } catch (err) {
    threw = err;
  }
  globalThis.fetch = real;
  ok(threw instanceof StudioError && !(threw instanceof TruncatedReplyError), "JSON ไม่สมบูรณ์ถูกปฏิเสธ ไม่เดาปิดวงเล็บ", String(threw));
}

// 5. specErrors: ตัวอย่างจริงต้องผ่าน 0 error
for (const demo of DEMOS) {
  const errs = specErrors(demo.spec);
  ok(errs.length === 0, `specErrors ผ่านตัวอย่าง "${demo.name}"`, errs.slice(0, 3).join("; "));
}

// 6. specErrors: ต้องจับของผิดจริง
{
  const bad = {
    title: "bad",
    parts: [
      { id: "a", type: "warpDrive", material: "unobtainium" },
      { id: "a", type: "box" },
      { type: "box" },
      { id: "b", type: "object", object: "missing_key" },
    ],
    tubes: [{ id: "t", radius: 2, points: [[0, 0, 0]] }],
    stages: [{ name: "", focus: "not-array" }],
  } as unknown as RawBlueprint;
  const errs = specErrors(bad);
  ok(errs.some((e) => e.includes("unknown type")), "จับ type ที่ไม่มีในคลัง", errs.join(" | "));
  ok(errs.some((e) => e.includes("unknown material")), "จับ material ที่ไม่มีในคลัง");
  ok(errs.some((e) => e.includes("duplicates id")), "จับ id ซ้ำ");
  ok(errs.some((e) => e.includes("has no id")), "จับชิ้นที่ไม่มี id");
  ok(errs.some((e) => e.includes('not in objects{}')), "จับ object key ที่ไม่มีในคลัง");
  ok(errs.some((e) => e.includes("at least 2")), "จับ tube ที่มีจุดเดียว");
  ok(errs.some((e) => e.includes("needs a name")), "จับ stage ไม่มีชื่อ");
  ok(repairInstruction(errs).includes("FIX THESE"), "repairInstruction ส่งรายการ error กลับให้โมเดล");
}

// 6b. specErrors: จุดใน tubes/flows/strokes ต้องรับทุกรูปแบบที่ engine อ่านได้
{
  const forms = {
    title: "point forms",
    parts: [{ id: "tank", type: "tank", radius: 10, height: 20, pos: [0, 0, 0] }],
    tubes: [{ id: "t", radius: 2, points: [[0, 0, 0], "tank.top", ["tank.right", 0, -4, 0], { at: "tank", off: [0, 2, 0] }] }],
    flows: [{ style: "arrow", points: ["tank.top", [10, 0, 0], { at: "tank" }] }],
    strokes: [{ points: [[0, 0, 0], "tank.top"] }],
  } as unknown as RawBlueprint;
  const errs = specErrors(forms);
  ok(errs.length === 0, "specErrors ผ่านจุดทุกรูปแบบที่ engine รองรับ", errs.join(" | "));

  const badForms = {
    title: "bad points",
    parts: [{ id: "a", type: "box", pos: [0, 0, 0] }],
    tubes: [{ id: "t", radius: 2, points: [[0, 0], { x: 0, y: 0, z: 0 }] }],
    flows: [{ style: "arrow", points: [[0, 0, "x"]] }],
  } as unknown as RawBlueprint;
  const errs2 = specErrors(badForms);
  ok(errs2.some((e) => e.includes("neither")), "จับจุดรูปแบบผิดใน tubes", errs2.join(" | "));
  ok(errs2.some((e) => e.includes("bad points")), "จับจุดรูปแบบผิดใน flows", errs2.join(" | "));
}

// 7. ชิ้นที่ลอยแล้วถูกขยับเองต้องปรากฏใน prepared.moves
{
  const spec = {
    title: "move test",
    parts: [
      { id: "base", type: "box", size: [40, 4, 40], pos: [0, -2, 0] },
      { id: "floater", type: "box", size: [10, 10, 10], pos: [0, 7, 0] },
    ],
  } as unknown as RawBlueprint;
  const prepared = prepareBlueprint(spec);
  const moved = prepared.moves?.find((m) => m.id === "floater");
  ok(Boolean(moved && moved.by > 0), "prepared.moves บันทึกชิ้นที่ถูกขยับ", JSON.stringify(prepared.moves));
  ok(prepared.notes.some((n) => n.text.includes("ขยับชิ้นส่วน")), "notes แสดงรายการขยับบน UI");
}

// 8. salvageJson ยังใช้กับการนำเข้าไฟล์ของผู้ใช้ได้ (ไม่ได้แตะ)
{
  const got = salvageJson('{"parts":[{"id":"a"}]}');
  ok(got?.json.parts !== undefined, "salvageJson ยังอ่านไฟล์นำเข้าได้");
}

if (failures) {
  console.error(`\n${failures} ข้อไม่ผ่าน`);
  process.exit(1);
}
console.log("\nAll groq-guard checks passed!");
