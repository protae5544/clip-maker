import { reviveObject, type SavedObject } from "./objects";

type Seed = {
  key: string;
  name: string;
  about: string;
  aliases: string[];
  scaleMode?: "uniform" | "stretch";
  upright?: boolean;
  size: [number, number, number];
  shape: SavedObject["shape"];
};

const SEEDS: Seed[] = [
  {
    key: "motor_basic",
    name: "มอเตอร์ไฟฟ้า",
    about: "มอเตอร์ทรงกระบอกพร้อมเพลา ใช้เป็นตัวขับ",
    aliases: ["motor", "electric motor", "เครื่องยนต์ไฟฟ้า", "มอเตอร์ไฟฟ้า"],
    scaleMode: "uniform",
    size: [30, 30, 58],
    shape: {
      parts: [
        { id: "body", type: "motor", radius: 15, length: 58, axis: "x", pos: [0, 0, 0], color: "#4d6a86", label: "มอเตอร์ไฟฟ้า" },
      ],
    },
  },
  {
    key: "gear_spur",
    name: "เฟืองตรง",
    about: "เฟืองฟันตรงสำหรับส่งกำลัง",
    aliases: ["gear", "spur gear", "เฟือง", "เกียร์", "ฟันเฟือง"],
    scaleMode: "uniform",
    size: [36, 8, 36],
    shape: {
      parts: [
        { id: "gear", type: "gear", radius: 18, thickness: 8, teeth: 18, axis: "y", pos: [0, 0, 0], material: "steel", color: "#8a939d", label: "เฟืองตรง" },
      ],
    },
  },
  {
    key: "pump_casing",
    name: "ปั๊มหอยโข่ง",
    about: "เสื้อปั๊มทรงก้นหอยพร้อมใบพัด",
    aliases: ["pump", "centrifugal pump", "ปั๊ม", "ปั๊มน้ำ", "ปั๊มหอยโข่ง"],
    scaleMode: "uniform",
    size: [38, 39, 38],
    shape: {
      parts: [
        { id: "pump", type: "pump", radius: 19, axis: "x", pos: [0, 0, 0], speed: 0, color: "#2f7f93", label: "ปั๊มหอยโข่ง" },
      ],
    },
  },
  {
    key: "valve_gate",
    name: "วาล์ว",
    about: "วาล์วเปิดปิดทางน้ำ/ลม",
    aliases: ["valve", "gate valve", "วาล์ว", "ลิ้น"],
    scaleMode: "uniform",
    size: [24, 44, 24],
    shape: {
      parts: [
        { id: "body", type: "cylinder", radius: 9, height: 18, axis: "x", pos: [0, 0, 0], material: "brass", color: "#b8893f" },
        { id: "bonnet", type: "cylinder", radius: 7, height: 10, axis: "y", pos: [0, 9, 0], material: "brass", color: "#b8893f" },
        { id: "stem", type: "cylinder", radius: 2.2, height: 18, axis: "y", pos: [0, 22, 0], material: "steel" },
        { id: "wheel", type: "ring", radius: 10, tube: 1.6, axis: "y", pos: [0, 32, 0], material: "darksteel", color: "#d04a2a", label: "วาล์ว" },
        { id: "fl1", type: "cylinder", radius: 12, height: 3, axis: "x", pos: [-10.5, 0, 0], material: "steel" },
        { id: "fl2", type: "cylinder", radius: 12, height: 3, axis: "x", pos: [10.5, 0, 0], material: "steel" },
      ],
    },
  },
  {
    key: "tank_cylinder",
    name: "ถังทรงกระบอก",
    about: "ถังเก็บของเหลว/แก๊ส ทรงกระบอกตั้ง",
    aliases: ["tank", "cylinder tank", "ถัง", "ถังแรงดัน", "reservoir"],
    scaleMode: "uniform",
    size: [32, 48, 32],
    shape: {
      parts: [
        { id: "shell", type: "cylinder", radius: 16, height: 40, axis: "y", pos: [0, 0, 0], material: "steel", color: "#7f8a96", label: "ถัง" },
        { id: "top", type: "cylinder", radius: 16, height: 4, axis: "y", pos: [0, 22, 0], material: "steel", color: "#7f8a96" },
        { id: "bottom", type: "cylinder", radius: 16, height: 4, axis: "y", pos: [0, -22, 0], material: "steel", color: "#7f8a96" },
        { id: "nozzle", type: "cylinder", radius: 3, height: 8, axis: "y", pos: [0, 28, 0], material: "steel" },
        { id: "leg1", type: "cylinder", radius: 2, height: 8, axis: "y", pos: [-10, -28, -10], material: "darksteel" },
        { id: "leg2", type: "cylinder", radius: 2, height: 8, axis: "y", pos: [10, -28, -10], material: "darksteel" },
        { id: "leg3", type: "cylinder", radius: 2, height: 8, axis: "y", pos: [-10, -28, 10], material: "darksteel" },
        { id: "leg4", type: "cylinder", radius: 2, height: 8, axis: "y", pos: [10, -28, 10], material: "darksteel" },
      ],
    },
  },
  {
    key: "pipe_straight",
    name: "ท่อตรง",
    about: "ท่อตรง ยืดความยาวได้โดยคงขนาดหน้าตัด",
    aliases: ["pipe", "tube", "ท่อ", "ท่อตรง", "สายท่อ"],
    scaleMode: "stretch",
    size: [10, 60, 10],
    shape: {
      parts: [
        { id: "pipe", type: "cylinder", radius: 5, height: 60, axis: "y", pos: [0, 0, 0], material: "steel", color: "#8a949f", label: "ท่อตรง" },
      ],
    },
  },
  {
    key: "shaft_rod",
    name: "เพลา",
    about: "เพลา/แกนกลม ยืดความยาวได้โดยคงเส้นผ่านศูนย์กลาง",
    aliases: ["shaft", "rod", "axle", "เพลา", "แกน", "แกนเพลา"],
    scaleMode: "stretch",
    size: [6, 80, 6],
    shape: {
      parts: [
        { id: "shaft", type: "cylinder", radius: 3, height: 80, axis: "y", pos: [0, 0, 0], material: "steel", color: "#a0a8b2", label: "เพลา" },
      ],
    },
  },
  {
    key: "brake_disc",
    name: "จานเบรก",
    about: "จานเบรกพร้อมคาลิปเปอร์",
    aliases: ["brake", "disc brake", "brake disc", "เบรก", "ดิสก์เบรก", "จานเบรก", "คาลิปเปอร์", "caliper"],
    scaleMode: "uniform",
    size: [44, 44, 16],
    shape: {
      parts: [
        { id: "disc", type: "cylinder", radius: 22, height: 3, axis: "z", pos: [0, 0, 0], material: "steel", color: "#9aa3ad", label: "จานเบรก" },
        { id: "hub", type: "cylinder", radius: 7, height: 5, axis: "z", pos: [0, 0, 0], material: "darksteel" },
        { id: "caliper", type: "box", size: [16, 20, 12], pos: [18, 8, 0], material: "paint", color: "#c23b2a", round: 1.5, label: "คาลิปเปอร์" },
      ],
    },
  },
];

export const STARTER_OBJECTS: SavedObject[] = SEEDS.map((s) =>
  reviveObject({
    id: `starter_${s.key}`,
    key: s.key,
    name: s.name,
    about: s.about,
    aliases: s.aliases,
    scaleMode: s.scaleMode ?? "uniform",
    upright: s.upright ?? true,
    size: s.size,
    ready: true,
    use: "match",
    shape: s.shape,
    must: [],
    never: [],
    checks: [],
    verdicts: {},
    photo: "",
    thumb: "",
    versions: [],
  }),
).filter((o): o is SavedObject => o !== null);
