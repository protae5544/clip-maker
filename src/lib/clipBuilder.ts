import type { CaptionLayout, Clip, NarrationSegment, Shot } from "../../schemas/clip-schema";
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
  /** แผนพากย์ต่อ stage เรียงตาม index ของ info.stages */
  plans?: StagePlan[];
}

export interface ClipBuild {
  clip: Clip;
  blueprint: RawBlueprint;
  /** จำนวนวินาทีของแต่ละ stage เรียงตาม shot */
  seconds: number[];
}

export const CLIP_LOOKS: Record<"ink" | "blueprint" | "solid", ClipLook> = {
  ink: { mode: "line", paper: "ink", weight: 1, hatch: true, labels: true, xray: false, speed: 1 },
  blueprint: { mode: "line", paper: "blueprint", weight: 1, hatch: true, labels: true, xray: false, speed: 1 },
  solid: { mode: "solid", paper: "ink", weight: 1, hatch: true, labels: true, xray: false, speed: 1 },
};

export const DEFAULT_CAPTIONS: CaptionLayout = {
  position: "bottom",
  fontSize: 44,
  fontFamily: "IBM Plex Sans Thai",
  color: "#ffffff",
  backgroundColor: "#0b0e14cc",
  padding: [16, 30, 16, 30],
  lineHeight: 1.45,
  maxWidth: 1400,
  animation: { type: "fade", duration: 0.25 },
};

export const MAX_SHOT_SECONDS = 16;
export const MIN_SHOT_SECONDS = 2.5;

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

/** แบ่งข้อความยาวเป็นช่วงสั้น ๆ ให้พากย์และขึ้นคำบรรยายทีละท่อน */
export function splitNarration(text: string, start: number, end: number, fps: number): NarrationSegment[] {
  const clean = text.replace(/\s+/g, " ").trim();
  if (!clean) return [{ text: "", startTime: start, endTime: end }];
  const chunks: string[] = [];
  let rest = clean;
  while (rest.length > 84) {
    let cut = rest.lastIndexOf(" ", 84);
    if (cut < 40) {
      const punct = Math.max(rest.lastIndexOf(" ", 60), rest.lastIndexOf("ๆ", 70));
      cut = punct >= 40 ? punct + 1 : 80;
    }
    chunks.push(rest.slice(0, cut).trim());
    rest = rest.slice(cut).trim();
  }
  if (rest) chunks.push(rest);
  const totalChars = chunks.reduce((n, c) => n + c.length, 0) || 1;
  const snap = (t: number) => Math.round(t * fps) / fps;
  let cursor = start;
  return chunks.map((chunk) => {
    const span = ((end - start) * chunk.length) / totalChars;
    const seg = { text: chunk, startTime: snap(cursor), endTime: snap(cursor + span) };
    cursor += span;
    return seg;
  });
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
  const look: ClipLook = { ...CLIP_LOOKS.ink, ...options.look };
  const title = String(blueprint.title ?? info.title ?? "คลิปแบบวิศวกรรม");
  const stages = info.stages.length ? info.stages : [{ name: info.title || "ภาพรวม", desc: "", focus: [] }];
  const multi = info.stages.length > 0;
  const id = clipId(title, blueprint);

  const shots: Shot[] = [];
  const seconds: number[] = [];
  let cursor = 0;

  stages.forEach((stage, index) => {
    const plan = options.plans?.[index];
    const text = (plan?.text ?? defaultNarration(stage, index, stages.length)).trim();
    const dur = clamp(round(plan?.seconds || speakSeconds(text), 0.5), 1, 40);
    const start = round(cursor, 1 / fps);
    const end = round(cursor + dur, 1 / fps);
    shots.push({
      id: `shot_${index + 1}`,
      sceneId: "scene_1",
      startTime: start,
      endTime: end,
      narration: { text, segments: splitNarration(text, start, end, fps) },
      canvas: {
        type: "blueprint",
        blueprintId: id,
        frames: [
          { frame: Math.round(start * fps), timestamp: start, stage: multi ? index : -1 },
          { frame: Math.round(end * fps), timestamp: end, stage: multi ? index : -1 },
        ],
      },
    });
    seconds.push(dur);
    cursor = end;
  });

  const duration = round(cursor, 1 / fps);
  const clip: Clip = {
    id,
    title,
    description: `${blueprint.title ?? title}${info.stages.length ? ` · ${info.stages.length} ขั้นตอน` : ""}`,
    fps,
    duration,
    resolution: [1920, 1080],
    scenes: [{ id: "scene_1", name: title, startTime: 0, endTime: duration, shots }],
    captions: DEFAULT_CAPTIONS,
    renderPipeline: {
      stages: [
        {
          name: "render_blueprint",
          input: { type: "blueprint", source: id },
          output: { type: "frames", destination: "frames" },
          parameters: { size: 1920, look: { ...look } },
        },
        {
          name: "composite_clip",
          input: { type: "frames", source: "frames" },
          output: { type: "video", destination: `${id}.webm` },
          parameters: { fps, width: 1600, height: 900, captions: true },
        },
      ],
      outputFormat: { container: "webm", videoCodec: "vp9", audioCodec: "opus", bitrate: 6000, frameRate: fps },
    },
  };

  return { clip, blueprint: { ...blueprint, title }, seconds };
}
