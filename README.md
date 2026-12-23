# Clip Maker

เครื่องมือสร้างคลิปแอนิเมชันภาษาไทยจากบลูพรินต์ 3D

## ภาพรวม

โปรเจกต์นี้รวมสองแอปเข้าด้วยกัน:

1. **Object Drawing Workshop** - แอปวาด/สร้างบลูพรินต์ 3D แบบเส้น (enhance-drawing-and-line-mode)
2. **Animation Clip Builder** - แอปสร้างคลิปแอนิเมชันภาษาไทย (ฃc.html)

เป้าหมายคือให้สองแอปทำงานร่วมกันเป็นเครื่องผลิตคลิปแอนิเมชันเดียวกัน

## โครงสร้างโปรเจกต์

```
clip-maker/
├── src/                      # Object Drawing Workshop source
│   ├── engine/              # Blueprint Engine (3D rendering)
│   │   ├── blueprint.ts     # Blueprint preparation
│   │   ├── engine.ts        # Main engine API
│   │   ├── parts.ts         # Parts rendering
│   │   └── shapes.ts        # Shape utilities
│   └── lib/                 # Utilities
│       ├── demos.ts         # Demo blueprints
│       ├── prompts.ts       # AI prompts
│       ├── objects.ts       # Saved objects library
│       └── blueprintJson.ts # JSON utilities
├── schemas/                  # TypeScript schemas
│   ├── blueprint-schema.ts  # Blueprint data structures
│   └── clip-schema.ts       # Clip data structures
├── docs/                     # Documentation
│   └── integration.md       # Integration guide
├── integration/              # Adapter code
│   └── adapter.ts           # Blueprint to Clip adapter
├── ฃc.html                  # Animation Clip Builder (bundle)
└── README.md                # This file
```

## Schema

### Blueprint Schema (`schemas/blueprint-schema.ts`)

กำหนดโครงสร้างข้อมูลสำหรับ Blueprint Engine:

- `RawBlueprint` - แบบดิบจากโมเดล AI
- `Prepared` - แบบที่ engine เตรียมแล้ว
- `ViewState` - สถานะการแสดงผล
- `CaptureOptions` - ตัวเลือกการ capture ภาพ
- `DRAWABLE_PART_TYPES` - ประเภทชิ้นส่วนที่วาดได้
- `MISSING_PART_TYPES` - ชิ้นส่วนที่ยังขาด

### Clip Schema (`schemas/clip-schema.ts`)

กำหนดโครงสร้างข้อมูลสำหรับ Animation Clip Builder:

- `Clip` - คลิปทั้งหมด
- `Scene` - scene หนึ่งในคลิป
- `Shot` - shot หนึ่ง (พร้อมบทพากย์)
- `Narration` - บทพากย์ภาษาไทย
- `CanvasAnimation` - แอนิเมชันบน canvas
- `CaptionLayout` - การจัดวางคำบรรยาย
- `RenderPipeline` - ไปป์ไลน์การเรนเดอร์

### Clip Brief Schema (`schemas/clip-brief-schema.ts`)

กำหนดโครงสร้างข้อมูลสำหรับการรับบรีฟจากภาพ:

- `ClipBrief` - บรีฟสร้างคลิป (คำอธิบาย + ภาพ reference)
- `ReferenceImage` - ภาพ reference
- `BlueprintFromBriefResult` - ผลลัพธ์จากการแปลงบรีฟเป็น blueprint

## การใช้งาน

### 1. Agent เขียน Blueprint → Validate (flow แนะนำ)

Agent ดูภาพ reference + บรีฟ → เขียน RawBlueprint → validate:

```typescript
import { validateBlueprint, validateAgentBlueprint } from './integration/brief-to-blueprint';
import type { RawBlueprint } from './schemas/blueprint-schema';
import type { ClipBrief } from './schemas/clip-brief-schema';

// Agent เขียน RawBlueprint (ตัวอย่าง)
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

// Validate blueprint
const validation = validateBlueprint(blueprint);
console.log(validation);
// {
//   valid: true,
//   errors: [],
//   warnings: [],
//   drawableParts: ["motor", "gear"],
//   missingParts: []
// }

// หรือใช้ validateAgentBlueprint (รับ brief ด้วย)
const brief: ClipBrief = {
  title: "มอเตอร์ขับเฟืองเดียว",
  description: "มอเตอร์ขับเฟืองเล็ก 14 ฟัน",
  referenceImages: [],
  requiredParts: ["motor", "gear"],
};

const result = validateAgentBlueprint(blueprint, brief);
console.log(result);
// {
//   blueprint: RawBlueprint,
//   source: "agent-generated",
//   usedReferences: 0,
//   missingParts: [],
//   confidence: 1.0
// }
```

