/**
 * Generate clip.json from production-schema.json for pump example
 * ใช้ adapter เพื่อแปลง schema ใหม่เป็น clip-schema เดิม
 * เขียนทั้งไฟล์หลักและไฟล์ใน public/ สำหรับเว็บแบบไฟล์นิ่ง
 */

import { mkdirSync, readFileSync, writeFileSync } from 'fs';
import { videoProductionToClip } from '../../integration/video-production-adapter.js';
import type { VideoProductionSchema } from '../../schemas/video-production-schema.js';

const productionSchema = JSON.parse(readFileSync('./production-schema.json', 'utf-8')) as VideoProductionSchema;
const clip = videoProductionToClip(productionSchema);
const json = JSON.stringify(clip, null, 2);

writeFileSync('./clip.json', json, 'utf-8');
mkdirSync('../../public/examples/pump-cutaway', { recursive: true });
writeFileSync('../../public/examples/pump-cutaway/clip.json', json, 'utf-8');
console.log('Generated clip.json (+ public copy)');
