import { useEffect, useRef, useState, type ReactNode, type RefObject } from "react";
import type { DrawMode, PaperId, Prepared, ViewState } from "../engine/engine.js";
import { DEMOS, type Demo } from "../lib/demos";
import { cn } from "../utils/cn";
import { DownloadIcon, HomeViewIcon, LineCube, MixedCube, PauseIcon, PenIcon, PlayIcon, SolidCube } from "./icons";
import { Button, Segmented, Slider, Toggle } from "./ui";

interface Props {
  host: RefObject<HTMLDivElement | null>;
  title: string;
  tag: string;
  info: Prepared | null;
  view: ViewState;
  onView: (patch: Partial<ViewState>) => void;
  stage: number;
  onStage: (index: number) => void;
  onHome: () => void;
  onRedraw: () => void;
  onSave: (kind: "svg" | "png") => Promise<void>;
  onDemo: (demo: Demo) => void;
  failure: string;
  busy: string;
  /** ข้อความเมื่อยังไม่มีรูปทรงให้วาด; ว่าง = ชวนเปิดตัวอย่าง */
  emptyText: string;
  /** เตี้ยลงเพื่อให้เห็นโต๊ะปั้นพร้อมภาพ */
  short: boolean;
  picking: string[] | null;
  onPick: (id: string) => void;
  onPickEnd: (keep: boolean) => void;
}

const MODES: { value: DrawMode; text: string; icon: ReactNode }[] = [
  { value: "solid", text: "เนื้อวัสดุ", icon: <SolidCube /> },
  { value: "mixed", text: "เนื้อ + เส้น", icon: <MixedCube /> },
  { value: "line", text: "ลายเส้นล้วน", icon: <LineCube /> },
];

const PAPER: { id: PaperId; name: string; bg: string; ink: string }[] = [
  { id: "ink", name: "หมึกดำ", bg: "#f2f3f0", ink: "#14171c" },
  { id: "blueprint", name: "พิมพ์เขียว", bg: "#113f70", ink: "#eaf3fb" },
  { id: "pencil", name: "ดินสอ", bg: "#dcdeda", ink: "#4a4e54" },
  { id: "night", name: "พื้นดำ", bg: "#0b0f15", ink: "#e2e8ef" },
];

const TYPE_NAME: Record<string, string> = {
  box: "แท่นหรือกล่อง", cylinder: "ทรงกระบอก", sphere: "ทรงกลม", dome: "โดม", torus: "วงแหวน", tank: "ถัง", lathe: "ชิ้นกลึง", extrude: "ชิ้นตัดรูป", gear: "เฟือง", fan: "ใบพัด",
  rotor: "โรเตอร์", impeller: "ใบพัดปั๊ม", finStack: "ครีบ", heatBlock: "แหล่งความร้อน", chip: "ชิป", pcb: "แผงวงจร", coil: "ขดลวด", glassBox: "ฝาครอบใส", bolt: "สลัก", bearing: "ลูกปืน",
  motor: "มอเตอร์", pump: "ปั๊ม", pistonCrank: "ลูกสูบ", valve: "วาล์ว", airfoil: "ปีก", radiator: "หม้อน้ำ", flame: "เปลวไฟ", pipe: "ท่อ", object: "วัตถุจากคลัง",
};
const partName = (q: { id: string; type: string; label: string }) => q.label || `${TYPE_NAME[q.type] ?? "ชิ้นส่วน"} (${q.id})`;

const plainName = (name: string) => name.replace(/^\d+[.)]\s*/, "");

