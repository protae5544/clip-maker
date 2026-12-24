# ผู้กำกับคลิป (Director Pipeline)

## ภาพรวม

ระบบผลิตคลิปมีสามแกน แต่ละแกนมีเจ้าของงาน ไฟล์สัญญา และด่านตรวจของตัวเอง ส่งงานกันด้วยไฟล์ JSON อย่างเดียว ห้ามข้ามด่าน

| แกน | เจ้าของ | ไฟล์สัญญา | ด่านตรวจ |
|---|---|---|---|
| 1 เรื่อง เล่าอะไร | ผู้เขียนบท | `clip-brief-schema`, `director-schema` | หนึ่งช็อตหนึ่งใจความ |
| 2 ภาพ อะไรอยู่ตรงไหน | ช่างแบบ | `blueprint-schema` | `focus` ชี้ชิ้นส่วนที่มีจริง |
| 3 เวลา กล้องไปทางไหน | ผู้กำกับที่เป็นโค้ดกับ Renderer | `clip-schema` | คู่ไฟล์ id ตรง ช็อตไม่ทับเวลา |

ใบสั่งผลิตรวม (`VideoProductionSchema`) ครอบทั้งสามแกน ดูส่วนท้ายไฟล์นี้

## Flow การทำงาน

```
Owner ให้หัวข้อ (เช่น "มอเตอร์ขับเฟือง")
        ↓
แกน 1: เขียนบท (Script) + สตอรี่บอร์ด (Storyboard)
        ↓
แกน 2: สร้าง Blueprint ต่อเรื่อง (ใช้ validateAgentBlueprint)
        ↓                     ↖ มีวัตถุในคลังแล้วหยิบมาใช้ซ้ำ
ประกอบ Clip Plan (ClipPlan)
        ↓
แกน 3: buildClip() ประกอบ clip.json คู่กับ blueprint.json
        ↓
ตรวจคู่ไฟล์ validateClipPair() ต้องไม่มี error
        ↓
Renderer เล่นและอัดวิดีโอแนวตั้ง 9:16
        ↓
ด่านคุณภาพ QA → Owner ตรวจรอบสุดท้าย
```

## ขั้นตอน

### 1. เขียนบท (Script)

Agent รับหัวข้อ → เขียนบทภาษาไทยแบ่งฉาก:

```typescript
import type { Script } from '../schemas/director-schema';

const script: Script = {
  title: "มอเตอร์ขับเฟือง",
  description: "อธิบายการทำงานของมอเตอร์ขับเฟืองเดียว",
  language: "th",
  scenes: [
    {
      id: "scene_1",
      title: "มอเตอร์",
      narration: "มอเตอร์หมุนเฟืองเล็ก 14 ฟันด้วยรอบสูง",
      duration: 5,
      setting: "โรงงาน",
      mood: "จริงจัง",
    },
  ],
};
```

### 2. วางสตอรี่บอร์ด (Storyboard)

Agent แบ่งบทเป็นช็อต → กำหนดกล้องและภาพ:

```typescript
import type { Storyboard } from '../schemas/director-schema';

const storyboard: Storyboard = {
  scriptId: "script_motor_gear",
  shots: [
    {
      id: "shot_1",
      sceneId: "scene_1",
      narration: "มอเตอร์หมุนเฟืองเล็ก",
      duration: 3,
      camera: { angle: "front", distance: 5, height: 1 },
      visual: {
        subject: "มอเตอร์",
        action: "หมุน",
        style: "technical",
        focus: ["motor", "gear"],
      },
    },
  ],
};
```

### 3. สร้าง Blueprint ต่อช็อต

Agent สร้าง RawBlueprint สำหรับแต่ละช็อต → validate ด้วย validateAgentBlueprint:

```typescript
import { validateAgentBlueprint } from '../integration/brief-to-blueprint';
import type { RawBlueprint } from '../schemas/blueprint-schema';

const blueprint: RawBlueprint = {
  title: "มอเตอร์ขับเฟืองเดียว",
  parts: [
    { id: "motor", type: "motor", radius: 15, length: 52, speed: 3.6 },
    { id: "gear1", type: "gear", teeth: 14, height: 9, radius: 9.8 },
  ],
  stages: [
    { name: "มอเตอร์หมุนเฟือง", desc: "มอเตอร์ขับเฟืองเล็ก", focus: ["motor", "gear1"] },
  ],
};

const validation = validateAgentBlueprint(blueprint, brief);
```

### 4. ประกอบ Clip Plan

รวม script, storyboard, blueprints เป็น ClipPlan:

```typescript
import type { ClipPlan } from '../schemas/director-schema';

const clipPlan: ClipPlan = {
  script,
  storyboard,
  blueprints: {
    "shot_1": JSON.stringify(blueprint),
  },
  clipSpec: {
    id: "clip_motor_gear",
    title: "มอเตอร์ขับเฟือง",
    fps: 24,
    totalDuration: 5,
    resolution: [1920, 1080],
    outputFormat: "mp4",
  },
};
```

### 5. Engine Render

ใช้ Blueprint Engine render แต่ละ blueprint → capture ภาพ → ประกอบเป็นคลิป

## Routine ผลิตวันละ 2 คลิป (ร่าง)

ตั้ง routine ให้ทำงานวันละ 2 คลิป:

1. Owner ให้หัวข้อ 2 เรื่องตอนเช้า (เช่นผ่าน LINE)
2. Agent สร้าง Script + Storyboard + Blueprint สำหรับแต่ละเรื่อง
3. Agent validate blueprint และแก้ถ้ามี error
4. Engine render แต่ละ blueprint → capture ภาพ
5. ประกอบเป็นคลิป → ส่งให้ owner ตรวจ
6. Owner อนุมัติ → ใช้เป็นคลิปจริง

**หมายเหตุ:** ยังไม่ต้องสร้าง routine จริง รอ owner เติมเงิน/อนุมัติก่อน

## Schema ที่เกี่ยวข้อง

- `schemas/video-production-schema.ts` - **Video Production Schema (มาตรฐานหลัก)** - ครอบคลุม project, design, data, scenes, และ QA
- `schemas/director-schema.ts` - Script, Storyboard, ClipPlan, DirectorResult
- `schemas/clip-brief-schema.ts` - ClipBrief (สำหรับ validateAgentBlueprint)
- `schemas/blueprint-schema.ts` - RawBlueprint
- `schemas/clip-schema.ts` - Clip (schema เดิม ใช้โดย renderer)

## Video Production Schema (มาตรฐานหลักใหม่)

`video-production-schema.ts` เป็น schema หลักใหม่ที่ครอบคลุมกว่า clip-schema เดิม ออกแบบมาสำหรับการผลิตวิดีโอจาก blueprint 3D:

### โครงสร้างหลัก

- **project**: ข้อมูลโปรเจกต์ (id, title, language, duration, aspect ratios, master output, audio, branding, captions)
- **design**: การออกแบบ (visualStyle, typography, motion, sound, overlays)
- **data**: ข้อมูล 3D (models, parts, flows, cameraPresets)
- **scenes**: รายการฉากทั้งหมด (พร้อม narration, onScreenText, visual/camera/sceneState, audio, captions, export)
- **qa**: รายการตรวจสอบคุณภาพ

### การใช้งาน

1. สร้าง `production-schema.json` ตาม schema ใหม่
2. ใช้ adapter `videoProductionToClip()` แปลงเป็น `clip-schema` เดิม
3. ส่งผลลัพธ์ให้ renderer เล่น

### ตัวอย่าง

ดูตัวอย่างจริงใน `examples/pump-cutaway/`:
- `production-schema.json` - Schema ใหม่ครบถ้วน (9 ฉากสำหรับปั๊มหอยโข่ง)
- `blueprint.json` - Blueprint จาก demos.ts (demo ลำดับ 2)
- `clip.json` - ผลลัพธ์จาก adapter (สร้างด้วย `generate-clip.ts`)

### ข้อจำกัดของ Renderer (รู้กันก่อนเริ่มงาน)

- ไฟล์วิดีโอที่อัดมีภาพกับคำบรรยาย เสียงพากย์ไทยฟังได้เฉพาะตอนเล่นใน Renderer ยังไม่ถูกอัดลงไฟล์
- งาน 0 บาทใช้ของฟรีทั้งหมด: Three.js ในเบราว์เซอร์ เสียงพากย์ของเครื่อง WebCodecs กับ `webm-muxer` ฟอนต์ไทยแบบฝังในเว็บเอง โฮสต์ไฟล์นิ่ง Vercel
- หนี้เทคนิคที่จดไว้: `webm-muxer` เลิกพัฒนาแล้ว ตัวแทนคือ Mediabunny ยังไม่ต้องย้ายตอนนี้
- **ไม่รองรับ**: master output 3840×2160 60fps 10-bit (browser render ในขนาดที่ตั้งไว้)
- **ไม่รองรับ**: music และ SFX playback (มีเฉพาะ Thai speech synthesis สำหรับ narration)
- **ไม่รองรับ**: logo/branding asset compositing
- **ไม่รองรับ**: sidecar SRT/VTT generation
- **ไม่รองรับ**: cutaway/explode/flow/pressure overlays ใน sceneState (engine ไม่มี visual เหล่านี้)

Renderer ทำได้จริง:
- โหลด blueprint และแสดงภาพ 3D line mode พร้อมกล้องผู้กำกับ (blend/sway/tilt/breathe)
- เล่นคลิปตาม timing แสดง captions แบบ crossfade
- Thai speech synthesis สำหรับ narration
- อัดวิดีโอทีละเฟรมแบบ frame-exact ด้วย WebCodecs (ถอยไป MediaRecorder ให้เอง)

### ด่านคุณภาพก่อนนับว่าเสร็จ

1. `validateClipPair()` ต้องไม่มี error (id ตรงกันทั้งสองไฟล์ ช็อตไม่ทับเวลา คำบรรยายอยู่ในช่วงช็อต `focus` ชี้ชิ้นส่วนที่มีจริง)
2. ค่าเริ่มต้นเป็นจอแนวตั้ง 1080x1920 สำหรับ Reels/Shorts
3. เปิดไฟล์ WebM ที่อัดจริงดูอีกรอบ ไม่ผ่านห้ามนับว่าเสร็จ

## ตัวอย่าง

ดูตัวอย่างจริงใน `examples/`:
- `examples/motor-gear/script.md` - บทเรื่องมอเตอร์ขับเฟือง
- `examples/motor-gear/storyboard.json` - สตอรี่บอร์ด
- `examples/motor-gear/blueprint.json` - Blueprint ที่ผ่าน validate
- `examples/motor-gear/clip.json` - Clip spec
- `examples/motor-gear/capture.png` - ภาพจาก engine render
