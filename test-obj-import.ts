/**
 * ทดสอบ OBJ importer: แยกชิ้นที่ไม่ได้เชื่อมติดกัน, ปรับขนาด/กึ่งกลาง,
 * จุดหมุนรายชิ้น, สีจาก MTL, และ blueprint ที่ได้ต้องผ่านตัวตรวจ + prepareBlueprint วาดได้
 */
import { parseObj } from "./src/lib/objImport";
import { prepareBlueprint } from "./src/engine/blueprint.js";
import { specErrors } from "./src/lib/specCheck";
import { validateBlueprint } from "./integration/brief-to-blueprint";

let failures = 0;
const ok = (cond: boolean, label: string, detail = "") => {
  if (cond) console.log(`✓ ${label}`);
  else { failures++; console.error(`✗ ${label}${detail ? ` — ${detail}` : ""}`); }
};

// ปั๊มสมมติ 3 ชิ้นไม่ติดกัน: เสื้อ (2 สามเหลี่ยมเป็นจี้แบน) / ใบพัด / เพลา + วัสดุจาก MTL
const obj = `
v 0 0 0
v 10 0 0
v 10 10 0
v 0 10 0
v 30 0 0
v 40 0 0
v 40 10 0
v 30 10 0
v 20 -5 20
v 25 -5 20
v 25 5 20
v 20 5 20
o pump_casing
usemtl steel_blue
f 1 2 3
f 1 3 4
o impeller
usemtl brass_mat
f 5 6 7
f 5 7 8
o shaft_part
f 9 10 11
f 9 11 12
`;
const mtl = `
newmtl steel_blue
Kd 0.20 0.40 0.60
newmtl brass_mat
Kd 0.80 0.65 0.30
d 0.85
`;
const got = parseObj(obj, mtl, { fileName: "pump.obj" });
ok(got.partCount === 3, "แยกได้ 3 ชิ้นที่ไม่ได้เชื่อมติดกัน", `ได้ ${got.partCount}: ${got.shape.parts.map((p) => p.id).join(",")}`);
ok(Math.max(...got.size) === 120, "Auto-Normalize: ด้านยาวสุด = 120 หน่วย", String(got.size));
ok(got.shape.parts.every((p) => Array.isArray(p.pivot) && Array.isArray(p.pos)), "ทุกชิ้นมี pivot และ pos");
ok(got.shape.parts.every((p) => JSON.stringify(p.pivot) === JSON.stringify(p.pos)), "pivot ตรงกับ pos (จุดหมุนของชิ้นเอง)");
const casing = got.shape.parts.find((p) => p.id.startsWith("pump_casing"));
const imp = got.shape.parts.find((p) => p.id.startsWith("impeller"));
ok(casing?.color === "#336699", "สีเสื้อปั๊มมาจาก MTL Kd", String(casing?.color));
ok(imp?.color === "#cca64d" && imp?.opacity === 0.85, "สีใบพัด + ความโปร่งจาก MTL", `${imp?.color}/${imp?.opacity}`);

const spec: any = {
  title: "ทดสอบ OBJ",
  parts: got.shape.parts,
  stages: [
    {
      name: "หมุนใบพัด", desc: "ใบพัดหมุน เสื้อโปร่ง", focus: ["impeller_2"],
      actions: [
        { part: imp?.id, action: "spin", axis: "z", speed: 4 },
        { part: casing?.id, action: "opacity", value: 0.25 },
        { part: imp?.id, action: "highlight", color: "#ffb020" },
      ],
    },
  ],
};
const errs = specErrors(spec);
ok(errs.length === 0, "specCheck ผ่าน meshPart + stage actions", errs.join(" | "));
const v = validateBlueprint(spec);
ok(v.valid && v.errors.length === 0, "validateBlueprint (integration) ผ่าน", v.errors.join(" | "));

const prepared: any = prepareBlueprint(spec);
ok(prepared.parts.length === 3, "prepareBlueprint วาดได้ 3 ชิ้น", String(prepared.parts.length));
ok(prepared.parts.every((p: any) => p.kit?.items?.length >= 1), "ทุกชิ้น meshPart มีเรขาคณิตจริง");
ok(prepared.stages[0].actions.length === 3, "stage actions ถูกเก็บไว้ให้ผู้กำกับ", JSON.stringify(prepared.stages[0].actions));
ok(prepared.parts.every((p: any) => Array.isArray(p.explodeDir) && p.explodeDist > 0), "ทุกชิ้นมีทิศ/ระยะระเบิดชิ้น");

// ซ่อน/ไฮไลต์รายชิ้นต้องคงอยู่ในแบบที่บันทึกได้
const hiddenSpec: any = { title: "x", parts: got.shape.parts.map((p, i) => (i === 0 ? { ...p, hidden: true, highlight: "#ff0000" } : p)) };
const hp: any = prepareBlueprint(hiddenSpec);
ok(hp.parts[0].hidden === true && hp.parts[0].highlight === "#ff0000", "hidden/highlight รายชิ้นคงอยู่ใน prepared");

if (failures) { console.error(`\n${failures} ข้อไม่ผ่าน`); process.exit(1); }
console.log("\nAll obj-import checks passed!");
