import type { CameraOrbit, CaptionLayout, Clip, ClipMotion, NarrationSegment, Shot } from "../../schemas/clip-schema";
import type { Prepared } from "../engine/engine.js";
import type { RawBlueprint } from "./demos";

export type ClipMode = "line" | "solid" | "mixed";
export type ClipPaper = "ink" | "blueprint" | "pencil" | "night";

export interface ClipLook {
  mode: ClipMode;
  paper: ClipPaper;
  weight: number;
  hatch: boolean;
  labels: boolean;
  xray: boolean;
  speed: number;
}

export interface StagePlan {
  text: string;
  seconds: number;
}

export interface ClipOptions {
  fps?: number;
  look?: Partial<ClipLook>;
  motion?: Partial<ClipMotion>;
  /** ขนาดภาพส่งออก ค่าเริ่มต้นแนวตั้งสำหรับ Reels/Shorts */
  resolution?: [number, number];
  /** แผนพากย์ต่อ stage เรียงตาม index ของ info.stages */
  plans?: StagePlan[];
}

export const CLIP_RESOLUTIONS = {
  vertical: [1080, 1920],
  landscape: [1920, 1080],
  square: [1080, 1080],
} as const satisfies Record<string, [number, number]>;

export type ClipAspect = keyof typeof CLIP_RESOLUTIONS;

export const DEFAULT_RESOLUTION: [number, number] = [...CLIP_RESOLUTIONS.vertical];

export interface ClipBuild {
  clip: Clip;
  blueprint: RawBlueprint & { id: string };
  /** จำนวนวินาทีของแต่ละ stage เรียงตาม shot */
  seconds: number[];
}

export interface ClipCheck {
  level: "error" | "warn";
  text: string;
}

export const CLIP_LOOKS: Record<"ink" | "blueprint" | "solid", ClipLook> = {
  ink: { mode: "line", paper: "ink", weight: 1, hatch: true, labels: true, xray: false, speed: 1 },
  blueprint: { mode: "line", paper: "blueprint", weight: 1, hatch: true, labels: true, xray: false, speed: 1 },
  solid: { mode: "solid", paper: "ink", weight: 1, hatch: true, labels: true, xray: false, speed: 1 },
};

export const DEFAULT_CAPTIONS: CaptionLayout = {
  position: "bottom",
  fontSize: 2.2, // คำบรรยายเล็กลง 20 เท่าจาก 44 (คำสั่งเจ้าของ)
  fontFamily: "IBM Plex Sans Thai",
  color: "#ffffff",
  backgroundColor: "#0b0e14cc",
  padding: [0.8, 1.5, 0.8, 1.5],
  lineHeight: 1.45,
  maxWidth: 70,
  animation: { type: "fade", duration: 0.28 },
};

/** ค่ากำกับกล้องเริ่มต้น: เกลี่ยข้ามขั้นตอนนุ่ม ๆ แกว่ง-ซูมเบา ๆ ตามจังหวะพากย์ */
export const DEFAULT_MOTION: ClipMotion = {
  enabled: true,
  blend: 1.15,
  sway: 5,
  tilt: 1.6,
  breathe: 0.03,
  ease: "smooth",
};

export const MAX_SHOT_SECONDS = 16;
export const MIN_SHOT_SECONDS = 2.5;

/** ความยาวมากสุดต่อคำบรรยายหนึ่งช่วง (ตัวอักษร) — สั้นพอให้ خوانทันและขึ้นคำบรรยายเป็นจังหวะ */
const SEGMENT_CHARS = 56;

const round = (v: number, step: number) => Math.round(v / step) * step;
const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** ตัดเลขข้อนำหน้าชื่อ stage เช่น "1. ประกอบเฟือง" */
export const stageTitle = (name: string) => name.replace(/^\d+[.)]\s*/, "").trim();

/** บทพากย์เริ่มต้นของ stage: ใช้คำอธิบายก่อน ถ้าไม่มีใช้ชื่อขั้นตอน */
export function defaultNarration(stage: { name: string; desc: string }, index: number, total: number): string {
  const desc = stage.desc.trim();
  const name = stageTitle(stage.name) || `ขั้นตอนที่ ${index + 1}`;
  const lead = index === 0 ? `เริ่มจาก${name}` : index === total - 1 ? `สุดท้ายคือ${name}` : `จากนั้น${name}`;
  if (!desc) return `${lead} จะเห็นรายละเอียดของชิ้นส่วนในขั้นนี้ชัดขึ้น`;
  return desc.length > 6 ? `${lead} ${desc}` : `${lead} ${desc} จะเห็นรายละเอียดในขั้นนี้ชัดขึ้น`;
}

