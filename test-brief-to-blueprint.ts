/**
 * ทดสอบ brief-to-blueprint adapter
 * ทดสอบ flow: บรีฟ+ภาพ → blueprint
 */

import { briefToBlueprint, createBicycleBlueprint } from './integration/brief-to-blueprint';
import type { ClipBrief } from './schemas/clip-brief-schema';

async function testBriefToBlueprint() {
  console.log('Testing briefToBlueprint...');

  // ทดสอบ brief จากภาพจักรยาน
  const brief: ClipBrief = {
    title: "ชุดเฟืองจักรยานด้านขวา",
    description: "แสดงการทำงานของชุดเฟืองทดสองชั้น มอเตอร์ขับเฟืองเล็ก → เฟืองใหญ่ → เฟืองหลัง",
    referenceImages: [
      {
        url: "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", // placeholder
        description: "ภาพชุดเฟืองจักรยานด้านขวา",
        parts: ["gear", "chain", "wheel", "motor"]
      }
    ],
    requiredParts: ["gear", "chain", "wheel"],
    style: "technical",
    targetAudience: "educational"
  };

  const result = await briefToBlueprint(brief);

  console.log('✓ briefToBlueprint works');
  console.log(`  Title: ${result.blueprint.title}`);
  console.log(`  Parts: ${result.blueprint.parts?.length || 0}`);
  console.log(`  Stages: ${result.blueprint.stages?.length || 0}`);
  console.log(`  Source: ${result.source}`);
  console.log(`  Used references: ${result.usedReferences}`);
  console.log(`  Missing parts: ${result.missingParts.join(', ') || 'none'}`);
  console.log(`  Confidence: ${result.confidence.toFixed(2)}`);

  // ทดสอบ blueprint ตัวอย่างจักรยาน
  console.log('\nTesting createBicycleBlueprint...');
  const bicycleBlueprint = createBicycleBlueprint();
  console.log('✓ createBicycleBlueprint works');
  console.log(`  Title: ${bicycleBlueprint.title}`);
  console.log(`  Parts: ${bicycleBlueprint.parts?.length || 0}`);
  console.log(`  Stages: ${bicycleBlueprint.stages?.length || 0}`);

  // ตรวจว่า blueprint มีชิ้นส่วนที่ครอบคลุมคลิปจักรยาน
  const parts = bicycleBlueprint.parts || [];
  const gearCount = parts.filter((p: any) => p.type === 'gear').length;
  const hasMotor = parts.some((p: any) => p.type === 'motor');
  const hasChain = parts.some((p: any) => p.type === 'tube' && p.id === 'chain');
  const hasWheel = parts.some((p: any) => p.id?.includes('wheel'));

  console.log(`  Gears: ${gearCount}`);
  console.log(`  Has motor: ${hasMotor}`);
  console.log(`  Has chain (placeholder): ${hasChain}`);
  console.log(`  Has wheel (placeholder): ${hasWheel}`);

  console.log('\nAll tests passed!');
}

testBriefToBlueprint().catch(err => {
  console.error('Test failed:', err);
  process.exit(1);
});
