import { readFileSync, writeFileSync, existsSync, mkdirSync } from "node:fs";
import { dirname, join } from "node:path";

const FILE = join(process.cwd(), "creative-wishlist.json");

export interface WishlistEntry {
  at: string;
  idea: string;
  reason: string;
}

export function loadWishlist(file = FILE): WishlistEntry[] {
  try {
    if (!existsSync(file)) return [];
    return JSON.parse(readFileSync(file, "utf8")) as WishlistEntry[];
  } catch {
    return [];
  }
}

/** จดไอเดียที่ตอนนี้ยังผลิตไม่ได้ไว้ก่อน ไม่ทิ้ง */
export function appendCreativeWishlist(ideas: string[], reason: string, file = FILE): WishlistEntry[] {
  const clean = [...new Set(ideas.map((s) => String(s).trim()).filter(Boolean))];
  if (!clean.length) return loadWishlist(file);
  const at = new Date().toISOString();
  const next = [...loadWishlist(file), ...clean.map((idea): WishlistEntry => ({ at, idea, reason }))];
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(next, null, 2) + "\n", "utf8");
  return next;
}
