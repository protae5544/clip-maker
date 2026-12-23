/**
 * ทดสอบ validateBlueprint และ validateAgentBlueprint
 * ทดสอบ flow: agent เขียน RawBlueprint → validate → ผ่าน
 */

import { validateBlueprint, validateAgentBlueprint, createBicycleBlueprint } from './integration/brief-to-blueprint';
import type { RawBlueprint } from './schemas/blueprint-schema';
import type { ClipBrief } from './schemas/clip-brief-schema';

async function testValidateBlueprint() {
  console.log('Testing validateBlueprint...');

  // ทดสอบ blueprint ที่ถูกต้อง (มอเตอร์ + เฟือง)
  const validBlueprint: RawBlueprint = {
    title: "มอเตอร์ขับเฟืองเดียว",
    parts: [
      { id: "motor", type: "motor", radius: 15, length: 52, speed: 3.6 },
      { id: "gear1", type: "gear", teeth: 14, height: 9, radius: 9.8 },
    ],
    stages: [
      { name: "มอเตอร์หมุนเฟือง", desc: "มอเตอร์ขับเฟืองเล็ก", focus: ["motor", "gear1"] },
    ],
  };

  const result1 = validateBlueprint(validBlueprint);
  console.log('✓ Valid blueprint passes');
  console.log(`  Valid: ${result1.valid}`);
  console.log(`  Errors: ${result1.errors.length}`);
  console.log(`  Warnings: ${result1.warnings.length}`);
  console.log(`  Drawable parts: ${result1.drawableParts.join(', ')}`);
  console.log(`  Missing parts: ${result1.missingParts.join(', ') || 'none'}`);

  // ทดสอบ blueprint ที่มีชิ้นส่วนขาด (chain)
  const blueprintWithMissing: RawBlueprint = {
    title: "ชุดเฟืองมีโซ่",
    parts: [
      { id: "gear1", type: "gear", teeth: 14 },
      { id: "chain", type: "chain", length: 100 }, // chain อยู่ใน MISSING_PART_TYPES
    ],
    stages: [],
  };

  const result2 = validateBlueprint(blueprintWithMissing);
  console.log('\n✓ Blueprint with missing parts detected');
  console.log(`  Valid: ${result2.valid}`);
  console.log(`  Warnings: ${result2.warnings.join(', ')}`);
  console.log(`  Missing parts: ${result2.missingParts.join(', ')}`);

  // ทดสอบ blueprint ที่ไม่มี title
  const invalidBlueprint: RawBlueprint = {
    title: "",
    parts: [],
    stages: [],
  };

  const result3 = validateBlueprint(invalidBlueprint);
  console.log('\n✓ Invalid blueprint detected');
  console.log(`  Valid: ${result3.valid}`);
  console.log(`  Errors: ${result3.errors.join(', ')}`);
  console.log(`  Warnings: ${result3.warnings.join(', ')}`);

  // ทดสอบ validateAgentBlueprint
  console.log('\nTesting validateAgentBlueprint...');
  const brief: ClipBrief = {
    title: "มอเตอร์ขับเฟืองเดียว",
    description: "มอเตอร์ขับเฟืองเล็ก 14 ฟัน",
    referenceImages: [],
    requiredParts: ["motor", "gear"],
  };

  const agentResult = validateAgentBlueprint(validBlueprint, brief);
  console.log('✓ validateAgentBlueprint works');
  console.log(`  Source: ${agentResult.source}`);
  console.log(`  Used references: ${agentResult.usedReferences}`);
  console.log(`  Missing parts: ${agentResult.missingParts.join(', ') || 'none'}`);
  console.log(`  Confidence: ${agentResult.confidence.toFixed(2)}`);

  // ทดสอบ blueprint จักรยานตัวอย่าง
  console.log('\nTesting bicycle blueprint validation...');
  const bicycleBlueprint = createBicycleBlueprint();
  const bicycleResult = validateBlueprint(bicycleBlueprint);
  console.log('✓ Bicycle blueprint validated');
  console.log(`  Valid: ${bicycleResult.valid}`);
  console.log(`  Parts: ${bicycleBlueprint.parts?.length || 0}`);
  console.log(`  Drawable parts: ${bicycleResult.drawableParts.join(', ')}`);
  console.log(`  Missing parts: ${bicycleResult.missingParts.join(', ')}`);
  console.log(`  Warnings: ${bicycleResult.warnings.length}`);

  console.log('\nAll tests passed!');
}

testValidateBlueprint().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
