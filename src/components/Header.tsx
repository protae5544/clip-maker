import { useState, type RefObject } from "react";
import { GROQ_ENDPOINT, type Credentials } from "../lib/groq";
import { cn } from "../utils/cn";
import { Button } from "./ui";

interface Props {
  credentials: Credentials;
  onChange: (next: Credentials) => void;
  keyInput: RefObject<HTMLInputElement | null>;
  open: boolean;
  onOpen: (open: boolean) => void;
}

const inputClass = "min-h-11 w-full min-w-0 rounded-md border border-line bg-floor px-3 font-mono text-sm text-ink hover:border-edge focus:border-sky focus:outline-none lg:min-h-9";

export function Header({ credentials, onChange, keyInput, open, onOpen }: Props) {
  const [shown, setShown] = useState(false);
  const ready = credentials.apiKey.length > 8;
  const custom = credentials.endpoint !== "";
  return (
    <header className="border-b border-line bg-panel">
      <div className="mx-auto flex max-w-[1720px] flex-wrap items-center gap-x-6 gap-y-3 px-4 py-3 lg:px-5">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <svg viewBox="0 0 32 32" className="size-9 shrink-0" aria-hidden="true">
            <rect width="32" height="32" rx="6" fill="#f2f3f0" />
            <path d="M16 5l9.5 5.5v11L16 27l-9.5-5.5v-11z" fill="none" stroke="#14171c" strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M6.5 10.5L16 16l9.5-5.5M16 16v11" fill="none" stroke="#14171c" strokeWidth="1.1" />
          </svg>
          <div className="min-w-0">
            <h1 className="text-base leading-5 font-semibold text-balance sm:truncate sm:leading-6 lg:text-lg">Groq 3D Engineering &amp; Flow Studio</h1>
            <p className="truncate text-[13px] leading-5 text-mute max-sm:hidden">สั่งบรีฟเป็นภาษาไทย ได้แบบ 3D เคลื่อนไหวหรือภาพลายเส้นวิศวกรรม</p>
          </div>
        </div>
        <Button compact className="lg:hidden" aria-expanded={open} aria-controls="api-settings" onClick={() => onOpen(!open)}>
          <span className={cn("size-2 rounded-full", ready ? "bg-leaf" : "bg-edge")} />
          API
        </Button>
        <div id="api-settings" className={cn("w-full items-end gap-2 max-lg:flex-col max-lg:items-stretch lg:flex lg:w-auto", open ? "flex" : "hidden")}>
          <label className="lg:w-52">
            <span className="flex items-center gap-2 text-[13px] text-mute">
              <span className={cn("size-2 rounded-full", ready ? "bg-leaf" : "bg-edge")} />
              {ready ? "API Key พร้อมใช้" : "API Key"}
            </span>
            <input ref={keyInput} type="password" value={credentials.apiKey} onChange={(e) => onChange({ ...credentials, apiKey: e.target.value.trim() })} placeholder="gsk_…" autoComplete="off" spellCheck={false} aria-describedby="key-note" className={inputClass} />
          </label>
          <label className="lg:w-72">
            <span className="text-[13px] text-mute">{custom ? "Endpoint ของคุณ" : "Endpoint (เว้นว่างไว้ใช้ของ Groq)"}</span>
            <input
              type={shown || !custom ? "text" : "password"} value={credentials.endpoint} onFocus={() => setShown(true)} onBlur={() => setShown(false)}
              onChange={(e) => onChange({ ...credentials, endpoint: e.target.value.trim() })} placeholder={GROQ_ENDPOINT} autoComplete="off" spellCheck={false} className={inputClass}
            />
          </label>
          <Button compact tone="quiet" onClick={() => onChange({ apiKey: "", endpoint: "" })} disabled={!credentials.apiKey && !credentials.endpoint}>ล้างค่า</Button>
          <p id="key-note" className="text-[13px] text-mute lg:sr-only">คีย์อยู่ในหน่วยความจำของแท็บนี้เท่านั้น ปิดแท็บแล้วหายไป</p>
        </div>
      </div>
    </header>
  );
}
