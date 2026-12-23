# การเชื่อมโยง Object Drawing Workshop กับ Animation Clip Builder

## ภาพรวม

โปรเจกต์นี้ประกอบด้วยสองแอปหลัก:

1. **Object Drawing Workshop** (enhance-drawing-and-line-mode) - แอปวาด/สร้างบลูพรินต์ 3D แบบเส้น
2. **Animation Clip Builder** (ฃc.html) - แอปสร้างคลิปแอนิมเมชันภาษาไทย

เป้าหมายคือให้สองแอปทำงานร่วมกันเป็นเครื่องผลิตคลิปแอนิเมชันเดียวกัน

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

- `Clip` - คลิปทั้งหมด
- `Scene` - scene หนึ่งในคลิป
- `Shot` - shot หนึ่ง (พร้อมบทพากย์)
- `Narration` - บทพากย์ภาษาไทย
- `CanvasAnimation` - แอนิเมชันบน canvas

## Adapter Code

ดูไฟล์ `integration/adapter.ts` สำหรับโค้ด adapter ขั้นต่ำที่ใช้จริง

## ข้อจำกัด

1. **ไฟล์ฃc.html เป็น bundle ที่ minify** - Schema ของ Clip Engine อนุมานจากการวิเคราะห์ อาจต้องตรวจสอบซ้ำเมื่อมี source ที่ไม่ minify
2. **การส่งข้อมูลระหว่างแอป** - ตอนนี้ใช้วิธี export ภาพจาก Blueprint Engine แล้วนำไปใช้ใน Clip Engine วิธี direct integration อาจต้องพัฒนาต่อ
3. **ฟอนต์ภาษาไทย** - ต้องตรวจสอบว่าฟอนต์ภาษาไทยแสดงผลถูกต้องในทั้งสองแอป
