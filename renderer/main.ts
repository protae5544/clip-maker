import type { CaptionLayout, Clip, ClipMotion, EaseName, NarrationSegment, Shot } from "../schemas/clip-schema";
import * as THREE from "three";
import { ArrayBufferTarget, Muxer } from "webm-muxer";
import { createEngine, type Engine, type Prepared, type ViewState } from "../src/engine/engine.js";
import { DEFAULT_CAPTIONS, DEFAULT_MOTION } from "../src/lib/clipBuilder";
import type { RawBlueprint } from "../src/lib/demos";
import { HANDOFF_LOAD, HANDOFF_READY, readHandoff, type ClipHandoff } from "../src/lib/handoff";
import { synthesize as edgeTtsSynthesize } from "../src/lib/edgeTts";
import "./style.css";

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T;

const stage = $<HTMLDivElement>("stage");
const host = $<HTMLDivElement>("host");
const captionEl = $<HTMLDivElement>("caption");
const emptyEl = $<HTMLDivElement>("empty");
const emptyText = $<HTMLParagraphElement>("emptyText");
const recordingEl = $<HTMLDivElement>("recording");
const recordText = $<HTMLSpanElement>("recordText");
const cancelExportBtn = $<HTMLButtonElement>("cancelExport");
const titleEl = $<HTMLHeadingElement>("clipTitle");
const metaEl = $<HTMLParagraphElement>("clipMeta");
const playBtn = $<HTMLButtonElement>("playBtn");
const restartBtn = $<HTMLButtonElement>("restartBtn");
const seekEl = $<HTMLInputElement>("seek");
const clockEl = $<HTMLSpanElement>("clock");
const ttsToggle = $<HTMLInputElement>("ttsToggle");
const statusEl = $<HTMLParagraphElement>("status");
const exportBtn = $<HTMLButtonElement>("exportBtn");
const srtBtn = $<HTMLButtonElement>("srtBtn");
const voiceBtn = $<HTMLButtonElement>("voiceBtn");
const exampleBtn = $<HTMLButtonElement>("exampleBtn");
const pumpBtn = $<HTMLButtonElement>("pumpBtn");
const brakeBtn = $<HTMLButtonElement>("brakeBtn");
const clipFile = $<HTMLInputElement>("clipFile");
const blueprintFile = $<HTMLInputElement>("blueprintFile");
const shotList = $<HTMLOListElement>("shots");
const sideNote = $<HTMLParagraphElement>("sideNote");

const LOOK: ViewState = { mode: "line", paper: "ink", weight: 1, hatch: true, spot: true, xray: false, labels: true, parallel: false, speed: 1, playing: false, author: "" };

let clip: Clip | null = null;
let blueprint: RawBlueprint | null = null;
let engine: Engine | null = null;
let prepared: Prepared | null = null;
let captionLayout: CaptionLayout | null = null;

let time = 0;
let duration = 0;
let playing = false;
let loopId = 0;
let lastTick = 0;
let ttsOn = true;
let exporting = false;
let exportAbort = false;

let activeStage = Number.NaN;
let activeShotId = "";
let activeSegKey = "";

/* เสียงพากย์จากไฟล์ (Edge TTS) — ถ้าไม่มีไฟล์ ระบบเดิมใช้เสียงเบราว์เซอร์ต่อ */
type VoiceShot = { file?: string; url?: string; duration: number; start?: number; end?: number };
type VoiceManifest = { clip?: string; voice?: string; shots: Record<string, VoiceShot> };
let voiceManifest: VoiceManifest | null = null;
const voiceEl = new Audio();
voiceEl.preload = "auto";

async function loadVoiceManifest(id: string) {
  voiceManifest = null;
  voiceEl.pause();
  voiceEl.removeAttribute("src");
  delete voiceEl.dataset.shot;
  try {
    const res = await fetch(`/voice/${encodeURIComponent(id)}/manifest.json`, { cache: "no-store" });
    if (res.ok) {
      const data = (await res.json()) as VoiceManifest;
      if (clip?.id === id && data?.shots) voiceManifest = data;
    }
  } catch {
    // ไม่มีไฟล์เสียง = ใช้เสียงเบราว์เซอร์ตามเดิม
  }
  syncVoiceBtn();
}

/** จูงเสียงพากย์ของช็อตให้ตรงเวลาคลิปทุกเฟรม (เล่นต่อเมื่อกดเล่น หยุดเมื่อหยุด) */
function syncVoice(shotId: string, offset: number) {
  const entry = voiceManifest?.shots[shotId];
  if (!entry || !playing || !ttsOn || exporting) {
    if (!voiceEl.paused) voiceEl.pause();
    return;
  }
  if (voiceEl.dataset.shot !== shotId) {
    voiceEl.dataset.shot = shotId;
    voiceEl.src = entry.url ?? `/${entry.file}`;
  }
  if (voiceEl.paused) {
    const from = offset;
    voiceEl
      .play()
      .then(() => {
        if (from > 0.3 && voiceEl.dataset.shot === shotId) {
          try {
            voiceEl.currentTime = Math.min(from, entry.duration);
          } catch {
            // ไฟล์เสียงยังโหลดไม่จบ ปล่อยให้เล่นจากต้นช็อต
          }
        }
      })
      .catch(() => {});
  } else if (Math.abs(voiceEl.currentTime - offset) > 0.4) {
    try {
      voiceEl.currentTime = Math.max(0, Math.min(offset, entry.duration));
    } catch {
      // ยัง seek ไม่ได้ในตอนนี้
    }
  }
}

interface ShotRef {
  shot: Shot;
  sceneName: string;
  index: number;
}

function allShots(): ShotRef[] {
  const list: ShotRef[] = [];
  clip?.scenes.forEach((scene) => scene.shots.forEach((shot) => list.push({ shot, sceneName: scene.name, index: list.length })));
  return list;
}

function shotAt(t: number): ShotRef | null {
  const list = allShots();
  if (!list.length) return null;
  return list.find((r) => t >= r.shot.startTime && t < r.shot.endTime) ?? list[list.length - 1];
}

/** เฟรมใน canvas เป็นเวลาแบบสัมบูรณ์ (เหมือนไฟล์ตัวอย่าง) แต่รองรับแบบนับจากต้นช็อตด้วย */
function stageOf(ref: ShotRef, t: number) {
  const frames = ref.shot.canvas?.frames ?? [];
  if (!frames.length) return -1;
  const absolute = frames.some((f) => (f.timestamp ?? 0) >= ref.shot.startTime - 1e-6 && (f.timestamp ?? 0) > 0.01 && ref.shot.startTime > 0.01);
  let stageIndex = frames[0].stage ?? -1;
  for (const f of frames) {
    const at = absolute ? (f.timestamp ?? 0) : (f.timestamp ?? 0) + ref.shot.startTime;
    if (at <= t + 1e-6 && typeof f.stage === "number") stageIndex = f.stage;
  }
  return stageIndex;
}

function segmentAt(shot: Shot, t: number): NarrationSegment | null {
  const segments = shot.narration?.segments ?? [];
  if (!segments.length) return shot.narration?.text ? { text: shot.narration.text, startTime: shot.startTime, endTime: shot.endTime } : null;
  return segments.find((s) => t >= s.startTime && t < s.endTime) ?? (t >= shot.endTime ? segments[segments.length - 1] : null);
}

