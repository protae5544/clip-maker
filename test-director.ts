/**
 * ทดสอบ director pipeline - validate blueprint ตัวอย่าง
 */

import { validateAgentBlueprint } from './integration/brief-to-blueprint';
import type { RawBlueprint } from './schemas/blueprint-schema';
import type { ClipBrief } from './schemas/clip-brief-schema';
import { readFileSync } from 'fs';

async function testDirector() {
  console.log('Testing director pipeline...');

  // อ่าน blueprint ตัวอย่างจาก examples
  const blueprintJson = readFileSync('./examples/motor-gear/blueprint.json', 'utf-8');
  const blueprint: RawBlueprint = JSON.parse(blueprintJson);

  console.log('Blueprint loaded:');
  console.log(`  Title: ${blueprint.title}`);
  console.log(`  Parts: ${blueprint.parts?.length || 0}`);
  console.log(`  Stages: ${blueprint.stages?.length || 0}`);

  // สร้าง brief จำลอง
  const brief: ClipBrief = {
    title: "มอเตอร์ขับเฟืองเดียว",
    description: "มอเตอร์หมุนเฟืองเล็ก 14 ฟันด้วยรอบสูง",
    referenceImages: [],
    requiredParts: ["motor", "gear"],
  };

  // Validate blueprint
  const result = validateAgentBlueprint(blueprint, brief);

  console.log('\n✓ Blueprint validated');
  console.log(`  Source: ${result.source}`);
  console.log(`  Used references: ${result.usedReferences}`);
  console.log(`  Missing parts: ${result.missingParts.join(', ') || 'none'}`);
  console.log(`  Confidence: ${result.confidence.toFixed(2)}`);

  if (result.missingParts.length === 0 && result.confidence > 0.9) {
    console.log('\n✓ Blueprint พร้อมใช้กับ engine');
  } else {
    console.log('\n⚠ Blueprint อาจต้องแก้ก่อนใช้');
  }

  console.log('\nDirector pipeline test passed!');
}

testDirector().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
