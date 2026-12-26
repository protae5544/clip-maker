import { useState } from "react";
import { readPhoto } from "../lib/files";
import { judgeRule, rulesOf, type ObjectVersion, type RuleState, type SavedObject } from "../lib/objects";
import type { CheckResult } from "../lib/shapeChecks";
import { cn } from "../utils/cn";
import { AlertIcon, CheckIcon, TrashIcon } from "./icons";
import { Button, fieldClass, Panel, Toggle } from "./ui";

interface Props {
  object: SavedObject;
  results: CheckResult[];
  busy: boolean;
  note: string;
  error: string;
  sees: boolean;
  onChange: (patch: Partial<SavedObject>) => void;
  onSculpt: () => void;
  onSuggest: () => void;
  onStop: () => void;
  onRestore: (version: ObjectVersion) => void;
  onDelete: () => void;
  onClose: () => void;
}

const MARK: Record<RuleState, { icon: React.ReactNode; tone: string; name: string }> = {
  pass: { icon: <CheckIcon />, tone: "text-leaf", name: "ผ่าน" },
  fail: { icon: <AlertIcon />, tone: "text-alarm", name: "ไม่ผ่าน" },
  open: { icon: <span className="block size-[18px] rounded-full border-[1.5px] border-edge" />, tone: "text-mute", name: "ยังไม่ตรวจ" },
};

function RuleList({ kind, title, placeholder, p }: { kind: "must" | "never"; title: string; placeholder: string; p: Props }) {
  const [text, setText] = useState("");
  const rules = p.object[kind];
  const add = () => {
    const rule = text.trim();
    if (!rule || rulesOf(p.object).includes(rule)) return;
    p.onChange({ [kind]: [...rules, rule], ready: false });
    setText("");
  };
  const drop = (rule: string) => {
    const verdicts = { ...p.object.verdicts };
    delete verdicts[rule];
    p.onChange({ [kind]: rules.filter((r) => r !== rule), verdicts, checks: p.object.checks.filter((c) => c.rule !== rule) });
  };
  return (
    <section aria-label={title}>
      <h3 className="font-semibold">{title}</h3>
      {rules.length > 0 && (
        <ul className="mt-2 flex flex-col divide-y divide-line border-y border-line">
          {rules.map((rule) => {
            const { state, detail } = judgeRule(p.object, rule, p.results);
            return (
              <li key={rule} className="flex items-start gap-2.5 py-2">
                <span className={cn("mt-0.5", MARK[state].tone)} title={MARK[state].name}>{MARK[state].icon}<span className="sr-only">{MARK[state].name}: </span></span>
                <div className="min-w-0 flex-1">
                  <p className="leading-snug">{rule}</p>
                  <p className="text-[13px] text-mute">{detail}</p>
                </div>
                <button type="button" onClick={() => drop(rule)} disabled={p.busy} aria-label={`ลบข้อ ${rule}`} className="-m-1 grid size-9 shrink-0 place-items-center rounded text-mute hover:bg-raise hover:text-ink disabled:opacity-50"><TrashIcon /></button>
              </li>
            );
          })}
        </ul>
      )}
      <form className="mt-2 flex gap-2" onSubmit={(e) => { e.preventDefault(); add(); }}>
        <input value={text} onChange={(e) => setText(e.target.value)} aria-label={`เพิ่มข้อ ${title}`} placeholder={placeholder} disabled={p.busy} className={cn(fieldClass, "min-h-11 min-w-0 sm:min-h-10")} />
        <Button type="submit" disabled={!text.trim() || p.busy}>เพิ่ม</Button>
      </form>
    </section>
  );
}

