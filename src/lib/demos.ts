export type RawBlueprint = Record<string, unknown> & { title?: string };

export interface Demo {
  id: string;
  name: string;
  brief: string;
  spec: RawBlueprint;
}

const gpu: RawBlueprint = {
  title: "ระบบระบายความร้อนการ์ดจอ: Vapor Chamber, Heatpipe และลม Flow-Through",
  bg: "#1b2738",
  defaultCam: [120, 105, 175],
  stages: [
    { name: "กำเนิดความร้อนที่ GPU Die", desc: "กระแสไฟฟ้าไหลผ่านทรานซิสเตอร์หลายหมื่นล้านตัวบนชิป GPU และเม็ดแรม VRAM ความร้อนพุ่งขึ้นสู่แผ่นทองแดง Vapor Chamber ที่ประกบอยู่ด้านบนโดยตรง", focus: ["gpu_die", "vram_l", "vram_r", "vapor_chamber", "pcb"] },
    { name: "ของเหลวเดือดเป็นไอและหมุนเวียนในท่อ", desc: "ของเหลวใน Vapor Chamber รับความร้อนจนระเหยเป็นไอ วิ่งไปตามท่อ Heatpipe สู่ปลายฮีตซิงก์ เมื่อคายความร้อนแล้วควบแน่นเป็นของเหลว ไหลย้อนกลับด้วยแรงแคปิลลารี", focus: ["hp1", "hp2", "hp3", "hp4", "vapor_chamber", "gpu_die"] },
    { name: "แรงดันสถิตของพัดลมรีดผ่านครีบ", desc: "พัดลมแกนทั้งสองตัวดูดอากาศเย็นจากด้านบน แล้วสร้างแรงดันสถิตอัดลมแทรกผ่านช่องแคบระหว่างครีบอะลูมิเนียม เพื่อรับความร้อนออกจากท่อ", focus: ["fan1", "fan2", "fins_left", "fins_right"] },
    { name: "ลมร้อนทะลุออกด้านหลัง", desc: "ฝั่งขวาไม่มีแผงวงจรขวาง ลมที่รับความร้อนแล้วจึงพุ่งทะลุครีบออกด้านหลังการ์ดได้ตรง ๆ แล้วถูกพัดลมเคสดูดออกไป ความร้อนไม่วนกลับ", focus: ["fan2", "fins_right"], camPos: [140, 20, 150], target: [40, -14, 0] },
  ],
  parts: [
    { id: "pcb", type: "pcb", size: [120, 2.4, 68], pos: [-30, -22, 0], fingers: true },
    { id: "backplate", type: "box", size: [120, 1.6, 68], on: "pcb", face: "bottom", material: "darksteel", label: "แผ่นหลัง (Backplate)", sub: "ค้ำแผงวงจรไม่ให้แอ่น" },
    { id: "gpu_die", type: "chip", size: [27, 4.4, 27], on: "pcb", at: [8, 0], hot: true, label: "ชิป GPU", sub: "จุดกำเนิดความร้อนหลัก" },
    { id: "vram_l", type: "chip", size: [7.5, 2.4, 11], on: "pcb", at: [-13, -16], repeat: { count: 3, step: [0, 0, 16] } },
    { id: "vram_r", type: "chip", size: [7.5, 2.4, 11], on: "pcb", at: [29, -16], repeat: { count: 3, step: [0, 0, 16] } },
    { id: "vapor_chamber", type: "box", size: [54, 3.6, 48], on: "gpu_die", material: "copper", round: 1, label: "Vapor Chamber", sub: "ฐานทองแดงสุญญากาศ กระจายความร้อนทันที" },
    { id: "fins_left", type: "finStack", size: [74, 19, 62], count: 24, on: "vapor_chamber", at: [-17, 0] },
    { id: "fins_right", type: "finStack", size: [74, 19, 62], count: 24, on: "vapor_chamber", at: [62, 0], label: "แผงครีบอะลูมิเนียม", sub: "เพิ่มพื้นที่ผิวให้ลมพาความร้อนออก" },
    { id: "fan1", type: "fan", radius: 31, blades: 9, on: "fins_left", speed: 7, color: "#46505e", label: "พัดลมแกน 1", sub: "อัดลมเย็นลงฐานครีบ" },
    { id: "fan2", type: "fan", radius: 31, blades: 9, on: "fins_right", speed: 7, color: "#46505e", label: "พัดลม Flow-Through", sub: "เป่าทะลุออกด้านหลังการ์ด" },
    { id: "shroud", type: "glassBox", size: [158, 13, 72], pos: [0.5, 12, 0] },
    { id: "bracket", type: "box", size: [1.4, 42, 74], pos: [-91.2, -7, 0], material: "steel" },
    { id: "power", type: "box", size: [13, 8, 7], on: "pcb", at: [51, 28], material: "plastic", bolts: false },
  ],
  tubes: [
    { id: "hp1", radius: 2.2, material: "copper", points: [[-22, -10.4, -21], [-85, -10.4, -21], [-85, 0, -21], [82, 0, -21]] },
    { id: "hp2", radius: 2.2, material: "copper", points: [[-22, -10.4, -7], [-85, -10.4, -7], [-85, 0, -7], [82, 0, -7]] },
    { id: "hp3", radius: 2.2, material: "copper", points: [[-22, -10.4, 7], [-85, -10.4, 7], [-85, 0, 7], [82, 0, 7]] },
    { id: "hp4", radius: 2.2, material: "copper", points: [[-22, -10.4, 21], [-85, -10.4, 21], [-85, 0, 21], [82, 0, 21]], label: "ท่อความร้อน (Heatpipe)", sub: "ไอร้อนไป ของเหลวเย็นกลับ" },
  ],
  flows: [
    { name: "ไอร้อนวิ่งสู่ปลายฮีตซิงก์", along: "hp3", style: "droplet", count: 20, size: 1.7, speed: 0.22, colorStart: "#ef4444", colorEnd: "#fbbf24" },
    { name: "ไอร้อนท่อหลัง", along: "hp1", style: "droplet", count: 18, size: 1.7, speed: 0.22, colorStart: "#ef4444", colorEnd: "#fbbf24" },
    { name: "ของเหลวไหลกลับ", along: "hp4", reverse: true, style: "droplet", count: 18, size: 1.6, speed: 0.14, colorStart: "#38bdf8", colorEnd: "#0284c7" },
    { name: "ของเหลวไหลกลับท่อใน", along: "hp2", reverse: true, style: "droplet", count: 18, size: 1.6, speed: 0.14, colorStart: "#38bdf8", colorEnd: "#0284c7" },
    { name: "ลมเย็นเข้าแล้วแยกออกด้านหน้า", style: "arrow", count: 15, size: 2.2, speed: 0.34, spread: 13, colorStart: "#38bdf8", colorEnd: "#fb923c", points: [[-39, 52, 0], "fan1", [-39, -3, 12], [-39, -8, 40], [-39, -10, 66]] },
    { name: "ลม Flow-Through", style: "arrow", count: 24, size: 2.3, speed: 0.36, spread: 21, colorStart: "#38bdf8", colorEnd: "#ef4444", points: [[40, 54, 0], "fan2", "fins_right", [40, -56, 0]] },
  ],
  extraLabels: [{ pos: [44, -44, 8], title: "ลมร้อนออกด้านหลัง", sub: "พ้นตัวการ์ดแล้วถูกพัดลมเคสดูดทิ้ง" }],
};