/** ประมาณเวลาพากย์จากความยาวข้อความ (ตัวอักษรไทยพูดได้ราว 13 ตัวต่อวินาที) */
export function speakSeconds(text: string): number {
  const chars = text.replace(/\s+/g, "").length;
  return clamp(round(1.4 + chars / 13, 0.5), MIN_SHOT_SECONDS, MAX_SHOT_SECONDS);
}

function breakLong(part: string): string[] {
  const out: string[] = [];
  let rest = part;
  while (rest.length > SEGMENT_CHARS + 8) {
    const space = rest.lastIndexOf(" ", SEGMENT_CHARS + 8);
    const cut = space >= 24 ? space : SEGMENT_CHARS;
    out.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) out.push(rest);
  return out;
}

/**
 * แบ่งข้อความยาวเป็นช่วงสั้น ๆ ตามวรรคตอนเพื่อพากย์และขึ้นคำบรรยายทีละบรรทัด
 * ตัดที่ช่องว่างก่อน (Thai ใช้ช่องว่างคั่นวลี) แล้วค่อยแบ่งช่องที่ยาวเกิน
 */
export function splitNarration(text: string, start: number, end: number, fps: number): NarrationSegment[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [{ text: "", startTime: start, endTime: end }];
  const chunks: string[] = [];
  let line = "";
  for (const word of clean.split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && next.length > SEGMENT_CHARS) {
      chunks.push(...breakLong(line));
      line = word;
    } else line = next;
  }
  if (line) chunks.push(...breakLong(line));

  const weights = chunks.map((c) => c.replace(/\s+/g, "").length + 2);
  const totalW = weights.reduce((a, b) => a + b, 0) || 1;
  const snap = (t: number) => Math.round(t * fps) / fps;
  let cursor = start;
  let acc = 0;
  return chunks.map((chunk, i) => {
    acc += weights[i];
    const last = i === chunks.length - 1;
    const segStart = snap(cursor);
    const segEnd = last ? end : Math.max(segStart, snap(start + ((end - start) * acc) / totalW));
    cursor = segEnd;
    return { text: chunk, startTime: segStart, endTime: segEnd };
  });
}

/** ทางโคจรของกล้องที่เวลา t: แกว่งซ้าย-ขวาและเงย-ก้มต่อเนื่องคลอดทั้งคลิป (ไม่มีสะดุดที่รอยต่อช็อต) */
export function orbitAt(t: number, duration: number, motion: ClipMotion = DEFAULT_MOTION): CameraOrbit {
  const sway = motion.sway ?? 5;
  const tilt = motion.tilt ?? 1.6;
  const period = Math.max(9, duration * 1.18);
  const a = (t / period) * Math.PI * 2;
  return {
    yaw: Math.round(Math.sin(a) * sway * 10) / 10,
    pitch: Math.round(Math.sin(a * 0.82 + 0.6) * tilt * 10) / 10,
  };
}

/** ระยะกล้องเปิดฉาก-ข้ามขั้นตอน-ปิดฉาก: ถอยออกตอนเปลี่ยนขั้นเพื่อให้เห็นทั้งสองฝั่ง แล้วค่อยขยับเข้า */
function shotZoom(index: number, total: number): { from: number; to: number } {
  const open = 1.07;
  const cross = 1.045;
  const close = 1.0;
  if (total === 1) return { from: open, to: close };
  return {
    from: index === 0 ? open : cross,
    to: index === total - 1 ? close : cross,
  };
}

function clipId(title: string, blueprint: RawBlueprint): string {
  const slug = title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 32);
  let hash = 2166136261;
  for (const ch of `${title}|${JSON.stringify(blueprint).length}|${blueprint.title ?? ""}`) {
    hash ^= ch.codePointAt(0) ?? 0;
    hash = Math.imul(hash, 16777619);
  }
  const tail = (hash >>> 0).toString(36).slice(0, 6);
  return `clip_${slug || "blueprint"}_${tail}`;
}