export function Workshop(p: Props) {
  const { object: o, busy } = p;
  const [photoError, setPhotoError] = useState("");
  const rules = rulesOf(o);
  const states = rules.map((r) => judgeRule(o, r, p.results).state);
  const all = rules.length > 0 && states.every((s) => s === "pass");
  const passed = states.filter((s) => s === "pass").length, failed = states.filter((s) => s === "fail").length;

  return (
    <Panel title="โต๊ะปั้นวัตถุ" aside={<Button compact tone="quiet" onClick={p.onClose} disabled={busy}>กลับไปที่แบบ</Button>}>
      <div className="grid gap-x-7 gap-y-5 xl:grid-cols-[minmax(0,4fr)_minmax(0,5fr)]">
        <div className="flex flex-col gap-4">
          <label className="block">
            <span className="text-sm text-mute">ชื่อวัตถุ</span>
            <input value={o.name} onChange={(e) => p.onChange({ name: e.target.value })} placeholder="เช่น วาล์วประตู" disabled={busy} className={cn(fieldClass, "mt-1 min-h-11 sm:min-h-10")} />
          </label>
          <label className="block">
            <span className="text-sm text-mute">คืออะไร ใช้ตรงไหน</span>
            <textarea rows={2} value={o.about} onChange={(e) => p.onChange({ about: e.target.value })} placeholder="เช่น เปิดปิดน้ำในท่อ ต่อหน้าแปลนซ้ายขวา" disabled={busy} className={cn(fieldClass, "mt-1 resize-y")} />
          </label>
          <div className="flex items-start gap-3">
            {o.photo && <img src={o.photo} alt="รูปอ้างอิง" className="h-24 w-32 shrink-0 rounded-md border border-line bg-white object-contain" />}
            <div className="min-w-0">
              <label className="relative inline-flex min-h-11 items-center rounded-md border border-edge px-3 text-sm font-medium hover:border-mute hover:bg-raise has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky sm:min-h-9">
                <input
                  type="file" accept="image/*" className="sr-only" disabled={busy}
                  onChange={async (e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (!f) return;
                    try {
                      p.onChange({ photo: await readPhoto(f), ready: false });
                      setPhotoError("");
                    } catch {
                      setPhotoError("เปิดรูปนี้ไม่ได้ ลองใช้ไฟล์ JPG, PNG หรือ WebP");
                    }
                  }}
                />
                {o.photo ? "เปลี่ยนรูปอ้างอิง" : "ใส่รูปอ้างอิง"}
              </label>
              {o.photo && <button type="button" onClick={() => p.onChange({ photo: "" })} disabled={busy} className="ml-3 text-sm text-mute underline underline-offset-4 hover:text-ink">เอาออก</button>}
              <p className="mt-1.5 text-[13px] text-mute">{photoError || (p.sees ? "AI จะดูรูปนี้เทียบกับชิ้นที่ปั้นทุกรอบ" : "โมเดลที่ตั้งไว้อ่านรูปไม่ได้ เปลี่ยนเป็น qwen/qwen3.8-27b ในหัวข้อโมเดลและขั้นตอนของ AI เพื่อให้เทียบรูปได้")}</p>
            </div>
          </div>
          <Toggle checked={o.upright} onChange={(upright) => p.onChange({ upright })}>ตั้งตรงเสมอ ห้าม AI วางเอียง</Toggle>
          <label className="block">
            <span className="text-sm text-mute">การปรับขนาด</span>
            <select
              value={o.scaleMode}
              onChange={(e) => p.onChange({ scaleMode: e.target.value === "stretch" ? "stretch" : "uniform" })}
              disabled={busy}
              className={cn(fieldClass, "mt-1 min-h-11 sm:min-h-10")}
            >
              <option value="uniform">ล็อกสัดส่วน (ย่อขยายเท่ากันทุกด้าน)</option>
              <option value="stretch">ยืดได้ตามจริง (ปรับความยาวแยกจากหน้าตัด)</option>
            </select>
          </label>
        </div>
        <div className="flex flex-col gap-5">
          {rules.length < 3 && (
            <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-md border border-line px-3 py-2.5 text-sm">
              <span className="text-mute">นึกไม่ออกว่าควรเขียนอะไร ให้ AI ร่างให้ก่อนแล้วค่อยแก้</span>
              <Button compact onClick={p.onSuggest} disabled={busy || !o.name.trim()}>ให้ AI ร่างกติกา</Button>
            </div>
          )}
          <RuleList kind="must" title="ต้องเป็น" placeholder="เช่น มีพวงมาลัยกลมอยู่บนสุด" p={p} />
          <RuleList kind="never" title="ห้ามเป็น" placeholder="เช่น ตัววาล์วเป็นกล่องเหลี่ยม" p={p} />
        </div>
      </div>

      <div className="flex flex-col gap-3 border-t border-line pt-4">
        <div className="flex flex-wrap items-center gap-2">
          {busy ? (
            <Button onClick={p.onStop}>หยุดปั้น</Button>
          ) : (
            <Button tone={o.ready || (o.shape && all) ? "plain" : "primary"} onClick={p.onSculpt} disabled={!o.name.trim()}>{o.shape ? "ตรวจและแก้จนผ่านทุกข้อ" : "ให้ AI ปั้นรูปทรงแรก"}</Button>
          )}
          <Button tone={!o.ready && o.shape && all && !busy ? "primary" : "plain"} onClick={() => p.onChange({ ready: !o.ready })} disabled={busy || !o.shape || !o.name.trim()} aria-pressed={o.ready} className={cn(o.ready && "border-leaf text-leaf")}>
            {o.ready && <CheckIcon />}{o.ready ? "ยืนยันแล้ว" : "ยืนยันรูปทรงนี้"}
          </Button>
          <Button tone="quiet" onClick={p.onDelete} disabled={busy} className="ml-auto">ลบวัตถุ</Button>
        </div>
        <div aria-live="polite" className="text-sm">
          {p.note ? <p>{p.note}</p> : (
            <p className="text-mute">
              {!o.name.trim() ? "ตั้งชื่อวัตถุก่อน แล้วเขียนกติกาสัก 3–5 ข้อ ยิ่งวัดได้ยิ่งแม่น เช่น สูงสองเท่าของความกว้าง หรือมีใบพัด 3 ใบ"
                : o.ready ? "AI จะหยิบรูปทรงนี้ไปวางตรง ๆ ย่อขยายได้แต่สัดส่วนไม่เปลี่ยน"
                  : !rules.length ? "ยังไม่มีกติกา AI จะปั้นจากความรู้ทั่วไปและตรวจให้ไม่ได้ว่าแบบไหนเรียกว่าถูก"
                    : `ผ่าน ${passed} จาก ${rules.length} ข้อ${failed ? ` ไม่ผ่าน ${failed} ข้อ` : ""} ระหว่างที่ยังไม่ยืนยัน AI จะได้รับเฉพาะกติกา ไม่หยิบรูปทรงไปใช้`}
            </p>
          )}
        </div>
        {p.error && <p role="alert" className="flex gap-2 text-sm"><span className="mt-0.5 text-alarm"><AlertIcon /></span>{p.error}</p>}
      </div>

      {o.versions.length > 1 && (
        <details className="border-t border-line pt-3">
          <summary className="py-2.5 text-sm sm:py-1 text-mute hover:text-ink">รุ่นก่อนหน้า ({o.versions.length} รุ่น)</summary>
          <ol className="mt-2 divide-y divide-line border-y border-line">
            {o.versions.map((v, i) => (
              <li key={v.id} className="flex items-center gap-3 py-2 text-sm">
                <span className="w-6 text-right font-mono text-mute">{o.versions.length - i}</span>
                <span className="min-w-0 flex-1">{v.note}<span className="block text-[13px] text-mute">{v.at}{v.total > 0 && ` ผ่าน ${v.passed} จาก ${v.total} ข้อ`}</span></span>
                {v.shape === o.shape ? <span className="text-mute">กำลังใช้</span> : <Button compact onClick={() => p.onRestore(v)} disabled={busy}>ย้อนกลับ</Button>}
              </li>
            ))}
          </ol>
        </details>
      )}
    </Panel>
  );
}
