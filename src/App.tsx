import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { BriefPanel, type ModelSettings, type Steps } from "./components/BriefPanel";
import { CachePanel } from "./components/CachePanel";
import { ClipPanel } from "./components/ClipPanel";
import { CodePanel } from "./components/CodePanel";
import { Header } from "./components/Header";
import { ObjectPanel } from "./components/ObjectPanel";
import { ReviewPanel } from "./components/ReviewPanel";
import { SvgPanel, type SvgPart } from "./components/SvgPanel";
import { Viewport } from "./components/Viewport";
import { Workshop, ObjImportZone } from "./components/Workshop";
import { extractParts } from "./engine/blueprint.js";
import { createEngine, type Engine, type Prepared, type PreparedNote, type ViewState } from "./engine/engine.js";
import { svgToParts } from "./engine/parts.js";
import { salvageJson } from "./lib/blueprintJson";
import { addToCache, closestInCache, loadCache, normalizeBrief, storeCache, type CacheItem } from "./lib/cache";
import { DEMOS, type Demo, type RawBlueprint } from "./lib/demos";
import { fileName, saveBlob } from "./lib/files";
import { canSee, drawFromBrief, GROQ_ENDPOINT, reviseBlueprint, StudioError, type Credentials, type StepId } from "./lib/groq";
import { composeLook } from "./lib/look";
import { repairSpec } from "./lib/qualityGate";
import {
  blankObject, embedObjects, freeKey, loadObjects, matchObjects, mergeStarterObjects, objectsForPrompt, reviveObject, stamp, storeObjects, usedObjects, type ObjectShape, type SavedObject,
} from "./lib/objects";
import { STARTER_OBJECTS } from "./lib/starterObjects";
import { filesToObjShape, isObjFile } from "./lib/objImport";
import { CRAFT, type CraftLevel } from "./lib/prompts";
import { draftRules, sculptObject } from "./lib/sculpt";
import { runChecks } from "./lib/shapeChecks";
import { cn } from "./utils/cn";

interface Source {
  spec: RawBlueprint;
  author: string;
  tag: string;
  demo: string;
  /** วัตถุที่ยืนยันแล้วและตรงกับบรีฟ แต่ AI ไม่ได้หยิบไปใช้ */
  unused?: SavedObject[];
}

const VIEW: ViewState = {
  mode: "line", paper: "ink", weight: 1, hatch: true, spot: true, xray: false, labels: true, parallel: false, speed: 1, playing: true, author: "", explode: 0,
};
const MODELS: ModelSettings = {
  workflow: "dual", planner: "openai/gpt-oss-120b", drafter: "qwen/qwen3.8-27b", single: "openai/gpt-oss-120b", autoCache: true,
};
const PREFS = "groq_3d_studio_prefs_v1";

function readPrefs(): { view: ViewState; models: ModelSettings; level: CraftLevel } {
  const base = { view: VIEW, models: MODELS, level: "fine" as CraftLevel };
  try {
    const saved = JSON.parse(localStorage.getItem(PREFS) ?? "{}");
    return {
      view: { ...VIEW, ...saved.view, playing: true, author: "", xray: false, explode: 0 },
      models: { ...MODELS, ...saved.models },
      level: saved.level in CRAFT ? saved.level : "fine",
    };
  } catch {
    return base;
  }
}

const fromDemo = (d: Demo): Source => ({ spec: d.spec, author: "", tag: "ตัวอย่างในระบบ", demo: d.id });
const waiting = (): Steps => ({ plan: { status: "idle", note: "" }, draw: { status: "idle", note: "" }, review: { status: "idle", note: "" } });
const explain = (err: unknown) =>
  err instanceof StudioError ? err.message : `เกิดข้อผิดพลาดที่ไม่คาดไว้: ${err instanceof Error ? err.message : String(err)}`;