function lookFor(c: Clip | null): ViewState {
  const render = c?.renderPipeline?.stages?.find((s) => s.name === "render_blueprint");
  const look = (render?.parameters as { look?: Partial<ViewState> } | undefined)?.look ?? {};
  return { ...LOOK, ...look, playing };
}

function motionFor(c: Clip | null): ClipMotion {
  const render = c?.renderPipeline?.stages?.find((s) => s.name === "render_blueprint");
  const fromPipe = (render?.parameters as { motion?: Partial<ClipMotion> } | undefined)?.motion ?? {};
  return { ...DEFAULT_MOTION, ...fromPipe, ...(c?.motion ?? {}) };
}

function setStatus(text: string, error = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle("error", error);
}

/* ---------- ผู้กำกับกล้อง ---------- */

const DEG = Math.PI / 180;
const clamp01 = (v: number) => Math.min(1, Math.max(0, v));

function ease(kind: EaseName | undefined, x: number) {
  const t = clamp01(x);
  switch (kind) {
    case "linear":
      return t;
    case "in":
      return t * t * t;
    case "out":
      return 1 - Math.pow(1 - t, 3);
    case "inOut":
      return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
    default:
      return t * t * t * (t * (t * 6 - 15) + 10);
  }
}

interface StageView {
  pos: THREE.Vector3;
  target: THREE.Vector3;
}

let viewCache = new Map<number, StageView>();
const camPos = new THREE.Vector3();
const camTarget = new THREE.Vector3();
const camOffset = new THREE.Vector3();
const absFrom = new THREE.Vector3();
const absTo = new THREE.Vector3();
const camSpherical = new THREE.Spherical();

function resetDirector() {
  viewCache = new Map();
}

function directorOn(): boolean {
  return Boolean(clip && blueprint && engine && prepared && motionFor(clip).enabled !== false);
}

function viewOf(stageIndex: number): StageView {
  const hit = viewCache.get(stageIndex);
  if (hit) return hit;
  const got = engine?.viewForStage(stageIndex);
  const view: StageView = got
    ? { pos: new THREE.Vector3(got.pos[0], got.pos[1], got.pos[2]), target: new THREE.Vector3(got.target[0], got.target[1], got.target[2]) }
    : { pos: new THREE.Vector3(110, 80, 150), target: new THREE.Vector3() };
  viewCache.set(stageIndex, view);
  return view;
}

/** ตำแหน่งกล้องที่เวลา t: เกลี่ยกรอบภาพข้ามขั้นตอนแบบนุ่ม + โคจรเบา ๆ + ซูมตามจังหวะคำบรรยาย */
function cameraAt(t: number): { pos: THREE.Vector3; target: THREE.Vector3 } | null {
  if (!directorOn()) return null;
  const shots = allShots();
  if (!shots.length) return null;
  const motion = motionFor(clip);
  const blend = Math.max(0.05, motion.blend ?? 1.15);

  // 1) น้ำหนักของแต่ละช็อต: smootherstep รอบรอยต่อ ทำให้ตำแหน่งและความเร็วกล้องต่อเนื่องทุกจุด
  camPos.set(0, 0, 0);
  camTarget.set(0, 0, 0);
  let weightSum = 0;
  const last = shots.length - 1;
  const boundary = (k: number) => ease("smooth", (t - shots[k].shot.startTime) / blend + 0.5);
  for (let k = 0; k <= last; k++) {
    const lo = k === 0 ? 0 : boundary(k);
    const hi = k === last ? 0 : boundary(k + 1);
    const w = k === 0 ? 1 - hi : k === last ? lo : lo - hi;
    if (w <= 0) continue;
    const view = viewOf(stageOf(shots[k], shots[k].shot.startTime));
    camPos.addScaledVector(view.pos, w);
    camTarget.addScaledVector(view.target, w);
    weightSum += w;
  }
  if (weightSum > 0) {
    camPos.divideScalar(weightSum);
    camTarget.divideScalar(weightSum);
  }

  const cur = shotAt(t) ?? shots[last];
  const span = Math.max(1e-3, cur.shot.endTime - cur.shot.startTime);
  const camShot = cur.shot.camera;
  let yaw = 0;
  let pitch = 0;
  let zoom = 1;

  if (camShot?.orbit) {
    const from = camShot.orbit.from ?? {};
    const to = camShot.orbit.to ?? from;
    const e = ease(camShot.orbit.ease ?? camShot.ease ?? motion.ease, (t - cur.shot.startTime) / span);
    yaw = (from.yaw ?? 0) + ((to.yaw ?? from.yaw ?? 0) - (from.yaw ?? 0)) * e;
    pitch = (from.pitch ?? 0) + ((to.pitch ?? from.pitch ?? 0) - (from.pitch ?? 0)) * e;
    const z0 = from.zoom ?? 1;
    zoom = z0 + ((to.zoom ?? z0) - z0) * e;
  } else if (camShot?.from && camShot?.to) {
    const e = ease(camShot.ease ?? motion.ease, (t - cur.shot.startTime) / span);
    absFrom.set(...camShot.from.position);
    absTo.set(...camShot.to.position);
    camPos.lerpVectors(absFrom, absTo, e);
    absFrom.set(...camShot.from.target);
    absTo.set(...camShot.to.target);
    camTarget.lerpVectors(absFrom, absTo, e);
  }

  // 2) หายใจตามจังหวะพากย์: กลางแต่ละประโยคกล้องขยับเข้าเล็กน้อยแล้วผ่อนกลับ (ความเร็วเป็นศูนย์ที่รอยต่อประโยค)
  const breathe = Math.max(0, motion.breathe ?? 0);
  if (breathe > 0) {
    const segs = cur.shot.narration?.segments ?? [];
    const seg = segs.find((s) => t >= s.startTime && t < s.endTime) ?? (t >= cur.shot.endTime ? segs[segs.length - 1] : segs[0]);
    if (seg && seg.endTime > seg.startTime) {
      const p = clamp01((t - seg.startTime) / (seg.endTime - seg.startTime));
      zoom *= 1 - breathe * Math.pow(Math.sin(Math.PI * p), 2);
    }
  }

  camOffset.copy(camPos).sub(camTarget);
  camSpherical.setFromVector3(camOffset);
  camSpherical.theta += yaw * DEG;
  camSpherical.phi = Math.min(Math.PI - 0.14, Math.max(0.14, camSpherical.phi - pitch * DEG));
  camSpherical.radius *= zoom;
  camOffset.setFromSpherical(camSpherical).add(camTarget);
  return { pos: camOffset.clone(), target: camTarget.clone() };
}

function driveCamera(t: number) {
  if (!engine || !prepared) return;
  engine.setClock(t);
  const cam = cameraAt(t);
  if (cam) engine.setCamera([cam.pos.x, cam.pos.y, cam.pos.z], [cam.target.x, cam.target.y, cam.target.z]);
}

/* ---------- เสียงพากย์ ---------- */

const THAI_CHARS_PER_SEC = 12.5;

/** เทียบอัตราการพูดกับเวลาของแต่ละช่วงคำบรรยาย เพื่อให้เสียงจบพอดีกับภาพ */
function speechRate(text: string, seconds: number) {
  const chars = text.replace(/\s+/g, "").length;
  if (!chars || !(seconds > 0)) return 1;
  const natural = 0.55 + chars / THAI_CHARS_PER_SEC;
  return Math.min(1.35, Math.max(0.78, Math.round((natural / seconds) * 100) / 100));
}

