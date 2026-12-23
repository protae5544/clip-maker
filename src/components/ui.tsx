import type { ButtonHTMLAttributes, ReactNode } from "react";
import { cn } from "../utils/cn";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  tone?: "primary" | "plain" | "quiet";
  compact?: boolean;
}

export function Button({ tone = "plain", compact, className, type = "button", ...rest }: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(
        "inline-flex min-h-11 items-center justify-center gap-2 rounded-md border px-4 text-[15px] font-medium whitespace-nowrap transition-colors active:translate-y-px disabled:opacity-50 sm:min-h-10",
        compact && "px-3 text-sm sm:min-h-9",
        tone === "primary" && "border-flame bg-flame font-semibold text-[#1c0d02] hover:not-disabled:border-flame-soft hover:not-disabled:bg-flame-soft",
        tone === "plain" && "border-edge bg-transparent text-ink hover:not-disabled:border-mute hover:not-disabled:bg-raise",
        tone === "quiet" && "border-transparent text-mute hover:not-disabled:bg-raise hover:not-disabled:text-ink",
        className,
      )}
      {...rest}
    />
  );
}

interface Option<T extends string> {
  value: T;
  text: string;
  icon?: ReactNode;
}

interface SegmentedProps<T extends string> {
  label: string;
  name: string;
  value: T;
  options: Option<T>[];
  onChange: (value: T) => void;
  className?: string;
}

export function Segmented<T extends string>({ label, name, value, options, onChange, className }: SegmentedProps<T>) {
  return (
    <fieldset className={cn("min-w-0", className)}>
      <legend className="sr-only">{label}</legend>
      <div className="flex gap-0.5 rounded-md border border-line bg-floor p-0.5">
        {options.map((o) => (
          <label
            key={o.value}
            className="relative flex min-h-10 flex-1 items-center justify-center gap-1.5 rounded px-2.5 text-sm font-medium whitespace-nowrap text-mute transition-colors hover:text-ink has-checked:bg-paper has-checked:text-carbon has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-sky sm:min-h-9 sm:px-3"
          >
            <input type="radio" name={name} value={o.value} checked={value === o.value} onChange={() => onChange(o.value)} className="sr-only" />
            {o.icon}
            {o.text}
          </label>
        ))}
      </div>
    </fieldset>
  );
}

export function Toggle({ checked, onChange, children }: { checked: boolean; onChange: (on: boolean) => void; children: ReactNode }) {
  return (
    <label className="relative flex min-h-10 items-center gap-2 text-sm text-mute transition-colors hover:text-ink has-checked:text-ink sm:min-h-8">
      <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} className="peer sr-only" />
      <span className="grid size-[18px] shrink-0 place-items-center rounded-[4px] border border-edge peer-checked:border-paper peer-checked:bg-paper peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-sky">
        {checked && (
          <svg viewBox="0 0 12 12" className="size-3 text-carbon" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M2.5 6.4l2.4 2.4 4.6-5.2" />
          </svg>
        )}
      </span>
      {children}
    </label>
  );
}

export function Slider({ label, value, min, max, step, format, onChange }: { label: string; value: number; min: number; max: number; step: number; format: (v: number) => string; onChange: (v: number) => void }) {
  return (
    <label className="flex min-h-10 items-center gap-2.5 text-sm text-mute sm:min-h-8">
      <span className="whitespace-nowrap">{label}</span>
      <input type="range" min={min} max={max} step={step} value={value} onChange={(e) => onChange(Number(e.target.value))} className="w-24" />
      <span className="w-9 font-mono text-[13px] text-ink tabular-nums">{format(value)}</span>
    </label>
  );
}

export function Panel({ title, aside, children, className, label }: { title: string; aside?: ReactNode; children: ReactNode; className?: string; label?: string }) {
  return (
    <section aria-label={label ?? title} className={cn("rounded-[10px] border border-line bg-panel", className)}>
      <div className="flex min-h-13 flex-wrap items-center justify-between gap-x-3 gap-y-2 px-4 pt-3">
        <h2 className="text-base font-semibold">{title}</h2>
        {aside}
      </div>
      <div className="flex flex-col gap-4 px-4 pt-2 pb-4">{children}</div>
    </section>
  );
}

export const fieldClass = "w-full rounded-md border border-line bg-floor px-3 py-2 text-[15px] text-ink transition-colors hover:border-edge focus:border-sky focus:outline-none";
