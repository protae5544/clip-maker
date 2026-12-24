# การเชื่อมโยง Object Drawing Workshop กับ Animation Clip Builder

## ภาพรวม

โปรเจกต์นี้ประกอบด้วยสองแอปหลัก:

1. **Object Drawing Workshop** (enhance-drawing-and-line-mode) - แอปวาด/สร้างบลูพรินต์ 3D แบบเส้น
2. **Animation Clip Builder** (ฃc.html) - แอปสร้างคลิปแอนิมเมชันภาษาไทย

เป้าหมายคือให้สองแอปทำงานร่วมกันเป็นเครื่องผลิตคลิปแอนิเมชันเดียวกัน

## Flow การทำงานใหม่: บรีฟ+ภาพ → Blueprint → คลิป

Flow การทำงานใหม่ของเครื่องผลิตคลิป (รองรับ 2 ทาง):

```
บรีฟ (คำอธิบาย) + ภาพ Reference
       ↓
    2 ทางสร้าง Blueprint:
    ┌─────────────────┬─────────────────┐
    │ agent-generated │ api-generated  │
    │ (แนะนำ)        │ (placeholder)   │
    └─────────────────┴─────────────────┘
       ↓                   ↓
 agent เขียน        vision model API
 RawBlueprint       (อนาคต)
       ↓                   ↓
 validateBlueprint   validateBlueprint
       ↓                   ↓
 Object Drawing Workshop (วาดชิ้นส่วนตาม blueprint)
       ↓
 Blueprint → Clip (blueprintToClip)
       ↓
 Animation Clip Builder (สร้างคลิปพร้อมบทพากย์)
```

### ขั้นตอน (agent-generated path - แนะนำ)

1. **รับบรีฟ**: คำอธิบายสิ่งที่ต้องการแสดง + ภาพ reference (ถ้ามี)
2. **Agent เขียน Blueprint**: Agent (Executor หรือ agent อื่น) ดูภาพ reference + บรีฟ → เขียน RawBlueprint JSON โดยตรง
3. **Validate Blueprint**: `validateBlueprint` เช็ค field บังคับ, parts type เทียบ DRAWABLE_PART_TYPES
4. **วาดชิ้นส่วน**: Object Drawing Workshop วาดชิ้นส่วนตาม blueprint
5. **แปลงเป็น Clip**: Adapter แปลง Blueprint เป็น Clip structure
6. **สร้างคลิป**: Animation Clip Builder สร้าง animation พร้อมบทพากย์

### Schema ที่เกี่ยวข้อง

- `schemas/clip-brief-schema.ts` - ClipBrief (บรีฟ), ReferenceImage (ภาพ), BlueprintFromBriefResult
- `integration/brief-to-blueprint.ts` - validateBlueprint, validateAgentBlueprint, briefToBlueprint (placeholder)
- `schemas/blueprint-schema.ts` - RawBlueprint (ผลลัพธ์), DRAWABLE_PART_TYPES, MISSING_PART_TYPES
- `schemas/clip-schema.ts` - Clip (ผลลัพธ์สุดท้าย)

### ข้อจำกัด

- **Agent-generated path**: ใช้ LLM ของ OpenBot provider อ่านภาพและเขียน blueprint โดยตรง ไม่ต้อง API key นอก
- **api-generated path**: `briefToBlueprint` ยังเป็น placeholder สำหรับอนาคต
- **Chain/spoke จักรยาน**: ยังวาดไม่ครบ - ใช้ tube/torus เป็น placeholder

## สิ่งที่วาดได้ครบแล้ว / ยังขาดอะไร

### วาดได้ครบ (PART LIBRARY)

จาก `schemas/blueprint-schema.ts` - ประเภทชิ้นส่วนที่วาดได้:

- **ชิ้นส่วนพื้นฐาน:** box, cylinder, sphere, dome, torus, tank
- **ชิ้นส่วนที่ตัดด้วยเครื่อง:** lathe, extrude
- **กลไกเครื่องกล:** gear, fan, rotor, impeller, pump, motor, bearing, pistonCrank, valve
- **อุปกรณ์ไฟฟ้า:** coil, bolt, finStack, radiator, heatBlock, chip, pcb
- **อื่นๆ:** airfoil, flame, glassBox

