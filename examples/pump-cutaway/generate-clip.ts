/**
 * Generate clip.json from production-schema.json for pump example
 * ใช้ adapter เพื่อแปลง schema ใหม่เป็น clip-schema เดิม
 */

import { readFileSync, writeFileSync } from 'fs';
import { videoProductionToClip } from '../../integration/video-production-adapter.js';
import type { VideoProductionSchema } from '../../schemas/video-production-schema.js';

const productionSchema = JSON.parse(readFileSync('./production-schema.json', 'utf-8')) as VideoProductionSchema;
const clip = videoProductionToClip(productionSchema);

writeFileSync('./clip.json', JSON.stringify(clip, null, 2), 'utf-8');
console.log('Generated clip.json');
