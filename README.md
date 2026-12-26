# Clip Maker

เครื่องมือสร้างคลิปแอนิเมชันภาษาไทยจากบลูพรินต์ 3D บนเว็บ (Deploy บน **Vercel**)

## สถาปัตยกรรมและ URL หลัก

- **Package manager / Runtime:** Bun (`bun.lock`)
- **Build:** `bun run build`
  - `dist/index.html` → หน้าหลัก (`/`)
  - `dist/workshop.html` → Object Drawing Workshop (`/workshop`)
  - `dist/renderer/index.html` → Clip Renderer (`/renderer`)
- **API (Vercel Serverless Function):** `/api/tts` (`api/tts.ts`, Node.js runtime) สำหรับสร้างเสียงพากย์ภาษาไทยผ่าน Edge TTS พร้อม cache ฝั่ง CDN
- **ฟอนต์ไทย:** IBM Plex Sans Thai แบบ self-host ใน `public/fonts/`
- **Rendering:** Deterministic (`setClock` + fixed timestep) รองรับ WebCodecs (VP9/VP8 + Opus ผ่าน `webm-muxer`) และ fallback เป็น `MediaRecorder`

## คำสั่งที่ใช้บ่อย

```bash
bun install --frozen-lockfile   # ติดตั้ง dependencies
bun run dev                     # รัน dev server (Workshop)
bun run typecheck               # ตรวจ TypeScript ทั้งโปรเจกต์
bun run build                   # สร้าง dist/ สำหรับ Vercel
bun run test                    # รันชุดทดสอบหลัก (Groq guard, three-axis, brief gate)
bun run examples:build          # สร้างไฟล์ตัวอย่าง clip.json + blueprint.json
bun run voice                   # สร้างเสียงพากย์ไทยเก็บใน public/voice/ (Python + Edge TTS)
```

## โครงสร้างโฟลเดอร์

- `src/` — โค้ดหลักของ Object Drawing Workshop และ engine วาดแบบ 3D (`src/engine/`)
- `renderer/` — หน้าจอเล่นคลิป ฝังคำบรรยาย เสียงพากย์ SRT และ export WebM
- `api/tts.ts` — Vercel Serverless Function สำหรับสร้างเสียงพากย์ไทย (self-contained)
- `schemas/` — สัญญาข้อมูล TypeScript (`clip-schema`, `blueprint-schema`, `director-schema`, `video-production-schema`, `clip-brief-schema`)
- `integration/` — adapter เชื่อม pipeline ทั้งสามแกน
- `examples/` & `public/examples/` — ตัวอย่างบลูพรินต์และคลิปพร้อมเสียงใน `public/voice/`
- `docs/` — แผนพัฒนา (`director.md`, `object-library-plan.md`)
- `.github/workflows/ci.yml` — ตรวจ `typecheck`, `build`, `test` อัตโนมัติทุกครั้งที่ push/PR ไป `master`

## แผนงานถัดไป (TODO)

- [ ] ตรวจสอบผล CI / `bun audit` หลัง push เพื่อจัดการช่องโหว่ (ถ้ามี)
- [ ] พิจารณาย้าย `webm-muxer` → Mediabunny และเพิ่มการส่งออก MP4
- [ ] ทำคลังวัตถุ 3D พรีบิลด์ตาม [docs/object-library-plan.md](docs/object-library-plan.md)
- [ ] รวมโค้ดโปรโตคอล Edge TTS หรือเพิ่มชุดทดสอบให้ `api/tts.ts` และ `src/lib/edgeTts.ts` ไม่คลาดเคลื่อนกัน
- [ ] ปรับขนาดคำบรรยายเริ่มต้น (`DEFAULT_CAPTIONS`) ให้ตรงสไตล์ที่ต้องการหลังตรวจภาพจริงบนเว็บ

## กติกาการทำงาน

- โค้ด, identifier และ commit message เป็นภาษาอังกฤษ; สื่อสารและคำอธิบาย UI เป็นภาษาไทย
- ไม่เก็บ API key ในโค้ดหรือ commit (Groq API key อยู่ในหน่วยความจำของแท็บเท่านั้น)
- ไม่ commit `node_modules/`, `dist/`, `.env*`, หรือไฟล์ log
- ใช้ **Bun** เป็น package manager หลักตัวเดียว (ไม่เพิ่ม `package-lock.json` ซ้ำกับ `bun.lock`)
- การเรนเดอร์ส่งออกต้อง deterministic (ไม่ใช้ `Date.now()` หรือ `Math.random()` แบบไร้ seed ใน render path)
