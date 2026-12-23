import { useRef } from "react";
import type { SavedObject } from "../lib/objects";
import { cn } from "../utils/cn";
import { LineCube } from "./icons";
import { Button, Panel } from "./ui";

interface Props {
  items: SavedObject[];
  active: string | null;
  canPick: boolean;
  problem: string;
  onOpen: (id: string) => void;
  onCreate: () => void;
  onPick: () => void;
  onUse: (id: string, use: SavedObject["use"]) => void;
  onExport: () => void;
  onImport: (text: string) => void;
}

function status(o: SavedObject): { text: string; tone: string } {
  if (o.ready) return { text: "ยืนยันรูปทรงแล้ว", tone: "text-leaf" };
  if (!o.shape) return { text: o.must.length + o.never.length ? "มีแต่กติกา ยังไม่มีรูปทรง" : "ยังไม่ได้ปั้น", tone: "text-mute" };
  const last = o.versions[0];
  return { text: last && last.total ? `กำลังปรับ ผ่าน ${last.passed} จาก ${last.total} ข้อ` : "กำลังปรับ ยังไม่ยืนยัน", tone: "text-flame-soft" };
}

export function ObjectPanel({ items, active, canPick, problem, onOpen, onCreate, onPick, onUse, onExport, onImport }: Props) {
  const file = useRef<HTMLInputElement>(null);
  return (
    <Panel
      title="คลังวัตถุดิบ"
      aside={
        <div className="-mr-2 flex">
          <Button compact tone="quiet" onClick={onPick} disabled={!canPick}>เก็บจากแบบ</Button>
          <Button compact tone="quiet" onClick={onCreate}>สร้างใหม่</Button>
        </div>
      }
    >
      {items.length === 0 ? (
        <p className="text-sm text-mute">เก็บวัตถุทีละชิ้นพร้อมกติกาว่าต้องเป็นและห้ามเป็นอะไร เมื่อยืนยันรูปทรงแล้ว AI จะหยิบชิ้นนั้นไปวางตรง ๆ ไม่เดารูปใหม่</p>
      ) : (
        <ul className="-mx-4 max-h-96 divide-y divide-line overflow-y-auto border-y border-line">
          {items.map((o) => {
            const s = status(o);
            return (
              <li key={o.id} className={cn("flex items-start gap-3 px-4 py-3", active === o.id && "bg-raise")}>
                <button type="button" onClick={() => onOpen(o.id)} aria-label={`เปิด ${o.name || "วัตถุใหม่"}`} className="grid h-[54px] w-[72px] shrink-0 place-items-center overflow-hidden rounded bg-[#f2f3f0] text-carbon">
                  {o.thumb ? <img src={o.thumb} alt="" className="size-full object-cover" /> : <LineCube />}
                </button>
                <div className="min-w-0 flex-1">
                  <button type="button" onClick={() => onOpen(o.id)} className="block w-full truncate text-left leading-snug font-medium hover:text-flame-soft">{o.name || "วัตถุใหม่"}</button>
                  <p className={cn("text-[13px]", s.tone)}>{s.text}</p>
                  <label className="mt-1 flex items-center gap-2 text-[13px] text-mute">
                    <span className="sr-only">ให้ AI ใช้เมื่อไร</span>
                    <select value={o.use} onChange={(e) => onUse(o.id, e.target.value as SavedObject["use"])} className="min-h-9 max-w-full rounded border border-line bg-floor px-1.5 text-[13px] text-ink sm:min-h-7">
                      <option value="match">ใช้เมื่อบรีฟพูดถึง</option>
                      <option value="always">ใช้ทุกแบบ</option>
                      <option value="off">ไม่ใช้</option>
                    </select>
                  </label>
                </div>
              </li>
            );
          })}
        </ul>
      )}
      {problem && <p role="alert" className="text-sm text-alarm">{problem}</p>}
      <div className="-my-2 flex flex-wrap gap-x-5 text-sm">
        <button type="button" onClick={onExport} disabled={!items.length} className="min-h-11 text-mute underline underline-offset-4 hover:not-disabled:text-ink disabled:opacity-50 sm:min-h-9">สำรองคลังเป็นไฟล์</button>
        <button type="button" onClick={() => file.current?.click()} className="min-h-11 text-mute underline underline-offset-4 hover:text-ink sm:min-h-9">นำเข้าไฟล์คลัง</button>
        <input ref={file} type="file" accept=".json,application/json" className="hidden" aria-hidden="true" tabIndex={-1} onChange={async (e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) onImport(await f.text()); }} />
      </div>
    </Panel>
  );
}