export function buildClip(blueprint: RawBlueprint, info: Prepared, options: ClipOptions = {}): ClipBuild {
  const fps = options.fps ?? 30;
  const resolution: [number, number] = options.resolution ? [...options.resolution] : [...DEFAULT_RESOLUTION];
  const look: ClipLook = { ...CLIP_LOOKS.ink, ...options.look };
  const motion: ClipMotion = { ...DEFAULT_MOTION, ...options.motion };
  const title = String(blueprint.title ?? info.title ?? "คลิปแบบวิศวกรรม");
  // คลิปขั้นตอนเดียวใช้ภาพรวมทั้งชิ้นงาน (stage -1) ไม่ซูมเจาะเฉพาะกลุ่มโฟกัส
  const stages = info.stages.length ? info.stages : [{ name: info.title || "ภาพรวม", desc: "", focus: [] }];
  const multi = info.stages.length > 1;
  const id = clipId(title, blueprint);

  const timed = stages.map((stage, index) => {
    const plan = options.plans?.[index];
    const text = (plan?.text ?? defaultNarration(stage, index, stages.length)).trim();
    const dur = clamp(round(plan?.seconds || speakSeconds(text), 0.5), 1, 40);
    return { text, dur, stage: multi ? index : -1 };
  });
  const total = round(
    timed.reduce((sum, t) => sum + t.dur, 0),
    1 / fps,
  );

  const shots: Shot[] = [];
  const seconds: number[] = [];
  let cursor = 0;

  timed.forEach((item, index) => {
    const start = round(cursor, 1 / fps);
    const end = round(cursor + item.dur, 1 / fps);
    const a = orbitAt(start, total, motion);
    const b = orbitAt(end, total, motion);
    const zoom = shotZoom(index, timed.length);
    shots.push({
      id: `shot_${index + 1}`,
      sceneId: "scene_1",
      startTime: start,
      endTime: end,
      narration: { text: item.text, segments: splitNarration(item.text, start, end, fps) },
      camera: {
        type: "tracking",
        ease: motion.ease ?? "smooth",
        orbit: {
          from: { ...a, zoom: zoom.from },
          to: { ...b, zoom: zoom.to },
          ease: motion.ease ?? "smooth",
        },
      },
      canvas: {
        type: "blueprint",
        blueprintId: id,
        frames: [
          { frame: Math.round(start * fps), timestamp: start, stage: item.stage },
          { frame: Math.round(end * fps), timestamp: end, stage: item.stage },
        ],
      },
    });
    seconds.push(item.dur);
    cursor = end;
  });

  const duration = round(cursor, 1 / fps);
  const clip: Clip = {
    id,
    title,
    description: `${blueprint.title ?? title}${info.stages.length ? ` · ${info.stages.length} ขั้นตอน` : ""}`,
    fps,
    duration,
    resolution,
    scenes: [{ id: "scene_1", name: title, startTime: 0, endTime: duration, shots }],
    captions: DEFAULT_CAPTIONS,
    motion,
    renderPipeline: {
      stages: [
        {
          name: "render_blueprint",
          input: { type: "blueprint", source: id },
          output: { type: "frames", destination: "frames" },
          parameters: { size: Math.max(resolution[0], resolution[1]), look: { ...look }, motion: { ...motion } },
        },
        {
          name: "composite_clip",
          input: { type: "frames", source: "frames" },
          output: { type: "video", destination: `${id}.webm` },
          parameters: { fps, width: resolution[0], height: resolution[1], captions: true, codec: "vp9", bitrate: 8000 },
        },
      ],
      outputFormat: { container: "webm", videoCodec: "vp9", audioCodec: "opus", bitrate: 8000, frameRate: fps },
    },
  };

  return { clip, blueprint: { ...blueprint, id, title }, seconds };
}

/**
 * ตรวจว่า clip.json กับ blueprint.json ใช้ด้วยกันได้จริง
 * ตรวจเวลา/ลำดับช็อต คำบรรยาย ขั้นตอนที่อ้างถึง รหัสอ้างอิง และค่ากล้อง
 */
