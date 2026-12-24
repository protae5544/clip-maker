# แผนพัฒนาระบบคลังวัตถุ 3D พรีบิลด์ที่เอเจนต์ AI ช่วยผลิตจำนวนมาก

> แผนนี้มาจาก arena 3 ผู้สมัคร (ฐาน: ผู้สมัคร 3, ของดีจากผู้สมัคร 1–2 ย้ายเข้ามา) ตรวจข้อเท็จจริงกับโค้ดจริงแล้วทุกจุดที่อ้าง
> เป้าหมาย: ให้เอเจนต์ผลิตวัตถุสำเร็จรูป (ปั๊ม คาลิปเปอร์ เฟือง ท่อ กล้ามเนื้อ ฯลฯ) เก็บในคลังเยอะ ๆ แล้วประกอบคลิปได้ทันที **ไม่แก้โค้ดหลักต่อชิ้น**

## 0. จุดยึดในโค้ดจริง (ตรวจแล้ว)

| สิ่งที่มีจริง | ไฟล์ / สัญลักษณ์ |
|---|---|
| โครงวัตถุคลัง | `SavedObject`, `ObjectShape`, `ObjectVersion` ใน `src/lib/objects.ts` (`key`, `must`/`never`, `checks`, `verdicts`, `shape`, `size`, `thumb`, `ready`, `use`, `upright`, `versions`) |
| ที่เก็บ/สำรอง/นำเข้า | `STORAGE_KEY = "groq_3d_object_library_v1"` (`objects.ts:41`); export เป็น `{kind:"groq-3d-object-library", objects:[...]}` (`App.tsx:423`); นำเข้าผ่าน `importObjects` ใน `src/App.tsx:323` (ใช้ `salvageJson` จาก `src/lib/blueprintJson.ts` + `reviveObject` + `freeKey`) |
| การผลิตวัตถุ | `sculptObject(s: Sculpt)` ใน `src/lib/sculpt.ts:36` — วน `rounds` รอบ: วัด `runChecks(prepareBlueprint(o.shape), o.checks)` → `inspectPrompt` → `applyPatch`; คอลแบ็ก `look()` / `keep(patch)` / `onNote()` — **ไม่ผูก React ตรง ๆ**; `draftRules` ร่าง `must`/`never`; ทั้งคู่เรียก `callJson` (`src/lib/groq.ts`) ต้องมี API key |
| ตัวตรวจ | `runChecks` / `readChecks` / `judgeRule` / `score` ใน `src/lib/shapeChecks.ts` — **`readChecks` รับ `rule` เป็นตัวเลข 1-based** (`rules[Number(q.rule)-1]`, เพดาน 30 checks); `prepareBlueprint` + `issues` (float/buried/stray/sparse/no-labels) ใน `src/engine/blueprint.js` |
| ใช้ในคลิป | `matchObjects` (`objects.ts:118`), `objectsForPrompt` (`objects.ts:130`) แทรก `{"id","type":"object","object":"KEY","height":n}`; `embedObjects` (`objects.ts:168`) ฝัง shape ลง `blueprint.objects`; engine วาด `type:"object"` (`blueprint.js`) ถ้าหา key ไม่เจอจะวาดกล่องแทน + เตือน |
| ด่านคลิป | `validateClipPair()` ใน `src/lib/clipBuilder.ts:292`; `validateBlueprint()` ใน `integration/brief-to-blueprint.ts:29` |
| ตัวอย่างรูปทรงยาวจริง | `src/lib/demos.ts` (เทอร์โบแฟน ~25 ชิ้น ปั๊ม การ์ดจอ) — รูปแบบ `shape` เดียวกับคลัง (JSON ข้อความ: box/cylinder/lathe/extrude/gear/repeat/points ท่อ — **ไม่มี mesh ไบนารี/glTF**) |
| คลังตอนนี้ | **0 ชิ้นใน repo** (เก็บเฉพาะ localStorage ของเบราว์เซอร์) — ยังไม่เคยมีวัตถุผ่าน pipeline คลิป |

## 1. รูปแบบไฟล์/schema ของวัตถุในคลัง (ไม่แตะ `src/`)

