import type { ReactNode } from "react";
import type { DrawMode } from "../engine/engine.js";
import { DEMOS, type Demo } from "../lib/demos";
import type { StepId, StepStatus } from "../lib/groq";
import { CRAFT, type CraftLevel } from "../lib/prompts";
import { cn } from "../utils/cn";
import { AlertIcon, CheckIcon } from "./icons";
import { Button, fieldClass, Panel, Segmented, Toggle } from "./ui";

export interface ModelSettings {
  workflow: "dual" | "single";
  planner: string;
  drafter: string;
  single: string;
  autoCache: boolean;
}

export type Steps = Record<StepId, { status: StepStatus; note: string }>;

interface Props {
  brief: string;
  onBrief: (text: string) => void;
  level: CraftLevel;
  onLevel: (level: CraftLevel) => void;
  mode: DrawMode;
  models: ModelSettings;
  onModels: (patch: Partial<ModelSettings>) => void;
  steps: Steps | null;
  busy: boolean;
  error: string;
  reference: string;
  onClearReference: () => void;
  activeDemo: string;
  onDemo: (demo: Demo) => void;
  /** วัตถุในคลังที่จะส่งให้ AI สำหรับบรีฟนี้ */
  helpers: { id: string; name: string; ready: boolean }[];
  onDraw: () => void;
  onCancel: () => void;
  onClear: () => void;
}

const MODELS = ["openai/gpt-oss-120b", "qwen/qwen3.8-27b", "openai/gpt-oss-20b"];
const LEVELS = (Object.keys(CRAFT) as CraftLevel[]).map((value) => ({ value, text: CRAFT[value].name }));
const STEP_NAME: Record<StepId, string> = { plan: "วางแผนกลไกและคำอธิบาย", draw: "เขียนแบบ 3D", review: "ตรวจและเก็บงาน" };
const STATUS_TEXT: Record<StepStatus, string> = { idle: "รอ", running: "กำลังทำ", done: "เสร็จ", cached: "จากคลัง", skipped: "ไม่ใช้", failed: "ข้าม" };

function ModelPicker({ label, value, onChange }: { label: string; value: string; onChange: (id: string) => void }) {
  return (
    <label className="block">
      <span className="text-sm text-mute">{label}</span>
      <input list="model-ids" value={value} onChange={(e) => onChange(e.target.value.trim())} spellCheck={false} className={cn(fieldClass, "mt-1 font-mono text-sm")} />
    </label>
  );
}

const Row = ({ children }: { children: ReactNode }) => <div className="flex flex-col gap-1.5">{children}</div>;