export default function App() {
  const [prefs] = useState(readPrefs);
  const [view, setView] = useState(prefs.view);
  const [models, setModels] = useState(prefs.models);
  const [level, setLevel] = useState<CraftLevel>(prefs.level);
  const [credentials, setCredentials] = useState<Credentials>({ apiKey: "", endpoint: "" });
  const [apiOpen, setApiOpen] = useState(false);
  const [brief, setBrief] = useState("");
  const [source, setSource] = useState<Source | null>(() => fromDemo(DEMOS[2]));
  const [svg, setSvg] = useState<SvgPart>({ text: "", depth: 10, material: "steel" });
  const [cache, setCache] = useState<CacheItem[]>(loadCache);
  const [referenceId, setReferenceId] = useState<string | null>(null);
  const [stage, setStage] = useState(-1);
  const [info, setInfo] = useState<Prepared | null>(null);
  const [steps, setSteps] = useState<Steps | null>(null);
  const [error, setError] = useState("");
  const [job, setJob] = useState<"" | "draw" | "revise" | "sculpt">("");
  const [objects, setObjects] = useState<SavedObject[]>(() => mergeStarterObjects(loadObjects(), STARTER_OBJECTS));
  const [workshop, setWorkshop] = useState<string | null>(null);
  const [picking, setPicking] = useState<string[] | null>(null);
  const [forge, setForge] = useState({ note: "", error: "" });
  const [explode, setExplode] = useState(0);
  const testSpinId = useRef("");
  const [stockProblem, setStockProblem] = useState("");
  const [revise, setRevise] = useState({ note: "", error: "" });
  const [failure, setFailure] = useState("");

  const host = useRef<HTMLDivElement>(null);
  const sheet = useRef<HTMLDivElement>(null);
  const keyInput = useRef<HTMLInputElement>(null);
  const engine = useRef<Engine | null>(null);
  const lastKey = useRef<unknown>(null);
  const onPick = useRef<(id: string) => void>(() => {});
  const abort = useRef<AbortController | null>(null);

  const target = objects.find((o) => o.id === workshop) ?? null;
  const shape = target?.shape ?? null;
  const hasSvg = svg.text.includes("<svg");
  const drawing = useMemo<RawBlueprint | null>(() => {
    if (workshop) return shape ? { title: "วัตถุในคลัง", ...shape } : null;
    if (!source && !hasSvg) return null;
    return { ...(source?.spec ?? { title: "ชิ้นส่วนจาก SVG" }), ...(hasSvg ? { svgPart: svg } : {}) };
  }, [workshop, shape, source, svg, hasSvg]);

  const patchObject = useCallback((id: string, patch: Partial<SavedObject>) => setObjects((items) => items.map((o) => (o.id === id ? { ...o, ...patch } : o))), []);

  useEffect(() => {
    if (!host.current) return;
    try {
      engine.current = createEngine(host.current, { ...prefs.view, onPick: (id) => onPick.current(id) });
    } catch {
      setFailure("เบราว์เซอร์นี้เปิด WebGL ไม่ได้ ลองเปิดการเร่งความเร็วด้วยฮาร์ดแวร์ในการตั้งค่า หรือใช้ Chrome, Edge หรือ Safari รุ่นล่าสุด");
    }
    lastKey.current = null;
    return () => {
      engine.current?.dispose();
      engine.current = null;
    };
  }, [prefs]);

  useEffect(() => {
    const e = engine.current, key = drawing ? workshop ?? source?.spec ?? "svg" : null;
    const same = key !== null && lastKey.current === key;
    let next: Prepared | undefined;
    try {
      next = load();
    } catch (err) {
      setError(`เอนจินอ่านแบบนี้ไม่ได้ (${err instanceof Error ? err.message : String(err)}) เปิดแบบอื่นหรือสั่งวาดใหม่ได้เลย`);
      e?.load({});
    }
    function load() {
      return e?.load(drawing ?? {}, { author: workshop ? "คลังวัตถุดิบ" : source?.author ?? "", keepView: same, refit: same && workshop !== null, keepTime: same });
    }
    if (same && !workshop) e?.finishDrawing();
    lastKey.current = key;
    setInfo(drawing && next ? next : null);
    setStage(-1);
    setPicking(null);
    if (workshop && drawing && next && e) {
      const { min, max } = next.box;
      patchObject(workshop, { thumb: e.capture({ size: 176, aspect: 4 / 3, mode: "line" })?.toDataURL("image/png") ?? "", size: [max.x - min.x, max.y - min.y, max.z - min.z] });
    }
  }, [drawing, source, workshop, patchObject]);

  useEffect(() => { if (target) engine.current?.retitle(target.name || "วัตถุใหม่"); }, [target?.name, info]);
  useEffect(() => { engine.current?.pick(picking); }, [picking]);
  useEffect(() => {
    onPick.current = (id) => setPicking((ids) => ids && (ids.includes(id) ? ids.filter((q) => q !== id) : [...ids, id]));
  }, []);
  useEffect(() => {
    setStockProblem(storeObjects(objects) ? "" : "พื้นที่เก็บของเบราว์เซอร์เต็มหรือถูกปิดไว้ คลังจะหายเมื่อปิดแท็บ กดสำรองคลังเป็นไฟล์ไว้ก่อน");
  }, [objects]);
  useEffect(() => { engine.current?.set(view); }, [view]);
  // ระเบิดชิ้น/หมุนทดสอบเป็นสถานะชั่วคราวของโต๊ะปั้น: เปิดวัตถุใหม่หรือกลับไปแบบหลักให้คืนเป็นปกติ
  useEffect(() => {
    setExplode(0);
    engine.current?.set({ explode: 0 });
    if (testSpinId.current) engine.current?.setTestSpin(testSpinId.current, null);
    testSpinId.current = "";
  }, [workshop]);
  useEffect(() => { engine.current?.setStage(stage); }, [stage]);
  useEffect(() => { storeCache(cache); }, [cache]);
  useEffect(() => {
    try {
      localStorage.setItem(PREFS, JSON.stringify({ view, models, level }));
    } catch {
      // ไม่มี storage ก็ใช้งานต่อได้ แค่ไม่จำค่าที่ตั้งไว้
    }
  }, [view, models, level]);

  const patchView = useCallback((patch: Partial<ViewState>) => setView((v) => ({ ...v, ...patch })), []);
  // เลื่อนไปหาภาพเมื่ออยู่นอกจอ ผู้ใช้จะได้เห็นผลของสิ่งที่เพิ่งกด
  const reveal = () => {
    const top = sheet.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.4) sheet.current?.scrollIntoView({ block: "start", behavior: "smooth" });
  };

  const helpers = useMemo(() => matchObjects(objects, brief), [objects, brief]);
  const results = useMemo(() => (target?.shape && info ? runChecks(info, target.checks) : []), [target?.shape, target?.checks, info]);

  const openDemo = (d: Demo) => {
    setWorkshop(null);
    setSource(fromDemo(d));
    setBrief(d.brief);
    setSteps(null);
    setError("");
    setRevise({ note: "", error: "" });
    reveal();
  };

  const openItem = (item: CacheItem) => {
    setWorkshop(null);
    setSource({ spec: item.spec, author: item.pipeline.replace(/^(Dual|Single) \(|\)$/g, "").replace(" → ", " + "), tag: `เปิดจากคลัง บันทึกเมื่อ ${item.savedAt}`, demo: "" });
    setBrief(item.brief);
    setError("");
    setRevise({ note: "", error: "" });
    reveal();
  };

  const needKey = () => {
    if (credentials.apiKey) return false;
    setApiOpen(true);
    requestAnimationFrame(() => keyInput.current?.focus());
    return true;
  };

  const access = () => ({ apiKey: credentials.apiKey, endpoint: credentials.endpoint || GROQ_ENDPOINT });

  const draw = async () => {
    setError("");
    const text = brief.trim();
    if (text.length < 20) {
      try {
        const raw = localStorage.getItem("creative-wishlist");
        const list = raw ? (JSON.parse(raw) as string[]) : [];
        if (text) list.push(text);
        localStorage.setItem("creative-wishlist", JSON.stringify([...new Set(list)].slice(-50)));
      } catch { /* จดไม่ได้ก็แค่กันบรีฟสั้น */ }
      setError(text ? "บรีฟสั้นไปเลยจดไว้ใน wishlist ก่อน เลือกตัวอย่างหรือวัตถุในคลังแล้วอธิบายเพิ่มอีกนิด (อย่างน้อย 20 ตัวอักษร) แล้วกดวาดอีกครั้ง" : "พิมพ์บรีฟก่อนอย่างน้อย 20 ตัวอักษร หรือกดเลือกตัวอย่างด้านล่างแล้วแก้ชื่อระบบเอา");
      document.getElementById("brief")?.focus();
      return;
    }
    if (models.autoCache && !referenceId) {
      const hit = cache.find((q) => normalizeBrief(q.brief) === normalizeBrief(text));
      if (hit) {
        openItem(hit);
        setSteps({ plan: { status: "cached", note: "" }, draw: { status: "cached", note: "" }, review: { status: "skipped", note: "" } });
        return;
      }
    }
    if (needKey()) {
      setError("ใส่ API Key ของ Groq ที่แถบด้านบนก่อน แล้วกดวาดอีกครั้ง");
      return;
    }
    const controller = new AbortController();
    abort.current = controller;
    setJob("draw");
    setSteps(waiting());
    const report = (id: StepId, status: Steps[StepId]["status"], note = "") => setSteps((s) => ({ ...(s ?? waiting()), [id]: { status, note } }));
    try {
      const chosen = cache.find((q) => q.id === referenceId) ?? (level === "draft" ? null : closestInCache(cache, text));
      const made = await drawFromBrief({
        ...access(), brief: text, level, mode: view.mode, workflow: models.workflow, planner: models.planner, drafter: models.drafter, single: models.single, saved: objectsForPrompt(helpers),
        reference: chosen ? { title: chosen.title, spec: chosen.spec } : null, signal: controller.signal, report,
      });
      const fixed = repairSpec(made.spec).spec;
      const spec = embedObjects(fixed, objects, helpers), used = usedObjects(spec, objects);
      setWorkshop(null);
      setSource({ spec, author: made.author, tag: `วาดโดย ${made.author}${chosen ? ` ต่อยอดจาก "${chosen.title}"` : ""}`, demo: "", unused: helpers.filter((o) => o.ready && !used.includes(o)) });
      setCache((items) => addToCache(items, text, spec, made.pipeline));
      setRevise({ note: "", error: "" });
      reveal();
    } catch (err) {
      if (controller.signal.aborted) setSteps(null);
      else {
        setSteps((s) => s && (Object.fromEntries(Object.entries(s).map(([k, v]) => [k, v.status === "running" ? { status: "failed", note: "" } : v])) as Steps));
        setError(explain(err));
      }
    } finally {
      setJob("");
    }
  };

  const applyRevision = async (instruction: string) => {
    if (!source) return;
    setRevise({ note: "", error: "" });
    if (needKey()) {
      setRevise({ note: "", error: "การแก้แบบต้องใช้ API Key ใส่ที่แถบด้านบนก่อน แล้วกดอีกครั้ง" });
      return;
    }
    const controller = new AbortController();
    abort.current = controller;
    setJob("revise");
    const craft = CRAFT[level];
    const model = models.workflow === "dual" ? models.planner : models.single;
    try {
      const forgotten = source.unused ?? [];
      const order = [instruction, forgotten.length ? `Use these saved objects for the things they represent and remove any improvised version of them: ${forgotten.map((o) => `${o.key} ("${o.name}")`).join(", ")}.` : ""].filter(Boolean).join(" ");
      const known = [...new Set([...forgotten, ...matchObjects(objects, `${brief} ${instruction}`)])];
      const revised = await reviseBlueprint({
        ...access(), spec: source.spec, mode: view.mode, model, instruction: order, saved: objectsForPrompt(known), maxTokens: craft.reviewTokens || 2600, effort: craft.effort, signal: controller.signal,
        onNote: (note) => setRevise({ note, error: "" }),
      });
      const name = model.split("/").pop() ?? model;
      const fixed = repairSpec(revised).spec;
      const spec = embedObjects(fixed, objects, known), used = usedObjects(spec, objects);
      setSource({ spec, author: source.author || name, tag: `แก้แบบโดย ${name}`, demo: "", unused: forgotten.filter((o) => !used.includes(o)) });
      setCache((items) => addToCache(items, instruction ? `${brief.trim() || spec.title} (แก้: ${instruction})` : brief.trim() || String(spec.title), spec, `Revise (${name})`));
      setRevise({ note: instruction ? "แก้ตามที่สั่งแล้ว และเก็บเข้าคลังให้แล้ว" : "เก็บงานแล้ว และบันทึกเข้าคลังให้แล้ว", error: "" });
    } catch (err) {
      if (!controller.signal.aborted) setRevise({ note: "", error: explain(err) });
    } finally {
      setJob("");
    }
  };

  // ---- คลังวัตถุดิบ ----
  const openObject = (id: string) => {
    setWorkshop(id);
    setForge({ note: "", error: "" });
    reveal();
  };

  const addObject = (patch: Partial<SavedObject>, firstShape?: ObjectShape, note = "") => {
    const o = blankObject({ ...patch, ...(firstShape ? { shape: firstShape, versions: [{ id: "v1", shape: firstShape, note, at: stamp(), passed: 0, total: 0 }] } : {}) });
    if (o.key || o.name) o.key = freeKey(o.key, o.name, objects, o.id);
    setObjects((items) => [o, ...items]);
    openObject(o.id);
  };

  const endPicking = (keep: boolean) => {
    if (keep && picking?.length && info) {
      const taken = extractParts(info, picking), first = info.parts.find((q) => q.id === picking[0]);
      const nested = drawing?.objects ? { objects: drawing.objects as Record<string, unknown> } : {};
      addObject({ name: first?.label || picking[0], key: picking[0] }, { ...taken, ...nested }, "เก็บจากแบบ");
    }
    setPicking(null);
  };

  const importObjFilesAsNew = async (files: File[]): Promise<string> => {
    const objFiles = files.filter(isObjFile);
    if (!objFiles.length) return "ไม่พบไฟล์ .obj/.mtl ในชุดที่วาง/เลือก";
    try {
      const got = await filesToObjShape(objFiles);
      const o = blankObject({
        name: got.suggestedName,
        shape: got.shape,
        size: got.size,
        versions: [{ id: "v1", shape: got.shape, note: "นำเข้า OBJ", at: stamp(), passed: 0, total: 0 }],
      });
      o.key = freeKey(o.key, o.name, objects, o.id);
      setObjects((items) => [o, ...items]);
      setWorkshop(o.id);
      setForge({ note: `นำเข้า OBJ แล้ว แยกได้ ${got.partCount} ชิ้น ตั้งชื่อไทยที่รายการชิ้นส่วน แล้วกดยืนยันรูปทรงเพื่อใช้ซ้ำในคลิปถัดไป`, error: "" });
      reveal();
      return `นำเข้า ${got.suggestedName} แล้ว: แยกได้ ${got.partCount} ชิ้น (${got.triangles.toLocaleString()} สามเหลี่ยม) ขนาด ${got.size.map(Math.round).join("×")} หน่วย เปิดโต๊ะปั้นวัตถุให้แล้ว ตั้งชื่อชิ้นและกดยืนยันรูปทรงได้เลย`;
    } catch (err) {
      const msg = err instanceof Error ? err.message : "นำเข้า OBJ ไม่สำเร็จ";
      setStockProblem(msg);
      return msg;
    }
  };

  const keepSvg = () => {
    try {
      const parts = svgToParts(svg.text, svg.depth, svg.material);
      if (!parts.length) throw new Error();
      setSvg((q) => ({ ...q, text: "" }));
      addObject({ name: "ชิ้นส่วนจาก SVG", key: "svg_shape" }, { parts }, "ขึ้นรูปจาก SVG");
    } catch {
      setStockProblem("SVG นี้ไม่มีรูปทรงทึบให้เก็บ ลองแปลงเส้นเป็นพื้นที่ (outline stroke) ก่อน");
    }
  };

  const importObjects = (text: string) => {
    const got = salvageJson(text)?.json;
    const found = (Array.isArray(got?.objects) ? got.objects : []).map(reviveObject).filter((o) => o !== null);
    if (!found.length) {
      setStockProblem("ไฟล์นี้ไม่ใช่ไฟล์สำรองของคลังวัตถุดิบ");
      return;
    }
    setObjects((items) => {
      const next = items.filter((o) => !found.some((f) => f.id === o.id));
      for (const f of found) next.push({ ...f, key: freeKey(f.key, f.name, next, f.id) });
      return next;
    });
  };

  const sculptModel = models.workflow === "dual" ? models.drafter : models.single;
  const sculpt = async () => {
    if (!target) return;
    if (needKey()) {
      setForge({ note: "", error: "การปั้นต้องใช้ API Key ใส่ที่แถบด้านบนก่อน แล้วกดอีกครั้ง" });
      return;
    }
    const controller = new AbortController(), id = target.id, photo = target.photo;
    abort.current = controller;
    setJob("sculpt");
    setForge({ note: "", error: "" });
    try {
      const { done, failing } = await sculptObject({
        ...access(), object: target, library: objects, model: sculptModel, effort: CRAFT[level].effort, rounds: 3, signal: controller.signal,
        look: () => composeLook(engine.current, photo),
        keep: async (patch) => {
          patchObject(id, patch);
          await new Promise((r) => setTimeout(r, 260));
        },
        onNote: (note) => setForge({ note, error: "" }),
      });
      setForge({
        note: done ? "ผ่านทุกข้อแล้ว หมุนดูรอบชิ้นอีกครั้ง ถ้าถูกต้องกดยืนยันรูปทรงได้เลย" : `ครบ 3 รอบแล้ว ยังเหลือ ${failing.length} ข้อ เขียนข้อที่ไม่ผ่านให้เจาะจงขึ้น หรือกดตรวจและแก้ต่อ`,
        error: "",
      });
    } catch (err) {
      setForge({ note: controller.signal.aborted ? "หยุดแล้ว รูปทรงล่าสุดยังเก็บไว้ในคลัง" : "", error: controller.signal.aborted ? "" : explain(err) });
    } finally {
      setJob("");
    }
  };

  const suggestRules = async () => {
    if (!target) return;
    if (needKey()) {
      setForge({ note: "", error: "ให้ AI ร่างกติกาต้องใช้ API Key ใส่ที่แถบด้านบนก่อน แล้วกดอีกครั้ง" });
      return;
    }
    const controller = new AbortController(), id = target.id;
    abort.current = controller;
    setJob("sculpt");
    setForge({ note: "กำลังร่างกติกา", error: "" });
    try {
      const rules = await draftRules({ ...access(), object: target, model: sculptModel, effort: CRAFT[level].effort, signal: controller.signal, onNote: (note) => note && setForge({ note, error: "" }) });
      patchObject(id, { ...rules, ready: false });
      setForge({ note: "ร่างกติกาแล้ว ลบข้อที่ไม่ใช่ เพิ่มข้อที่ขาด แล้วค่อยให้ AI ปั้น", error: "" });
    } catch (err) {
      setForge({ note: "", error: controller.signal.aborted ? "" : explain(err) });
    } finally {
      setJob("");
    }
  };

  const extraNotes: PreparedNote[] = (source?.unused ?? []).map((o) => ({ level: "warn", text: `แบบนี้ยังไม่ได้ใช้ "${o.name}" ที่ยืนยันรูปทรงไว้ในคลัง` }));

  const importJson = (text: string): string => {
    const got = salvageJson(text);
    if (!got) return "อ่าน JSON ไม่ได้ ตรวจว่าคัดลอกมาครบตั้งแต่ { ตัวแรกถึง } ตัวสุดท้าย";
    if (!["parts", "tubes", "strokes", "flows"].some((k) => Array.isArray(got.json[k]) && (got.json[k] as unknown[]).length)) return "JSON นี้ไม่มีรายการชิ้นส่วน (parts) ให้วาด";
    const spec = repairSpec(got.json as RawBlueprint).spec;
    setCache((items) => addToCache(items, String(spec.title ?? ""), spec, "นำเข้า JSON"));
    setWorkshop(null);
    setSource({ spec, author: "นำเข้าจาก JSON", tag: "นำเข้าจาก JSON", demo: "" });
    reveal();
    return "";
  };

  const save = async (kind: "svg" | "png") => {
    const blob = kind === "svg" ? new Blob([engine.current?.toSVG() ?? ""], { type: "image/svg+xml" }) : await engine.current?.toPNG(2);
    if (blob) saveBlob(blob, fileName(target?.name || drawing?.title, kind));
  };

  return (
    <div
      className="min-h-dvh"
      onDragOver={(e) => { if ([...e.dataTransfer.types].includes("Files")) e.preventDefault(); }}
      onDrop={(e) => {
        // ลากไฟล์ OBJ/MTL มาทั้งหน้า: ถ้ากำลังปั้นวัตถุอยู่ โซนนำเข้าใน Workshop จัดการเอง
        const files = [...e.dataTransfer.files].filter(isObjFile);
        if (!files.length || workshop) return;
        e.preventDefault();
        void importObjFilesAsNew(files);
      }}
    >
      <Header credentials={credentials} onChange={setCredentials} keyInput={keyInput} open={apiOpen} onOpen={setApiOpen} />
      <main className="mx-auto grid max-w-[1720px] gap-4 p-3 sm:p-4 lg:grid-cols-[minmax(340px,392px)_minmax(0,1fr)] lg:grid-rows-[auto_1fr] lg:gap-5 lg:p-5">
        <div className={cn("flex min-w-0 flex-col gap-4 lg:order-none lg:row-span-2", target ? "order-3" : "order-2")}>
          <BriefPanel
            brief={brief} onBrief={setBrief} level={level} onLevel={setLevel} mode={view.mode} models={models} onModels={(patch) => setModels((m) => ({ ...m, ...patch }))}
            steps={steps} busy={job !== ""} error={error} reference={cache.find((q) => q.id === referenceId)?.title ?? ""} onClearReference={() => setReferenceId(null)}
            activeDemo={workshop ? "" : source?.demo ?? ""} onDemo={openDemo} helpers={helpers} onDraw={() => void draw()} onCancel={() => abort.current?.abort()}
            onClear={() => { setWorkshop(null); setSource(null); setSvg((s) => ({ ...s, text: "" })); setSteps(null); setError(""); }}
          />
          {!target && (
            <ObjImportZone disabled={job !== ""} onImport={importObjFilesAsNew} />
          )}
          <ObjectPanel
            items={objects} active={workshop} canPick={!workshop && info !== null && job === ""} problem={stockProblem} onOpen={openObject} onCreate={() => addObject({})}
            onPick={() => { setPicking([]); reveal(); }} onUse={(id, use) => patchObject(id, { use })} onImport={importObjects}
            onExport={() => saveBlob(new Blob([JSON.stringify({ kind: "groq-3d-object-library", objects }, null, 1)], { type: "application/json" }), "คลังวัตถุดิบ.json")}
          />
          <CachePanel
            items={cache} reference={referenceId} canSave={source !== null && !workshop} onOpen={openItem} onReference={setReferenceId} onImport={importJson}
            onDelete={(id) => { setCache((items) => items.filter((q) => q.id !== id)); if (referenceId === id) setReferenceId(null); }}
            onSave={() => source && setCache((items) => addToCache(items, brief.trim(), source.spec, source.author || "ตัวอย่างในระบบ"))}
          />
          <SvgPanel value={svg} onChange={(patch) => setSvg((s) => ({ ...s, ...patch }))} onKeep={keepSvg} />
        </div>
        <div ref={sheet} className="order-1 min-w-0 scroll-mt-3 lg:order-none">
          <Viewport
            host={host} title={target ? target.name || "วัตถุใหม่" : drawing ? String(drawing.title ?? info?.title ?? "") : "ยังไม่มีแบบ"} tag={target ? (target.ready ? "คลังวัตถุดิบ ยืนยันรูปทรงแล้ว" : "คลังวัตถุดิบ กำลังปรับรูปทรง") : source?.tag ?? ""} info={info} view={view} onView={patchView}
            stage={stage} onStage={setStage} onHome={() => engine.current?.resetCamera()} onRedraw={() => engine.current?.redraw()} onSave={save} onDemo={openDemo} failure={failure}
            busy={job === "sculpt" ? "กำลังปั้นวัตถุ" : job ? "กำลังวาดแบบใหม่" : ""} emptyText={target ? "ยังไม่มีรูปทรง ตั้งชื่อและเขียนกติกาด้านล่าง แล้วให้ AI ปั้น" : ""}
            short={target !== null} picking={picking} onPick={(id) => onPick.current(id)} onPickEnd={endPicking}
          />
        </div>
        <div className={cn("flex min-w-0 flex-col gap-4 lg:order-none", target ? "order-2" : "order-3")}>
          {target && (
            <Workshop
              key={target.id} object={target} results={results} busy={job !== ""} note={forge.note} error={forge.error} sees={canSee(sculptModel)} explode={explode}
              onExplodeChange={(v) => { setExplode(v); engine.current?.set({ explode: v }); }}
              onTestSpin={(partId, spec) => {
                if (testSpinId.current && testSpinId.current !== partId) engine.current?.setTestSpin(testSpinId.current, null);
                testSpinId.current = spec ? partId : "";
                engine.current?.setTestSpin(partId, spec);
              }}
              onChange={(patch) => patchObject(target.id, patch.ready && !target.key ? { ...patch, key: freeKey("", target.name, objects, target.id) } : patch)}
              onSculpt={() => void sculpt()} onSuggest={() => void suggestRules()} onStop={() => abort.current?.abort()} onClose={() => setWorkshop(null)}
              onRestore={(v) => patchObject(target.id, { shape: v.shape, verdicts: {}, ready: false })}
              onDelete={() => { setObjects((items) => items.filter((o) => o.id !== target.id)); setWorkshop(null); }}
            />
          )}
          {!target && drawing && info && source && (
            <ReviewPanel key={source.demo || source.tag} info={info} extra={extraNotes} busy={job !== ""} note={revise.note} error={revise.error} onRevise={(t) => void applyRevision(t)} />
          )}
          {drawing && info && (
            <ClipPanel
              key={target ? `object-${target.id}` : `${source?.demo || source?.tag || "clip"}-${info.title}-${info.stats.parts}`}
              spec={target ? { ...drawing, title: target.name || "วัตถุ" } : drawing}
              info={info}
              name={target?.name || String(drawing.title ?? "")}
            />
          )}
          {drawing && <CodePanel spec={target ? { ...drawing, title: target.name || "วัตถุ" } : drawing} view={{ ...view, author: source?.author ?? "" }} />}
        </div>
      </main>
    </div>
  );
}