const turbofan: RawBlueprint = {
  title: "เครื่องยนต์เทอร์โบแฟน ผ่าครึ่งให้เห็นแกนใน",
  bg: "#1c2430",
  defaultCam: [-150, 78, 158],
  stages: [
    { name: "ดูดอากาศเข้าและแยกสองทาง", desc: "ใบพัดหน้าดูดอากาศเข้ามา อากาศส่วนใหญ่ไหลอ้อมรอบแกนในเป็นลมบายพาส ซึ่งเป็นตัวสร้างแรงขับหลัก ส่วนน้อยเข้าแกนในไปเผาไหม้", focus: ["fan", "spinner", "guide_vanes"] },
    { name: "อัดอากาศให้แน่นและร้อนขึ้น", desc: "ใบอัดหลายชั้นหมุนรีดอากาศให้ปริมาตรเล็กลงทีละขั้น ความดันและอุณหภูมิจึงสูงขึ้นก่อนถึงห้องเผาไหม้", focus: ["compressor", "shaft"] },
    { name: "เผาไหม้", desc: "เชื้อเพลิงถูกฉีดเป็นฝอยและจุดไฟต่อเนื่อง อากาศขยายตัวอย่างรวดเร็วและพุ่งไปด้านท้าย", focus: ["burners", "combustor"] },
    { name: "กังหันหมุนใบพัดหน้า", desc: "ก๊าซร้อนหมุนกังหันท้ายเครื่อง กังหันส่งกำลังผ่านเพลากลับมาหมุนใบอัดและใบพัดหน้า แล้วก๊าซที่เหลือพ่นออกเป็นไอพ่น", focus: ["turbine", "shaft", "plug"] },
  ],
  parts: [
    { id: "nacelle", type: "lathe", axis: "x", cut: 150, material: "paint", color: "#5b7690", profile: [[37.5, -57], [36.4, -46], [36.8, -28], [38.4, -4], [36.6, 20], [34.4, 36], [35.2, 38], [41.6, 20], [46, -6], [47, -30], [45.4, -47], [42, -58], [39.4, -60]], closed: true, label: "โครงหุ้มเครื่องยนต์", sub: "บังคับลมบายพาสให้พุ่งไปด้านท้าย" },
    { id: "fan", type: "rotor", axis: "x", radius: 35.4, hub: 10, blades: 20, height: 11, speed: 3.4, pos: [-40, 0, 0], material: "steel", label: "ใบพัดหน้า (Fan)", sub: "สร้างแรงขับส่วนใหญ่ของเครื่อง" },
    { id: "spinner", type: "lathe", axis: "x", pos: [-45.5, 0, 0], material: "darksteel", profile: [[0, -15], [2.2, -13.9], [4.2, -12], [6, -9.5], [7.6, -6.4], [9, -2.8], [10, 1], [0, 1]] },
    { id: "guide_vanes", type: "rotor", axis: "x", radius: 37.6, hub: 19.5, blades: 26, height: 6, pitch: 76, speed: 0, pos: [-16, 0, 0], material: "aluminium" },
    { id: "core_case", type: "lathe", axis: "x", cut: 170, material: "aluminium", profile: [[17.8, -26], [17, -10], [15.6, 6], [17.4, 14], [17.4, 26], [15.6, 32], [16.4, 48], [17.6, 48], [17.2, 33], [19, 26], [19, 13], [17.6, 5], [19.4, -10], [20.2, -24]], closed: true },
    { id: "compressor", type: "rotor", axis: "x", radius: 15.4, hub: 9, blades: 24, height: 4, speed: 5, pos: [-19, 0, 0], repeat: { count: 4, step: [6.4, 0, 0] }, material: "steel", label: "ใบอัด (Compressor)", sub: "อัดอากาศให้แน่นทีละขั้น" },
    { id: "combustor", type: "lathe", axis: "x", cut: 170, material: "copper", profile: [[7.4, 9], [7.4, 24], [8.2, 24], [8.2, 9.8], [14.6, 9.8], [14.6, 24], [15.4, 24], [15.4, 9]], closed: true, label: "ห้องเผาไหม้", sub: "ฉีดเชื้อเพลิงและจุดไฟต่อเนื่อง" },
    { id: "burners", type: "flame", axis: "x", radius: 2.5, height: 11, pos: [16.5, 0, 0], repeat: { count: 9, radius: 11.4, axis: "x" } },
    { id: "turbine", type: "rotor", axis: "x", radius: 15, hub: 8.6, blades: 26, height: 4.4, speed: 5, pos: [30, 0, 0], repeat: { count: 3, step: [6.4, 0, 0] }, material: "brass", label: "กังหัน (Turbine)", sub: "ดึงพลังงานจากก๊าซร้อนมาหมุนเพลา" },
    { id: "shaft", type: "cylinder", axis: "x", radius: 3, height: 90, pos: [1, 0, 0], material: "steel", label: "เพลากลาง", sub: "ส่งกำลังจากท้ายมาหน้าเครื่อง" },
    { id: "plug", type: "lathe", axis: "x", pos: [45, 0, 0], material: "darksteel", profile: [[0, 0], [8.6, 0], [8, 6], [5, 14], [0, 20]] },
    { id: "cradle", type: "box", size: [26, 14, 30], on: "nacelle", face: "bottom", at: [2, 0], material: "darksteel" },
    { id: "stand", type: "box", size: [70, 4, 58], on: "cradle", face: "bottom", material: "darksteel", bolts: true },
  ],
  flows: [
    { name: "ลมบายพาสด้านบน", style: "arrow", count: 15, size: 2.2, speed: 0.26, spread: 4.5, colorStart: "#38bdf8", colorEnd: "#38bdf8", points: [[-104, 26, 6], [-60, 27, 6], [-16, 28.5, 5], [24, 28, 5], [92, 27, 5]] },
    { name: "ลมบายพาสด้านหน้า", style: "arrow", count: 15, size: 2.2, speed: 0.26, spread: 4.5, colorStart: "#38bdf8", colorEnd: "#38bdf8", points: [[-104, -7, 26], [-60, -7, 27], [-16, -7, 28.5], [24, -7, 28], [92, -7, 27]] },
    { name: "อากาศผ่านแกนใน", style: "arrow", count: 18, size: 1.9, speed: 0.22, spread: 2.2, colorStart: "#38bdf8", colorEnd: "#ef4444", points: [[-104, 7, 9], [-58, 9, 10], [-22, 9, 9.5], [16, 8, 8.4], [40, 8.6, 9], [98, 6, 7]] },
  ],
  extraLabels: [
    { pos: [58, 28, 6], title: "ลมบายพาส (เย็น)", sub: "ไหลรอบแกนใน ไม่ผ่านการเผาไหม้" },
    { pos: [80, 7, 8], title: "ไอพ่นร้อน", sub: "ก๊าซจากแกนในพุ่งออกท้ายเครื่อง" },
  ],
};

