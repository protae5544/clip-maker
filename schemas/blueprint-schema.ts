/**
 * Schema สำหรับ Blueprint Engine (Object Drawing Workshop)
 * แอปวาด/สร้างบลูพรินต์ 3D แบบเส้น
 */

/**
 * ประเภทชิ้นส่วนที่วาดได้ (PART LIBRARY)
 * จาก prompts.ts LIBRARY
 */
export const DRAWABLE_PART_TYPES = [
  "box", "cylinder", "sphere", "dome", "torus", "tank",
  "lathe", "extrude", "gear", "fan", "rotor", "impeller",
  "pump", "motor", "bearing", "pistonCrank", "valve",
  "coil", "bolt", "finStack", "radiator", "heatBlock",
  "chip", "pcb", "airfoil", "flame", "glassBox",
  "object", "meshPart"
] as const;

/** คำสั่งรายชิ้นส่วนตามจังหวะขั้นตอน/เสียงพากย์ (engine ทำตามเวลา setClock แบบกำหนดเวลาได้) */
export type PartActionKind = "spin" | "hide" | "show" | "highlight" | "unhighlight" | "explode" | "opacity" | "focus";
export interface PartAction {
  part: string;
  action: PartActionKind;
  axis?: "x" | "y" | "z";
  speed?: number;
  /** ค่าเฉพาะคำสั่ง: explode/opacity = ระดับ 0..1 */
  value?: number;
  color?: string;
}

export interface MeshData {
  /** พิกัดสามเหลี่ยมแบบสัมพัทธ์กับ pivot ของชิ้นนี้ [x,y,z, x,y,z, ...] */
  positions: number[];
  normals?: number[];
  indices?: number[];
}

/**
 * ชิ้นส่วนที่ขาดสำหรับคลิปจักรยาน (ยังไม่มีใน PART LIBRARY)
 * ต้องสร้างด้วย custom type หรือรวมจาก type ที่มี
 */
export const MISSING_PART_TYPES = [
  "chain", // โซ่จักรยาน - ต้องใช้ tube หรือ custom shapes
  "spoke", // ซี่ล้อ - ต้องใช้ repeat บน cylinder/lathe
  "rim", "tire", // ยาง/ขอบล้อ - ต้องใช้ torus หรือ lathe
  "brake", "handlebar", "pedal", // อุปกรณ์จักรยาน - ต้องสร้างจาก primitive types
  "cable", "wire" // สายเคเบิล - ต้องใช้ tube/stroke
] as const;

/**
 * แบบดิบจากโมเดล AI (สิ่งที่ส่งกลับจาก LLM)
 */
export interface RawBlueprint {
  title?: string;
  bg?: string;
  /** ระดับระเบิดชิ้นส่วนเริ่มต้น 0..1 (0 = ประกอบปกติ) */
  explode?: number;
  defaultCam?: [number, number, number];
  parts?: RawPart[];
  tubes?: RawTube[];
  flows?: RawFlow[];
  strokes?: RawStroke[];
  stages?: RawStage[];
  extraLabels?: RawLabel[];
  objects?: Record<string, ObjectShape>;
}

export interface RawPart {
  id: string;
  type: string;
  size?: [number, number, number];
  pos?: [number, number, number];
  on?: string;
  at?: [number, number] | [number, number, number];
  face?: string;
  material?: string;
  color?: string;
  label?: string;
  sub?: string;
  axis?: string;
  rot?: [number, number, number];
  opacity?: number;
  round?: number;
  closed?: boolean;
  cut?: number;
  // ขึ้นกับ type เฉพาะ
  radius?: number;
  height?: number;
  teeth?: number;
  blades?: number;
  speed?: number;
  hub?: number;
  shaft?: number;
  pitch?: number;
  repeat?: { count: number; step: [number, number, number] } | { count: number; radius: number; axis: string };
  meshWith?: string;
  sameShaft?: string;
  offset?: number;
  inner?: number;
  radiusTop?: number;
  profile?: [number, number][];
  outline?: [number, number][];
  holes?: [number, number, number][];
  depth?: number;
  plane?: string;
  hot?: boolean;
  fingers?: boolean;
  bolts?: boolean;
  flange?: boolean;
  level?: number;
  legs?: boolean;
  frame?: string;
  chord?: number;
  length?: number;
  tube?: number;
  points?: ([number, number, number] | string)[];
  object?: string; // key ของ SavedObject
  /** สถานะรายชิ้นที่บันทึกติดแบบ: ซ่อน/ไฮไลต์/โปร่งแสง/หมุน */
  hidden?: boolean;
  highlight?: string;
  spinAxis?: "x" | "y" | "z";
  spinSpeed?: number;
  /** จุดหมุนของชิ้น (พิกัดโลกของแบบ) — ชิ้นนำเข้า OBJ จะมีค่านี้และผิวเก็บสัมพัทธ์กับมัน */
  pivot?: [number, number, number];
  mesh?: MeshData;
}

