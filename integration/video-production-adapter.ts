/**
 * Adapter: Video Production Schema → Clip Schema
 * แปลงใบสั่งผลิตที่ครอบทั้งสามแกนให้เป็นคลิปที่ Renderer เล่นและอัดได้
 * กติกาสำคัญ: ห้ามทิ้งแกนเวลา/กล้อง (motion, camera, canvas) ระหว่างแปลง
 */

import type { VideoProductionSchema, Scene as ProductionScene, Caption as ProductionCaption } from '../schemas/video-production-schema.js';
import type { Clip, ClipMotion, Scene, Shot } from '../schemas/clip-schema.js';
import { DEFAULT_MOTION } from '../src/lib/clipBuilder.js';

function resolutionFor(schema: VideoProductionSchema): [number, number] {
  const ratios = schema.project.aspectRatios ?? [];
  const vertical = ratios.find((r) => r.value === "9:16" || r.id === "vertical");
  if (vertical) return [vertical.width, vertical.height];
  return [schema.project.master.width, schema.project.master.height];
}

function motionFor(schema: VideoProductionSchema): ClipMotion {
  const motion = schema.design?.motion;
  return {
    ...DEFAULT_MOTION,
    enabled: true,
    blend: motion ? Math.min(3, Math.max(0.2, motion.transitionDuration + motion.cameraMoveDuration / 4)) : DEFAULT_MOTION.blend,
    ease: "smooth",
  };
}

function orbitFor(scene: ProductionScene, index: number, total: number) {
  const movement = `${scene.visual.camera.preset} ${scene.visual.camera.movement}`.toLowerCase();
  const sweep = movement.includes("static") || movement.includes("lock") ? 0 : 2.2;
  const step = total > 1 ? (index / (total - 1) - 0.5) * 8 : 0;
  const zoomIn = movement.includes("zoom") || movement.includes("push") || movement.includes("close");
  return {
    from: { yaw: step - sweep, pitch: 1.2, zoom: zoomIn ? 1.06 : 1.04 },
    to: { yaw: step + sweep, pitch: 1.6, zoom: zoomIn ? 0.97 : 1.0 },
    ease: "smooth" as const,
  };
}

export function videoProductionToClip(schema: VideoProductionSchema): Clip {
  const motion = motionFor(schema);
  const resolution = resolutionFor(schema);
  const fps = schema.project.master.frameRate;

  const scenes: Scene[] = schema.scenes.map((prodScene, index) => {
    const shots: Shot[] = [{
      id: `${prodScene.id}-shot`,
      sceneId: prodScene.id,
      startTime: prodScene.time.start,
      endTime: prodScene.time.end,
      narration: {
        text: prodScene.narration,
        segments: prodScene.captions.map((cap: ProductionCaption) => ({
          text: cap.text,
          startTime: cap.start,
          endTime: cap.end
        }))
      },
      camera: {
        type: "tracking",
        ease: "smooth",
        orbit: orbitFor(prodScene, index, schema.scenes.length),
      },
      canvas: {
        type: "blueprint",
        blueprintId: schema.project.id,
        // ใช้ภาพรวมทั้งชิ้นงาน (-1) เป็นค่าเริ่มต้นที่ปลอดภัย เพราะใบสั่งผลิตอาจมีฉากมากกว่าขั้นตอนในแบบ
        // คุณภาพสูงสุดคือขยายขั้นตอนในแบบให้เท่าจำนวนฉาก แล้วค่อยชี้ stage รายฉากในตัวสร้างคลิปหลัก
        frames: [
          { frame: Math.round(prodScene.time.start * fps), timestamp: prodScene.time.start, stage: -1 },
          { frame: Math.round(prodScene.time.end * fps), timestamp: prodScene.time.end, stage: -1 },
        ],
      }
    }];

    return {
      id: prodScene.id,
      name: prodScene.title,
      shots,
      startTime: prodScene.time.start,
      endTime: prodScene.time.end
    };
  });

  return {
    id: schema.project.id,
    title: schema.project.title,
    description: schema.project.subtitle,
    fps,
    duration: schema.project.durationSeconds,
    resolution,
    scenes,
    captions: {
      position: "bottom",
      fontSize: 2.2,
      fontFamily: "IBM Plex Sans Thai",
      color: "#FFFFFF",
      backgroundColor: "#0b0e14cc",
      padding: [0.8, 1.5, 0.8, 1.5],
      lineHeight: 1.45,
      maxWidth: 70,
      animation: { type: "fade", duration: 0.28 }
    },
    motion,
    renderPipeline: {
      stages: [
        {
          name: "render_blueprint",
          input: { type: "blueprint", source: schema.project.id },
          output: { type: "frames", destination: "frames" },
          parameters: { size: Math.max(resolution[0], resolution[1]), motion: { ...motion } }
        },
        {
          name: "composite_clip",
          input: { type: "frames", source: "frames" },
          output: { type: "video", destination: `${schema.project.id}.webm` },
          parameters: { fps, width: resolution[0], height: resolution[1], captions: true, codec: "vp9", bitrate: 8000 }
        }
      ],
      outputFormat: { container: "webm", videoCodec: "vp9", audioCodec: "opus", bitrate: 8000, frameRate: fps }
    }
  };
}
