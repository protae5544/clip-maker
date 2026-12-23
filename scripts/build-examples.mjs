/**
 * สร้างตัวอย่าง clip.json + blueprint.json ที่เข้ากันจาก blueprint จริง
 * ใช้: node scripts/build-examples.mjs
 */
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { buildClip, DEFAULT_CAPTIONS, DEFAULT_MOTION, orbitAt, splitNarration, speakSeconds, validateClipPair } from "../src/lib/clipBuilder.ts";
import { prepareBlueprint } from "../src/engine/blueprint.js";

const root = new URL("../", import.meta.url).pathname;
const round = (v, step) => Math.round(v / step) * step;

function writePair(dir, clip, blueprint, { mirror = true } = {}) {
  const json = (v) => `${JSON.stringify(v, null, 2)}\n`;
  for (const base of mirror ? [`${dir}`, `${root}public/${dir.replace(root, "")}`] : [dir]) {
    mkdirSync(base, { recursive: true });
    writeFileSync(`${base}clip.json`, json(clip));
    writeFileSync(`${base}blueprint.json`, json(blueprint));
  }
  const checks = validateClipPair(clip, blueprint);
  const bad = checks.filter((c) => c.level === "error");
  console.log(`${dir}: ${clip.duration.toFixed(1)}s · ${clip.scenes.flatMap((s) => s.shots).length} shots · checks=${checks.length}${bad.length ? ` ERRORS: ${bad.map((b) => b.text).join("; ")}` : " ok"}`);
  return bad.length;
}

/* ---------- 1) ตัวอย่างเดิม: มอเตอร์ขับเฟือง (แปลงเป็นฟอร์มใหม่ที่มี motion) ---------- */
const motorBp = JSON.parse(readFileSync(`${root}examples/motor-gear/blueprint.json`, "utf8"));
const motorInfo = prepareBlueprint(motorBp);
const motor = buildClip(motorBp, motorInfo, { fps: 30 });
let failed = writePair(`${root}examples/motor-gear/`, motor.clip, motor.blueprint);

/* ---------- 2) กลไกเปลี่ยนเกียร์จักรยาน: 3 ฉาก 9 ช็อต ---------- */
const F = { x: 46, y: 4, r: 22 }; // ใบจานหน้า
const C = { x: -46, y: 6, r: 12.5 }; // เฟืองหลังใบที่โซ่เกาะ
const Z = 1.5; // ระนาบของโซ่

function chainLoop() {
  const dx = C.x - F.x;
  const dy = C.y - F.y;
  const d = Math.hypot(dx, dy);
  const phi = Math.atan2(dy, dx);
  const alpha = Math.acos((F.r - C.r) / d);
  const thU = phi - alpha;
  const thL = phi + alpha;
  const pts = [];
  const at = (c, r, a) => [round(c.x + r * Math.cos(a), 0.01), round(c.y + r * Math.sin(a), 0.01), Z];
  pts.push(at(F, F.r, thU));
  pts.push(at(C, C.r, thU));
  for (let a = thU; a < thL; a += (8 * Math.PI) / 180) pts.push(at(C, C.r, a + (8 * Math.PI) / 180));
  pts.push(at(C, C.r, thL));
  pts.push(at(F, F.r, thL));
  for (let a = thL; a < thU + Math.PI * 2; a += (7 * Math.PI) / 180) pts.push(at(F, F.r, a + (7 * Math.PI) / 180));
  pts.push(at(F, F.r, thU + Math.PI * 2));
  return pts.map(([x, y, z]) => [x, y, z]);
}

