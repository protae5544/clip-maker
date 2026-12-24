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
  resolution: [number, number]; // [width, height] เช่น [1920, 1080]
  scenes: Scene[];
  audio?: AudioTrack;
  captions?: CaptionLayout; // การจัดวางคำบรรยาย
  renderPipeline?: RenderPipeline; // ไปป์ไลน์การเรนเดอร์
  motion?: ClipMotion; // การกำกับกล้อง/จังหวะการเคลื่อนไหว
}

/** รูปแบบความเร่งของการเคลื่อนที่ (easing) */
export type EaseName = "linear" | "in" | "out" | "inOut" | "smooth";

/**
 * การกำกับกล้องของคลิป
 * Renderer เกลี่ยกล้องระหว่างขั้นตอนด้วยค่านี้ ทำให้การเปลี่ยนช็อตไม่สะดุด
 */
export interface ClipMotion {
  /** เปิดการกำกับกล้องอัตโนมัติ (ค่าเริ่มต้นเปิด) */
  enabled?: boolean;
  /** ระยะเวลาที่ใช้เกลี่ยกล้องข้ามขั้นตอน หน่วยวินาที (Transition ยิ่งยาวยิ่งนุ่ม) */
  blend?: number;
  /** แอมพลิจูดกวาดกล้องซ้าย-ขวารอบชิ้นงาน หน่วยองศา */
  sway?: number;
  /** แอมพลิจูดเงย-ก้มกล้อง หน่วยองศา */
  tilt?: number;
  /** ความลึกของการซูมเบา ๆ ตามจังหวะบทพากย์ (สัดส่วนระยะกล้อง เช่น 0.03 = 3%) */
  breathe?: number;
  ease?: EaseName;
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
 * กล้องเชิงมุมรอบชิ้นงาน สัมพัทธ์กับกรอบภาพที่เอนจินจัดให้ของขั้นตอนนั้น
 * ใช้คู่กับ Blueprint เสมอ: ระยะพอดีกรอบคำนวณจากชิ้นส่วนจริงในแต่ละขั้นตอน
 */
export interface CameraOrbit {
  /** องศา: กวาดกล้องรอบแกนตั้ง (บวก = ขยับไปทางขวา) */
  yaw?: number;
  /** องศา: เงยขึ้น (บวก) หรือกดลง (ลบ) */
  pitch?: number;
  /** ตัวคูณระยะกล้อง: 1 = พอดีกรอบ, ต่ำกว่า 1 = เข้าใกล้ชิ้นงาน */
  zoom?: number;
}

/**
 * มุมกล้อง (Camera Shot)
 * - orbit: ทางโคจรรอบจุดโฟกัสของขั้นตอน (แนะนำ ใช้กับ Blueprint ทุกครั้ง)
 * - from/to: พิกัดกล้องในโลกแบบตรง (สำหรับเครื่องมือภายนอกที่คำนวณกล้องเอง)
 */
export interface CameraShot {
  type: "static" | "pan" | "zoom" | "tracking";
  from?: CameraState;
  to?: CameraState; // สำหรับ motion shot
  orbit?: {
    from: CameraOrbit;
    to?: CameraOrbit;
    ease?: EaseName;
  };
  ease?: EaseName;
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

/**
 * การจัดวางคำบรรยาย (Caption/Subtitle Layout)
 */
export interface CaptionLayout {
  position: "bottom" | "top" | "middle"; // ตำแหน่งบนหน้าจอ
  fontSize: number; // ขนาดฟอนต์ (px)
  fontFamily: string; // ชื่อฟอนต์ เช่น "Sarabun", "Noto Sans Thai"
  color: string; // สีข้อความ เช่น "#FFFFFF"
  backgroundColor?: string; // สีพื้นหลัง (ถ้ามี)
  padding: [number, number, number, number]; // [top, right, bottom, left] px
  lineHeight: number; // บรรทัดสูง
  maxWidth: number; // ความกว้างสูงสุดต่อบรรทัด (px)
  animation?: CaptionAnimation; // แอนิเมชันคำบรรยาย
}

/**
 * แอนิเมชันคำบรรยาย
 */
export interface CaptionAnimation {
  type: "fade" | "slide" | "typewriter" | "none";
  duration: number; // ระยะเวลาแอนิเมชัน (วินาที)
  delay?: number; // หน่วงเวลาก่อนแสดง (วินาที)
}

/**
 * ไปป์ไลน์การเรนเดอร์ (Motion/Render Pipeline)
 */
export interface RenderPipeline {
  stages: RenderStage[]; // ขั้นตอนการเรนเดอร์
  outputFormat: OutputFormat; // รูปแบบ output
}

/**
 * ขั้นตอนการเรนเดอร์หนึ่ง
 */
export interface RenderStage {
  name: string; // ชื่อขั้นตอน เช่น "render_frames", "composite_audio", "export"
  input: RenderInput; // input สำหรับขั้นตอนนี้
  output: RenderOutput; // output จากขั้นตอนนี้
  parameters?: Record<string, unknown>; // พารามิเตอร์เพิ่มเติม
}

/**
 * Input สำหรับการเรนเดอร์
 */
export interface RenderInput {
  type: "frames" | "audio" | "blueprint" | "composition";
  source: string; // path หรือ ID ของ source
}

/**
 * Output จากการเรนเดอร์
 */
export interface RenderOutput {
  type: "frames" | "audio" | "video" | "composition";
  destination: string; // path หรือ ID ของ output
}

/**
 * รูปแบบ output
 */
export interface OutputFormat {
  container: "mp4" | "webm" | "gif"; // container format
  videoCodec?: "h264" | "vp9" | "av1"; // video codec
  audioCodec?: "aac" | "opus" | "mp3"; // audio codec
  bitrate?: number; // bitrate (kbps)
  frameRate?: number; // fps
}