### ยังขาด (สำหรับคลิปจักรยาน/คลิปอื่นๆ)

จาก `schemas/blueprint-schema.ts` - ชิ้นส่วนที่ขาด:

- **chain** (โซ่จักรยาน) - ต้องใช้ tube หรือ custom shapes
- **spoke** (ซี่ล้อ) - ต้องใช้ repeat บน cylinder/lathe
- **rim, tire** (ยาง/ขอบล้อ) - ต้องใช้ torus หรือ lathe
- **brake, handlebar, pedal** (อุปกรณ์จักรยาน) - ต้องสร้างจาก primitive types
- **cable, wire** (สายเคเบิล) - ต้องใช้ tube/stroke

**วิธีเติมให้ครบ:**
1. ใช้ชิ้นส่วนที่มี (เช่น tube สำหรับ chain, torus สำหรับ tire)
2. ใช้ repeat/grid/mirror สร้างรูปแบบซ้ำๆ (เช่น spoke ด้วย repeat บน cylinder)
3. รวม primitive types หลายอัน (เช่น brake จาก box + cylinder)

## คลิปหนึ่งประกอบด้วยอะไรบ้าง

จาก `schemas/clip-schema.ts` - คลิปแอนิเมชันประกอบด้วย:

### 1. คำบรรยาย (Caption/Subtitle Layout)

- **position:** ตำแหน่งบนหน้าจอ (bottom/top/middle)
- **fontSize:** ขนาดฟอนต์ (px)
- **fontFamily:** ชื่อฟอนต์ภาษาไทย (Sarabun, Noto Sans Thai)
- **color:** สีข้อความ
- **backgroundColor:** สีพื้นหลัง (ถ้ามี)
- **padding:** ระยะห่างขอบ [top, right, bottom, left]
- **lineHeight:** บรรทัดสูง
- **maxWidth:** ความกว้างสูงสุดต่อบรรทัด
- **animation:** แอนิเมชันคำบรรยาย (fade/slide/typewriter/none)

### 2. โมชัน (Motion/Animation)

- **Scene:** กลุ่มของ shots ที่เล่าเรื่องเดียวกัน
- **Shot:** หน่วยย่อยของ scene พร้อมบทพากย์และแอนิเมชัน
- **Narration:** บทพากย์ภาษาไทย แบ่งเป็น segments ตามเวลา
- **CanvasAnimation:** แอนิเมชันบน canvas (จาก Blueprint Engine หรือ custom)
- **CameraShot:** มุมกล้อง (static/pan/zoom/tracking)

### 3. เรนเดอร์ (Render Pipeline)

ไปป์ไลน์การเรนเดอร์ประกอบด้วย stages หลายขั้นตอน:

1. **render_frames:** เรนเดอร์เฟรมจาก Blueprint Engine
2. **composite_audio:** รวมเสียงพากย์/เสียงประกอบ
3. **export:** export เป็น video file (mp4/webm/gif)

**RenderStage:**
- **name:** ชื่อขั้นตอน
- **input:** source สำหรับขั้นตอนนี้ (frames/audio/blueprint/composition)
- **output:** destination ของ output
- **parameters:** พารามิเตอร์เพิ่มเติม

**OutputFormat:**
- **container:** mp4/webm/gif
- **videoCodec:** h264/vp9/av1
- **audioCodec:** aac/opus/mp3
- **bitrate:** bitrate (kbps)
- **frameRate:** fps

## ขั้นตอนการเชื่อม

### 1. สร้าง Blueprint จาก Object Drawing Workshop

ใช้ Object Drawing Workshop สร้างบลูพรินต์ของวัตถุ/ระบบที่ต้องการแสดงในคลิป:

```typescript
import { prepareBlueprint } from './src/engine/blueprint';
import type { RawBlueprint } from './src/lib/demos';

const rawBlueprint: RawBlueprint = {
  title: "ชุดเฟืองทดสองชั้น",
  parts: [
    { id: "motor", type: "motor", radius: 15, length: 52, ... },
    { id: "g1", type: "gear", teeth: 14, ... },
    // ...
  ],
  stages: [
    { name: "เฟืองขับจากมอเตอร์", desc: "...", focus: ["motor", "g1"] },
    // ...
  ]
};

const prepared = prepareBlueprint(rawBlueprint);
```

