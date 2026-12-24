/**
 * สัญญาสามแกน: เรื่อง → ภาพ → เวลา/ส่งออก
 * แกน 1: ใบสั่งผลิต (VideoProductionSchema) ต้องแปลงเป็นคลิปโดยไม่ทิ้งงานกล้อง
 * แกน 2: แบบ (RawBlueprint) ทุก stage.focus ต้องชี้ชิ้นส่วนที่มีจริง
 * แกน 3: คู่ไฟล์ clip.json/blueprint.json ต้อง id ตรงกัน ช็อตไม่ทับเวลา
 *         ค่าเริ่มต้นเป็นแนวตั้ง 9:16 สำหรับ Reels/Shorts
 */

import { readFileSync } from "node:fs";
import { buildClip, validateClipPair, CLIP_RESOLUTIONS, type ClipCheck } from "./src/lib/clipBuilder";
import { prepareBlueprint } from "./src/engine/blueprint.js";
import { videoProductionToClip } from "./integration/video-production-adapter.js";
import type { VideoProductionSchema } from "./schemas/video-production-schema.js";
import type { RawBlueprint } from "./schemas/blueprint-schema.js";
import type { Clip } from "./schemas/clip-schema.js";

let failures = 0;
const ok = (cond: boolean, label: string, detail = "") => {
  if (cond) console.log(`✓ ${label}`);
  else {
    failures++;
    console.error(`✗ ${label}${detail ? ` — ${detail}` : ""}`);
  }
};
const errorsOf = (checks: ClipCheck[]) => checks.filter((c) => c.level === "error");

const motorBp = JSON.parse(readFileSync("./examples/motor-gear/blueprint.json", "utf8")) as RawBlueprint;
const motorInfo = prepareBlueprint(motorBp);

// แกน 3: ค่าเริ่มต้นแนวตั้งสำหรับ Reels/Shorts
const built = buildClip(motorBp, motorInfo, { fps: 30 });
ok(built.clip.resolution[0] === 1080 && built.clip.resolution[1] === 1920,
  "ค่าเริ่มต้นเป็นแนวตั้ง 9:16", JSON.stringify(built.clip.resolution));
ok(built.clip.motion?.enabled === true, "เปิด motion กล้องผู้กำกับเป็นค่าเริ่มต้น");
ok(built.clip.scenes.every((s) => s.shots.every((sh) => Boolean(sh.camera?.orbit) && Boolean(sh.canvas?.blueprintId))),
  "ทุกช็อตมี orbit กล้องและ canvas อ้าง blueprint");
const pairChecks = validateClipPair(built.clip, built.blueprint);
ok(errorsOf(pairChecks).length === 0, "คู่ไฟล์ motor-gear ตรวจผ่าน",
  errorsOf(pairChecks).map((c) => c.text).join("; "));
ok(built.clip.id === built.blueprint.id, "clip.id ตรงกับ blueprint.id");

// แกน 3: เลือกแนวนอนได้เมื่อต้องการ
const wide = buildClip(motorBp, motorInfo, { resolution: CLIP_RESOLUTIONS.landscape });
ok(wide.clip.resolution[0] === 1920 && wide.clip.resolution[1] === 1080, "สั่งแนวนอน 16:9 ได้");

// แกน 1→3: ใบสั่งผลิตปั๊มต้องไม่ทิ้งงานกล้อง และ id ต้องตรงกับแบบ
const prod = JSON.parse(
  readFileSync("./examples/pump-cutaway/production-schema.json", "utf8")) as VideoProductionSchema;
const pumpBp = JSON.parse(
  readFileSync("./examples/pump-cutaway/blueprint.json", "utf8")) as RawBlueprint;
const pumpClip = videoProductionToClip(prod);
ok(pumpClip.motion?.enabled === true, "adapter เก็บ motion ไว้ ไม่ทิ้งเป็นค่าว่าง");
ok(pumpClip.scenes.every((s) => s.shots.every((sh) => Boolean(sh.camera?.orbit))),
  "adapter ใส่ orbit กล้องให้ทุกช็อต");
ok(pumpClip.resolution[0] === 1080 && pumpClip.resolution[1] === 1920,
  "adapter เลือกจอแนวตั้งจาก aspectRatios", JSON.stringify(pumpClip.resolution));
ok(pumpClip.id === (pumpBp as { id?: string }).id,
  "adapter ใช้ project.id ตรงกับ blueprint.id ของปั๊ม",
  `clip=${pumpClip.id} blueprint=${(pumpBp as { id?: string }).id}`);
const pumpChecks = validateClipPair(pumpClip, pumpBp);
ok(errorsOf(pumpChecks).length === 0, "คู่ไฟล์ pump-cutaway ตรวจผ่าน",
  errorsOf(pumpChecks).map((c) => c.text).join("; "));

// ด่านคุณภาพต้องจับงานพังได้: ช็อตทับเวลาต้อง error
const broken: Clip = JSON.parse(JSON.stringify(built.clip)) as Clip;
const firstShot = broken.scenes[0]?.shots[0];
if (firstShot) broken.scenes[0].shots.push({ ...firstShot, id: "shot_overlap", startTime: firstShot.startTime });
const brokenChecks = validateClipPair(broken, built.blueprint);
ok(errorsOf(brokenChecks).length > 0, "ด่านตรวจจับช็อตทับเวลาได้");

if (failures) {
  console.error(`\n${failures} ข้อไม่ผ่าน`);
  process.exit(1);
}
console.log("\nAll three-axis checks passed!");