function PaperPicker({ value, onChange }: { value: PaperId; onChange: (id: PaperId) => void }) {
  return (
    <fieldset className="flex flex-wrap items-center gap-x-1 gap-y-1">
      <legend className="sr-only">แบบกระดาษและหมึก</legend>
      {PAPER.map((p) => (
        <label key={p.id} className="relative flex min-h-10 items-center gap-2 rounded-md px-2 text-sm text-mute transition-colors hover:text-ink has-checked:bg-raise has-checked:text-ink has-focus-visible:outline-2 has-focus-visible:outline-sky sm:min-h-8">
          <input type="radio" name="paper" className="sr-only" checked={value === p.id} onChange={() => onChange(p.id)} />
          <svg viewBox="0 0 24 16" className="h-4 w-6 rounded-[3px] ring-1 ring-edge" aria-hidden="true">
            <rect width="24" height="16" fill={p.bg} />
            <path d="M4 11.5l5-6 4.5 5 6.5-6" fill="none" stroke={p.ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          {p.name}
        </label>
      ))}
    </fieldset>
  );
}

export function Viewport(p: Props) {
  const { view, onView, info } = p;
  const [touched, setTouched] = useState(false);
  const [narrow, setNarrow] = useState(false);
  const [saving, setSaving] = useState("");
  const [tools, setTools] = useState(false);
  const frame = useRef<HTMLDivElement>(null);
  const line = view.mode === "line";
  const stages = info?.stages ?? [];
  const current = stages[p.stage];
  const empty = !info;

  useEffect(() => {
    const node = frame.current;
    if (!node) return;
    const watch = new ResizeObserver(([e]) => setNarrow(e.contentRect.width < 760));
    watch.observe(node);
    return () => watch.disconnect();
  }, []);

  const save = async (kind: "svg" | "png") => {
    setSaving(kind);
    await new Promise((r) => setTimeout(r, 40));
    await p.onSave(kind);
    setSaving("");
  };

  return (
    <section aria-label="ภาพแบบ 3D" className="overflow-hidden rounded-[10px] border border-line bg-panel">
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5 px-3 py-2.5 sm:px-4">
        <div className="min-w-0 flex-1 basis-40 sm:basis-64">
          <h2 className="truncate text-base leading-6 font-semibold" title={p.title}>{p.title}</h2>
          {p.tag && <p className="truncate text-[13px] leading-5 text-mute">{p.tag}</p>}
        </div>
        <Segmented label="โหมดวาด" name="mode" value={view.mode} options={MODES} onChange={(mode) => onView({ mode })} className="max-sm:order-last max-sm:w-full" />
        <div className="flex gap-1">
          <Button compact tone="quiet" className="px-2.5" aria-label={view.playing ? "หยุดเคลื่อนไหว" : "เล่นต่อ"} title={view.playing ? "หยุดเคลื่อนไหว" : "เล่นต่อ"} onClick={() => onView({ playing: !view.playing })}>
            {view.playing ? <PauseIcon /> : <PlayIcon />}
          </Button>
          <Button compact tone="quiet" className="px-2.5" aria-label="กลับมุมกล้องเริ่มต้น" title="กลับมุมกล้องเริ่มต้น" onClick={p.onHome}><HomeViewIcon /></Button>
        </div>
      </div>

      <div ref={frame} onPointerDown={() => setTouched(true)} className={cn("relative bg-floor", p.short ? "h-[clamp(300px,46dvh,480px)]" : "h-[clamp(310px,48dvh,500px)] lg:h-[clamp(430px,calc(100dvh-368px),880px)]")}>
        <div ref={p.host} className="absolute inset-0" />
        {empty && !p.failure && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 px-6 text-center">
            <p className="max-w-[44ch] text-balance text-mute">{p.emptyText || "พิมพ์บรีฟแล้วกดวาด หรือเปิดตัวอย่างเพื่อดูว่าเอนจินนี้วาดอะไรได้บ้าง"}</p>
            {!p.emptyText && (
              <div className="flex flex-wrap justify-center gap-2">
                {DEMOS.map((d) => <Button key={d.id} compact onClick={() => p.onDemo(d)}>{d.name}</Button>)}
              </div>
            )}
          </div>
        )}
        {p.failure && <p role="alert" className="absolute inset-0 grid place-items-center px-6 text-center text-mute">{p.failure}</p>}
        {!empty && !touched && !narrow && (
          <p className={cn("pointer-events-none absolute bottom-5 left-6 text-[13px]", line && (view.paper === "ink" || view.paper === "pencil") ? "text-[#565a60]" : "text-[#b9c6d6]")}>
            ลากเพื่อหมุน เลื่อนล้อเพื่อซูม คลิกขวาลากเพื่อเลื่อนภาพ
          </p>
        )}
        {p.busy && (
          <p className="absolute top-4 right-5 flex items-center gap-2 rounded-md bg-carbon px-3 py-1.5 text-sm text-ink">
            <span className="size-2 animate-pulse rounded-full bg-flame" />{p.busy}
          </p>
        )}
      </div>

      {narrow && view.labels && info && info.labels.length > 0 && (
        <ol className="grid grid-cols-2 gap-x-4 gap-y-1.5 border-t border-line px-3 py-3 text-sm sm:px-4">
          {info.labels.map((l, i) => (
            <li key={l.title} className="flex gap-2">
              <span className="w-4 shrink-0 text-right font-mono text-mute">{i + 1}</span>
              <span>{l.title}{l.sub && <span className="hidden text-mute min-[520px]:block">{l.sub}</span>}</span>
            </li>
          ))}
        </ol>
      )}

      {p.picking && info && (
        <div className="border-t border-line px-3 py-3 sm:px-4">
          <p>แตะชิ้นในภาพหรือเลือกจากรายชื่อ ชิ้นที่เลือกจะเก็บรวมกันเป็นวัตถุเดียว</p>
          <div className="mt-2.5 flex max-h-36 flex-wrap gap-x-5 gap-y-0.5 overflow-y-auto">
            {info.parts.filter((q) => q.type !== "svgPart").map((q) => <Toggle key={q.id} checked={p.picking!.includes(q.id)} onChange={() => p.onPick(q.id)}>{partName(q)}</Toggle>)}
          </div>
          <div className="mt-3 flex gap-2">
            <Button compact tone="primary" disabled={!p.picking.length} onClick={() => p.onPickEnd(true)}>{p.picking.length ? `เก็บ ${p.picking.length} ชิ้นเป็นวัตถุ` : "เลือกชิ้นก่อน"}</Button>
            <Button compact onClick={() => p.onPickEnd(false)}>ยกเลิก</Button>
          </div>
        </div>
      )}

      {stages.length > 0 && !p.picking && (
        <div className="border-t border-line">
          <div className="flex overflow-x-auto" role="group" aria-label="ขั้นตอนการทำงาน">
            {[{ name: "ภาพรวม" }, ...stages].map((s, k) => {
              const i = k - 1, on = p.stage === i;
              return (
                <button
                  key={k} type="button" aria-pressed={on} onClick={() => p.onStage(i)}
                  className={cn("flex min-h-11 shrink-0 items-center gap-2 border-r border-line px-4 text-sm whitespace-nowrap transition-colors -outline-offset-2", on ? "bg-raise font-medium text-ink" : "text-mute hover:text-ink")}
                >
                  {i >= 0 && <span className={cn("font-mono", on && "text-flame-soft")}>{k}</span>}
                  {plainName(s.name)}
                </button>
              );
            })}
          </div>
          <div aria-live="polite" className="min-h-[4.9em] border-t border-line px-3 py-2.5 sm:min-h-0 sm:px-4">
            <p className="max-w-[92ch] leading-relaxed text-pretty">
              {current ? current.desc : <span className="text-mute">เลือกขั้นตอนให้กล้องพาไปดูทีละจุด ชิ้นที่ไม่เกี่ยวจะจางและโปร่งจนเห็นข้างใน</span>}
            </p>
          </div>
        </div>
      )}

      <button type="button" aria-expanded={tools} aria-controls="view-tools" onClick={() => setTools(!tools)} className="flex min-h-12 w-full items-center justify-between border-t border-line px-3 text-sm text-mute hover:text-ink lg:hidden">
        {line ? "ปรับลายเส้นและบันทึกภาพ" : "ปรับภาพและบันทึก"}
        <span aria-hidden="true" className="font-mono text-base">{tools ? "−" : "+"}</span>
      </button>
      <div id="view-tools" className={cn("flex-wrap items-center gap-x-6 gap-y-1.5 border-t border-line px-3 py-2.5 sm:px-4 lg:flex", tools ? "flex" : "hidden")}>
        {line && (
          <>
            <PaperPicker value={view.paper} onChange={(paper) => onView({ paper })} />
            <Slider label="น้ำหนักเส้น" value={view.weight} min={0.5} max={2} step={0.1} format={(v) => v.toFixed(1)} onChange={(weight) => onView({ weight })} />
            <Toggle checked={view.hatch} onChange={(hatch) => onView({ hatch })}>แรเงาด้วยเส้น</Toggle>
            <Toggle checked={view.spot} onChange={(spot) => onView({ spot })}>หมึกแยกร้อน–เย็น</Toggle>
          </>
        )}
        <Toggle checked={view.xray} onChange={(xray) => onView({ xray })}>{line ? "เส้นประส่วนที่ถูกบัง" : "มองทะลุ (X-Ray)"}</Toggle>
        <Toggle checked={view.labels} onChange={(labels) => onView({ labels })}>ป้ายกำกับ</Toggle>
        <Toggle checked={view.parallel} onChange={(parallel) => onView({ parallel })}>ไอโซเมตริก</Toggle>
        <Slider label="ความเร็ว" value={view.speed} min={0.2} max={2.5} step={0.1} format={(v) => `${v.toFixed(1)}×`} onChange={(speed) => onView({ speed })} />
        <div className="flex flex-wrap gap-2 sm:ml-auto">
          {line && <Button compact onClick={p.onRedraw} disabled={empty}><PenIcon />ลากเส้นใหม่</Button>}
          {line && <Button compact onClick={() => void save("svg")} disabled={empty || saving !== ""}><DownloadIcon />{saving === "svg" ? "กำลังบันทึก" : "SVG"}</Button>}
          <Button compact onClick={() => void save("png")} disabled={empty || saving !== ""}><DownloadIcon />{saving === "png" ? "กำลังบันทึก" : "PNG"}</Button>
        </div>
      </div>
    </section>
  );
}