const pump: RawBlueprint = {
  title: "ปั๊มหอยโข่งต่อตรงกับมอเตอร์ ผ่าเสื้อปั๊มให้เห็นใบพัด",
  bg: "#1a2a33",
  defaultCam: [128, 82, 168],
  stages: [
    { name: "มอเตอร์ส่งกำลัง", desc: "มอเตอร์ไฟฟ้าหมุนเพลา คัปปลิงต่อเพลามอเตอร์เข้ากับเพลาปั๊มและรับการเยื้องศูนย์เล็กน้อยแทนตลับลูกปืน", focus: ["motor", "coupling", "motor_stand"] },
    { name: "น้ำเข้าที่ตาใบพัด", desc: "ใบพัดที่หมุนทำให้ความดันตรงกลางต่ำลง น้ำจากท่อดูดจึงไหลเข้าสู่ตาใบพัดตามแนวแกน", focus: ["suction", "pump", "valve"] },
    { name: "เหวี่ยงน้ำออกสู่ก้นหอย", desc: "ครีบโค้งเหวี่ยงน้ำออกไปที่ขอบด้วยความเร็วสูง เสื้อปั๊มทรงก้นหอยกว้างขึ้นเรื่อย ๆ จึงเปลี่ยนความเร็วเป็นความดัน", focus: ["pump"] },
    { name: "ส่งออกแรงดันสูง", desc: "น้ำที่มีความดันแล้วพุ่งขึ้นท่อส่งไปใช้งานต่อ", focus: ["discharge", "pump"] },
  ],
  parts: [
    { id: "base", type: "box", size: [128, 4, 50], pos: [-8, -35.6, 0], material: "darksteel", bolts: true, label: "ฐานเหล็กร่วม", sub: "รักษาแนวเพลาให้ตรงกัน" },
    { id: "pump", type: "pump", radius: 19, on: "base", at: [36, 0], speed: 4, color: "#2f7f93", label: "เสื้อปั๊มทรงก้นหอย", sub: "เปลี่ยนความเร็วน้ำเป็นความดัน" },
    { id: "motor_stand", type: "box", size: [44, 16.8, 36], on: "base", at: [-40, 0], material: "iron" },
    { id: "motor", type: "motor", radius: 15, length: 58, on: "motor_stand", speed: 4, color: "#4d6a86", label: "มอเตอร์ไฟฟ้า", sub: "ครีบรอบตัวช่วยระบายความร้อน" },
    { id: "coupling", type: "cylinder", radius: 6, height: 9, axis: "x", pos: [-13, 0, 0], material: "brass", bolts: 6, label: "คัปปลิง", sub: "ต่อเพลามอเตอร์กับเพลาปั๊ม" },
    { id: "guard", type: "glassBox", size: [17, 19, 19], pos: [-13, 0, 0] },
    { id: "valve", type: "valve", radius: 6.6, pos: [78, 0, 0], color: "#4d6a86", label: "วาล์วกั้น", sub: "ปิดเพื่อถอดปั๊มซ่อมได้" },
    { id: "pillar", type: "box", size: [7, 26, 12], pos: [78, -22.4, 0], material: "darksteel" },
    { id: "pad", type: "box", size: [20, 4, 26], on: "pillar", face: "bottom", material: "darksteel", bolts: true },
  ],
  tubes: [
    { id: "suction", radius: 6.6, material: "steel", flange: true, points: [[61, 0, 0], [37, 0, 0]] },
    { id: "inlet", radius: 6.6, material: "steel", flange: true, points: [[95.4, 0, 0], [128, 0, 0]], label: "ท่อดูด", sub: "น้ำเข้าตามแนวแกน" },
    { id: "discharge", radius: 7.4, material: "steel", flange: true, points: [[36, 39.5, 26.6], [36, 72, 26.6], [-64, 72, 26.6]], label: "ท่อส่งแรงดันสูง", sub: "น้ำออกไปใช้งาน" },
  ],
  flows: [
    { name: "น้ำเข้าท่อดูด", along: "suction", style: "droplet", count: 5, size: 2.6, speed: 0.8, colorStart: "#38bdf8", colorEnd: "#38bdf8" },
    { name: "น้ำก่อนวาล์ว", along: "inlet", reverse: true, style: "droplet", count: 6, size: 2.6, speed: 0.6, colorStart: "#38bdf8", colorEnd: "#38bdf8" },
    { name: "น้ำหมุนในก้นหอย", style: "droplet", count: 26, size: 2.1, speed: 0.24, colorStart: "#38bdf8", colorEnd: "#2563eb", points: [[40, 0, 0], [37, 6, 9], [35, 19, 13], [35, 25, -6], [35, 12, -23], [35, -10, -24], [35, -26, -8], [35, -24, 14], [35, -8, 27], [36, 14, 28], [36, 39, 26.6]] },
    { name: "น้ำแรงดันสูง", along: "discharge", style: "droplet", count: 16, size: 2.8, speed: 0.3, colorStart: "#2563eb", colorEnd: "#2563eb" },
  ],
};

