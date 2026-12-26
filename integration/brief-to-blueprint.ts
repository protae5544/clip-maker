/**
 * Adapter: แปลง ClipBrief + ReferenceImage → Blueprint
 * รองรับ 2 ทาง:
 * 1. agent-generated: agent เขียน RawBlueprint โดยตรง
 * 2. api-generated: placeholder สำหรับอนาคต
 */

import type { ClipBrief, ReferenceImage, BlueprintFromBriefResult } from '../schemas/clip-brief-schema';
import { splitAllowedAndWishlist, validateClipBrief } from '../schemas/clip-brief-schema';
import type { RawBlueprint } from '../schemas/blueprint-schema';
import { DRAWABLE_PART_TYPES, MISSING_PART_TYPES } from '../schemas/blueprint-schema';
import { appendCreativeWishlist } from './brief-wishlist';

/**
 * ผลการ validate blueprint
 */
export interface ValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  drawableParts: string[];
  missingParts: string[];
}

/**
 * Validate RawBlueprint ตาม schema
 * เช็ค field บังคับ, parts type, และความสอดคล้องกับ DRAWABLE_PART_TYPES
 */
export function validateBlueprint(blueprint: RawBlueprint): ValidationResult {
  const errors: string[] = [];
  const warnings: string[] = [];
  const drawableParts: string[] = [];
  const missingParts: string[] = [];

  // เช็ค field บังคับ
  if (!blueprint.title || typeof blueprint.title !== 'string') {
    errors.push('Blueprint ต้องมี title (string)');
  }

  // เช็ค parts
  const parts = Array.isArray(blueprint.parts) ? blueprint.parts : [];
  if (parts.length === 0) {
    warnings.push('Blueprint ไม่มี parts');
  }

  const partIds = new Set<string>();
  // เช็คแต่ละ part
  parts.forEach((part: any, i) => {
    if (!part.type) {
      errors.push(`Part #${i} ไม่มี type`);
      return;
    }
    if (part.id) partIds.add(String(part.id));

    const type = String(part.type).toLowerCase();

    // เช็คว่า type อยู่ใน DRAWABLE_PART_TYPES หรือไม่ (เทียบแบบไม่สนตัวพิมพ์เล็ก/ใหญ่)
    const known = DRAWABLE_PART_TYPES.some((t) => t.toLowerCase() === type);
    if (known) {
      drawableParts.push(type);
    } else if (MISSING_PART_TYPES.includes(type as any)) {
      missingParts.push(type);
      warnings.push(`Part #${i} type "${type}" ยังวาดไม่ได้ (อยู่ใน MISSING_PART_TYPES)`);
    } else {
      warnings.push(`Part #${i} type "${type}" ไม่รู้จัก`);
    }

    // ชิ้นนำเข้า OBJ ต้องมีผิวสามเหลี่ยมจริง
    if (type === 'meshpart' || type === 'mesh') {
      const pos = part.mesh?.positions;
      if (!Array.isArray(pos) || pos.length < 9 || pos.length % 3 !== 0 || pos.some((n: any) => !Number.isFinite(Number(n)))) {
        errors.push(`Part #${i} (${part.id ?? 'ไม่มี id'}) เป็น meshPart แต่ mesh.positions ไม่สมบูรณ์`);
      }
      if (part.mesh?.normals !== undefined && (!Array.isArray(part.mesh.normals) || part.mesh.normals.length !== pos?.length)) {
        errors.push(`Part #${i} (${part.id ?? 'ไม่มี id'}) mesh.normals ต้องยาวเท่ากับ positions`);
      }
    }
    if (part.spinAxis !== undefined && !['x', 'y', 'z'].includes(String(part.spinAxis).toLowerCase())) {
      errors.push(`Part #${i} (${part.id ?? 'ไม่มี id'}) spinAxis ต้องเป็น x/y/z`);
    }
  });

  // เช็ค stages และคำสั่งรายชิ้นของผู้กำกับ
  const stages = Array.isArray(blueprint.stages) ? blueprint.stages : [];
  if (stages.length === 0) {
    warnings.push('Blueprint ไม่มี stages');
  }
  const ACTION_KINDS = new Set(['spin', 'hide', 'show', 'highlight', 'unhighlight', 'explode', 'opacity', 'focus']);
  stages.forEach((s: any, i: number) => {
    for (const a of Array.isArray(s.actions) ? s.actions : []) {
      if (!ACTION_KINDS.has(String(a.action))) errors.push(`Stages #${i} action "${String(a.action)}" ไม่รู้จัก`);
      if (!partIds.has(String(a.part))) errors.push(`Stages #${i} action "${String(a.action)}" ชี้ชิ้น "${String(a.part)}" ที่ไม่มีในแบบ`);
      if (a.axis !== undefined && !['x', 'y', 'z'].includes(String(a.axis).toLowerCase())) errors.push(`Stages #${i} action ชิ้น "${String(a.part)}" axis ต้องเป็น x/y/z`);
    }
  });

  return {
    valid: errors.length === 0,
    errors,
    warnings,
    drawableParts,
    missingParts,
  };
}