- คลัง seed ใน repo: `objects/library.json` = `{ "kind": "groq-3d-object-library", "objects": [SavedObject, ...] }` — **โครงเดียวกับไฟล์สำรองที่ปุ่ม export อยู่แล้ว** จึงนำเข้า/สำรองได้ด้วยโค้ดเดิม (`importObjects`/`salvageJson`)
- 1 ไฟล์ต่อชุดผลิต (batch) เพื่อให้ diff ตรวจง่าย: `objects/batches/2026-12-xxxx.json` แล้วรวมเป็น `objects/library.json` ตอน build
- แต่ละ `SavedObject` ต้องผ่าน gate ครบก่อน `ready: true` (ดู §3) — ของที่ยังไม่ผ่านเก็บใน `objects/quarantine.json` ห้ามเข้า `library.json`
- การฝังเข้าคลิป: `embedObjects()` ฝัง self-contained ลง `blueprint.objects` ตอนประกอบ → ไฟล์ตัวอย่าง/คลิปไม่ต้องพึ่ง localStorage

## 2. ขั้นตอนผลิตซ้ำด้วยเอเจนต์ (คิวไฟล์ + ไดรเวอร์สคริปต์)

คิว: `objects/jobs/*.json` — ละรายการ `{key, name, about, must[], never[], checks[], reference?}` (ไอเดียมาจาก `integration/creative-wishlist.json` + คำสั่งเจ้าของ)

ไดรเวอร์ (สคริปต์ใหม่ใน `scripts/` ไม่แตะ `src/`):
1. `scripts/object-batch.ts` — อ่านคิว → เรียก `draftRules()` ถ้าต้องการร่างกติกา → เรียก `sculptObject()` กับ `look()` ที่รัน headless ผ่าน `composeLook` (`src/lib/look.ts:6`) หรือ photo สำเร็จรูป → วนจน `done: true` → บันทึกลง `objects/batches/*.json`
2. `scripts/object-gate.ts` — ด่านตรวจก่อนเข้าคลัง (§3) พิมพ์รายงาน JSON แล้ว exit code 1 ถ้ามีของไม่ผ่าน
3. ทำซ้ำได้โดยไม่แก้โค้ดหลัก: เปลี่ยนแค่ไฟล์คิว/รายการใหม่ในคิว รัน `bun run objects:batch` → `bun run objects:gate` → commit

ข้อจำกัดที่แผนนี้ยอมรับ: `sculptObject` ต้องมี API key (Groq) และ `look()` ต้องได้ภาพจริง — ถ้าไม่มี key ให้ผลิตด้วยวิธีสำรองคือ **ปั้นด้วยเอเจนต์เองในแชทแล้วแปลงเป็น `shape` JSON** (ใช้ `demos.ts` เป็นแม่แบบ) แล้วผ่าน gate เดียวกันทุกกรณี

## 3. ด่านตรวจคุณภาพก่อนเข้าคลัง (gate)

รันซ้ำกับของจริงทุกชิ้น ใช้ตัวตรวจที่มีอยู่แล้วเท่านั้น:
1. `reviveObject` + โครงครบ (`key` ไม่ซ้ำผ่าน `freeKey`, `shape.parts/tubes/strokes` มีจริง)
2. `runChecks(prepareBlueprint(o.shape), o.checks)` → **ทุก check ผ่าน** (`score()` = 100%) และ `checks` วัดได้จริง (ไม่ใช่ check ที่ชี้ id ที่ไม่มี — `find()` คืน null)
3. `prepareBlueprint(o.shape).issues` → **ไม่มี `float` / `buried` / `stray`** และ `sparse` ต้องไม่ติด (ชิ้น ≥ 7 หรืออธิบายได้)
4. ค่าทางกายภาพ: `size` ทุกมิติ > 0, ไม่มีชิ้นซ้อนทับจนวัดไม่ได้
5. ชื่อ/คำอธิบาย: `name` ไม่ซ้ำ, `about` ไม่ว่าง, ป้ายชิ้นส่วนครบ (`labels` ไม่ empty)
6. **ด่านคลิปจำลอง**: วางวัตถุลง blueprint ตัวอย่าง 1 ชุดแล้ว `validateClipPair()` ต้องผ่าน + `focus` ชี้ชิ้นที่มีจริง

ของไม่ผ่าน → `objects/quarantine.json` พร้อมเหตุผล ไม่หายเงียบ

## 4. ผลกระทบต่อคุณภาพคลิป (วัดได้)

| ตัวชี้วัด | วัดจาก | เป้า |
|---|---|---|
| คลังมีวัตถุพร้อมใช้ | จำนวน `ready: true` ใน `library.json` | **20–30 ชิ้นแรก** (ปั๊ม คาลิเปอร์ เฟือง ท่อ กล้ามเนื้อ โซ่ สเก็ต ฯลฯ) |
| ของห่วยเข้าคลัง | รายงาน `object-gate` | 0 ชิ้น |
| ปัญหาเรขาคณิตในคลิป | `prepared.issues` ตอนประกอบ | `float`/`buried`/`stray` = 0, `focus` ไม่เตือน |
| การดึงคลังมาใช้ | `matchObjects` recall@6 ต่อบรีฟตัวอย่าง | รายงานทุกรอบผลิต (ไม่บังคับเกณฑ์รอบแรก) |
| ตัวอย่างใช้ของจริง | `examples/*/blueprint.json` มี `objects > 0` | ทุกตัวอย่างใหม่ต้องมีอย่างน้อย 1 ชิ้นจากคลัง |

