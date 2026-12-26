import { useEffect, useMemo, useRef, useState } from "react";
import type { Prepared } from "../engine/engine.js";
import { buildClip, CLIP_LOOKS, CLIP_RESOLUTIONS, defaultNarration, speakSeconds, stageTitle, validateClipPair, type ClipAspect, type StagePlan } from "../lib/clipBuilder";
import type { RawBlueprint } from "../lib/demos";
import { saveBlob } from "../lib/files";
import { HANDOFF_LOAD, HANDOFF_READY, RENDERER_URL, stashHandoff, type ClipHandoff } from "../lib/handoff";
import { DownloadIcon, PlayIcon } from "./icons";
import { Button, fieldClass, Panel, Segmented } from "./ui";

type Preset = "ink" | "blueprint" | "solid";

interface Props {
  spec: RawBlueprint;
  info: Prepared;
  /** คำนำหน้าชื่อไฟล์ เช่น ชื่อวัตถุในคลัง */
  name?: string;
}

const fileBase = (title: string) =>
  title
    .trim()
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, "-")
    .slice(0, 60) || "clip";

export function ClipPanel({ spec, info, name }: Props) {
  const [preset, setPreset] = useState<Preset>("ink");
  const [aspect, setAspect] = useState<ClipAspect>("vertical");
  const [fps, setFps] = useState<"24" | "30">("30");
  const [edits, setEdits] = useState<StagePlan[] | null>(null);
  const [opened, setOpened] = useState("");
  const latest = useRef<ClipHandoff | null>(null);

  useEffect(() => setEdits(null), [info]);

  const rows = useMemo(() => {
    if (!info.stages.length) {
      const text = `ภาพรวมของ${info.title || "แบบนี้"} จะเห็นโครงสร้างและชิ้นส่วนสำคัญทั้งหมด`;
      return [{ label: "ภาพรวม", text, seconds: speakSeconds(text) }];
    }
    return info.stages.map((s, i) => {
      const text = defaultNarration(s, i, info.stages.length);
      return { label: `${i + 1}. ${stageTitle(s.name)}`, text, seconds: speakSeconds(text) };
    });
  }, [info]);

  const plans = rows.map((r, i) => edits?.[i] ?? { text: r.text, seconds: r.seconds });
  const built = useMemo(
    () => buildClip(spec, info, { fps: Number(fps), look: CLIP_LOOKS[preset], resolution: CLIP_RESOLUTIONS[aspect], plans }),
    // plans ถูกสร้างใหม่ทุกเรนเดอร์แต่ค่าเท่ากันเมื่อไม่ได้แก้ จึงผูกกับ edits แทน
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [spec, info, fps, preset, aspect, edits],
  );
  latest.current = { clip: built.clip, blueprint: built.blueprint };

  const checks = useMemo(() => validateClipPair(built.clip, built.blueprint), [built]);
  const errors = checks.filter((c) => c.level === "error");
  const warnings = checks.filter((c) => c.level === "warn");

  useEffect(() => {
    const onMessage = (e: MessageEvent) => {
      if (e.origin !== window.location.origin) return;
      if (e.data?.type !== HANDOFF_READY) return;
      const pair = latest.current;
      if (!pair || !e.source) return;
      try {
        (e.source as Window).postMessage({ type: HANDOFF_LOAD, pair }, window.location.origin);
      } catch {
        // แท็บ Renderer อาจถูกปิดไปแล้ว ใช้ไฟล์ที่ดาวน์โหลดแทนได้
      }
    };
    window.addEventListener("message", onMessage);
    return () => window.removeEventListener("message", onMessage);
  }, []);

  const patch = (i: number, p: Partial<StagePlan>) =>
    setEdits(plans.map((q, k) => (k === i ? { ...q, ...p } : q)));

  const open = () => {
    const pair = latest.current;
    if (!pair) return;
    const kept = stashHandoff(pair);
    const win = window.open(RENDERER_URL, "_blank");
    if (win) win.focus();
    setOpened(win ? "" : kept ? "เบราว์เซอร์บล็อกแท็บใหม่ ลองกดอีกครั้ง หรือดาวน์โหลด clip.json ไปเปิดใน Renderer เอง" : "เปิดแท็บใหม่ไม่ได้ ลองดาวน์โหลด clip.json กับ blueprint.json ไปเปิดใน Renderer");
  };

  const download = (kind: "clip" | "blueprint") => {
    const pair = latest.current;
    if (!pair) return;
    const base = fileBase(name || pair.clip.title);
    const data = kind === "clip" ? pair.clip : pair.blueprint;
    saveBlob(new Blob([JSON.stringify(data, null, 2)], { type: "application/json" }), `${base}.${kind}.json`);
  };

  return (
    <Panel
      title="สร้างคลิป"
      label="สร้างคลิปจากแบบนี้"
      aside={<span className="font-mono text-[13px] text-mute tabular-nums">{built.clip.scenes[0].shots.length} ฉาก · {built.clip.duration.toFixed(1)} วิ</span>}
    >
      <p className="text-sm leading-relaxed text-mute">
        แปลงแบบนี้เป็นคลิปพากย์ไทย: Renderer จะวาดแบบ 3D ตัวจริงตามขั้นตอน กล้องเคลื่อนตามแต่ละประโยคพากย์อย่างนุ่มนวลพร้อมคำบรรยาย แล้วเรนเดอร์เป็นวิดีโอ WebM ทีละเฟรม
      </p>

      <div className="flex flex-wrap items-start gap-x-5 gap-y-2">
        <Segmented
          label="หน้าตาคลิป"
          name="clip-look"
          value={preset}
          onChange={setPreset}
          options={[
            { value: "ink", text: "ลายเส้นหมึก" },
            { value: "blueprint", text: "พิมพ์เขียว" },
            { value: "solid", text: "เนื้อวัสดุ" },
          ]}
        />
        <Segmented
          label="เฟรมต่อวินาที"
          name="clip-fps"
          value={fps}
          onChange={setFps}
          options={[
            { value: "24", text: "24 fps" },
            { value: "30", text: "30 fps" },
          ]}
        />
        <Segmented
          label="สัดส่วนจอ"
          name="clip-aspect"
          value={aspect}
          onChange={setAspect}
          options={[
            { value: "vertical", text: "แนวตั้ง 9:16" },
            { value: "landscape", text: "แนวนอน 16:9" },
            { value: "square", text: "จัตุรัส 1:1" },
          ]}
        />
      </div>

      <ol className="flex flex-col gap-2.5">
        {rows.map((r, i) => (
          <li key={`${r.label}-${i}`} className="rounded-md border border-line bg-floor p-2.5">
            <div className="flex items-center justify-between gap-3">
              <label htmlFor={`clip-line-${i}`} className="min-w-0 truncate text-sm font-medium text-ink">{r.label}</label>
              <span className="flex shrink-0 items-center gap-1.5 text-[13px] text-mute">
                <input
                  type="number"
                  inputMode="decimal"
                  min={1}
                  max={40}
                  step={0.5}
                  aria-label={`วินาทีของฉาก ${r.label}`}
                  value={plans[i].seconds}
                  onChange={(e) => {
                    const v = Number(e.target.value);
                    if (Number.isFinite(v)) patch(i, { seconds: Math.min(40, Math.max(1, v)) });
                  }}
                  className="w-16 rounded border border-line bg-panel px-2 py-1 text-right font-mono text-[13px] text-ink tabular-nums focus:border-sky focus:outline-none"
                />
                วินาที
              </span>
            </div>
            <textarea
              id={`clip-line-${i}`}
              rows={2}
              value={plans[i].text}
              onChange={(e) => patch(i, { text: e.target.value })}
              placeholder="พิมพ์บทพากย์ของฉากนี้"
              className={`${fieldClass} mt-2 resize-y text-sm leading-relaxed`}
            />
          </li>
        ))}
      </ol>

      {opened && <p role="alert" className="text-sm text-alarm">{opened}</p>}

      <div className="flex flex-wrap items-center gap-2">
        <Button tone="primary" compact onClick={open}><PlayIcon />เปิดใน Renderer</Button>
        <Button compact onClick={() => download("clip")}><DownloadIcon />clip.json</Button>
        <Button compact onClick={() => download("blueprint")}><DownloadIcon />blueprint.json</Button>
      </div>
      {errors.length > 0 ? (
        <ul role="alert" className="flex flex-col gap-1 text-[13px] leading-relaxed text-alarm">
          {errors.map((c) => (
            <li key={c.text}>• {c.text}</li>
          ))}
        </ul>
      ) : (
        <p className="text-[13px] leading-relaxed text-mute">
          {warnings.length
            ? `clip.json กับ blueprint.json ใช้ด้วยกันได้ (มีข้อสังเกต ${warnings.length} ข้อ: ${warnings[0].text})`
            : `clip.json กับ blueprint.json เข้ากันพร้อมใช้ · id ${built.clip.id} ตรงกันทั้งสองไฟล์`}
        </p>
      )}
      <p className="text-[13px] leading-relaxed text-mute">
        วิดีโอที่บันทึกเป็นภาพพร้อมคำบรรยาย ส่วนเสียงพากย์ไทยใช้ฟังระหว่างเล่นใน Renderer
      </p>
    </Panel>
  );
}