export function BriefPanel(p: Props) {
  return (
    <Panel title="สั่งวาดจากบรีฟ">
      <form className="flex flex-col gap-4" onSubmit={(e) => { e.preventDefault(); p.onDraw(); }}>
        <Row>
          <label htmlFor="brief" className="text-sm text-mute">อยากให้อธิบายระบบอะไร</label>
          <textarea
            id="brief" value={p.brief} onChange={(e) => p.onBrief(e.target.value)} rows={5}
            onKeyDown={(e) => { if (e.key === "Enter" && (e.metaKey || e.ctrlKey) && !p.busy) p.onDraw(); }}
            placeholder="เลือกตัวอย่างหรือวัตถุในคลังก่อน แล้วอธิบายเพิ่ม เช่น เบรกมอเตอร์ไซค์: ก้านเบรก สายน้ำมัน คาลิปเปอร์ จานดิส (สร้างได้เฉพาะของที่มี นอกนั้นระบบจดลง wishlist ให้)"
            className={cn(fieldClass, "resize-y leading-relaxed")}
          />
        </Row>

        {p.helpers.length > 0 && (
          <p className="text-sm text-mute">จะใช้จากคลังวัตถุดิบ: {p.helpers.map((h, i) => <span key={h.id}>{i > 0 && ", "}<b className="font-medium text-ink">{h.name}</b>{!h.ready && " (เฉพาะกติกา)"}</span>)}</p>
        )}

        {p.reference && (
          <div className="flex items-start justify-between gap-3 rounded-md border border-sky/40 px-3 py-2 text-sm">
            <span>ใช้เป็นต้นแบบ: <b className="font-medium">{p.reference}</b></span>
            <button type="button" onClick={p.onClearReference} className="shrink-0 text-sky underline underline-offset-4 hover:text-ink">ยกเลิก</button>
          </div>
        )}

        <Row>
          <span className="text-sm text-mute" id="demo-label">เปิดตัวอย่างดูก่อนได้ ไม่ใช้ API</span>
          <div className="grid grid-cols-2 gap-2" role="group" aria-labelledby="demo-label">
            {DEMOS.map((d) => (
              <Button key={d.id} compact aria-pressed={p.activeDemo === d.id} onClick={() => p.onDemo(d)} className={cn("justify-start", p.activeDemo === d.id && "border-paper/70 bg-raise")}>
                {d.name}
              </Button>
            ))}
          </div>
        </Row>

        <Row>
          <span className="text-sm text-mute">ระดับฝีมือ</span>
          <Segmented label="ระดับฝีมือ" name="craft" value={p.level} options={LEVELS} onChange={p.onLevel} />
          <p className="text-sm text-mute">{CRAFT[p.level].hint}</p>
        </Row>

        <div className="flex gap-2">
          {p.busy ? (
            <Button className="flex-1" onClick={p.onCancel}>หยุดวาด</Button>
          ) : (
            <Button tone="primary" type="submit" className="flex-1">{p.mode === "line" ? "วาดลายเส้นจากบรีฟ" : "วาดจากบรีฟ"}</Button>
          )}
          <Button onClick={p.onClear} disabled={p.busy}>ล้างฉาก</Button>
        </div>
      </form>

      {p.steps && (
        <ol className="flex flex-col gap-2 border-t border-line pt-3 text-sm" aria-live="polite">
          {(Object.keys(STEP_NAME) as StepId[]).map((id) => {
            const { status, note } = p.steps![id];
            return (
              <li key={id} className={cn(status === "idle" || status === "skipped" ? "text-mute" : "text-ink")}>
                <div className="flex items-center justify-between gap-3">
                  <span>{STEP_NAME[id]}</span>
                  <span className={cn("flex items-center gap-1.5", status === "running" && "text-flame-soft", status === "done" && "text-leaf", status === "cached" && "text-sky")}>
                    {status === "running" && <span className="size-2 animate-pulse rounded-full bg-flame" />}
                    {status === "done" && <CheckIcon />}
                    {STATUS_TEXT[status]}
                  </span>
                </div>
                {note && <p className="text-mute">{note}</p>}
              </li>
            );
          })}
        </ol>
      )}

      {p.error && (
        <p role="alert" className="flex gap-2.5 rounded-md border border-alarm/50 px-3 py-2.5 text-sm">
          <span className="mt-0.5 text-alarm"><AlertIcon /></span>
          {p.error}
        </p>
      )}

      <details className="border-t border-line pt-3">
        <summary className="py-2.5 text-sm sm:py-1 text-mute hover:text-ink">โมเดลและขั้นตอนของ AI</summary>
        <div className="mt-3 flex flex-col gap-4">
          <Segmented
            label="โหมดประมวลผล" name="workflow" value={p.models.workflow} onChange={(workflow) => p.onModels({ workflow })}
            options={[{ value: "dual", text: "สองโมเดลแบ่งงาน" }, { value: "single", text: "โมเดลเดียว" }]}
          />
          <datalist id="model-ids">{MODELS.map((m) => <option key={m} value={m} />)}</datalist>
          {p.models.workflow === "dual" ? (
            <>
              <ModelPicker label="ช่วงที่ 1: คิดกลไกและคำอธิบาย" value={p.models.planner} onChange={(planner) => p.onModels({ planner })} />
              <ModelPicker label="ช่วงที่ 2: เขียนแบบ 3D" value={p.models.drafter} onChange={(drafter) => p.onModels({ drafter })} />
            </>
          ) : (
            <ModelPicker label="โมเดลที่ใช้" value={p.models.single} onChange={(single) => p.onModels({ single })} />
          )}
          <Toggle checked={p.models.autoCache} onChange={(autoCache) => p.onModels({ autoCache })}>บรีฟซ้ำให้เปิดจากคลังทันที ไม่ใช้ token</Toggle>
        </div>
      </details>
    </Panel>
  );
}