## 5. เฟสส่งมอบ (ตรวจจบเป็นชิ้น)

- **P0 วัด baseline**: รัน `validateClipPair` + `prepareBlueprint` กับ 4 ตัวอย่างปัจจุบัน บันทึกค่าก่อนแก้ (ปัญหาที่รู้แล้ว: `pump-cutaway` ทุกช็อต stage -1, `gear-shift` เป็น 16:9, `motor-gear` มี 2 ชิ้น)
- **P1 โครงคลัง**: สร้าง `objects/library.json` + `scripts/object-gate.ts` + สคริปต์ npm `objects:gate` + เทสต์ด่าน ผ่าน = จบ
- **P2 ผลิตชุดแรก 20–30 ชิ้น**: คิว + `object-batch` (หรือปั้นเองตาม §2 ข้อจำกัด) → gate ผ่านหมด → commit
- **P3 ฝังเข้าตัวอย่าง**: `embedObjects` อัตโนมัติตอน `examples:build` + แก้ `pump-cutaway` ให้ใช้ stage/focus จริง + แก้ `gear-shift` เป็น 9:16 → `validateClipPair` ผ่านทุกไฟล์
- **P4 ด่านใหม่ใน `validateClipPair`**: (ก) aspect ต้องเป็นแนวตั้ง 9:16 (ข) ทุกช็อต stage -1 = error เมื่อ blueprint มี stage (ข) `focus` ชี้ชิ้นที่ไม่มี = error (ง) ตรวจ `prepared.issues` เป็น warning + บังคับในตัวอย่าง (ค) จับคู่อัตราพากย์ 13 vs 12.5 ตัว/วิ ให้เหลืออัตราเดียว + เตือนเมื่อบทยาวเกินเวลาช็อต → เทสต์ผ่าน = จบ
- **P5 ต่อ `briefToBlueprint` ให้จริง**: เลิก placeholder กล่องแถว ๆ — ให้ดึงจาก `matchObjects`/คลังก่อน, dedupe `creative-wishlist.json`, ตัวอย่าง end-to-end 1 บรีฟผ่านด่านครบ

## 6. ของดีที่ย้ายเข้ามาจากผู้สมัครอีก 2 ฉบับ

- จากผู้สมัคร 1: โครงคิวไฟล์ `object-jobs/*.json` + สคริปต์คู่ `object-batch`/`object-gate` (ใช้เป็น §2); เป้าเลขฐาน 20–30 ชิ้นพร้อมเกณฑ์วัด (ใช้เป็น §4)
- จากผู้สมัคร 2: ให้ `validateBlueprint` รู้จัก `type:"object"` ที่ `object` ชี้ key `ready` จริง (ตอนนี้ engine วาดได้แต่ตัวตรวจอาจฟлаг) และให้ `briefToBlueprint` รับวัตถุคลังเป็นตัวเลือกแรก (ใช้เป็น P4–P5)

## 7. rationale (ตัดทิ้งอะไรไปบ้าง)

- **ตัด**: การเก็บคลังเป็น mesh/gltf/USDZ — โค้ดทั้งระบบเป็น shape JSON ข้อความที่ engine แปลงเอง การเพิ่มรูปแบบไบนารีจะต้องแก้ `src/engine/*` ซึ่งขัดข้อ "ไม่แก้โค้ดหลัก"
- **ตัด**: ระบบ versioning ซับซ้อน (git จัดการ diff ของ `objects/*.json` อยู่แล้ว) — เก็บ `versions[]` เดิมไว้แต่ไม่สร้างกลไกเพิ่ม
- **ตัด**: ด่านสายตาด้วย AI ทุกชิ้น — ใช้ `runChecks`/`issues` วัดเชิงตัวเลขซ้ำได้และฟรี ตาคนสุ่มตรวจเฉพาะตอน P2 จบชุด
- **ปรับจากผู้สมัคร 1**: ตัวอย่าง `checks[].rule` ต้องเป็น **ตัวเลข 1-based** ไม่ใช่ข้อความ (ตรวจ `readChecks` แล้ว ข้อความจะถูกกรองทิ้งตอนโหลด)
