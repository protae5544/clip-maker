import { useState } from "react";
import type { Prepared, PreparedNote } from "../engine/engine.js";
import { cn } from "../utils/cn";
import { AlertIcon, CheckIcon } from "./icons";
import { Button, fieldClass, Panel } from "./ui";

interface Props {
  info: Prepared;
  extra: PreparedNote[];
  busy: boolean;
  note: string;
  error: string;
  onRevise: (instruction: string) => void;
}

export function ReviewPanel({ info, extra, busy, note, error, onRevise }: Props) {
  const [text, setText] = useState("");
  const { parts, pieces, flows } = info.stats;
  const notes = [...extra, ...info.notes];
  const warned = notes.some((n) => n.level === "warn");
  return (
    <Panel title="ตรวจแบบ" aside={<p className="text-sm text-mute">{parts} ชิ้นส่วน ประกอบจาก {pieces.toLocaleString("th-TH")} ชิ้นย่อย, {flows} เส้นไหล</p>}>
      {notes.length > 0 ? (
        <ul className="flex flex-col gap-1.5 text-sm">
          {notes.map((n) => (
            <li key={n.text} className="flex gap-2">
              <span className={cn("mt-0.5", n.level === "warn" ? "text-flame-soft" : "text-leaf")}>{n.level === "warn" ? <AlertIcon /> : <CheckIcon />}</span>
              {n.text}
            </li>
          ))}
        </ul>
      ) : (
        <p className="text-sm text-mute">ชิ้นส่วนแตะกันครบ เส้นไหลอยู่ในแนว ไม่มีจุดที่ต้องแก้</p>
      )}
      <form className="flex flex-col gap-2" onSubmit={(e) => { e.preventDefault(); onRevise(text.trim()); }}>
        <label htmlFor="revise" className="text-sm text-mute">สั่งแก้เฉพาะจุด หรือเว้นว่างไว้ให้ AI เก็บรายละเอียดเอง</label>
        <div className="flex flex-wrap gap-2">
          <input id="revise" value={text} onChange={(e) => setText(e.target.value)} placeholder="เช่น เพิ่มถังพักด้านซ้าย แล้วต่อท่อเข้าปั๊ม" className={cn(fieldClass, "min-h-11 min-w-0 flex-1 basis-60 sm:min-h-10")} />
          <Button type="submit" disabled={busy}>{busy ? "กำลังแก้แบบ" : text.trim() ? "แก้ตามนี้" : warned ? "ให้ AI แก้จุดที่พบ" : "ให้ AI เก็บงาน"}</Button>
        </div>
        {note && <p aria-live="polite" className="text-sm text-mute">{note}</p>}
        {error && <p role="alert" className="flex gap-2 text-sm"><span className="mt-0.5 text-alarm"><AlertIcon /></span>{error}</p>}
      </form>
    </Panel>
  );
}
