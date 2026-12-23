import type { CaptionLayout, Clip, NarrationSegment, Shot } from "../schemas/clip-schema";
import { createEngine, type Engine, type Prepared, type ViewState } from "../src/engine/engine.js";
import { DEFAULT_CAPTIONS } from "../src/lib/clipBuilder";
import type { RawBlueprint } from "../src/lib/demos";
import { HANDOFF_LOAD, HANDOFF_READY, readHandoff, type ClipHandoff } from "../src/lib/handoff";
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
const exampleBtn = $<HTMLButtonElement>("exampleBtn");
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

function setStatus(text: string, error = false) {
  statusEl.textContent = text;
  statusEl.classList.toggle("error", error);
}

/* ---------- เสียงพากย์ ---------- */

function speak(text: string) {
  const synth = window.speechSynthesis;
  if (!synth || !text || !ttsOn || exporting) return;
  synth.cancel();
  const utter = new SpeechSynthesisUtterance(text);
  utter.lang = "th-TH";
  utter.rate = 1;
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
}

/* ---------- คำบรรยาย ---------- */

function layoutCaptions(c: Clip | null): CaptionLayout | null {
  if (!c) return null;
  const raw = (c as { captions?: unknown }).captions;
  if (raw === false) return null;
  if (raw && typeof raw === "object") return { ...DEFAULT_CAPTIONS, ...(raw as Partial<CaptionLayout>) };
  return { ...DEFAULT_CAPTIONS };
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
  const [pt, pr, pb, pl] = l.padding ?? [16, 30, 16, 30];
  captionEl.style.fontSize = `${Math.max(13, l.fontSize * k)}px`;
  captionEl.style.lineHeight = String(l.lineHeight ?? 1.45);
  captionEl.style.color = l.color || "#ffffff";
  captionEl.style.background = l.backgroundColor || "transparent";
  captionEl.style.padding = `${pt * k}px ${pr * k}px ${pb * k}px ${pl * k}px`;
  captionEl.style.maxWidth = `${Math.min(100, ((l.maxWidth || 1400) / resW) * 100)}%`;
  captionEl.style.bottom = l.position === "top" || l.position === "middle" ? "" : `${Math.max(10, 56 * k)}px`;
  captionEl.style.top = l.position === "top" ? `${Math.max(10, 44 * k)}px` : l.position === "middle" ? "50%" : "";
  captionEl.style.transform = l.position === "middle" ? "translate(-50%, -50%)" : "translateX(-50%)";
}

function showCaption(text: string) {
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
      if (engine && prepared) engine.setStage(nextStage);
    }
    if (opts.reveal && engine) engine.redraw();
    const seg = segmentAt(ref.shot, time);
    const key = `${ref.shot.id}|${seg?.startTime ?? ""}|${seg?.text ?? ""}`;
    if (key !== activeSegKey) {
      activeSegKey = key;
      showCaption(seg?.text ?? "");
      if (playing && seg?.text) speak(seg.text);
    }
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
  activeStage = Number.NaN;
  activeSegKey = "";
  activeShotId = "";
  emptyEl.hidden = true;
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
  sideNote.textContent = list.length
    ? `คลิปนี้มี ${list.length} ช็อต เลือกช็อตเพื่อกระโดดไปดูได้ เสียงพากย์ใช้เสียงไทยของเบราว์เซอร์`
    : "ยังไม่มีคลิปในเครื่อง เปิดไฟล์จากแท็บสร้างคลิป หรือโหลดตัวอย่างก่อน";
}