/**
 * แปลงภาพ reference เป็นคำอธิบายชิ้นส่วน (vision adapter placeholder)
 * ในความจริงต้องใช้ vision model (เช่น GPT-4o, Claude 3.5 Sonnet) อ่านภาพ
 * ตอนนี้เป็น placeholder ที่คืนค่าเริ่มตาม reference
 */
async function describeImageParts(image: ReferenceImage): Promise<string[]> {
  // TODO: เรียกใช้ vision model API
  // ตอนนี้คืนค่าจาก description และ parts ถ้ามี
  if (image.parts && image.parts.length > 0) {
    return image.parts;
  }
  if (image.description) {
    // แปลง description เป็นรายการชิ้นส่วน (simple placeholder)
    const keywords = image.description.split(/[\s,、]+/).filter(w => w.length > 2);
    return keywords.slice(0, 5);
  }
  return [];
}

/**
 * สร้าง blueprint จาก brief + reference images (api-generated path)
 * placeholder สำหรับอนาคต
 */
export async function briefToBlueprint(brief: ClipBrief): Promise<BlueprintFromBriefResult> {
  const checks = validateClipBrief(brief, [...DRAWABLE_PART_TYPES, ...MISSING_PART_TYPES]);
  const briefErrors = checks.filter((c) => c.level === "error").map((c) => c.text);
  if (briefErrors.length) {
    return {
      blueprint: { title: brief.title || "บรีฟไม่ผ่าน", parts: [], stages: [] },
      source: 'api-generated',
      usedReferences: 0,
      missingParts: [],
      confidence: 0,
      wishlist: [],
      briefErrors,
    };
  }
  const allParts: string[] = [];
  const usedReferences: number[] = [];

  // วิเคราะห์ชิ้นส่วนจากภาพ reference
  for (const image of brief.referenceImages) {
    const parts = await describeImageParts(image);
    allParts.push(...parts);
    usedReferences.push(1);
  }

  // เพิ่ม required parts จาก brief (ถ้าระบุ)
  if (brief.requiredParts) {
    allParts.push(...brief.requiredParts);
  }

  // ล็อกให้สร้างเลยได้เฉพาะของที่มี ที่เหลือจดลง wishlist ไว้ผลิตทีหลัง
  const { allowed, wishlist } = splitAllowedAndWishlist(allParts, [...DRAWABLE_PART_TYPES, ...MISSING_PART_TYPES] as unknown as string[]);
  if (wishlist.length) {
    try { appendCreativeWishlist(wishlist, `จากบรีฟ "${brief.title}"`); } catch { /* บันทึกไม่ได้ก็สร้างต่อด้วยของที่มี */ }
  }
  const drawable = allowed;
  const missing = allParts.filter(p => MISSING_PART_TYPES.includes(p as any));

  // มีชิ้นส่วนนำเข้า (OBJ แยกชิ้นแล้ว) ให้ใช้เป็นตัวแบบจริง ไม่สร้างกล่องสมมติแทน
  const imported = Array.isArray(brief.importedParts) ? brief.importedParts.filter((p) => p && p.id && p.type) : [];
  const blueprint: RawBlueprint = {
    title: brief.title,
    parts: imported.length ? imported : drawable.slice(0, 8).map((part, i) => ({
      id: `part_${i}`,
      type: inferPartType(part),
      // พารามิเตอรพื้นฐาน - ในความจริงต้องใช้ vision model
      size: [20, 10, 10] as [number, number, number],
      pos: [i * 25 - 50, 0, 0] as [number, number, number],
    })),
    stages: [
      {
        name: "ภาพรวม",
        desc: brief.description,
        focus: [],
      },
    ],
  };

  // คำนวณ confidence (simple heuristic)
  const confidence = allParts.length > 0
    ? 1 - (missing.length / Math.max(allParts.length, 1))
    : 0.5;

  return {
    blueprint,
    source: 'api-generated', // placeholder สำหรับอนาคต
    usedReferences: usedReferences.length,
    missingParts: missing,
    confidence,
    wishlist,
    briefErrors: [],
  };
}