export interface RawTube {
  id: string;
  radius: number;
  material: string;
  points: ([number, number, number] | string)[];
  flange?: boolean;
  label?: string;
  sub?: string;
}

export interface RawFlow {
  name: string;
  along?: string;
  reverse?: boolean;
  style: "droplet" | "arrow";
  count: number;
  size: number;
  speed: number;
  colorStart: string;
  colorEnd: string;
  spread?: number;
  points?: ([number, number, number] | string)[];
}

export interface RawStroke {
  points: ([number, number, number] | string)[];
  kind: "thin" | "bold" | "dash" | "center";
  arrow?: boolean;
  smooth?: boolean;
}

export interface RawStage {
  name: string;
  desc: string;
  focus: string[];
  camPos?: [number, number, number];
  target?: [number, number, number];
  /** คำสั่งรายชิ้นในขั้นนี้ เช่น หมุนเฉพาะใบพัด ซ่อนเสื้อปั๊ม ระเบิดชิ้น */
  actions?: PartAction[];
}

export interface RawLabel {
  pos: [number, number, number];
  title: string;
  sub: string;
}

/**
 * รูปทรงวัตถุที่บันทึกไว้ (Saved Object)
 */
export interface ObjectShape {
  parts: Record<string, unknown>[];
  tubes?: Record<string, unknown>[];
  strokes?: Record<string, unknown>[];
}

/**
 * แบบที่ engine เตรียมแล้ว (หลังจาก prepareBlueprint)
 */
export interface Prepared {
  title: string;
  notes: PreparedNote[];
  labels: { title: string; sub: string; part: string | null }[];
  stages: { name: string; desc: string; focus: string[]; actions?: PartAction[] }[];
  explode?: number;
  parts: PreparedPart[];
  box: { min: Point3; max: Point3 };
  issues: { id: string; code: string; en: string }[];
  stats: { parts: number; pieces: number; flows: number; stages: number };
}

export interface PreparedNote {
  level: "fix" | "warn" | "info";
  text: string;
}

export interface PreparedPart {
  id: string;
  type: string;
  label: string;
  box: { min: Point3; max: Point3 };
  instances: unknown[];
  [param: string]: unknown;
}

export interface Point3 {
  x: number;
  y: number;
  z: number;
}

/**
 * สถานะการแสดงผลของ Engine
 */
export interface ViewState {
  mode: "solid" | "mixed" | "line";
  paper: "ink" | "blueprint" | "pencil" | "night";
  weight: number;
  hatch: boolean;
  spot: boolean;
  xray: boolean;
  labels: boolean;
  parallel: boolean;
  speed: number;
  playing: boolean;
  author: string;
  explode?: number;
}

/**
 * ตัวเลือกการ capture ภาพ
 */
export interface CaptureOptions {
  size?: number;
  aspect?: number;
  angles?: [number, number][];
  mode?: "solid" | "mixed" | "line";
  paper?: "ink" | "blueprint" | "pencil" | "night";
}

/**
 * Engine API (ฟังก์ชันหลัก)
 */
export interface Engine {
  load(raw: unknown, opt?: { author?: string; keepView?: boolean; refit?: boolean; keepTime?: boolean }): Prepared;
  set(patch: Partial<ViewState>): void;
  setStage(index: number, immediate?: boolean): void;
  setClock(seconds: number | null): void;
  setTestSpin(partId: string, spec: { axis: "x" | "y" | "z"; speed: number } | null): void;
  resetCamera(): void;
  redraw(): void;
  finishDrawing(): void;
  pick(ids: string[] | null): void;
  retitle(name: string): void;
  capture(options?: CaptureOptions): HTMLCanvasElement | null;
  stats(): Record<string, number>;
  toPNG(scale?: number): Promise<Blob | null>;
  toSVG(): string;
  dispose(): void;
}
