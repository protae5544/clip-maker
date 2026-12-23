import { useDeferredValue, useMemo, useState } from "react";
import type { ViewState } from "../engine/engine.js";
import type { RawBlueprint } from "../lib/demos";
import { compileStandaloneHtml } from "../lib/exportHtml";
import { fileName, saveBlob } from "../lib/files";
import { CopyIcon, DownloadIcon } from "./icons";
import { Button, Panel, Segmented } from "./ui";

export function CodePanel({ spec, view }: { spec: RawBlueprint; view: ViewState }) {
  const [format, setFormat] = useState<"html" | "json">("html");
  const [copied, setCopied] = useState(false);
  // ลากสไลเดอร์แล้วค่าเปลี่ยนถี่ ให้โค้ดตามมาทีหลังโดยไม่หน่วงภาพ
  const settled = useDeferredValue(view);
  const code = useMemo(() => (format === "html" ? compileStandaloneHtml(spec, settled) : JSON.stringify(spec, null, 2)), [format, spec, settled]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
    } catch {
      const area = document.createElement("textarea");
      area.value = code;
      document.body.appendChild(area);
      area.select();
      document.execCommand("copy");
      area.remove();
    }
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };

  return (
    <Panel
      title="โค้ดของแบบนี้"
      aside={
        <div className="flex flex-wrap items-center gap-2">
          <Segmented label="รูปแบบโค้ด" name="format" value={format} onChange={setFormat} options={[{ value: "html", text: "HTML ไฟล์เดียว" }, { value: "json", text: "JSON" }]} />
          <Button compact onClick={() => void copy()}><CopyIcon />{copied ? "คัดลอกแล้ว" : "คัดลอก"}</Button>
          <Button compact onClick={() => saveBlob(new Blob([code], { type: format === "html" ? "text/html" : "application/json" }), fileName(spec.title, format))}><DownloadIcon />บันทึกไฟล์</Button>
        </div>
      }
    >
      <p className="text-sm text-mute">
        {format === "html" ? "เปิดในเบราว์เซอร์ได้ทันทีโดยต่ออินเทอร์เน็ตไว้ เริ่มที่โหมดและกระดาษเดียวกับที่เปิดอยู่ตอนนี้" : "เก็บไว้นำเข้ากลับมาในคลังแบบ หรือแก้ตัวเลขเองแล้ววางคืนได้"}
      </p>
      <pre tabIndex={0} aria-label="โค้ด" className="max-h-80 overflow-auto rounded-md border border-line bg-floor p-3 font-mono text-[13px] leading-relaxed [tab-size:2]">{code}</pre>
    </Panel>
  );
}
