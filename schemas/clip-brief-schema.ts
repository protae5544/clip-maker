/**
 * Schema สำหรับการรับบรีฟสร้างคลิปจากภาพ/reference
 * Flow: บรีฟ+ภาพ → blueprint → คลิป
 */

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
  style?: "technical" | "illustration" | "schematic"; // สไตล์การแสดง
  targetAudience?: "general" | "technical" | "educational"; // กลุ่มผู้ชม
}

/**
 * Output จากการแปลงบรีฟ+ภาพ → Blueprint
 */
export interface BlueprintFromBriefResult {
  blueprint: RawBlueprint; // Blueprint ที่สร้างจากบรีฟ+ภาพ
  source: "vision" | "text" | "hybrid"; // แหล่งที่ใช้สร้าง
  usedReferences: number; // จำนวน reference ที่ใช้จริง
  missingParts: string[]; // ชิ้นส่วนที่ยังขาด (เทียบกับ requiredParts)
  confidence: number; // ความมั่นใจ 0-1 (จากการ match กับ reference)
}

// Re-export RawBlueprint เพื่อใช้ร่วม
export type { RawBlueprint } from './blueprint-schema';
