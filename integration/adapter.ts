/**
 * Adapter: เชื่อม Object Drawing Workshop กับ Animation Clip Builder
 *
 * นี่คือ adapter ขั้นต่ำที่ทำได้จริง:
 * 1. Export ภาพจาก Blueprint Engine ทีละ stage
 * 2. แปลงเป็นโครงสร้าง Clip พร้อมบทพากย์
 */

import { createEngine, type Engine, type CaptureOptions } from '../src/engine/engine';
import { prepareBlueprint, type Prepared } from '../src/engine/blueprint';
import type { RawBlueprint } from '../src/lib/demos';
import type { Clip, Scene, Shot, AnimationFrame, Narration, NarrationSegment } from '../schemas/clip-schema';

/**
 * ตัวเลือกสำหรับการแปลง Blueprint เป็น Clip
 */
export interface BlueprintToClipOptions {
  fps?: number; // default 24
  durationPerStage?: number; // วินาทีต่อ stage, default 2
  captureSize?: number; // ขนาดภาพ capture, default 800
  narrationSegments?: Array<{ text: string; stageIndex: number }>; // บทพากย์ต่อ stage
}

/**
 * แปลง Blueprint เป็น Clip
 */
export function blueprintToClip(
  rawBlueprint: RawBlueprint,
  options: BlueprintToClipOptions = {}
): Clip {
  const {
    fps = 24,
    durationPerStage = 2,
    captureSize = 800,
    narrationSegments = []
  } = options;

  const prepared = prepareBlueprint(rawBlueprint);
  const totalDuration = prepared.stages.length * durationPerStage;

  // สร้าง narration segments
  const narration: Narration = {
    text: narrationSegments.map(s => s.text).join(' '),
    segments: narrationSegments.map((seg, i) => ({
      text: seg.text,
      startTime: seg.stageIndex * durationPerStage,
      endTime: (seg.stageIndex + 1) * durationPerStage
    }))
  };

  // สร้าง shots จาก stages
  const shots: Shot[] = prepared.stages.map((stage, i) => ({
    id: `shot-${i}`,
    sceneId: 'scene-1',
    startTime: i * durationPerStage,
    endTime: (i + 1) * durationPerStage,
    narration: {
      text: narrationSegments[i]?.text || stage.desc,
      segments: [{
        text: narrationSegments[i]?.text || stage.desc,
        startTime: i * durationPerStage,
        endTime: (i + 1) * durationPerStage
      }]
    },
    canvas: {
      type: 'blueprint',
      blueprintId: rawBlueprint.title || 'blueprint',
      frames: [{
        frame: i,
        timestamp: i * durationPerStage,
        stage: i
      }]
    }
  }));

  const clip: Clip = {
    id: `clip-${Date.now()}`,
    title: rawBlueprint.title || 'Untitled',
    description: rawBlueprint.title,
    fps,
    duration: totalDuration,
    scenes: [{
      id: 'scene-1',
      name: rawBlueprint.title || 'Scene 1',
      shots,
      startTime: 0,
      endTime: totalDuration
    }]
  };

  return clip;
}

/**
 * Capture ภาพจาก Blueprint Engine ทีละ stage
 * ใช้สำหรับสร้างภาพจริงสำหรับคลิป
 */
export class BlueprintCapture {
  private engine: Engine | null = null;
  private container: HTMLElement | null = null;

  constructor(container: HTMLElement) {
    this.container = container;
  }

  /**
   * เริ่ม capture session
   */
  start(rawBlueprint: RawBlueprint, options: CaptureOptions = {}): Engine {
    if (!this.container) {
      throw new Error('Container element is required');
    }

    this.engine = createEngine(this.container, options);
    this.engine.load(rawBlueprint);
    return this.engine;
  }

  /**
   * Capture ภาพจาก stage ที่ระบุ
   */
  captureStage(stageIndex: number, options: CaptureOptions = {}): HTMLCanvasElement | null {
    if (!this.engine) {
      throw new Error('Engine not started. Call start() first.');
    }

    this.engine.setStage(stageIndex);
    this.engine.redraw();
    return this.engine.capture(options);
  }

  /**
   * Capture ภาพจากทุก stage
   */
  captureAllStages(prepared: Prepared, options: CaptureOptions = {}): Array<{ stageIndex: number; canvas: HTMLCanvasElement }> {
    const results: Array<{ stageIndex: number; canvas: HTMLCanvasElement }> = [];

    for (let i = 0; i < prepared.stages.length; i++) {
      const canvas = this.captureStage(i, options);
      if (canvas) {
        results.push({ stageIndex: i, canvas });
      }
    }

    return results;
  }

  /**
   * จบ session
   */
  dispose(): void {
    if (this.engine) {
      this.engine.dispose();
      this.engine = null;
    }
  }
}

/**
 * ฟังก์ชัน helper สำหรับใช้งานง่ายๆ
 */
export async function createClipFromBlueprint(
  rawBlueprint: RawBlueprint,
  container: HTMLElement,
  options: BlueprintToClipOptions & CaptureOptions = {}
): Promise<{ clip: Clip; frames: Array<{ stageIndex: number; canvas: HTMLCanvasElement }> }> {
  const { captureSize = 800, ...clipOptions } = options;

  // สร้าง clip structure
  const clip = blueprintToClip(rawBlueprint, clipOptions);

  // Capture ภาพจริง
  const capture = new BlueprintCapture(container);
  capture.start(rawBlueprint, { size: captureSize });

  const prepared = prepareBlueprint(rawBlueprint);
  const frames = capture.captureAllStages(prepared, { size: captureSize });

  capture.dispose();

  return { clip, frames };
}