function speak(text: string, seconds = 0) {
  const synth = window.speechSynthesis;
  if (!synth || !text || !ttsOn || exporting) return;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "th-TH";
  utter.rate = speechRate(text, seconds);
  utter.pitch = 1;
  const voice = synth.getVoices().find((v) => v.lang?.toLowerCase().startsWith("th"));
  if (voice) utter.voice = voice;
  synth.speak(utter);
}

function hushSpeech() {
  try {
    window.speechSynthesis?.cancel();
  } catch {
    // บางเบราว์เซอร์ไม่มี speechSynthesis
  }
  if (!voiceEl.paused) voiceEl.pause();
  delete voiceEl.dataset.shot;
}

/* ---------- สร้างเสียงพากย์: /api/tts (host ที่มี server) → Edge WS ตรง (เฉพาะ Edge) ---------- */

const TTS_VOICE = "th-TH-NiwatNeural";
let voiceBusy = false;
let apiTtsRetryAt = 0;
let generatedVoiceUrls: string[] = [];

function revokeGeneratedVoiceUrls() {
  for (const url of generatedVoiceUrls) URL.revokeObjectURL(url);
  generatedVoiceUrls = [];
}

// เซิร์ฟเวอร์ Edge TTS ต้องการ User-Agent ที่มี "Edg/" — เบราว์เซอร์อื่นแก้ header ไม่ได้
const edgeDirectOk = /Edg\//.test(navigator.userAgent);

async function ttsBlob(text: string, ratePct: number): Promise<Blob> {
  if (Date.now() >= apiTtsRetryAt) {
    try {
      const res = await fetch(`/api/tts?text=${encodeURIComponent(text)}&voice=${encodeURIComponent(TTS_VOICE)}&rate=${ratePct}`);
      const type = res.headers.get("content-type") ?? "";
      if (res.ok && type.includes("audio")) {
        apiTtsRetryAt = 0;
        return res.blob();
      }
      apiTtsRetryAt = Date.now() + 60_000;
    } catch {
      apiTtsRetryAt = Date.now() + 60_000;
    }
  }
  if (edgeDirectOk) {
    const bytes = await edgeTtsSynthesize(text, TTS_VOICE, ratePct);
    return new Blob([bytes as BlobPart], { type: "audio/mpeg" });
  }
  throw new Error(
    "โฮสต์แบบ static สร้างเสียงผ่านเซิร์ฟเวอร์ไม่ได้ — เปิดหน้านี้ด้วย Microsoft Edge (สร้างเสียง Edge TTS ได้ในตัวเบราว์เซอร์) " +
      "หรือรัน `bun run voice` บนเครื่องแล้ววางไฟล์เสียงไว้ใน public/voice",
  );
}

/** สร้างเสียงแล้วปรับ rate จนจบพอดีเวลาช็อต (ตรรกะเดียวกับ scripts/tts.py) */
async function fitShotVoice(text: string, windowSec: number, ctx: AudioContext) {
  let rate = 0;
  let blob: Blob | null = null;
  let dur = 0;
  for (let i = 0; i < 4; i++) {
    blob = await ttsBlob(text, rate);
    const buf = await ctx.decodeAudioData(await blob.arrayBuffer());
    dur = buf.duration;
    if (Math.abs(dur - windowSec) <= Math.max(0.35, windowSec * 0.12)) break;
    if (dur > windowSec) {
      const need = Math.ceil((dur / windowSec - 1) * 100 * 1.2) + 4;
      rate = Math.min(70, Math.max(rate + 5, need));
    } else if (dur < windowSec * 0.72 && rate > -35) {
      rate = Math.max(-35, rate - Math.max(8, Math.ceil((1 - dur / windowSec) * 45)));
    } else break;
  }
  if (!blob) throw new Error("สร้างเสียงไม่ได้");
  return { blob, dur: Math.min(dur, windowSec) };
}

function scaleSegments(segs: NarrationSegment[], shotStart: number, factor: number): NarrationSegment[] {
  const out: NarrationSegment[] = [];
  for (const s of segs) {
    const start = shotStart + (s.startTime - shotStart) * factor;
    const end = shotStart + (s.endTime - shotStart) * factor;
    if (end > start) out.push({ ...s, startTime: Math.round(start * 1000) / 1000, endTime: Math.round(end * 1000) / 1000 });
  }
  return out;
}

const narratedShots = () => allShots().filter((r) => String(r.shot.narration?.text ?? "").trim());

function syncVoiceBtn() {
  const need = Boolean(clip) && narratedShots().some((r) => !voiceManifest?.shots[r.shot.id]);
  voiceBtn.disabled = !need || voiceBusy || exporting;
  voiceBtn.textContent = voiceBusy ? "กำลังสร้างเสียง…" : "สร้างเสียงพากย์";
}

async function generateVoice() {
  const c = clip;
  if (!c || voiceBusy || exporting) return;
  const shots = narratedShots();
  if (!shots.length) {
    setStatus("คลิปนี้ไม่มีบทพากย์ให้สร้างเสียง", true);
    return;
  }
  voiceBusy = true;
  syncVoiceBtn();
  const manifest: VoiceManifest = { clip: c.id, voice: TTS_VOICE, shots: {} };
  const nextUrls: string[] = [];
  const ctx = new AudioContext();
  try {
    for (let i = 0; i < shots.length; i++) {
      const { shot } = shots[i];
      const text = String(shot.narration?.text ?? "").trim();
      const start = shot.startTime;
      const end = shot.endTime;
      const windowSec = end - start;
      setStatus(`กำลังสร้างเสียงช็อต ${i + 1}/${shots.length}…`);
      const { blob, dur } = await fitShotVoice(text, windowSec, ctx);
      const url = URL.createObjectURL(blob);
      nextUrls.push(url);
      manifest.shots[shot.id] = { url, duration: dur, start, end };
      const segs = shot.narration?.segments?.length ? shot.narration.segments : [{ text, startTime: start, endTime: end }];
      shot.narration = { text, segments: scaleSegments(segs, start, windowSec > 0 ? dur / windowSec : 1) };
    }
    revokeGeneratedVoiceUrls();
    generatedVoiceUrls = nextUrls;
    voiceManifest = manifest;
    setStatus(`สร้างเสียงพากย์ ${shots.length} ช็อตเสร็จแล้ว กดเล่นหรือบันทึกวิดีโอได้เลย`);
  } catch (err) {
    for (const url of nextUrls) URL.revokeObjectURL(url);
    setStatus(`สร้างเสียงไม่สำเร็จ: ${err instanceof Error ? err.message : String(err)}`, true);
  } finally {
    await ctx.close().catch(() => {});
    voiceBusy = false;
    syncVoiceBtn();
  }
}

/* ---------- คำบรรยาย ---------- */

function layoutCaptions(c: Clip | null): CaptionLayout | null {
  if (!c) return null;
  const raw = (c as { captions?: unknown }).captions;
  if (raw === false) return null;
  if (raw && typeof raw === "object") return { ...DEFAULT_CAPTIONS, ...(raw as Partial<CaptionLayout>) };
  return { ...DEFAULT_CAPTIONS };
}

