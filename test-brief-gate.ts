import { existsSync, readFileSync, unlinkSync, writeFileSync } from "node:fs";
import { splitAllowedAndWishlist, validateClipBrief } from "./schemas/clip-brief-schema";
import { DRAWABLE_PART_TYPES, MISSING_PART_TYPES } from "./schemas/blueprint-schema";
import { briefToBlueprint } from "./integration/brief-to-blueprint";
import { loadWishlist } from "./integration/brief-wishlist";

const WISHLIST_FILE = "creative-wishlist.json";
const hadWishlist = existsSync(WISHLIST_FILE);
const prevWishlist = hadWishlist ? readFileSync(WISHLIST_FILE, "utf8") : "";

try {
  let failures = 0;
  const ok = (cond: boolean, label: string, detail = "") => {
    if (cond) console.log(`✓ ${label}`);
    else { failures++; console.error(`✗ ${label}${detail ? ` — ${detail}` : ""}`); }
  };

  const allowed = [...DRAWABLE_PART_TYPES, ...MISSING_PART_TYPES] as unknown as string[];

  // บรีฟสั้นต้องตีกลับ
  const short = validateClipBrief({ title: "เบรก", description: "กำเบรก", referenceImages: [], requiredParts: [] }, allowed);
  ok(short.some((c) => c.level === "error"), "บรีฟสั้นตีกลับ");

  // บรีฟดีมีของให้ยึดต้องผ่าน
  const good = validateClipBrief({
    title: "เบรกมอเตอร์ไซค์",
    description: "ก้านเบรกที่แฮนด์ดันน้ำมันผ่านสายเข้าคาลิปเปอร์บีบจานดิส",
    referenceImages: [{ url: "data:image/png;base64,x", parts: ["gear"] }],
    requiredParts: ["gear"],
  }, allowed);
  ok(!good.some((c) => c.level === "error"), "บรีฟดีผ่าน");

  // ของไม่มีในคลังต้องแยกไป wishlist
  const split = splitAllowedAndWishlist(["gear", "เลเซอร์พลาสมา"], DRAWABLE_PART_TYPES as unknown as string[]);
  ok(split.allowed.includes("gear") && split.wishlist.includes("เลเซอร์พลาสมา"), "ของไม่มีปัดไป wishlist");

  // บรีฟสั้นเรียกสร้างเลยต้องได้ briefErrors ไม่ใช่ blueprint มั่ว
  const res = await briefToBlueprint({ title: "x", description: "สั้น", referenceImages: [], requiredParts: [] });
  ok((res.briefErrors ?? []).length > 0 && (res.blueprint.parts ?? []).length === 0, "สร้างเลยจากบรีฟสั้นต้องถูกบล็อก");

  // ของนอกคลังต้องถูกจด
  await briefToBlueprint({
    title: "ทดสอบ wishlist เบรก",
    description: "ก้านเบรกที่แฮนด์ดันน้ำมันผ่านสายเข้าคาลิปเปอร์บีบจานดิสให้หยุด",
    referenceImages: [],
    requiredParts: ["gear", "ไอเดียจินตนาการใหม่มาก"],
  });
  const saved = loadWishlist();
  ok(saved.some((e) => e.idea === "ไอเดียจินตนาการใหม่มาก"), "จดไอเดียนอกคลังลง wishlist");

  if (failures) { console.error(`\n${failures} ข้อไม่ผ่าน`); process.exitCode = 1; }
  else console.log("\nAll brief-gate checks passed!");
} finally {
  if (hadWishlist) writeFileSync(WISHLIST_FILE, prevWishlist, "utf8");
  else if (existsSync(WISHLIST_FILE)) unlinkSync(WISHLIST_FILE);
}
