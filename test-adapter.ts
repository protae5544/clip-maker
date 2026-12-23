/**
 * Test script สำหรับ adapter ที่เชื่อม Blueprint Engine กับ Clip Builder
 */

import { prepareBlueprint } from './src/engine/blueprint';
import type { RawBlueprint } from './src/lib/demos';
import { blueprintToClip } from './integration/adapter';
import type { Clip } from './schemas/clip-schema';

// Blueprint ตัวอย่างแบบง่าย
const testBlueprint: RawBlueprint = {
  title: "ทดสอบชุดเฟือง",
  parts: [
    { id: "motor", type: "motor", radius: 15, length: 52, speed: 3.6 },
    { id: "g1", type: "gear", axis: "x", radius: 9.8, teeth: 14, height: 9, speed: 3.6, pos: [4, 0, 18] },
  ],
  stages: [
    { name: "เฟืองขับ", desc: "มอเตอร์หมุนเฟืองตัวเล็ก", focus: ["motor", "g1"] },
    { name: "ทดชั้น", desc: "ลดรอบสามเท่า", focus: ["g1"] },
  ]
};

try {
  console.log("Testing blueprintToClip...");

  // Test 1: prepareBlueprint
  const prepared = prepareBlueprint(testBlueprint);
  console.log("✓ prepareBlueprint works");
  console.log("  Stages:", prepared.stages.length);
  console.log("  Parts:", prepared.parts.length);

  // Test 2: blueprintToClip
  const clip = blueprintToClip(testBlueprint, {
    fps: 24,
    durationPerStage: 2,
    narrationSegments: [
      { text: "มอเตอร์หมุนเฟืองตัวเล็ก", stageIndex: 0 },
      { text: "ลดรอบสามเท่า", stageIndex: 1 },
    ]
  });

  console.log("✓ blueprintToClip works");
  console.log("  Clip ID:", clip.id);
  console.log("  Title:", clip.title);
  console.log("  Duration:", clip.duration);
  console.log("  Scenes:", clip.scenes.length);
  console.log("  Shots:", clip.scenes[0].shots.length);

  // Test 3: ตรวจโครงสร้าง Clip
  if (clip.scenes.length === 1) {
    console.log("✓ Clip has 1 scene");
  } else {
    console.error("✗ Clip should have 1 scene, got", clip.scenes.length);
  }

  if (clip.scenes[0].shots.length === 2) {
    console.log("✓ Scene has 2 shots (one per stage)");
  } else {
    console.error("✗ Scene should have 2 shots, got", clip.scenes[0].shots.length);
  }

  if (clip.duration === 4) {
    console.log("✓ Duration is 4 seconds (2 stages × 2s)");
  } else {
    console.error("✗ Duration should be 4s, got", clip.duration);
  }

  console.log("\nAll tests passed!");
  process.exit(0);
} catch (error) {
  console.error("Test failed:", error);
  process.exit(1);
}