### 2. Export ภาพจาก Blueprint Engine

ใช้ Engine capture ภาพจากแต่ละ stage:

```typescript
import { createEngine } from './src/engine/engine';

const engine = createEngine(containerElement);
engine.load(rawBlueprint);

// Capture ภาพจากแต่ละ stage
const frames: AnimationFrame[] = [];
for (let i = 0; i < prepared.stages.length; i++) {
  engine.setStage(i);
  engine.redraw();
  const canvas = engine.capture();
  if (canvas) {
    frames.push({
      frame: i,
      timestamp: i * 2, // 2 วินาทีต่อ stage
      stage: i,
      camera: engine.getCurrentCamera()
    });
  }
}
```

### 3. สร้าง Clip จากภาพและบทพากย์

นำภาพที่ capture มาสร้างคลิปพร้อมบทพากย์:

```typescript
import type { Clip, Shot, Narration } from './schemas/clip-schema';

const clip: Clip = {
  id: "gears-demo",
  title: "ชุดเฟืองทด",
  fps: 24,
  duration: 8,
  scenes: [{
    id: "scene-1",
    name: "ชุดเฟือง",
    shots: [{
      id: "shot-1",
      sceneId: "scene-1",
      startTime: 0,
      endTime: 8,
      narration: {
        text: "มอเตอร์หมุนเฟืองตัวเล็ก 14 ฟันด้วยรอบสูงแต่แรงบิดน้อย",
        segments: [{
          text: "มอเตอร์หมุนเฟืองตัวเล็ก 14 ฟันด้วยรอบสูงแต่แรงบิดน้อย",
          startTime: 0,
          endTime: 3
        }]
      },
      canvas: {
        type: "blueprint",
        blueprintId: "gears",
        frames: frames
      }
    }]
  }]
};
```

## Video Production Schema (มาตรฐานหลักใหม่)

`video-production-schema.ts` เป็น schema หลักใหม่ที่ครอบคลุมกว่า clip-schema เดิม ออกแบบมาสำหรับการผลิตวิดีโอจาก blueprint 3D

### โครงสร้าง

- **project**: ข้อมูลโปรเจกต์ (id, title, language, duration, aspect ratios, master output, audio, branding, captions)
- **design**: การออกแบบ (visualStyle, typography, motion, sound, overlays)
- **data**: ข้อมูล 3D (models, parts, flows, cameraPresets)
- **scenes**: รายการฉากทั้งหมด (พร้อม narration, onScreenText, visual/camera/sceneState, audio, captions, export)
- **qa**: รายการตรวจสอบคุณภาพ

### Adapter: videoProductionToClip()

Schema ใหม่เป็น superset ของ clip-schema เดิม ใช้ adapter แปลง:

```typescript
import { videoProductionToClip } from './integration/video-production-adapter';
import type { VideoProductionSchema } from './schemas/video-production-schema';

const schema: VideoProductionSchema = JSON.parse(jsonString);
const clip = videoProductionToClip(schema);
```

Adapter ทำ (ห้ามทิ้งแกนเวลา/กล้อง):
- แปลง `scenes[]` → `Scene[]` + `Shot[]`
- แปลง `captions[]` → `NarrationSegment[]`
- Map scene time start/end → shot timing
- แปลง design settings → caption layout
- แปลง `design.motion` → `Clip.motion` และ `scenes[].visual.camera` → `Shot.camera.orbit` ทุกช็อต
- เลือกความละเอียดจาก `aspectRatios` (เจอ 9:16 ใช้แนวตั้ง 1080x1920 เป็นค่าเริ่มต้น)
- ตั้ง `canvas` ทุกช็อตให้อ้าง `project.id` ตรงกับ `blueprint.id` (เฟรมเริ่มต้นใช้ภาพรวม stage -1)

### ตัวอย่าง

ดู `examples/pump-cutaway/`:
- `production-schema.json` - Schema ใหม่ครบถ้วน (9 ฉากสำหรับปั๊มหอยโข่ง)
- `blueprint.json` - Blueprint จาก demos.ts (demo ลำดับ 2)
- `clip.json` - ผลลัพธ์จาก adapter (สร้างด้วย `generate-clip.ts`)