/**
 * รับ blueprint ที่ agent เขียนแล้ว validate (agent-generated path)
 * agent ดูภาพ reference + บรีฟ → เขียน RawBlueprint → validate → คืนผล
 */
export function validateAgentBlueprint(blueprint: RawBlueprint, brief: ClipBrief): BlueprintFromBriefResult {
  const validation = validateBlueprint(blueprint);

  return {
    blueprint,
    source: 'agent-generated',
    usedReferences: brief.referenceImages.length,
    missingParts: validation.missingParts,
    confidence: validation.valid ? 1 - (validation.missingParts.length / Math.max((blueprint.parts?.length || 1), 1)) : 0,
  };
}

/**
 * อนุมานชื่อชิ้นส่วนเป็น type ของ PART LIBRARY
 */
function inferPartType(name: string): string {
  const lower = name.toLowerCase();
  if (lower.includes('gear') || lower.includes('ฟือง')) return 'gear';
  if (lower.includes('motor') || lower.includes('มอเตอร')) return 'motor';
  if (lower.includes('wheel') || lower.includes('ล้อ')) return 'cylinder';
  if (lower.includes('chain') || lower.includes('โซ่')) return 'tube';
  if (lower.includes('tube') || lower.includes('ท่อ')) return 'tube';
  if (lower.includes('box') || lower.includes('กล่อง')) return 'box';
  return 'box'; // default
}

/**
 * สร้าง blueprint ตัวอย่างสำหรับคลิปจักรยาน
 */
export function createBicycleBlueprint(): RawBlueprint {
  return {
    title: "ชุดเฟืองจักรยานด้านขวา",
    parts: [
      // เฟืองขับ (สามารถวาดได้)
      { id: "g1", type: "gear", axis: "x", radius: 9.8, teeth: 14, height: 9, speed: 3.6, pos: [4, 0, 18] },
      { id: "g2", type: "gear", meshWith: "g1", teeth: 42, height: 7, pos: [4, 18, -14], shaft: 46 },
      { id: "g3", type: "gear", sameShaft: "g2", offset: 15, radius: 10.4, teeth: 16, height: 9 },
      { id: "g4", type: "gear", meshWith: "g3", teeth: 40, height: 7, pos: [19, -20, -6], shaft: 58 },
      { id: "motor", type: "motor", radius: 15, length: 52, speed: 3.6 },
      // โซ่ (ยังไม่วาดได้ - ใช้ tube เป็น placeholder)
      { id: "chain", type: "tube", radius: 0.5, material: "steel", points: [[0, 0, 0], [20, 0, 0]] },
      // ล้อ (ใช้ cylinder + torus เป็น placeholder)
      { id: "wheel_front", type: "cylinder", radius: 15, height: 2, axis: "x" },
      { id: "tire_front", type: "torus", radius: 17, tube: 2 },
    ],
    stages: [
      { name: "เฟืองขับจากมอเตอร์", desc: "มอเตอร์หมุนเฟืองตัวเล็ก 14 ฟันด้วยรอบสูงแต่แรงบิดน้อย", focus: ["motor", "g1"] },
      { name: "ทดชั้นที่หนึ่ง", desc: "เฟือง 14 ฟันขบกับเฟือง 42 ฟัน ลดรอบสามเท่าและแรงบิดเพิ่มขึ้นสามเท่า", focus: ["g1", "g2"] },
      { name: "ทดชั้นที่สอง", desc: "เฟือง 16 ฟันบนเพลาเดียวกับเฟือง 42 ฟัน ลดรอบอีก 2.5 เท่า รวมทดรอบ 7.5 ต่อ 1", focus: ["g3", "g4"] },
    ],
  };
}
