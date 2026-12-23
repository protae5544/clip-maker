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

## Schema ที่ใช้ร่วมกัน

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

## คลิปคุณภาพสูง: motion ตามคำบรรยาย และ clip.json ↔ blueprint.json ที่เข้ากัน

คลิปที่Rendererเล่น/บันทึกมีสองไฟล์คู่กันคือ `clip.json` และ `blueprint.json` ทั้งคู่ใช้ `id` เดียวกัน:

```
clip.id == blueprint.id == shot.canvas.blueprintId == render_blueprint.input.source
```

### กติกาความเข้ากันของสองไฟล์

- `shot.canvas.frames[].stage` ต้องเป็น index ใน `blueprint.stages` (หรือ `-1` = ภาพรวมทั้งชิ้นงาน)
- `blueprint.stages[i].focus` ต้องอ้าง `id` ของชิ้นส่วน/ท่อที่มีอยู่จริงใน blueprint
- ช็อตเรียงต่อกันไม่ทับเวลา และ `narration.segments` ต้องอยู่ในช่วง `[startTime, endTime]` ของช็อต
- ตรวจอัตโนมัติด้วย `validateClipPair(clip, blueprint)` (ใช้อยู่ในการ์ด "สร้างคลิป" และ `scripts/build-examples.mjs`)

### motion ใน clip.json

`Clip.motion` เปิดการกำกับกล้องของ Renderer (ทุกช่องไม่บังคับ):

```json
"motion": { "enabled": true, "blend": 1.15, "sway": 5, "tilt": 1.6, "breathe": 0.03, "ease": "smooth" }
```

- `blend` ระยะเวลาเกลี่ยกล้องข้ามขั้นตอน (วินาที) — กล้องค่อย ๆ เคลื่อนจากกรอบภาพของขั้นก่อนไปขั้นถัดไปด้วย smootherstep ไม่มีการตัดภาพ
- `sway` / `tilt` แอมพลิจูดกวาดซ้าย-ขวา/เงย-ก้ม (องศา) รอบชิ้นงาน
- `breathe` ซูมเข้าเบา ๆ ตรงกลางแต่ละช่วงคำบรรยายแล้วผ่อนกลับ (ผูกกับจังหวะพากย์)

แต่ละช็อตมีเส้นทางกล้องเชิงมุม สัมพัทธ์กับกรอบภาพที่ Engine จัดให้ของขั้นนั้น (จึงเข้ากับ blueprint ทุกแบบโดยไม่ต้องคำนวณพิกัดโลกเอง):

```json
"camera": { "type": "tracking", "ease": "smooth",
  "orbit": { "from": { "yaw": -3.2, "pitch": 0.6, "zoom": 1.07 }, "to": { "yaw": 1.4, "pitch": -0.4, "zoom": 1.0 }, "ease": "smooth" } }
```

- `zoom` = ตัวคูณระยะกล้อง (1 = พอดีกรอบ, 1.07 = ถอยออก, 0.97 = เข้าใกล้)
- ต่อ `to` ของช็อตหนึ่งเข้ากับ `from` ของช็อตถัดไปเพื่อให้กล้องเคลื่อนต่อเนื่องไม่สะดุด
- ใช้ `from`/`to` เป็นพิกัดโลก (`CameraState`) แทน `orbit` ได้เมื่อต้องการคุมกล้องเองจากเครื่องมือภายนอก
- `captions.animation.duration` ใช้กับ fade-in ของคำบรรยาย (บนจอและในไฟล์วิดีโอ พร้อม crossfade ระหว่างประโยค)

### สร้างคู่ไฟล์จาก blueprint

```typescript
import { buildClip, validateClipPair } from './src/lib/clipBuilder';
import { prepareBlueprint } from './src/engine/blueprint.js';

const info = prepareBlueprint(blueprint);
const { clip, blueprint: linked } = buildClip(blueprint, info, { fps: 30, motion: { sway: 5.5 } });
const issues = validateClipPair(clip, linked); // [] = เข้ากันพร้อมใช้
```

ตัวอย่างที่สร้างด้วยสคริปต์ (`node scripts/build-examples.mjs`): `examples/gear-shift/` (จักรยาน 3 ฉาก 9 ช็อต) และ `examples/motor-gear/`

### API ของ Engine ที่ Renderer ใช้

- `setClock(t)` ตรึงนาฬิกาของชิ้นส่วนที่หมุนได้ไว้ที่เวลาไทม์ไลน์ (scrubbing/บันทึกได้ภาพตรงกันเป๊ะ)
- `viewForStage(i)` กรอบภาพมาตรฐานของขั้นตอน (pos/target) — จุดตั้งต้นของเส้นทางกล้อง
- `setCamera(pos, target)` ตั้งกล้องจากผู้กำกับ ยกเลิก tween เดิม
- `setStage(i, immediate)` เปลี่ยนขั้นตอนแบบไม่ขยับกล้องเองเมื่อผู้กำกับคุมอยู่
- `freeze(true)` + `step(dt)` เดินเฟรมทีละเฟรมสำหรับการบันทึก, `snapshot(scale, hold)` ถ่ายเฟรมที่ความละเอียด export

### การบันทึกวิดีโอ

Renderer เรนเดอร์ทีละเฟรมที่เวลา `i / fps` แน่นอน แล้วเข้ารหัสด้วย WebCodecs (VP9/VP8) ผ่าน `webm-muxer` — เฟรมตรงเวลาเสมอ ไม่ขึ้นกับความเร็วเครื่อง และได้บิตเรตตาม `renderPipeline.outputFormat.bitrate` ถ้าเบราว์เซอร์ไม่มี WebCodecs จะถอยไปใช้ MediaRecorder แบบเรียลไทม์ให้อัตโนมัติ

## Adapter Code

ดูไฟล์ `integration/adapter.ts` สำหรับโค้ด adapter ขั้นต่ำที่ใช้จริง

## ข้อจำกัด

1. **ไฟล์ฃc.html เป็น bundle ที่ minify** - Schema ของ Clip Engine อนุมานจากการวิเคราะห์ อาจต้องตรวจสอบซ้ำเมื่อมี source ที่ไม่ minify
2. **การส่งข้อมูลระหว่างแอป** - ตอนนี้ใช้วิธี export ภาพจาก Blueprint Engine แล้วนำไปใช้ใน Clip Engine วิธี direct integration อาจต้องพัฒนาต่อ
3. **ฟอนต์ภาษาไทย** - ต้องตรวจสอบว่าฟอนต์ภาษาไทยแสดงผลถูกต้องในทั้งสองแอป
