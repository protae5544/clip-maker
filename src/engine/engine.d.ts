export type DrawMode = 'solid' | 'mixed' | 'line';
export type PaperId = 'ink' | 'blueprint' | 'pencil' | 'night';

export interface ViewState {
  mode: DrawMode;
  paper: PaperId;
  weight: number;
  hatch: boolean;
  spot: boolean;
  xray: boolean;
  labels: boolean;
  parallel: boolean;
  speed: number;
  playing: boolean;
  author: string;
}

export interface PreparedNote {
  level: 'fix' | 'warn' | 'info';
  text: string;
}

export interface Point3 {
  x: number;
  y: number;
  z: number;
}

export interface PreparedPart {
  id: string;
  type: string;
  label: string;
  box: { min: Point3; max: Point3 };
  instances: unknown[];
  [param: string]: unknown;
}

export interface Prepared {
  title: string;
  notes: PreparedNote[];
  labels: { title: string; sub: string; part: string | null }[];
  stages: { name: string; desc: string; focus: string[] }[];
  parts: PreparedPart[];
  box: { min: Point3; max: Point3 };
  issues: { id: string; code: string; en: string }[];
  /** ชิ้นส่วนที่ระบบขยับเองเพราะลอย/จม {id, by = ระยะที่ขยับ} */
  moves: { id: string; by: number }[];
  stats: { parts: number; pieces: number; flows: number; stages: number };
}

export interface CaptureOptions {
  size?: number;
  aspect?: number;
  angles?: [number, number][];
  mode?: DrawMode;
  paper?: PaperId;
}

export interface Engine {
  load(raw: unknown, opt?: { author?: string; keepView?: boolean; refit?: boolean; keepTime?: boolean }): Prepared;
  set(patch: Partial<ViewState>): void;
  setStage(index: number, immediate?: boolean): void;
  resetCamera(): void;
  /** ตรึงนาฬิกาไว้ที่เวลาไทม์ไลน์ (วินาที) — null = เดินตามเวลาจริง */
  setClock(seconds: number | null): void;
  /** ตั้งกล้องจากภายนอก ยกเลิก tween เดิม */
  setCamera(position: [number, number, number], target: [number, number, number]): void;
  /** กรอบภาพมาตรฐานของขั้นตอน (pos/target ในพิกัดโลก) */
  viewForStage(index?: number): { pos: [number, number, number]; target: [number, number, number] } | null;
  /** ความสูงกรอบชื่อแบบ (px), 0 เมื่อซ่อน */
  sheetHeight(): number;
  /** หยุดเดินเวลาภายในเพื่ออัดเฟรมทีละเฟรม */
  freeze(on?: boolean): void;
  step(dt: number): void;
  redraw(): void;
  finishDrawing(): void;
  pick(ids: string[] | null): void;
  retitle(name: string): void;
  capture(options?: CaptureOptions): HTMLCanvasElement | null;
  stats(): Record<string, number>;
  /** ภาพนิ่งพร้อมป้ายกำกับและกรอบชื่อ วาดเสร็จทันทีแบบซิงก์ (hold = คงขนาดเรนเดอร์นี้ไว้จนกว่าจะ freeze(false)) */
  snapshot(scale?: number, hold?: boolean): HTMLCanvasElement | null;
  toPNG(scale?: number): Promise<Blob | null>;
  toSVG(): string;
  dispose(): void;
}

export function createEngine(host: HTMLElement, options?: Partial<ViewState> & { onPick?: (id: string) => void }): Engine;
