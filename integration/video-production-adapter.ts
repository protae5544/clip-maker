/**
 * Adapter: Video Production Schema → Clip Schema
 * แปลง schema ใหม่ที่ครอบคลุมกว่า (video-production-schema.ts) ให้เข้ากับ clip-schema เดิม
 * เพื่อให้ renderer ที่มีอยู่เล่นได้
 */

import type { VideoProductionSchema, Scene as ProductionScene, Caption as ProductionCaption } from '../schemas/video-production-schema.js';
import type { Clip, Scene, Shot, Narration, NarrationSegment } from '../schemas/clip-schema.js';

export function videoProductionToClip(schema: VideoProductionSchema): Clip {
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
      // camera และ canvas animation ไม่รองรับใน renderer เดิม แต่เก็บ metadata ไว้
      camera: undefined,
      canvas: undefined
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
    fps: schema.project.master.frameRate,
    duration: schema.project.durationSeconds,
    resolution: [schema.project.master.width, schema.project.master.height],
    scenes,
    audio: undefined,
    captions: {
      position: "bottom",
      fontSize: 32,
      fontFamily: "IBM Plex Sans Thai",
      color: "#FFFFFF",
      backgroundColor: "#000000",
      padding: [10, 20, 10, 20],
      lineHeight: 1.4,
      maxWidth: 1600
    },
    renderPipeline: undefined
  };
}