const gears: RawBlueprint = {
  title: "ชุดเฟืองทดสองชั้น ลดรอบมอเตอร์เพิ่มแรงบิด",
  bg: "#252a33",
  defaultCam: [150, 80, 150],
  stages: [
    { name: "เฟืองขับจากมอเตอร์", desc: "มอเตอร์หมุนเฟืองตัวเล็ก 14 ฟันด้วยรอบสูงแต่แรงบิดน้อย", focus: ["motor", "g1"] },
    { name: "ทดชั้นที่หนึ่ง", desc: "เฟือง 14 ฟันขบกับเฟือง 42 ฟัน รอบลดลงสามเท่าและแรงบิดเพิ่มขึ้นสามเท่า (ไม่นับการสูญเสีย) ทิศหมุนกลับด้าน", focus: ["g1", "g2"] },
    { name: "ทดชั้นที่สอง", desc: "เฟือง 16 ฟันอยู่บนเพลาเดียวกับเฟือง 42 ฟัน จึงหมุนเท่ากัน แล้วขบกับเฟือง 40 ฟันบนเพลาส่งออก ลดรอบอีก 2.5 เท่า รวมเป็น 7.5 ต่อ 1", focus: ["g3", "g4", "out_bearing"] },
  ],
  parts: [
    { id: "base", type: "box", size: [118, 4, 92], pos: [2, -44, 0], material: "darksteel", bolts: true },
    { id: "motor_stand", type: "box", size: [38, 25.3, 34], on: "base", at: [-36, 18], material: "iron" },
    { id: "motor", type: "motor", radius: 15, length: 52, on: "motor_stand", speed: 3.6, color: "#4d6a86", label: "มอเตอร์", sub: "รอบสูง แรงบิดต่ำ" },
    { id: "g1", type: "gear", axis: "x", radius: 9.8, teeth: 14, height: 9, speed: 3.6, pos: [4, 0, 18], material: "brass", label: "เฟืองขับ 14 ฟัน", sub: "ติดกับเพลามอเตอร์" },
    { id: "g2", type: "gear", meshWith: "g1", teeth: 42, height: 7, pos: [4, 18, -14], shaft: 46, material: "steel", label: "เฟืองตาม 42 ฟัน", sub: "ลดรอบ 3 เท่า" },
    { id: "g3", type: "gear", sameShaft: "g2", offset: 15, radius: 10.4, teeth: 16, height: 9, material: "brass", label: "เฟือง 16 ฟัน", sub: "เพลาเดียวกับเฟือง 42 ฟัน" },
    { id: "g4", type: "gear", meshWith: "g3", teeth: 40, height: 7, pos: [19, -20, -6], shaft: 58, material: "steel", label: "เฟืองส่งออก 40 ฟัน", sub: "รวมทดรอบ 7.5 ต่อ 1" },
    { id: "out_bearing", type: "bearing", sameShaft: "g4", offset: 22, radius: 10.5, bore: 4.7, height: 6, label: "ตลับลูกปืน", sub: "ประคองเพลาส่งออก" },
    { id: "case", type: "glassBox", size: [44, 82, 88], pos: [12, -1, 0] },
  ],
};