/** ช่องคำบรรยาย: ถ้ามีกรอบชื่อแบบมุมขวาล่าง ให้ย้ายคำบรรยายไปกึ่งกลางฝั่งซ้ายเพื่อไม่ให้ทับกัน */
function captionFrame() {
  const sheet = engine?.sheetHeight?.() ?? 0;
  return sheet > 0 ? { center: 0.31, maxFrac: 0.58 } : { center: 0.5, maxFrac: 0.86 };
}

function styleCaptions() {
  if (!captionLayout) {
    captionEl.style.display = "none";
    return;
  }
  captionEl.style.display = "";
  const resW = clip?.resolution?.[0] ?? 1920;
  const k = Math.max(0.35, stage.clientWidth / resW);
  const l = captionLayout;
  const frame = captionFrame();
  const [pt, pr, pb, pl] = l.padding ?? [16, 30, 16, 30];
  captionEl.style.fontSize = `${Math.max(1, l.fontSize * k)}px`;
  captionEl.style.lineHeight = String(l.lineHeight ?? 1.45);
  captionEl.style.color = l.color || "#ffffff";
  captionEl.style.background = l.backgroundColor || "transparent";
  captionEl.style.padding = `${pt * k}px ${pr * k}px ${pb * k}px ${pl * k}px`;
  captionEl.style.left = `${frame.center * 100}%`;
  captionEl.style.maxWidth = `${Math.min(frame.maxFrac * 100, ((l.maxWidth || 1400) / resW) * 100)}%`;
  captionEl.style.bottom = l.position === "top" || l.position === "middle" ? "" : `${Math.max(10, 56 * k)}px`;
  captionEl.style.top = l.position === "top" ? `${Math.max(10, 44 * k)}px` : l.position === "middle" ? "50%" : "";
  captionEl.style.transform = l.position === "middle" ? "translate(-50%, -50%)" : "translateX(-50%)";
}

function showCaption(text: string) {
  if (captionEl.classList.contains("show") && captionEl.textContent === text) return;
  captionEl.textContent = text;
  captionEl.classList.toggle("show", Boolean(text) && !exporting);
}

/* ---------- เวลาและหน้าจอ ---------- */

function updateClock() {
  const total = duration || 0;
  seekEl.max = String(total);
  if (!exporting) seekEl.value = String(Math.min(time, total));
  clockEl.textContent = `${time.toFixed(1)} / ${total.toFixed(1)} วิ`;
  const pct = total > 0 ? Math.min(100, (time / total) * 100) : 0;
  seekEl.style.setProperty("--p", `${pct}%`);
}

function markShotButton() {
  for (const el of shotList.querySelectorAll<HTMLButtonElement>(".shot")) {
    el.setAttribute("aria-current", el.dataset.shot === activeShotId ? "true" : "false");
  }
}

function applyTime(t: number, opts: { reveal?: boolean } = {}) {
  if (!clip) return;
  time = Math.min(Math.max(t, 0), duration);
  const ref = shotAt(time);
  if (ref) {
    const nextStage = stageOf(ref, time);
    if (nextStage !== activeStage) {
      activeStage = nextStage;
      if (engine && prepared) engine.setStage(nextStage, directorOn());
    }
    if (opts.reveal && engine) engine.redraw();
    driveCamera(time);
    const seg = segmentAt(ref.shot, time);
    const key = `${ref.shot.id}|${seg?.startTime ?? ""}|${seg?.text ?? ""}`;
    if (key !== activeSegKey) {
      activeSegKey = key;
      showCaption(seg?.text ?? "");
      const hasFile = Boolean(voiceManifest?.shots[ref.shot.id]);
      if (playing && seg?.text && !hasFile) speak(seg.text, seg.endTime - seg.startTime);
    }
    syncVoice(ref.shot.id, time - ref.shot.startTime);
    if (ref.shot.id !== activeShotId) {
      activeShotId = ref.shot.id;
      markShotButton();
    }
  }
  updateClock();
}

const PLAY_ICON = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M4 2.5v11l9-5.5z" fill="currentColor"/></svg>';
const PAUSE_ICON = '<svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><rect x="3.5" y="2.5" width="3" height="11" rx="0.8" fill="currentColor"/><rect x="9.5" y="2.5" width="3" height="11" rx="0.8" fill="currentColor"/></svg>';

function setPlayButton() {
  playBtn.innerHTML = `${playing ? PAUSE_ICON : PLAY_ICON}<span>${playing ? "หยุด" : "เล่น"}</span>`;
  playBtn.setAttribute("aria-label", playing ? "หยุดชั่วคราว" : "เล่นคลิป");
}

function loop(now: number) {
  loopId = requestAnimationFrame(loop);
  const dt = Math.min(0.1, Math.max(0, (now - lastTick) / 1000));
  lastTick = now;
  if (!playing) return;
  const next = time + dt;
  if (next >= duration) {
    applyTime(duration);
    pause();
    return;
  }
  applyTime(next);
}

function play() {
  if (!clip || !engine || !prepared || !duration) {
    setStatus("ยังเล่นไม่ได้ ต้องมีทั้ง clip.json และ blueprint.json", true);
    return;
  }
  if (time >= duration - 0.05) {
    activeStage = Number.NaN;
    activeSegKey = "";
    applyTime(0, { reveal: true });
  }
  playing = true;
  hushSpeech();
  engine.set({ playing: true });
  setPlayButton();
  lastTick = performance.now();
  if (!loopId) loopId = requestAnimationFrame(loop);
  setStatus("กำลังเล่น");
}

function pause() {
  playing = false;
  hushSpeech();
  engine?.set({ playing: false });
  activeSegKey = "";
  setPlayButton();
  if (time >= duration - 0.05) setStatus("จบคลิป กดเล่นเพื่อดูซ้ำ");
}

function seek(t: number) {
  if (!clip) return;
  hushSpeech();
  activeSegKey = "";
  activeStage = Number.NaN;
  applyTime(t, { reveal: t < 0.05 });
}

/* ---------- เอนจิน ---------- */

function ensureEngine(): boolean {
  if (engine) return true;
  try {
    engine = createEngine(host, { ...lookFor(clip), playing: false, author: "" });
    return true;
  } catch {
    setStatus("เบราว์เซอร์นี้เปิด WebGL ไม่ได้ ลองใช้ Chrome, Edge หรือ Safari รุ่นล่าสุด", true);
    return false;
  }
}

function loadBlueprint(bp: RawBlueprint) {
  blueprint = bp;
  if (!ensureEngine() || !engine) return;
  try {
    prepared = engine.load(bp, { author: "" });
  } catch (err) {
    prepared = null;
    setStatus(`เอนจินอ่าน blueprint ไม่ได้: ${err instanceof Error ? err.message : String(err)}`, true);
    return;
  }
  if (!prepared.parts.length && !prepared.stats.flows) {
    setStatus("blueprint นี้ไม่มีชิ้นส่วนให้วาด", true);
    return;
  }
  engine.set(lookFor(clip));
  resetDirector();
  activeStage = Number.NaN;
  activeSegKey = "";
  activeShotId = "";
  emptyEl.hidden = true;
  styleCaptions();
  applyTime(Math.min(time, duration), { reveal: true });
  syncReady();
}

function syncReady() {
  const ready = Boolean(clip && blueprint && engine && prepared && duration > 0);
  playBtn.disabled = !ready;
  restartBtn.disabled = !ready;
  seekEl.disabled = !ready;
  exportBtn.disabled = !ready || exporting;
  if (ready) setStatus("พร้อมเล่น");
}