export function validateClipPair(clip: Clip, blueprint: RawBlueprint): ClipCheck[] {
  const out: ClipCheck[] = [];
  const err = (text: string) => out.push({ level: "error", text });
  const warn = (text: string) => out.push({ level: "warn", text });

  if (!clip.id) err("clip ไม่มี id");
  if (!(clip.fps > 0)) err("fps ต้องมากกว่า 0");
  if (!(clip.duration > 0)) err("duration ต้องมากกว่า 0");
  if (!Array.isArray(clip.resolution) || !(clip.resolution[0] > 0) || !(clip.resolution[1] > 0)) err("resolution ต้องเป็นขนาดภาพที่มากกว่า 0");
  if (!clip.motion?.enabled) warn("ไม่ได้เปิด motion — กล้องจะกระโดดตามขั้นตอนแบบเดิม");

  const stageList = Array.isArray(blueprint.stages) ? (blueprint.stages as { focus?: unknown }[]) : [];
  const partSource = Array.isArray(blueprint.parts) ? (blueprint.parts as { id?: unknown }[]) : [];
  const tubeSource = Array.isArray(blueprint.tubes) ? (blueprint.tubes as { id?: unknown }[]) : [];
  const partIds = new Set([...partSource, ...tubeSource].map((p) => String(p?.id)));
  const blueprintId = typeof blueprint.id === "string" ? blueprint.id : "";

  const shots = clip.scenes?.flatMap((s) => s.shots ?? []) ?? [];
  if (!shots.length) err("clip ไม่มีช็อต");

  let cursor = 0;
  const refs = new Set<string>();
  shots.forEach((shot, i) => {
    const label = `ช็อต ${i + 1}`;
    if (shot.startTime < cursor - 1e-6) err(`${label} เริ่มทับกับช็อตก่อนหน้า`);
    if (shot.endTime <= shot.startTime) err(`${label} เวลาจบต้องมากกว่าเวลาเริ่ม`);
    cursor = Math.max(cursor, shot.endTime);

    const segs = shot.narration?.segments ?? [];
    if (!segs.length) warn(`${label} ไม่มีช่วงคำบรรยาย`);
    segs.forEach((s, k) => {
      if (!s.text.trim()) err(`${label} คำบรรยายช่วงที่ ${k + 1} ว่าง`);
      if (s.startTime < shot.startTime - 1e-6 || s.endTime > shot.endTime + 1e-6) err(`${label} คำบรรยายช่วงที่ ${k + 1} เกินเวลาช็อต`);
      if (k > 0 && s.startTime < segs[k - 1].endTime - 1e-6) err(`${label} คำบรรยายช่วงที่ ${k + 1} เริ่มก่อนช่วงก่อนหน้าจบ`);
      if (s.endTime <= s.startTime) err(`${label} คำบรรยายช่วงที่ ${k + 1} ยาวไม่พอ`);
    });

    const frames = shot.canvas?.frames ?? [];
    if (!frames.length) warn(`${label} ไม่มีเฟรมอ้างขั้นตอน`);
    for (const f of frames) {
      if (typeof f.stage === "number" && (f.stage < -1 || f.stage >= Math.max(1, stageList.length))) {
        err(`${label} อ้างขั้นตอนที่ ${f.stage} ซึ่งไม่มีใน blueprint (มี ${stageList.length} ขั้นตอน)`);
      }
    }
    const stageIndex = frames[0]?.stage;
    if (typeof stageIndex === "number" && stageIndex >= 0 && partIds.size) {
      const focus = stageList[stageIndex]?.focus;
      if (Array.isArray(focus)) {
        for (const fid of focus) if (!partIds.has(String(fid))) warn(`${label} อ้างชิ้นส่วน "${String(fid)}" ที่ไม่มีใน blueprint`);
      }
      if (Array.isArray(focus) && !focus.length) warn(`${label} ขั้นตอนที่ ${stageIndex + 1} ไม่ได้กำหนด focus ชิ้นส่วน`);
    }

    if (shot.canvas?.blueprintId) refs.add(shot.canvas.blueprintId);
    const orbit = shot.camera?.orbit;
    if (orbit) {
      for (const key of ["from", "to"] as const) {
        const o = orbit[key];
        if (!o) continue;
        for (const v of [o.yaw, o.pitch, o.zoom]) {
          if (v !== undefined && !Number.isFinite(v)) err(`${label} ค่ากล้องต้องเป็นตัวเลข`);
        }
      }
    } else if (shot.camera?.from || shot.camera?.to) {
      for (const key of ["from", "to"] as const) {
        const c = shot.camera?.[key];
        if (c && (!Array.isArray(c.position) || c.position.length !== 3 || !Array.isArray(c.target) || c.target.length !== 3)) {
          err(`${label} camera.${key} ต้องมี position และ target ครบ 3 ค่า`);
        }
      }
    }
  });

  if (cursor > clip.duration + 1e-6) err("ช็อตยาวเกิน duration ของคลิป");
  if (refs.size > 1) err("ช็อตอ้าง blueprintId มากกว่าหนึ่งค่า");
  if (refs.size === 1 && clip.id && !refs.has(clip.id)) err("blueprintId ในช็อตไม่ตรงกับ clip.id");
  if (blueprintId && clip.id && blueprintId !== clip.id) warn("id ของ blueprint ไม่ตรงกับ clip.id");
  if (!blueprintId) warn("blueprint ไม่มี id — ใช้ได้ แต่ควรตั้ง id ให้ตรงกับ clip.id");
  const renderSource = clip.renderPipeline?.stages?.find((s) => s.name === "render_blueprint")?.input?.source;
  if (renderSource && clip.id && renderSource !== clip.id) warn("render_blueprint.source ไม่ตรงกับ clip.id");
  const blend = clip.motion?.blend;
  if (blend !== undefined && !(blend >= 0 && blend <= 3)) err("motion.blend ควรอยู่ระหว่าง 0–3 วินาที");

  return out;
}