### ข้อจำกัดของ Renderer

Renderer ปัจจุบัน **ไม่รองรับ**ฟีเจอร์บางอย่างจาก schema ใหม่:

- **ไม่รองรับ**: master output 3840×2160 60fps 10-bit (browser render ในขนาดที่ตั้งไว้)
- **ไม่รองรับ**: music และ SFX playback (มีเฉพาะ Thai speech synthesis สำหรับ narration)
- **ไม่รองรับ**: logo/branding asset compositing
- **ไม่รองรับ**: sidecar SRT/VTT generation
- **ไม่รองรับ**: camera preset semantics ที่ซับซ้อน (ใช้ preset จาก data.cameraPresets ได้ แต่ movement ไม่ถูก render)
- **ไม่รองรับ**: cutaway/explode/flow/pressure overlays ใน sceneState (engine ไม่มี visual เหล่านี้)
- **ไม่รองรับ**: full scene transitions และ visual motion directives

Renderer ทำได้จริง:
- โหลด blueprint และแสดงภาพ 3D line mode พร้อมกล้องผู้กำกับ (blend/sway/tilt/breathe)
- เล่นคลิปตาม timing แสดง captions แบบ crossfade
- Thai speech synthesis สำหรับ narration (ฟังตอนเล่น ไฟล์วิดีโอที่อัดมีแค่ภาพกับคำบรรยาย)
- อัดวิดีโอทีละเฟรมแบบ frame-exact ด้วย WebCodecs (ถอยไป MediaRecorder ให้เอง)

## Schema ที่ใช้ร่วมกัน

### Video Production Schema (`schemas/video-production-schema.ts`) - มาตรฐานหลักใหม่

- `VideoProductionSchema` - schema ครบถ้วนสำหรับการผลิตวิดีโอ
- `Project` - ข้อมูลโปรเจกต์
- `Design` - การออกแบบ (visualStyle, typography, motion, sound, overlays)
- `Data` - ข้อมูล 3D (models, parts, flows, cameraPresets)
- `Scene` - ฉากหนึ่ง (พร้อม narration, onScreenText, visual, audio, captions, export)
- `QA` - รายการตรวจสอบคุณภาพ

### Blueprint Schema (`schemas/blueprint-schema.ts`)

- `RawBlueprint` - แบบดิบจากโมเดล AI
- `Prepared` - แบบที่ engine เตรียมแล้ว
- `ViewState` - สถานะการแสดงผล
- `CaptureOptions` - ตัวเลือกการ capture ภาพ

### Clip Schema (`schemas/clip-schema.ts`)

- `Clip` - คลิปทั้งหมด (รวม resolution, captions, renderPipeline)
- `Scene` - scene หนึ่งในคลิป
- `Shot` - shot หนึ่ง (พร้อมบทพากย์)
- `Narration` - บทพากย์ภาษาไทย
- `CanvasAnimation` - แอนิเมชันบน canvas
- `CaptionLayout` - การจัดวางคำบรรยาย (ตำแหน่ง, ขนาด, สี, แอนิเมชัน)
- `CaptionAnimation` - แอนิเมชันคำบรรยาย (fade/slide/typewriter)
- `RenderPipeline` - ไปป์ไลน์การเรนเดอร์ (stages, outputFormat)
- `RenderStage` - ขั้นตอนการเรนเดอร์หนึ่ง
- `OutputFormat` - รูปแบบ output (container, codecs, bitrate)

## Adapter Code

ดูไฟล์ `integration/adapter.ts` สำหรับโค้ด adapter ขั้นต่ำที่ใช้จริง

## ข้อจำกัด

1. **ไฟล์ฃc.html เป็น bundle ที่ minify** - Schema ของ Clip Engine อนุมานจากการวิเคราะห์ อาจต้องตรวจสอบซ้ำเมื่อมี source ที่ไม่ minify
2. **การส่งข้อมูลระหว่างแอป** - ตอนนี้ใช้วิธี export ภาพจาก Blueprint Engine แล้วนำไปใช้ใน Clip Engine วิธี direct integration อาจต้องพัฒนาต่อ
3. **ฟอนต์ภาษาไทย** - ต้องตรวจสอบว่าฟอนต์ภาษาไทยแสดงผลถูกต้องในทั้งสองแอป