/* ---------- โหลดคลิป ---------- */

function renderShots() {
  shotList.replaceChildren();
  const list = allShots();
  list.forEach((ref) => {
    const li = document.createElement("li");
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "shot";
    btn.dataset.shot = ref.shot.id;
    btn.setAttribute("aria-current", ref.shot.id === activeShotId ? "true" : "false");
    btn.title = `ไปที่ ${ref.shot.startTime.toFixed(1)} วินาที`;
    const t = document.createElement("span");
    t.className = "t";
    t.textContent = `${ref.shot.startTime.toFixed(1)}s`;
    const n = document.createElement("span");
    n.className = "n";
    const sceneLabel = ref.sceneName && ref.sceneName !== clip?.title ? ref.sceneName : "";
    n.textContent = sceneLabel ? `ช็อตที่ ${ref.index + 1} · ${sceneLabel}` : `ช็อตที่ ${ref.index + 1}`;
    const d = document.createElement("span");
    d.className = "d";
    d.textContent = ref.shot.narration?.text || "—";
    btn.append(t, n, d);
    btn.addEventListener("click", () => {
      if (exporting) return;
      seek(ref.shot.startTime);
    });
    li.append(btn);
    shotList.append(li);
  });
  const segs = list.reduce((n, r) => n + (r.shot.narration?.segments?.length ?? 0), 1);
  sideNote.textContent = list.length
    ? `คลิปนี้มี ${list.length} ช็อต ${segs} ช่วงคำบรรยาย กล้องจะเคลื่อนตามแต่ละประโยคให้เอง เลือกช็อตเพื่อกระโดดไปดูได้`
    : "ยังไม่มีคลิปในเครื่อง เปิดไฟล์จากแท็บสร้างคลิป หรือโหลดตัวอย่างก่อน";
}

function applyClip(next: Clip | null) {
  clip = next;
  captionLayout = layoutCaptions(next);
  revokeGeneratedVoiceUrls();
  activeShotId = "";
  activeSegKey = "";
  activeStage = Number.NaN;
  time = 0;
  duration = next?.duration ?? 0;
  if (next?.id) void loadVoiceManifest(next.id);
  else {
    voiceManifest = null;
    voiceEl.pause();
    syncVoiceBtn();
  }
  resetDirector();
  if (next) {
    const shotCount = allShots().length;
    titleEl.textContent = next.title || "คลิปไม่มีชื่อ";
    metaEl.textContent = `${next.duration.toFixed(1)} วิ · ${next.fps} fps · ${shotCount} ช็อต${next.description ? ` · ${next.description}` : ""}`;
    document.title = `${next.title || "คลิป"} · Clip Renderer`;
    showCaption("");
    styleCaptions();
    updateClock();
    srtBtn.disabled = !allShots().some((r) => (r.shot.narration?.segments ?? []).some((s) => String(s.text ?? "").trim()));
  } else {
    const empty = !blueprint;
    updateClock();
    srtBtn.disabled = true;
    if (empty) titleEl.textContent = "ยังไม่มีคลิป";
  }
  renderShots();
  syncReady();
  if (clip && blueprint && engine && prepared) applyTime(0, { reveal: true });
  if (clip && !blueprint) {
    emptyEl.hidden = false;
    emptyText.textContent = "มี clip.json แล้ว เปิด blueprint.json ของคลิปนี้ต่อได้เลย";
    setStatus("ยังขาด blueprint.json", true);
  } else if (!clip && blueprint) {
    emptyEl.hidden = false;
    emptyText.textContent = "มี blueprint แล้ว เปิด clip.json ของคลิปนี้ต่อได้เลย";
    setStatus("ยังขาด clip.json", true);
  }
}

function setBoth(pair: ClipHandoff) {
  const hasBlueprint = Boolean(pair.blueprint);
  blueprint = null;
  if (pair.clip) {
    applyClip(pair.clip);
    if (hasBlueprint) loadBlueprint(pair.blueprint);
  } else if (hasBlueprint) {
    applyClip(null);
    loadBlueprint(pair.blueprint);
  }
  syncReady();
}

async function fetchJson(url: string): Promise<unknown> {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`โหลด ${url} ไม่สำเร็จ (${res.status})`);
  return res.json();
}

async function loadExample(name: "gear-shift" | "pump-cutaway" | "motorcycle-brake" = "gear-shift") {
  setStatus(`กำลังโหลดตัวอย่าง ${name}…`);
  try {
    const [clipData, blueprintData] = await Promise.all([
      fetchJson(`/examples/${name}/clip.json`),
      fetchJson(`/examples/${name}/blueprint.json`),
    ]);
    setBoth({ clip: clipData as Clip, blueprint: blueprintData as RawBlueprint });
    setStatus("โหลดตัวอย่างแล้ว กดเล่นได้เลย");
  } catch (err) {
    setStatus(`โหลดตัวอย่างไม่สำเร็จ: ${err instanceof Error ? err.message : String(err)}`, true);
  }
}

function readFile<T>(input: HTMLInputElement, apply: (data: T) => void, label: string) {
  input.addEventListener("change", async () => {
    const file = input.files?.[0];
    if (!file) return;
    try {
      const data = JSON.parse(await file.text()) as T;
      if (data && typeof data === "object") apply(data);
      else throw new Error("ไฟล์ว่าง");
    } catch (err) {
      setStatus(`อ่าน ${label} ไม่ได้: ${err instanceof Error ? err.message : String(err)}`, true);
    } finally {
      input.value = "";
    }
  });
}

readFile<Clip>(clipFile, (data) => {
  if (!Array.isArray((data as Clip).scenes)) {
    setStatus("ไฟล์นี้ไม่ใช่ clip.json (ไม่มี scenes)", true);
    return;
  }
  applyClip(data);
  if (blueprint) syncReady();
  setStatus(blueprint ? "โหลดคลิปแล้ว" : "โหลด clip แล้ว เปิด blueprint.json ต่อ");
}, "clip.json");

readFile<RawBlueprint>(blueprintFile, (data) => {
  loadBlueprint(data);
}, "blueprint.json");

/* ---------- ภาพที่ส่งออกวิดีโอ ---------- */

function roundRect(ctx: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) {
  ctx.beginPath();
  ctx.moveTo(x + r, y);
  ctx.arcTo(x + w, y, x + w, y + h, r);
  ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r);
  ctx.arcTo(x, y, x + w, y, r);
  ctx.closePath();
}

interface CaptionLayer {
  text: string;
  alpha: number;
  /** ระยะยกขึ้นเป็นสัดส่วนของความสูงภาพ (บวก = ยังต่ำอยู่ แล้วจะเลื่อนขึ้น) */
  rise: number;
}

