/**
 * Schema สำหรับ "ผู้กำกับคลิป" (director pipeline)
 * Flow: เขียนบท → สตอรี่บอร์ด → วาง routine → ผลิตคลิป
 */
import type { PartAction } from "./blueprint-schema";
export type { PartAction };

/**
 * บทพูดแบ่งฉาก (Script)
 */
export interface Script {
  title: string; // ชื่อบท
  description: string; // คำอธิบายเรื่องราว
  scenes: SceneScript[]; // รายการฉาก
  language: "th"; // ภาษา (ตอนนี้รองรับภาษาไทย)
}

/**
 * บทในแต่ละฉาก
 */
export interface SceneScript {
  id: string; // scene ID
  title: string; // ชื่อฉาก
  narration: string; // บทพากย์ภาษาไทย
  duration: number; // ระยะเวลา (วินาที)
  setting: string; // ฉากหลัง (เช่น "โรงงาน", "ภายนอก")
  mood: string; // อารมณ์ (เช่น "จริงจัง", "น่าสนใจ")
}

/**
 * สตอรี่บอร์ดแต่ละช็อต
 */
export interface Storyboard {
  scriptId: string; // อ้างอิง Script
  shots: ShotStoryboard[]; // รายการช็อต
}

/**
 * ช็อตในสตอรี่บอร์ด
 */
export interface ShotStoryboard {
  id: string; // shot ID
  sceneId: string; // อ้างอิง SceneScript
  narration: string; // บทพากย์ช็อตนี้
  duration: number; // ระยะเวลา (วินาที)
  camera: CameraSpec; // สเปกกล้อง
  visual: VisualSpec; // สเปกภาพ
  referenceImage?: string; // URL ภาพ reference (ถ้ามี)
}

/**
 * สเปกกล้อง
 */
export interface CameraSpec {
  angle: "front" | "side" | "top" | "isometric" | "close-up" | "wide"; // มุมกล้อง
  distance: number; // ระยะห่าง (1 = ใกล้, 10 = ไกล)
  height: number; // ความสูงกล้อง (0 = พื้น, 1 = ระดับตา)
}

/**
 * สเปกภาพ
 */
export interface VisualSpec {
  subject: string; // วัตถุหลัก (เช่น "มอเตอร์", "เฟือง")
  action: string; // การกระทำ (เช่น "หมุน", "ขับ")
  style: "technical" | "illustration" | "schematic"; // สไตล์
  focus: string[]; // จุดโฟกัส (รายการชิ้นส่วน)
  /** คำสั่งรายชิ้นในช็อตนี้: หมุนเฉพาะใบพัด, ซ่อนเสื้อปั๊ม, ไฮไลต์, ระเบิดชิ้นตามจังหวะพากย์ */
  actions?: PartAction[];
}

/**
 * แผนผลิตคลิป (ClipPlan)
 */
export interface ClipPlan {
  script: Script; // บท
  storyboard: Storyboard; // สตอรี่บอร์ด
  blueprints: Record<string, string>; // shot ID → RawBlueprint JSON string
  clipSpec: ClipSpec; // สเปกคลิปสุดท้าย
}

/**
 * สเปกคลิปสุดท้าย (ใช้ร่วมกับ clip-schema.ts)
 */
export interface ClipSpec {
  id: string; // คลิป ID
  title: string; // ชื่อคลิป
  fps: number; // เฟรมเรต
  totalDuration: number; // ระยะเวลาทั้งหมด (วินาที)
  resolution: [number, number]; // ความละเอียด [width, height]
  outputFormat: "mp4" | "webm" | "gif"; // รูปแบบ output
}

/**
 * ผลลัพธ์จากการสร้าง clip plan
 */
export interface DirectorResult {
  script: Script;
  storyboard: Storyboard;
  clipPlan: ClipPlan;
  blueprintsValidated: boolean; // blueprint ผ่าน validate หรือไม่
  validationErrors: string[]; // errors จาก validation
}
