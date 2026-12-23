import { useState } from "react";
import type { CacheItem } from "../lib/cache";
import { cn } from "../utils/cn";
import { TrashIcon } from "./icons";
import { Button, fieldClass, Panel } from "./ui";

interface Props {
  items: CacheItem[];
  reference: string | null;
  canSave: boolean;
  onOpen: (item: CacheItem) => void;
  onReference: (id: string | null) => void;
  onDelete: (id: string) => void;
  onSave: () => void;
  onImport: (text: string) => string;
}

const count = (v: unknown) => (Array.isArray(v) ? v.length : 0);

export function CachePanel({ items, reference, canSave, onOpen, onReference, onDelete, onSave, onImport }: Props) {
  const [importing, setImporting] = useState(false);
  const [text, setText] = useState("");
  const [problem, setProblem] = useState("");
  return (
    <Panel
      title="คลังแบบ (JSON)"
      aside={
        <div className="-mr-2 flex">
          <Button compact tone="quiet" onClick={onSave} disabled={!canSave}>เก็บแบบนี้</Button>
          <Button compact tone="quiet" aria-expanded={importing} onClick={() => setImporting(!importing)}>นำเข้า</Button>
        </div>
      }
    >
      {importing && (
        <form
          className="flex flex-col gap-2"
          onSubmit={(e) => {
            e.preventDefault();
            const err = onImport(text);
            setProblem(err);
            if (!err) {
              setText("");
              setImporting(false);
            }
          }}
        >
          <label htmlFor="import-json" className="text-sm text-mute">วาง JSON ของแบบที่เคยคัดลอกไว้</label>
          <textarea id="import-json" rows={4} value={text} onChange={(e) => setText(e.target.value)} spellCheck={false} placeholder='{"title":"…","parts":[…]}' className={cn(fieldClass, "font-mono text-sm")} />
          {problem && <p role="alert" className="text-sm text-alarm">{problem}</p>}
          <Button compact type="submit" disabled={!text.trim()} className="self-end">เปิดและเก็บเข้าคลัง</Button>
        </form>
      )}
      {items.length === 0 ? (
        <p className="text-sm text-mute">ยังไม่มีแบบในคลัง ทุกแบบที่ AI วาดเสร็จจะเก็บที่นี่ให้เปิดซ้ำได้โดยไม่ใช้ token หรือใช้เป็นต้นแบบให้ AI ต่อยอด</p>
      ) : (
        <ul className="-mx-4 max-h-80 divide-y divide-line overflow-y-auto border-y border-line">
          {items.map((item) => {
            const chosen = item.id === reference;
            return (
              <li key={item.id} className={cn("px-4 py-3", chosen && "bg-raise")}>
                <button type="button" onClick={() => onOpen(item)} className="block w-full text-left leading-snug font-medium hover:text-flame-soft">{item.title}</button>
                <p className="mt-0.5 text-[13px] text-mute">{count(item.spec.parts)} ชิ้นส่วน, {count(item.spec.flows)} เส้นไหล, {item.savedAt}</p>
                <div className="mt-2 flex items-center gap-2">
                  <Button compact onClick={() => onOpen(item)}>เปิด</Button>
                  <Button compact aria-pressed={chosen} onClick={() => onReference(chosen ? null : item.id)} className={cn(chosen && "border-sky text-sky")}>{chosen ? "เป็นต้นแบบอยู่" : "ใช้เป็นต้นแบบ"}</Button>
                  <Button compact tone="quiet" aria-label={`ลบ ${item.title}`} title="ลบออกจากคลัง" onClick={() => onDelete(item.id)} className="ml-auto px-2.5"><TrashIcon /></Button>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </Panel>
  );
}
