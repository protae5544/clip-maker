import type { RawBlueprint } from "./demos";

// ใช้คีย์เดิมของเวอร์ชันก่อน แบบที่เคยบันทึกไว้จึงยังเปิดได้
const STORAGE_KEY = "groq_3d_blueprint_cache_v1";
const LIMIT = 25;

export interface CacheItem {
  id: string;
  title: string;
  brief: string;
  pipeline: string;
  savedAt: string;
  spec: RawBlueprint;
}

export const normalizeBrief = (text: string) => text.trim().replace(/\s+/g, " ").toLowerCase();

export function loadCache(): CacheItem[] {
  try {
    const data: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(data) ? data.filter((q) => q && q.id && q.spec) : [];
  } catch {
    return [];
  }
}

export function storeCache(items: CacheItem[]) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items.slice(0, LIMIT)));
  } catch {
    // บางหน้าต่างปิดกั้น storage: คลังยังใช้ได้จนกว่าจะปิดแท็บ
  }
}

export function addToCache(items: CacheItem[], brief: string, spec: RawBlueprint, pipeline: string): CacheItem[] {
  const clean = structuredClone(spec);
  delete clean.isSampleDemo;
  const title = String(clean.title || "แบบไม่มีชื่อ");
  const key = normalizeBrief(brief || title);
  const old = items.find((q) => normalizeBrief(q.brief) === key);
  const entry: CacheItem = {
    id: old?.id ?? `bp_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    title,
    brief: brief || title,
    pipeline,
    savedAt: new Date().toLocaleString("th-TH", { day: "numeric", month: "short", hour: "2-digit", minute: "2-digit" }),
    spec: clean,
  };
  return [entry, ...items.filter((q) => q.id !== entry.id)].slice(0, LIMIT);
}

function words(text: string): Set<string> {
  const clean = normalizeBrief(text);
  const Segmenter = (Intl as unknown as { Segmenter?: new (l: string, o: object) => { segment(s: string): Iterable<{ segment: string; isWordLike?: boolean }> } }).Segmenter;
  const all = Segmenter
    ? [...new Segmenter("th", { granularity: "word" }).segment(clean)].filter((s) => s.isWordLike).map((s) => s.segment)
    : clean.split(" ");
  return new Set(all.filter((w) => w.length > 2));
}

/** หาแบบเก่าที่หัวข้อใกล้เคียงกันพอจะใช้เป็นความจำให้ AI */
export function closestInCache(items: CacheItem[], brief: string): CacheItem | null {
  const want = words(brief);
  if (want.size < 3) return null;
  let best: CacheItem | null = null;
  let score = 0.5;
  for (const item of items) {
    const have = words(`${item.brief} ${item.title}`);
    const s = [...want].filter((w) => have.has(w)).length / want.size;
    if (s > score) {
      score = s;
      best = item;
    }
  }
  return best;
}