function applyClip(next: Clip | null) {
  clip = next;
  captionLayout = layoutCaptions(next);
  activeShotId = "";
  activeSegKey = "";
  activeStage = Number.NaN;
  time = 0;
  duration = next?.duration ?? 0;
  if (next) {
    const shotCount = allShots().length;
    titleEl.textContent = next.title || "คลิปไม่มีชื่อ";
    metaEl.textContent = `${next.duration.toFixed(1)} วิ · ${next.fps} fps · ${shotCount} ช็อต${next.description ? ` · ${next.description}` : ""}`;
    document.title = `${next.title || "คลิป"} · Clip Renderer`;
    showCaption("");
    styleCaptions();
    updateClock();
  } else {
    const empty = !blueprint;
    updateClock();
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

async function loadExample() {
  setStatus("กำลังโหลดตัวอย่าง motor-gear…");
  try {
    const [clipData, blueprintData] = await Promise.all([
      fetchJson("/examples/motor-gear/clip.json"),
      fetchJson("/examples/motor-gear/blueprint.json"),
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

function drawCaptionOnCanvas(ctx: CanvasRenderingContext2D, text: string, W: number, H: number) {
  const l = captionLayout ?? DEFAULT_CAPTIONS;
  const resW = clip?.resolution?.[0] ?? 1920;
  const k = W / resW;
  const size = Math.max(14, l.fontSize * k);
  ctx.save();
  ctx.font = `500 ${size}px "IBM Plex Sans Thai", sans-serif`;
  ctx.textAlign = "center";
  ctx.textBaseline = "middle";
  const maxW = (l.maxWidth || 1400) * k;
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
  const boxW = Math.min(W - 40, textW + padX * 2);
  const boxH = lines.length * lineH + padY + pb * k;
  const margin = 46 * k;
  const x = (W - boxW) / 2;
  const y = l.position === "top" ? margin : l.position === "middle" ? (H - boxH) / 2 : H - boxH - margin;
  ctx.fillStyle = l.backgroundColor || "rgba(11,14,20,0.82)";
  roundRect(ctx, x, y, boxW, boxH, 8 * k);
  ctx.fill();
  ctx.fillStyle = l.color || "#ffffff";
  lines.forEach((s, i) => ctx.fillText(s, W / 2, y + padY + lineH * i + lineH / 2));
  ctx.restore();
}

function pickMime() {
  const options = ["video/webm;codecs=vp9", "video/webm;codecs=vp8", "video/webm"];
  return options.find((m) => typeof MediaRecorder !== "undefined" && MediaRecorder.isTypeSupported(m)) ?? "";
}

async function exportVideo() {
  if (!clip || !blueprint || !engine || !prepared || exporting) return;
  if (typeof MediaRecorder === "undefined") {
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
  recordText.textContent = "กำลังบันทึก 0%";
  exportBtn.disabled = true;
  playBtn.disabled = true;
  restartBtn.disabled = true;
  seekEl.disabled = true;

  const W = Math.min(1600, c.resolution?.[0] ?? 1600);
  const H = Math.round((W * (c.resolution?.[1] ?? 1080)) / (c.resolution?.[0] ?? 1920));
  const comp = document.createElement("canvas");
  comp.width = W;
  comp.height = H;
  const ctx = comp.getContext("2d");
  if (!ctx) {
    finishExportUi();
    return;
  }

  const fps = c.fps || 30;
  const stream = comp.captureStream(fps);
  const mime = pickMime();
  const recorder = new MediaRecorder(stream, mime ? { mimeType: mime, videoBitsPerSecond: 7_000_000 } : { videoBitsPerSecond: 7_000_000 });
  const chunks: Blob[] = [];
  recorder.ondataavailable = (e) => {
    if (e.data.size) chunks.push(e.data);
  };
  const stopped = new Promise<void>((resolve) => {
    recorder.onstop = () => resolve();
  });

  eng.set({ playing: true });
  let exportStage = Number.NaN;
  let revealed = false;

  const drawFrame = (t: number) => {
    if (!eng) return;
    const ref = shotAt(t);
    if (ref) {
      const nextStage = stageOf(ref, t);
      if (nextStage !== exportStage) {
        exportStage = nextStage;
        eng.setStage(nextStage);
      }
      if (!revealed && t < 0.06) {
        eng.redraw();
        revealed = true;
      }
    }
    const scale = W / Math.max(1, stage.clientWidth);
    const snap = eng.snapshot(scale);
    ctx.fillStyle = "#0b0e14";
    ctx.fillRect(0, 0, W, H);
    if (snap) ctx.drawImage(snap, 0, 0, W, H);
    if (ref && captionLayout) {
      const seg = segmentAt(ref.shot, t);
      if (seg?.text) drawCaptionOnCanvas(ctx, seg.text, W, H);
    }
  };

  setStatus("กำลังบันทึกวิดีโอแบบเรียลไทม์ ห้ามสลับแท็บจนกว่าจะเสร็จ");
  drawFrame(0);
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
      drawFrame(at);
      recordText.textContent = `กำลังบันทึก ${Math.min(100, Math.round((t / c.duration) * 100))}%`;
      if (t >= c.duration) {
        resolve();
        return;
      }
      requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  });

  if (!exportAbort) {
    await new Promise((r) => setTimeout(r, 140));
  }
  recorder.stop();
  await stopped;

  eng.set({ playing: false });
  finishExportUi();

  if (exportAbort) {
    setStatus("ยกเลิกการบันทึกแล้ว");
    return;
  }
  const blob = new Blob(chunks, { type: mime || "video/webm" });
  if (!blob.size) {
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
  setStatus(`บันทึกวิดีโอแล้ว (${W}×${H} · ${c.duration.toFixed(1)} วิ · ไม่มีเสียงพากย์ในไฟล์)`);
  time = 0;
  activeStage = Number.NaN;
  applyTime(0, { reveal: true });
}

function finishExportUi() {
  exporting = false;
  recordingEl.hidden = true;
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

exportBtn.addEventListener("click", () => void exportVideo());
cancelExportBtn.addEventListener("click", () => {
  exportAbort = true;
});
exampleBtn.addEventListener("click", () => void loadExample());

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

new ResizeObserver(() => styleCaptions()).observe(stage);

/* ---------- เริ่มทำงาน: รับคลิปจากแท็บสร้างคลิป หรือเปิดตัวอย่าง ---------- */

window.addEventListener("message", (e) => {
  const data = e.data as { type?: string; pair?: ClipHandoff } | null;
  if (data?.type === HANDOFF_LOAD && data.pair?.clip && data.pair.blueprint) {
    setBoth(data.pair);
    setStatus("รับคลิปจากแท็บสร้างคลิปแล้ว กดเล่นได้เลย");
  }
});

function announceReady() {
  if (window.opener) {
    try {
      window.opener.postMessage({ type: HANDOFF_READY }, "*");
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