export const DEMOS: Demo[] = [
  { id: "gpu", name: "การ์ดจอ", brief: "อธิบายการทำงานของระบบระบายความร้อนการ์ดจออย่างละเอียด เชื่อมโยงการหมุนเวียนของเหลวและไอร้อนใน Vapor Chamber และ Heatpipe แรงลมจากพัดลมสร้างแรงดันสถิตผ่านครีบ Fin และทิศทางการนำความร้อนออกแบบ Flow-Through", spec: gpu },
  { id: "turbofan", name: "เทอร์โบแฟน", brief: "ผ่าเครื่องยนต์เทอร์โบแฟนให้เห็นใบพัดหน้า ใบอัด ห้องเผาไหม้ และกังหัน แสดงลมบายพาสกับลมที่ผ่านแกนใน", spec: turbofan },
  { id: "pump", name: "ปั๊มหอยโข่ง", brief: "อธิบายปั๊มหอยโข่งที่ต่อกับมอเตอร์ ผ่าเสื้อปั๊มให้เห็นใบพัด แสดงน้ำเข้าตาใบพัด หมุนในก้นหอย แล้วออกท่อส่ง", spec: pump },
  { id: "gears", name: "ชุดเฟืองทด", brief: "อธิบายชุดเฟืองทดสองชั้นที่ลดรอบมอเตอร์และเพิ่มแรงบิด ให้เห็นการขบกันของฟันเฟืองและเพลาที่ใช้ร่วมกัน", spec: gears },
];
