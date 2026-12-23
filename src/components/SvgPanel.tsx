import { useState } from "react";
import { cn } from "../utils/cn";
import { fieldClass, Panel, Slider } from "./ui";

export interface SvgPart {
  text: string;
  depth: number;
  material: string;
}

const MATERIALS = [["steel", "โลหะ"], ["paint", "สีพ่นเงา"], ["plastic", "พลาสติก"], ["ceramic", "ผิวด้าน"], ["glass", "แก้วใส"]];

export function SvgPanel({ value, onChange, onKeep }: { value: SvgPart; onChange: (patch: Partial<SvgPart>) => void; onKeep: () => void }) {
  const [over, setOver] = useState(false);
  const read = async (file?: File) => {
    if (file) onChange({ text: await file.text() });
  };
  return (
    <Panel title="เพิ่มชิ้นส่วนจาก SVG">
      <label
        onDragOver={(e) => { e.preventDefault(); setOver(true); }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => { e.preventDefault(); setOver(false); void read(e.dataTransfer.files[0]); }}
        className={cn("relative block rounded-md border border-dashed border-edge px-4 py-4 text-center text-sm text-mute transition-colors hover:border-mute hover:text-ink has-focus-visible:outline-2 has-focus-visible:outline-sky", over && "border-sky bg-raise text-ink")}
      >
        <input type="file" accept=".svg,image/svg+xml" className="sr-only" onChange={(e) => { void read(e.target.files?.[0]); e.target.value = ""; }} />
        เลือกไฟล์ .svg หรือลากมาวาง
      </label>
      <label className="block">
        <span className="text-sm text-mute">หรือวางโค้ด SVG</span>
        <textarea rows={3} value={value.text} onChange={(e) => onChange({ text: e.target.value })} spellCheck={false} placeholder='<svg viewBox="0 0 100 100">…</svg>' className={cn(fieldClass, "mt-1 font-mono text-sm")} />
      </label>
      {value.text && (
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
          <Slider label="ความหนา" value={value.depth} min={2} max={50} step={1} format={String} onChange={(depth) => onChange({ depth })} />
          <label className="flex items-center gap-2 text-sm text-mute">
            วัสดุ
            <select value={value.material} onChange={(e) => onChange({ material: e.target.value })} className="min-h-10 rounded-md border border-line bg-floor px-2 text-ink sm:min-h-9">
              {MATERIALS.map(([id, name]) => <option key={id} value={id}>{name}</option>)}
            </select>
          </label>
          <button type="button" onClick={onKeep} className="text-sm underline underline-offset-4 hover:text-flame-soft">เก็บเป็นวัตถุดิบ</button>
          <button type="button" onClick={() => onChange({ text: "" })} className="text-sm text-mute underline underline-offset-4 hover:text-ink">เอาออก</button>
        </div>
      )}
    </Panel>
  );
}