/** คำบรรยายที่เวลา t: ประโยคใหม่จางเข้า-ยกขึ้นช้า ๆ พร้อมประโยคเก่าจางออก (crossfade) */
function captionLayers(t: number): CaptionLayer[] {
  const ref = shotAt(t);
  if (!ref || !captionLayout) return [];
  const segs = ref.shot.narration?.segments ?? [];
  if (!segs.length) {
    const text = ref.shot.narration?.text ?? "";
    return text ? [{ text, alpha: 1, rise: 0 }] : [];
  }
  const idx = segs.findIndex((s) => t >= s.startTime && t < s.endTime);
  if (idx < 0) return [];
  const seg = segs[idx];
  const dur = Math.max(0.05, captionLayout.animation?.duration ?? 0.28);
  const k = ease("out", (t - seg.startTime) / dur);
  const layers: CaptionLayer[] = [];
  if (idx > 0 && k < 1) layers.push({ text: segs[idx - 1].text, alpha: 1 - k, rise: 0 });
  layers.push({ text: seg.text, alpha: k, rise: (1 - k) * 0.014 });
  return layers.filter((l) => l.text && l.alpha > 0.01);
}

function drawCaptionOnCanvas(ctx: CanvasRenderingContext2D, text: string, W: number, H: number, alpha = 1, rise = 0) {
  const l = captionLayout ?? DEFAULT_CAPTIONS;
  const resW = clip?.resolution?.[0] ?? 1920;
  const k = W / resW;
  const size = Math.max(1, l.fontSize * k);
  const frame = captionFrame();
  const centerX = W * frame.center;
  const maxBox = W * frame.maxFrac;
  ctx.save();
  ctx.globalAlpha = alpha;
  ctx.font = `500 ${size}px "IBM Plex Sans Thai", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const maxW = Math.min(maxBox - 40, (l.maxWidth || 1400) * k);
  const lines: string[] = [];
  let line = "";
  for (const ch of text.replace(/\s+/g, " ").trim()) {
    if (line && ctx.measureText(line + ch).width > maxW) {
      lines.push(line);
      line = ch === " " ? "" : ch;
    } else line += ch;
  }
  if (line) lines.push(line);
  if (!lines.length) {
    ctx.restore();
    return;
  }
  const lineH = size * (l.lineHeight || 1.45);
  const [pt, pr, pb] = l.padding ?? [16, 30, 16, 30];
  const padX = pr * k;
  const padY = pt * k;
  const textW = Math.max(...lines.map((s) => ctx.measureText(s).width));
  const boxW = Math.min(maxBox, textW + padX * 2);
  const boxH = lines.length * lineH + padY + pb * k;
  const margin = 46 * k;
  const x = centerX - boxW / 2;
  const y = (l.position === "top" ? margin : l.position === "middle" ? (H - boxH) / 2 : H - boxH - margin) + rise * H;
  ctx.fillStyle = l.backgroundColor || "rgba(11,14,20,0.82)";
  roundRect(ctx, x, y, boxW, boxH, 8 * k);
  ctx.fill();
  ctx.fillStyle = l.color || "#ffffff";
  lines.forEach((s, i) => ctx.fillText(s, centerX, y + padY + lineH * i + lineH / 2));
  ctx.restore();
}

function drawCaptionsAt(ctx: CanvasRenderingContext2D, t: number, W: number, H: number) {
  for (const layer of captionLayers(t)) drawCaptionOnCanvas(ctx, layer.text, W, H, layer.alpha, layer.rise);
}

/* ---------- บันทึกวิดีโอ ---------- */

interface EncoderChoice {
  codec: string;
  muxer: "V_VP9" | "V_VP8";
}

async function pickEncoder(W: number, H: number, fps: number): Promise<EncoderChoice | null> {
  if (typeof VideoEncoder === "undefined" || typeof VideoFrame === "undefined") return null;
  const candidates: EncoderChoice[] = [
    { codec: "vp09.00.10.08", muxer: "V_VP9" },
    { codec: "vp8", muxer: "V_VP8" },
  ];
  for (const c of candidates) {
    try {
      const res = await VideoEncoder.isConfigSupported({ codec: c.codec, width: W, height: H, bitrate: 8_000_000, framerate: fps });
      if (res.supported) return c;
    } catch {
      // รหัสนี้ไม่รองรับ ลองตัวถัดไป
    }
  }
  return null;
}

function pickMime() {
  const options = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
  return options.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m)) ?? "";
}

function exportSize(c: Clip) {
  const W = Math.min(1600, c.resolution?.[0] ?? 1600);
  const H = Math.round((W * (c.resolution?.[1] ?? 1080)) / (c.resolution?.[0] ?? 1920));
  return { W, H };
}

let exportStage = Number.NaN;

function drawComposite(ctx: CanvasRenderingContext2D, W: number, H: number, t: number) {
  if (!engine) return;
  const scale = W / Math.max(1, stage.clientWidth);
  const snap = engine.snapshot(scale, true);
  ctx.fillStyle = "#0b0e14";
  ctx.fillRect(0, 0, W, H);
  if (snap) ctx.drawImage(snap, 0, 0, W, H);
  drawCaptionsAt(ctx, t, W, H);
}

/** เตรียมเอนจินให้เริ่มจากเฟรมแรกเหมือนกันทุกครั้ง: โฟกัสเข้าที่ก่อน แล้วค่อยเริ่มวาดเส้นใหม่ */
function primeEngineForExport() {
  if (!engine) return;
  exportStage = Number.NaN;
  engine.set({ playing: true });
  engine.setClock(0);
  const first = shotAt(0);
  if (first) {
    const st = stageOf(first, 0);
    exportStage = st;
    engine.setStage(st, true);
  }
  for (let k = 0; k < 12; k++) engine.step(0.08);
  engine.redraw();
  engine.setStage(exportStage, true);
}

/**
 * อัดเฟรมแบบกำหนดเวลาเองทีละเฟรม (WebCodecs) — ไม่ขึ้นกับความเร็วเครื่อง
 * เฟรมทุกเฟรมอยู่ที่ i/fps เป๊ะ ภาพนิ่งไม่กระตุก และได้บิตเรตสูงกว่า MediaRecorder
 */
/**
 * ประกอบเสียงพากย์ทุกช็อต (จาก public/voice) เป็น PCM ยาวเท่าคลิป
 * คืน null เมื่อคลิปนี้ยังไม่มีไฟล์เสียง = วิดีโอเหมือนเดิม
 */
async function buildVoicePcm(c: Clip): Promise<{ left: Float32Array<ArrayBuffer>; right: Float32Array<ArrayBuffer>; frames: number } | null> {
  if (!voiceManifest) return null;
  const SR = 48000;
  const total = Math.ceil(c.duration * SR);
  const left = new Float32Array(total);
  const right = new Float32Array(total);
  const ctx = new AudioContext({ sampleRate: SR });
  let any = false;
  try {
    for (const entry of Object.values(voiceManifest.shots)) {
      if (exportAbort) return null;
      const src = entry?.url ?? (entry?.file ? `/${entry.file}` : "");
      if (!src) continue;
      try {
        const res = await fetch(src);
        if (!res.ok) continue;
        const buf = await ctx.decodeAudioData(await res.arrayBuffer());
        const start = Math.max(0, Math.round((entry.start ?? 0) * SR));
        const window = entry.end !== undefined && entry.start !== undefined ? Math.round((entry.end - entry.start) * SR) : buf.length;
        const n = Math.min(buf.length, window, total - start);
        if (n <= 0) continue;
        const L = buf.getChannelData(0);
        const R = buf.numberOfChannels > 1 ? buf.getChannelData(1) : L;
        for (let i = 0; i < n; i++) {
          left[start + i] += L[i];
          right[start + i] += R[i];
        }
        any = true;
      } catch {
        // ไฟล์เสียงอ่านไม่ได้ = ข้ามช็อตนั้น
      }
    }
  } finally {
    await ctx.close().catch(() => {});
  }
  return any ? { left, right, frames: total } : null;
}

/** ป้อน PCM เข้า AudioEncoder (Opus 20 มิลลิวินาทีต่อชิ้น) แล้วส่งเข้า muxer */
async function encodeVoiceAudio(
  pcm: { left: Float32Array<ArrayBuffer>; right: Float32Array<ArrayBuffer>; frames: number },
  add: (chunk: EncodedAudioChunk, meta?: EncodedAudioChunkMetadata) => void,
) {
  const SR = 48000;
  const supported = await AudioEncoder.isConfigSupported({ codec: "opus", sampleRate: SR, numberOfChannels: 2, bitrate: 96_000 }).catch(() => null);
  if (!supported?.supported) return false;
  let failure: unknown = null;
  const encoder = new AudioEncoder({
    output: add,
    error: (e) => {
      failure = e;
    },
  });
  encoder.configure({ codec: "opus", sampleRate: SR, numberOfChannels: 2, bitrate: 96_000 });
  const CHUNK = 960;
  for (let off = 0; off < pcm.frames && !failure && !exportAbort; off += CHUNK) {
    const n = Math.min(CHUNK, pcm.frames - off);
    const data = new Float32Array(n * 2);
    data.set(pcm.left.subarray(off, off + n), 0);
    data.set(pcm.right.subarray(off, off + n), n);
    const frame = new AudioData({
      format: "f32-planar",
      sampleRate: SR,
      numberOfFrames: n,
      numberOfChannels: 2,
      timestamp: Math.round((off * 1e6) / SR),
      data,
    });
    encoder.encode(frame);
    frame.close();
    if (encoder.encodeQueueSize > 48) await new Promise((r) => setTimeout(r, 0));
  }
  await encoder.flush();
  encoder.close();
  if (failure) throw failure;
  return true;
}

async function encodeFrames(enc: EncoderChoice, comp: HTMLCanvasElement, ctx: CanvasRenderingContext2D, W: number, H: number, fps: number): Promise<Blob | null> {
  const c = clip;
  const eng = engine;
  if (!c || !eng) return null;
  const kbps = Math.max(2000, Math.min(20000, c.renderPipeline?.outputFormat?.bitrate ?? 8000));
  const target = new ArrayBufferTarget();
  recordText.textContent = "กำลังเตรียมเสียงพากย์…";
  const pcm = await buildVoicePcm(c);
  if (exportAbort) return null;
  const muxer = new Muxer({
    target,
    video: { codec: enc.muxer, width: W, height: H, frameRate: fps },
    ...(pcm ? { audio: { codec: "A_OPUS" as const, numberOfChannels: 2, sampleRate: 48000 } } : {}),
  });
  let failure: unknown = null;
  const encoder = new VideoEncoder({
    output: (chunk, meta) => muxer.addVideoChunk(chunk, meta),
    error: (e) => {
      failure = e;
    },
  });
  encoder.configure({ codec: enc.codec, width: W, height: H, bitrate: kbps * 1000, framerate: fps });

  const total = Math.max(1, Math.round(c.duration * fps));
  const keyEvery = Math.max(1, Math.round(fps * 2));
  eng.freeze(true);
  primeEngineForExport();

  let aborted = false;
  for (let i = 0; i < total; i++) {
    if (exportAbort) {
      aborted = true;
      break;
    }
    const t = i / fps;
    applyTime(t);
    eng.step(1 / fps);
    drawComposite(ctx, W, H, t);
    const frame = new VideoFrame(comp, { timestamp: Math.round((i * 1e6) / fps), duration: Math.round(1e6 / fps) });
    encoder.encode(frame, { keyFrame: i % keyEvery === 0 });
    frame.close();
    if (failure) break;
    if (i % 4 === 0) {
      recordText.textContent = `กำลังเรนเดอร์ ${Math.round(((i + 1) / total) * 100)}% (${i + 1}/${total} เฟรม)`;
      while (encoder.encodeQueueSize > 6 && !exportAbort) await new Promise((r) => setTimeout(r, 4));
      await new Promise((r) => setTimeout(r, 0));
    }
  }

  if (aborted || exportAbort) {
    try {
      encoder.close();
    } catch {
      // ปิด encoder ที่ยังทำงานไม่จบ
    }
    return null;
  }
  await encoder.flush();
  encoder.close();
  if (failure) throw failure;
  if (pcm) {
    recordText.textContent = "กำลังฝังเสียงพากย์ลงวิดีโอ…";
    await encodeVoiceAudio(pcm, (chunk, meta) => muxer.addAudioChunk(chunk, meta));
  }
  muxer.finalize();
  return new Blob([target.buffer], { type: "video/webm" });
}

/** ทางสำรองสำหรับเบราว์เซอร์ที่ไม่มี WebCodecs: อัดตามเวลาจริงด้วย MediaRecorder */
async function recordRealtime(comp: HTMLCanvasElement, ctx: CanvasRenderingContext2D, W: number, H: number, fps: number): Promise<Blob | null> {
  const c = clip;
  const eng = engine;
  if (!c || !eng || typeof MediaRecorder === "undefined") return null;
  eng.freeze(false);
  primeEngineForExport();
  const stream = comp.captureStream(fps);
  // ฝังเสียงพากย์แบบเรียลไทม์: เปิดเสียงพร้อมกันตั้งแต่เริ่มอัด
  const voicePcm = await buildVoicePcm(c);
  let audioCtx: AudioContext | null = null;
  let voiceSource: AudioBufferSourceNode | null = null;
  if (voicePcm) {
    try {
      audioCtx = new AudioContext({ sampleRate: 48000 });
      const buf = audioCtx.createBuffer(2, voicePcm.frames, 48000);
      buf.copyToChannel(voicePcm.left, 0);
      buf.copyToChannel(voicePcm.right, 1);
      voiceSource = audioCtx.createBufferSource();
      voiceSource.buffer = buf;
      const dest = audioCtx.createMediaStreamDestination();
      voiceSource.connect(dest);
      dest.stream.getAudioTracks().forEach((tr) => stream.addTrack(tr));
    } catch {
      audioCtx = null;
      voiceSource = null;
    }
  }
  const mime = pickMime();
  const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 7_000_000 } : { videoBitsPerSecond: 7_000_000 });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size) chunks.push(e.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  setStatus("กำลังบันทึกวิดีโอแบบเรียลไทม์ ห้ามสลับแท็บจนกว่าจะเสร็จ");
  applyTime(0);
  drawComposite(ctx, W, H, 0);
  try {
    voiceSource?.start();
  } catch {
    // เริ่มเสียงไม่ได้ = อัดภาพอย่างเดียว
  }
  recorder.start(250);
  const started = performance.now();

  await new Promise<void>((resolve) => {
    const step = () => {
      if (exportAbort) {
        resolve();
        return;
      }
      const t = (performance.now() - started) / 1000;
      const at = Math.min(t, c.duration);
      applyTime(at);
      drawComposite(ctx, W, H, at);
      recordText.textContent = `กำลังบันทึก ${Math.min(100, Math.round((t / c.duration) * 100))}%`;
      if (t >= c.duration) {
        resolve();
        return;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  if (!exportAbort) await new Promise((r) => setTimeout(r, 140));
  recorder.stop();
  await stopped;
  await audioCtx?.close().catch(() => {});
  if (exportAbort) return null;
  return new Blob(chunks, { type: mime || "video/webm" });
}

async function exportVideo() {
  if (!clip || !blueprint || !engine || !prepared || exporting) return;
  if (typeof VideoEncoder === "undefined" && typeof MediaRecorder === "undefined") {
    setStatus("เบราว์เซอร์นี้บันทึกวิดีโอไม่ได้ ลองใช้ Chrome หรือ Edge", true);
    return;
  }
  const c = clip;
  const eng = engine;
  exporting = true;
  exportAbort = false;
  playing = false;
  hushSpeech();
  setPlayButton();
  captionEl.classList.remove("show");
  stage.classList.add("exporting");
  recordingEl.hidden = false;
  recordText.textContent = "กำลังเตรียมการบันทึก…";
  exportBtn.disabled = true;
  playBtn.disabled = true;
  restartBtn.disabled = true;
  seekEl.disabled = true;

  const { W, H } = exportSize(c);
  const comp = document.createElement("canvas");
  comp.width = W;
  comp.height = H;
  comp.className = "export-peek";
  stage.append(comp);
  const ctx = comp.getContext("2d");
  if (!ctx) {
    finishExportUi();
    return;
  }

  const fps = c.fps || 30;
  const enc = await pickEncoder(W, H, fps);
  let blob: Blob | null = null;
  let method = "";
  if (enc) {
    setStatus("กำลังเรนเดอร์ทีละเฟรมแบบไม่ต้องรอเวลาจริง…");
    try {
      blob = await encodeFrames(enc, comp, ctx, W, H, fps);
      method = enc.muxer === "V_VP9" ? "VP9" : "VP8";
    } catch (err) {
      console.warn("[v0] WebCodecs export ล้มเหลว จะลองแบบเรียลไทม์แทน:", err);
      blob = null;
    }
  }
  if (!blob && !exportAbort) {
    blob = await recordRealtime(comp, ctx, W, H, fps);
    method = "MediaRecorder";
  }

  eng.freeze(false);
  eng.set({ playing: false });
  finishExportUi();

  if (exportAbort) {
    setStatus("ยกเลิกการบันทึกแล้ว");
    activeStage = Number.NaN;
    applyTime(time, { reveal: true });
    return;
  }
  if (!blob || !blob.size) {
    setStatus("บันทึกไม่สำเร็จ ไม่มีข้อมูลวิดีโอ", true);
    return;
  }
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${(c.id || "clip").replace(/[^\w.-]+/g, "_")}.webm`;
  document.body.append(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 30_000);
  const mb = (blob.size / 1_048_576).toFixed(1);
  setStatus(`บันทึกวิดีโอแล้ว (${W}×${H} · ${c.duration.toFixed(1)} วิ · ${fps} fps · ${mb} MB · ${method})`);
  time = 0;
  activeStage = Number.NaN;
  applyTime(0, { reveal: true });
}