const bikeBlueprint = {
  id: "clip_bike_gearshift",
  title: "กลไกเปลี่ยนเกียร์จักรยาน: สายใน ตีนผี เฟืองหลัง และโซ่",
  bg: "#1d2630",
  defaultCam: [58, 74, 330],
  stages: [
    {
      name: "สายดึงจุดไหน",
      desc: "กดชิปเตอร์ที่แฮนด์ สายในถูกดึงตึงทันทีแล้ววิ่งไปตามเฟรม ไปดึงแขนตีนผีที่ด้านหลัง",
      focus: ["shifter", "lever", "cable", "toptube", "derailleur"],
    },
    {
      name: "กระทบอะไรต่อ",
      desc: "แขนตีนผีขยับเข้าด้านใน พาโซ่ที่กำลังหมุนปีนขึ้นเฟืองใหญ่ทีละฟัน",
      focus: ["derailleur", "cage", "guide", "tension", "cog2", "cog3"],
    },
    {
      name: "คนปั่นรู้สึกยังไง",
      desc: "เฟืองหลังใหญ่ขึ้น แรงที่ขาต้องออกน้อยลง ปั่นเบาขึ้นแต่รอบขาเร็วขึ้น",
      focus: ["chainring", "cog1", "cog2", "cog3", "cog4"],
    },
  ],
  parts: [
    // มือเกียร์ + คันกด
    { id: "shifter", type: "box", size: [11, 5.5, 5], pos: [66, 33.5, 7], round: 1.4, material: "plastic", label: "ชิปเตอร์", sub: "มือเกียร์ที่แฮนด์" },
    { id: "lever", type: "box", size: [7.5, 2.2, 2.4], pos: [69, 29.6, 8.4], rot: [0, 0, -28], round: 0.8, material: "darksteel" },
    // ตีนผี
    { id: "derailleur", type: "box", size: [8.5, 10.5, 5.4], pos: [-50, 2.5, 1.5], round: 1.2, material: "iron", label: "ตีนผี", sub: "ดึงโซ่ให้ตึงและเปลี่ยนเฟือง" },
    { id: "cage", type: "box", size: [4.6, 17.5, 1.4], pos: [-36.5, -17, 1.5], rot: [0, 0, 160.4], round: 1, material: "darksteel", label: "แขนตีนผี", sub: "ขยับเข้าด้านใน พาโซ่ขึ้นเฟือง" },
    { id: "guide", type: "gear", axis: "z", pos: [-34, -10, 1.5], radius: 4.2, teeth: 10, height: 2, speed: 2.6, material: "brass" },
    { id: "tension", type: "gear", axis: "z", pos: [-39, -24, 1.5], radius: 4.2, teeth: 10, height: 2, speed: 2.6, material: "brass" },
    // ใบจานหน้า + เฟืองหลัง 4 ชั้นบนเพลาเดียวกัน
    { id: "chainring", type: "gear", axis: "z", pos: [46, 4, 1.5], radius: 22, teeth: 36, height: 2.6, speed: 1.2, material: "brass", label: "ใบจานหน้า 36 ฟัน", sub: "ขาจานหมุน ขับโซ่ไปด้านหลัง" },
    { id: "cog1", type: "gear", axis: "z", pos: [-46, 6, 5], radius: 9, teeth: 14, height: 2.2, speed: 2.1, material: "steel", label: "เฟืองหลัง 14 ฟัน", sub: "เล็กสุด รอบเร็วสุด" },
    { id: "cog2", type: "gear", sameShaft: "cog1", offset: -3.5, radius: 12.5, teeth: 18, height: 2.2, material: "steel" },
    { id: "cog3", type: "gear", sameShaft: "cog1", offset: -7, radius: 16, teeth: 22, height: 2.2, material: "steel", label: "เฟืองหลัง 22 ฟัน", sub: "ใหญ่ขึ้น แรงกดเบาลง" },
    { id: "cog4", type: "gear", sameShaft: "cog1", offset: -10.5, radius: 19.5, teeth: 26, height: 2.2, material: "steel" },
    // โครงจักรยานบาง ๆ ให้เห็นตำแหน่งของสายและตีนผี
    { id: "chainstay", type: "box", size: [92, 2.4, 2.6], pos: [0, 5, 0], material: "darksteel" },
    { id: "seattube", type: "tube", radius: 2.3, material: "darksteel", points: [[46, 4, 0], [-27, 33, 0]] },
    { id: "seatstay", type: "tube", radius: 1.7, material: "darksteel", points: [[-46, 6, 0], [-27, 33, 0]] },
  ],
  tubes: [
    { id: "toptube", radius: 2.3, material: "darksteel", points: [[-27, 33, 0], [58, 35, 0]] },
    { id: "downtube", radius: 2.5, material: "darksteel", points: [[46, 4, 0], [58, 35, 0]] },
    {
      id: "cable",
      radius: 1.25,
      material: "steel",
      label: "สายใน (Inner cable)",
      sub: "ดึงแขนตีนผี ไม่ได้แตะโซ่",
      points: [[64, 32, 7], [42, 38.5, 6], [10, 38.6, 5], [-24, 33, 4], [-46, 22, 3], [-51.5, 7.5, 2]],
    },
  ],
  flows: [
    {
      name: "โซ่วิ่งตามจาน",
      style: "droplet",
      count: 46,
      size: 1.5,
      speed: 0.05,
      spread: 0,
      colorStart: "#8fa3b8",
      colorEnd: "#c9d6e4",
      points: chainLoop(),
    },
  ],
};

