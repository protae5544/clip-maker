/**
 * Schema สำหรับ Clip Engine (Animation Clip Builder)
 * แอปสร้างคลิปแอนิเมชันภาษาไทย
 *
 * หมายเหตุ: ไฟล์ต้นทางฃc.html เป็น React bundle ที่ minify แล้ว
 * Schema นี้อนุมานจากการวิเคราะห์คำภาษาไทยในไฟล์ (บทพากย์) และคำค้นหา
 * อาจต้องตรวจสอบซ้ำเมื่อมีไฟล์ต้นทางที่ไม่ minify
 */

/**
 * คลิปแอนิเมชันทั้งหมด
 */
export interface Clip {
  id: string;
  title: string;
  description?: string;
  fps: number; // frames per second เช่น 24, 30
  duration: number; // ความยาวทั้งหมดเป็นวินาที
  scenes: Scene[];
  audio?: AudioTrack;
}

/**
 * Scene หนึ่งในคลิป
 */
export interface Scene {
  id: string;
  name: string;
  shots: Shot[];
  startTime: number; // เวลาเริ่มของ scene (วินาที)
  endTime: number; // เวลาจบของ scene (วินาที)
}

/**
 * Shot หนึ่ง (ช็อตใน scene)
 */
export interface Shot {
  id: string;
  sceneId: string;
  startTime: number; // เวลาเริ่มของ shot (วินาที)
  endTime: number; // เวลาจบของ shot (วินาที)
  narration: Narration; // บทพากย์ภาษาไทย
  canvas?: CanvasAnimation; // แอนิเมชันบน canvas (ถ้ามี)
  camera?: CameraShot; // มุมกล้อง (ถ้ามี)
}

/**
 * บทพากย์ภาษาไทย
 */
export interface Narration {
  text: string; // ข้อความบทพากย์
  segments: NarrationSegment[]; // แบ่งเป็น segment ตามเวลา
}

/**
 * Segment ของบทพากย์
 */
export interface NarrationSegment {
  text: string; // ข้อความใน segment
  startTime: number; // เวลาเริ่ม (วินาที)
  endTime: number; // เวลาจบ (วินาที)
}

/**
 * แอนิเมชันบน canvas
 * อาจเป็นการวาดวัตถุจาก Blueprint Engine
 */
export interface CanvasAnimation {
  type: "blueprint" | "custom";
  blueprintId?: string; // ID ของ blueprint ถ้าใช้จาก Object Drawing Workshop
  frames: AnimationFrame[]; // เฟรมแอนิเมชัน
}

/**
 * เฟรมแอนิเมชันหนึ่ง
 */
export interface AnimationFrame {
  frame: number; // เลขเฟรม
  timestamp: number; // เวลา (วินาที)
  stage?: number; // stage index ของ blueprint (ถ้าใช้ blueprint)
  camera?: CameraState; // สถานะกล้อง
  elements?: CanvasElement[]; // องค์ประกอบบน canvas
}

/**
 * องค์ประกอบบน canvas
 */
export interface CanvasElement {
  id: string;
  type: "part" | "label" | "flow" | "arrow";
  visible: boolean;
  opacity?: number;
  position?: [number, number, number];
  transform?: {
    rotate?: [number, number, number];
    scale?: number;
  };
}

/**
 * สถานะกล้อง
 */
export interface CameraState {
  position: [number, number, number];
  target: [number, number, number];
  zoom?: number;
}

/**
 * มุมกล้อง (Camera Shot)
 */
export interface CameraShot {
  type: "static" | "pan" | "zoom" | "tracking";
  from: CameraState;
  to?: CameraState; // สำหรับ motion shot
}

/**
 * เสียงประกอบ
 */
export interface AudioTrack {
  id: string;
  url?: string; // URL ของไฟล์เสียง
  segments: AudioSegment[];
}

/**
 * Segment เสียง
 */
export interface AudioSegment {
  startTime: number;
  endTime: number;
  url?: string;
  volume?: number; // 0-1
}

/**
 * ตัวเลือกการ export
 */
export interface ExportOptions {
  format: "mp4" | "webm" | "gif";
  quality: "low" | "medium" | "high";
  resolution: [number, number]; // [width, height]
  includeAudio: boolean;
}
