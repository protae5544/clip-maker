/**
 * Schema สำหรับการรับบรีฟสร้างคลิปจากภาพ/reference
 * Flow: บรีฟ+ภาพ → blueprint → คลิป
 */

import type { RawBlueprint, RawPart } from './blueprint-schema';

/**
 * ภาพ reference ที่ใช้เป็นตัวอย่าง
 */
export interface ReferenceImage {
  url: string; // URL ของภาพ (สามารถเป็น data URL สำหรับ local file)
  description?: string; // คำอธิบายภาพ (เช่น "ภาพชุดเฟืองจักรยานด้านขวา")
  parts?: string[]; // รายการชิ้นส่วนที่ควรโฟกสนใจ (เช่น ["gear", "chain", "wheel"])
}

/**
 * บรีฟสร้างคลิป
 */
export interface ClipBrief {
  title: string; // ชื่อคลิป (ภาษาไทย)
  description: string; // คำอธิบายสิ่งที่ต้องการแสดง (ภาษาไทย)
  referenceImages: ReferenceImage[]; // ภาพ reference 1 ภาพขึ้น
  requiredParts?: string[]; // รายการชิ้นส่วนที่ต้องมี (ถ้ารู้)
  /** ชิ้นส่วนที่แยกจากโมเดลนำเข้า (OBJ) แล้ว — ถ้ามี ระบบใช้ชิ้นเหล่านี้เป็นตัวแบบแทนการสร้างกล่องสมมติ */
  importedParts?: RawPart[];
  style?: "technical" | "illustration" | "schematic"; // สไตล์การแสดง
  targetAudience?: "general" | "technical" | "educational"; // กลุ่มผู้ชม
}

/**
 * Output จากการแปลงบรีฟ+ภาพ → Blueprint
 */
export interface BlueprintFromBriefResult {
  blueprint: RawBlueprint; // Blueprint ที่สร้างจากบรีฟ+ภาพ
  source: "vision" | "text" | "hybrid" | "api-generated" | "agent-generated"; // แหล่งที่ใช้สร้าง
  usedReferences: number; // จำนวน reference ที่ใช้จริง
  missingParts: string[]; // ชิ้นส่วนที่ยังขาด (เทียบกับ requiredParts)
  confidence: number; // ความมั่นใจ 0-1 (จากการ match กับ reference)
  wishlist?: string[]; // ไอเดียที่ใช้ตอนนี้ไม่ได้ จดไว้ผลิตทีหลัง
  briefErrors?: string[]; // ข้อผิดพลาดของบรีฟที่ทำให้สร้างเลยไม่ได้
}

// Re-export RawBlueprint เพื่อใช้ร่วม
export type { RawBlueprint };

/** ความยาวขั้นต่ำกันบรีฟลอยๆ หลุดเข้าเครื่อง */
export const BRIEF_MIN_TITLE = 4;
export const BRIEF_MIN_DESCRIPTION = 20;

export interface BriefCheck {
  level: "error" | "warn";
  text: string;
}

/**
 * ด่านรับบรีฟ: บรีฟสั้นไปตีกลับ ไม่มีของให้ยึดตีกลับ
 * ชิ้นส่วนที่ไม่มีในคลังไม่ถือว่าผิด แต่จะถูกปัดไป wishlist แทน
 */
export function validateClipBrief(brief: ClipBrief, allowedParts: readonly string[]): BriefCheck[] {
  const out: BriefCheck[] = [];
  const title = (brief.title ?? "").trim();
  const desc = (brief.description ?? "").trim();
  if (title.length < BRIEF_MIN_TITLE) out.push({ level: "error", text: `ชื่อคลิปสั้นไป (${title.length}/${BRIEF_MIN_TITLE} ตัวอักษร)` });
  if (desc.length < BRIEF_MIN_DESCRIPTION) out.push({ level: "error", text: `คำอธิบายสั้นไป (${desc.length}/${BRIEF_MIN_DESCRIPTION} ตัวอักษร) เพิ่มว่าเห็นอะไร ขั้นไหนก่อนหลัง` });
  const refs = Array.isArray(brief.referenceImages) ? brief.referenceImages : [];
  const wanted = Array.isArray(brief.requiredParts) ? brief.requiredParts : [];
  const allowed = new Set(allowedParts.map((p) => p.toLowerCase()));
  const known = wanted.filter((p) => allowed.has(String(p).toLowerCase()));
  if (refs.length === 0 && known.length === 0) {
    out.push({ level: "error", text: "บรีฟนี้ไม่มีของให้ยึด: แนบรูปอ้างอิง หรือเลือกชิ้นส่วนจากของที่มีอย่างน้อย 1 อย่าง" });
  }
  if (brief.style && !["technical", "illustration", "schematic"].includes(brief.style)) {
    out.push({ level: "error", text: `style "${brief.style}" ไม่อยู่ในของที่มี technical/illustration/schematic` });
  }
  if (brief.targetAudience && !["general", "technical", "educational"].includes(brief.targetAudience)) {
    out.push({ level: "error", text: `targetAudience "${brief.targetAudience}" ไม่อยู่ในของที่มี general/technical/educational` });
  }
  return out;
}

/** แยกของที่สร้างได้เลยกับของที่ต้องจดไว้ผลิตทีหลัง */
export function splitAllowedAndWishlist(parts: string[], allowedParts: readonly string[]): { allowed: string[]; wishlist: string[] } {
  const allowed = new Set(allowedParts.map((p) => p.toLowerCase()));
  const seenAllowed = new Set<string>();
  const seenWish = new Set<string>();
  const allowedOut: string[] = [];
  const wishlist: string[] = [];
  for (const raw of parts) {
    const key = String(raw).toLowerCase();
    if (allowed.has(key)) {
      if (!seenAllowed.has(key)) { seenAllowed.add(key); allowedOut.push(String(raw)); }
    } else if (!seenWish.has(key)) { seenWish.add(key); wishlist.push(String(raw)); }
  }
  return { allowed: allowedOut, wishlist };
}