function finishExportUi() {
  exporting = false;
  recordingEl.hidden = true;
  stage.querySelector(".export-peek")?.remove();
  stage.classList.remove("exporting");
  exportBtn.disabled = !(clip && blueprint && engine && prepared);
  syncReady();
  styleCaptions();
}

/* ---------- ปุ่มควบคุม ---------- */

playBtn.addEventListener("click", () => {
  if (exporting) return;
  if (playing) pause();
  else play();
});

restartBtn.addEventListener("click", () => {
  if (exporting) return;
  const was = playing;
  if (playing) {
    playing = false;
    setPlayButton();
  }
  seek(0);
  if (was) play();
});

seekEl.addEventListener("input", () => {
  if (exporting) return;
  seek(Number(seekEl.value));
});

ttsToggle.addEventListener("change", () => {
  ttsOn = ttsToggle.checked;
  if (!ttsOn) hushSpeech();
});

/** ส่งออกคำบรรยายเป็นไฟล์ SRT ตามเวลาจริงของคลิป (ใช้อัปโหลด YouTube/TikTok ได้) */
function downloadSrt() {
  if (!clip) return;
  const stamp = (t: number) => {
    const ms = Math.max(0, Math.round(t * 1000));
    const h = Math.floor(ms / 3600000);
    const m = Math.floor((ms % 3600000) / 60000);
    const s = Math.floor((ms % 60000) / 1000);
    const frac = ms % 1000;
    const pad = (n: number, w = 2) => String(n).padStart(w, "0");
    return `${pad(h)}:${pad(m)}:${pad(s)},${pad(frac, 3)}`;
  };
  const blocks: string[] = [];
  let idx = 1;
  for (const r of allShots()) {
    for (const seg of r.shot.narration?.segments ?? []) {
      if (!String(seg.text ?? "").trim()) continue;
      blocks.push(`${idx++}\n${stamp(seg.startTime)} --> ${stamp(seg.endTime)}\n${seg.text}\n`);
    }
  }
  if (!blocks.length) return;
  const blob = new Blob([blocks.join("\n")], { type: "text/plain;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${(clip.id || "clip").replace(/[^\w.-]+/g, "_")}.srt`;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
  setStatus("ดาวน์โหลด SRT แล้ว");
}

srtBtn.addEventListener("click", downloadSrt);
voiceBtn.addEventListener("click", () => void generateVoice());

exportBtn.addEventListener("click", () => void exportVideo());
cancelExportBtn.addEventListener("click", () => {
  exportAbort = true;
});
exampleBtn.addEventListener("click", () => void loadExample("gear-shift"));
pumpBtn.addEventListener("click", () => void loadExample("pump-cutaway"));
brakeBtn.addEventListener("click", () => void loadExample("motorcycle-brake"));

window.addEventListener("keydown", (e) => {
  if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) return;
  if (e.code === "Space") {
    e.preventDefault();
    if (!playBtn.disabled && !exporting) {
      if (playing) pause();
      else play();
    }
  }
});

new ResizeObserver(() => {
  resetDirector();
  styleCaptions();
}).observe(stage);

/* ---------- เริ่มทำงาน: รับคลิปจากแท็บสร้างคลิป หรือเปิดตัวอย่าง ---------- */

window.addEventListener("message", (e) => {
  if (e.origin !== window.location.origin) return;
  const data = e.data as { type?: string; pair?: ClipHandoff } | null;
  if (data?.type === HANDOFF_LOAD && data.pair?.clip && data.pair.blueprint) {
    setBoth(data.pair);
    setStatus("รับคลิปจากแท็บสร้างคลิปแล้ว กดเล่นได้เลย");
  }
});

function announceReady() {
  if (window.opener) {
    try {
      window.opener.postMessage({ type: HANDOFF_READY }, window.location.origin);
    } catch {
      // เปิดจากไฟล์หรือไม่มีแท็บต้นทาง
    }
  }
}

restartBtn.innerHTML =
  '<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3 8a5 5 0 1 0 1.6-3.7"/><path d="M3 2.8v2.6h2.6"/></svg>';
setPlayButton();

const handed = readHandoff();
if (handed) {
  setBoth(handed);
  setStatus("เปิดคลิปที่ส่งมาจากแท็บสร้างคลิปแล้ว");
} else {
  announceReady();
  setTimeout(announceReady, 500);
  const wait = window.opener ? 900 : 0;
  setTimeout(() => {
    if (!clip && !blueprint) void loadExample();
  }, wait);
}