const bikeScenes = [
  {
    id: "scene_1",
    name: "สายดึงจุดไหน",
    stage: 0,
    lines: [
      "กดชิปเตอร์ที่แฮนด์",
      "สายในถูกดึงตึงทันที วิ่งไปตามเฟรม",
      "มันไม่ได้ดันโซ่โดยตรง แต่ไปดึงแขนตีนผีที่ด้านหลัง",
    ],
  },
  {
    id: "scene_2",
    name: "กระทบอะไรต่อ",
    stage: 1,
    lines: [
      "แขนตีนผีขยับเข้าด้านใน พาโซ่ไปด้านข้าง",
      "โซ่ที่กำลังหมุน ปีนขึ้นเฟืองที่ใหญ่ขึ้นทีละฟัน",
      "ต้องปั่นอยู่ โซ่ถึงจะย้ายและเกาะสนิท",
    ],
  },
  {
    id: "scene_3",
    name: "คนปั่นรู้สึกยังไง",
    stage: 2,
    lines: [
      "เฟืองหลังใหญ่ขึ้น แรงที่ขาต้องออกน้อยลง",
      "ปั่นเบาขึ้น แต่รอบขาเร็วขึ้น",
      "นี่คือเหตุผลที่ขึ้นเนินต้องลดเกียร์",
    ],
  },
];

const bikeFps = 30;
const snap = (t) => Math.round(t * bikeFps) / bikeFps;
const lineItems = bikeScenes.flatMap((scene) =>
  scene.lines.map((text) => ({ text, stage: scene.stage, scene: scene.id, dur: round(speakSeconds(text), 0.5) })),
);
const bikeTotal = snap(lineItems.reduce((sum, it) => sum + it.dur, 0));
const bikeMotion = { ...DEFAULT_MOTION, sway: 5.5, tilt: 1.8, breathe: 0.03 };

// ระยะกล้อง: เปิดฉากถอยออกเล็กน้อย, ก่อนเปลี่ยนขั้นตอนถอยออกเพื่อให้เห็นทั้งสองฝั่ง
const boundaryZoom = (k) => {
  if (k === 0) return 1.07;
  if (k === lineItems.length) return 1.0;
  return lineItems[k - 1].stage !== lineItems[k].stage ? 1.045 : 1.0;
};

const bikeShots = [];
const sceneSpans = new Map();
let cursor = 0;
lineItems.forEach((item, index) => {
  const start = snap(cursor);
  const end = snap(cursor + item.dur);
  const a = orbitAt(start, bikeTotal, bikeMotion);
  const b = orbitAt(end, bikeTotal, bikeMotion);
  bikeShots.push({
    id: `shot_${index + 1}`,
    sceneId: item.scene,
    startTime: start,
    endTime: end,
    narration: { text: item.text, segments: splitNarration(item.text, start, end, bikeFps) },
    camera: {
      type: "tracking",
      ease: bikeMotion.ease,
      orbit: {
        from: { ...a, zoom: boundaryZoom(index) },
        to: { ...b, zoom: boundaryZoom(index + 1) },
        ease: bikeMotion.ease,
      },
    },
    canvas: {
      type: "blueprint",
      blueprintId: bikeBlueprint.id,
      frames: [
        { frame: Math.round(start * bikeFps), timestamp: start, stage: item.stage },
        { frame: Math.round(end * bikeFps), timestamp: end, stage: item.stage },
      ],
    },
  });
  const span = sceneSpans.get(item.scene) ?? { start, end };
  span.end = end;
  sceneSpans.set(item.scene, span);
  cursor = end;
});

const bikeDuration = snap(cursor);
const bikeClip = {
  id: bikeBlueprint.id,
  title: "กลไกเปลี่ยนเกียร์จักรยาน",
  description: "สายใน ตีนผี เฟืองหลัง และโซ่ · 3 ฉาก 9 ช็อต",
  fps: bikeFps,
  duration: bikeDuration,
  resolution: [1920, 1080],
  scenes: bikeScenes.map((scene) => ({
    id: scene.id,
    name: scene.name,
    startTime: sceneSpans.get(scene.id).start,
    endTime: sceneSpans.get(scene.id).end,
    shots: bikeShots.filter((s) => s.sceneId === scene.id),
  })),
  captions: DEFAULT_CAPTIONS,
  motion: bikeMotion,
  renderPipeline: {
    stages: [
      {
        name: "render_blueprint",
        input: { type: "blueprint", source: bikeBlueprint.id },
        output: { type: "frames", destination: "frames" },
        parameters: { size: 1920, look: { mode: "line", paper: "ink", weight: 1, hatch: true, labels: true, xray: false, speed: 1 }, motion: bikeMotion },
      },
      {
        name: "composite_clip",
        input: { type: "frames", source: "frames" },
        output: { type: "video", destination: `${bikeBlueprint.id}.webm` },
        parameters: { fps: bikeFps, width: 1600, height: 900, captions: true, codec: "vp9", bitrate: 8000 },
      },
    ],
    outputFormat: { container: "webm", videoCodec: "vp9", audioCodec: "opus", bitrate: 8000, frameRate: bikeFps },
  },
};

failed += writePair(`${root}examples/gear-shift/`, bikeClip, bikeBlueprint);
if (failed) process.exit(1);
