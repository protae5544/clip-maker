# ผู้กำกับคลิป (Director Pipeline)

## ภาพรวม

Director pipeline เป็นโปรแกรมที่ทำงานเป็น: เขียนบท → สตอรี่บอร์ด → วาง routine → ผลิตคลิป

## Flow การทำงาน

```
Owner ให้หัวข้อ (เช่น "มอเตอร์ขับเฟือง")
        ↓
Agent เขียนบท (Script)
        ↓
Agent วางสตอรี่บอร์ด (Storyboard)
        ↓
Agent สร้าง Blueprint ต่อช็อต (ใช้ validateAgentBlueprint)
        ↓
ประกอบ Clip Plan (ClipPlan)
        ↓
Engine Render → คลิป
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

- `schemas/director-schema.ts` - Script, Storyboard, ClipPlan, DirectorResult
- `schemas/clip-brief-schema.ts` - ClipBrief (สำหรับ validateAgentBlueprint)
- `schemas/blueprint-schema.ts` - RawBlueprint
- `schemas/clip-schema.ts` - Clip

## ตัวอย่าง

ดูตัวอย่างจริงใน `examples/`:
- `examples/motor-gear/script.md` - บทเรื่องมอเตอร์ขับเฟือง
- `examples/motor-gear/storyboard.json` - สตอรี่บอร์ด
- `examples/motor-gear/blueprint.json` - Blueprint ที่ผ่าน validate
- `examples/motor-gear/clip.json` - Clip spec
- `examples/motor-gear/capture.png` - ภาพจาก engine render