### 2. แปลงบรีฟ+ภาพ → Blueprint (placeholder สำหรับอนาคต)

ใช้ `briefToBlueprint` แปลงบรีฟจากภาพ reference เป็น blueprint (ยังเป็น placeholder):

```typescript
import { briefToBlueprint, createBicycleBlueprint } from './integration/brief-to-blueprint';
import type { ClipBrief } from './schemas/clip-brief-schema';

const brief: ClipBrief = {
  title: "ชุดเฟืองจักรยานด้านขวา",
  description: "แสดงการทำงานของชุดเฟืองทดสองชั้น",
  referenceImages: [
    {
      url: "data:image/png;base64,...",
      description: "ภาพชุดเฟืองจักรยานด้านขวา",
      parts: ["gear", "chain", "wheel", "motor"]
    }
  ],
  requiredParts: ["gear", "chain", "wheel"],
  style: "technical",
  targetAudience: "educational"
};

const result = await briefToBlueprint(brief);
// source: "api-generated" (placeholder)
```

หรือใช้ blueprint ตัวอย่างสำหรับคลิปจักรยาน:

```typescript
const bicycleBlueprint = createBicycleBlueprint();
// blueprint พร้อม stages สำหรับคลิปจักรยาน
```

### 3. สร้าง Blueprint (แบบดิบ)

ใช้ Object Drawing Workshop สร้างบลูพรินต์ของวัตถุ/ระบบ:

```typescript
import { prepareBlueprint } from './src/engine/blueprint';
import type { RawBlueprint } from './src/lib/demos';

const rawBlueprint: RawBlueprint = {
  title: "ชุดเฟืองทดสองชั้น",
  parts: [
    { id: "motor", type: "motor", radius: 15, length: 52, ... },
    { id: "g1", type: "gear", teeth: 14, ... },
  ],
  stages: [
    { name: "เฟืองขับจากมอเตอร์", desc: "...", focus: ["motor", "g1"] },
  ]
};

const prepared = prepareBlueprint(rawBlueprint);
```

### 2. แปลง Blueprint เป็น Clip

ใช้ adapter แปลง blueprint เป็น clip structure:

```typescript
import { blueprintToClip } from './integration/adapter';

const clip = blueprintToClip(rawBlueprint, {
  fps: 24,
  durationPerStage: 2,
  narrationSegments: [
    { text: "มอเตอร์หมุนเฟืองตัวเล็ก", stageIndex: 0 },
    { text: "ทดชั้นที่หนึ่งลดรอบสามเท่า", stageIndex: 1 },
  ]
});
```

### 3. Capture ภาพจาก Blueprint Engine

ใช้ `BlueprintCapture` capture ภาพจากแต่ละ stage:

```typescript
import { BlueprintCapture } from './integration/adapter';

const capture = new BlueprintCapture(containerElement);
capture.start(rawBlueprint, { size: 800 });

const frames = capture.captureAllStages(prepared, { size: 800 });

capture.dispose();
```

ดูรายละเอียดเพิ่มเติมใน [docs/integration.md](docs/integration.md)

## การติดตั้ง

```bash
# ติดตั้ง dependencies
bun install

# รัน Object Drawing Workshop
bun run dev
```

## ข้อจำกัดที่ทราบ

1. **ไฟล์ฃc.html เป็น bundle ที่ minify** - Schema ของ Clip Engine อนุมานจากการวิเคราะห์ อาจต้องตรวจสอบซ้ำเมื่อมี source ที่ไม่ minify
2. **การส่งข้อมูลระหว่างแอป** - ตอนนี้ใช้วิธี export ภาพจาก Blueprint Engine แล้วนำไปใช้ใน Clip Engine
3. **ฟอนต์ภาษาไทย** - ต้องตรวจสอบว่าฟอนต์ภาษาไทยแสดงผลถูกต้องในทั้งสองแอป

## License

ดูในแต่ละแอป
