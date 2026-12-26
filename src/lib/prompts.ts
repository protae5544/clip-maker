import type { DrawMode } from "../engine/engine.js";

export type CraftLevel = "draft" | "fine" | "master";

export interface CraftPlan {
  name: string;
  hint: string;
  parts: string;
  planTokens: number;
  drawTokens: number;
  reviewTokens: number;
  effort: { oss: "low" | "medium" | "high"; qwen: "none" | "low" | "medium" };
}

export const CRAFT: Record<CraftLevel, CraftPlan> = {
  draft: {
    name: "ร่างเร็ว",
    hint: "8–12 ชิ้นส่วน ใช้ token น้อยที่สุด เหมาะกับลองไอเดีย",
    parts: "8 to 12", planTokens: 1500, drawTokens: 2900, reviewTokens: 0, effort: { oss: "low", qwen: "none" },
  },
  fine: {
    name: "ละเอียด",
    hint: "14–20 ชิ้นส่วน ออกแบบให้อยู่ในโควตาฟรีของ Groq (8,000 token/นาที ต่อโมเดล)",
    parts: "14 to 20", planTokens: 2200, drawTokens: 4200, reviewTokens: 0, effort: { oss: "low", qwen: "none" },
  },
  master: {
    name: "ประณีต",
    hint: "22–32 ชิ้นส่วน เพิ่มรอบตรวจและเก็บงาน ควรใช้บัญชี Developer เพราะเกินโควตาฟรี",
    parts: "22 to 32", planTokens: 3600, drawTokens: 9000, reviewTokens: 3200, effort: { oss: "medium", qwen: "low" },
  },
};

const LIBRARY = `PART LIBRARY. Every type is a finished procedural model: it draws its own teeth, blades, ribs, bolts and chamfers.
box: size[w,h,d], bolts:true, vents:n
cylinder: radius,height, inner (hollow), radiusTop (cone), cut, bolts:n
sphere: radius,cut | dome: radius,height | torus: radius,tube
tank: radius,height, level 0-1 (liquid), cut, legs:true|false
lathe: profile[[r,y],...] (repeat the first point at the end = hollow shell), cut
extrude: outline[[x,y],...], holes[[x,y,r],...], depth, plane "xz" flat | "xy" upright
gear: radius,teeth,height,speed,shaft (length). Next gear: meshWith:"g1",teeth,angle (deg; engine computes radius, position, speed). Same axle: sameShaft:"g2",offset
fan: radius,blades,speed,frame "ring"|"square"|"none" (wind turbine: blades 3, chord 0.12)
rotor: radius,hub,blades,height,speed (compressor or turbine disc) | impeller: radius,height,blades,speed
pump: radius,speed (centrifugal, casing already cut open; suction faces +x, shaft to -x, outlet up at front)
motor: radius,length,speed (shaft to +x, feet down) | bearing: radius,bore,height
pistonCrank: radius,stroke,speed,phase (pos = crank centre, piston above)
valve: radius (pipe along x) | coil: radius,height,turns,tube | bolt: radius,height
finStack: size,count,dir "x"|"z",base:true | radiator: size (faces z)
heatBlock: size | chip: size,hot:true | pcb: size,fingers:true | airfoil: size[chord,1,span]
flame: radius,height | glassBox: size (clear cover)
Common: id, type, material, color "#hex" (optional), label, sub, axis "x|y|z|-x|-y|-z" (main axis, default y), rot[deg,deg,deg], opacity
Per-part control (works on every part, including imported meshPart): hidden:true hides it, highlight:"#ffb020" tints it, opacity 0.05-1, spinAxis "x|y|z" + spinSpeed n rotates it around its own pivot.
Imported OBJ parts: type "meshPart" with mesh{positions:[x,y,z,...],normals:[...]} stored relative to the part's pivot, pos=pivot. Never invent mesh data; reuse the saved part ids given in SAVED OBJECTS.
Stage actions (optional, per stage): "actions":[{"part":"id","action":"spin|hide|show|highlight|explode|opacity","axis":"y","speed":3,"value":0.5}] — explode/opacity use value 0..1. The renderer applies them by stage time deterministically.
Materials: aluminium steel darksteel iron copper brass paint plastic rubber ceramic

PLACEMENT / CONNECTION POINTS. Do not guess touching coordinates; describe the relationship and the engine places it.
Prefer "on":"id" (rests on top) + "face":"left|right|front|back|bottom" + "at":[dx,dz] to connect parts. Use "in":"id" to share a centre. Use "sameShaft"/"meshWith" for rotating parts.
You may also write "connect":{"to":"id","face":"top","at":[dx,dz]} (engine converts it to on/face/at).
Only use "pos":[x,y,z] for the first anchor or when no neighbour exists. Every part must be connected to something or have a real pos.
repeat: {"count":n,"step":[dx,dy,dz]} or {"count":n,"radius":r,"axis":"y"} or {"grid":[nx,nz],"step":[dx,dz]}. mirror:"x"|"z".
"cut":60-170 opens a shell toward the viewer and shows the cut face.
World: x -90..90 right, y -50..70 up, z -60..60 toward the viewer. The viewer looks from +x +y +z.

TUBES {id,radius,material,flange:true,points:[...],label,sub}. Runs are straight, bends are rounded for you; move along one axis at a time.
FLOWS {"along":"tubeId","reverse":true|false,"style":"droplet",count,size,speed,colorStart,colorEnd} for liquid or vapour inside a tube,
or {"style":"arrow","spread":6-20,"points":[...],count 12-24,size 2,speed 0.2-0.5,...} for moving air.
STROKES (optional) {"points":[...],"kind":"thin|bold|dash|center","arrow":true,"smooth":true} for motion arcs, forces, centre lines.
Any point may be [x,y,z], "id", "id.top|bottom|left|right|front|back" or ["id.top",dx,dy,dz].
Cold is #38bdf8, hot is #ef4444.`;

const CRAFT_RULES = (parts: string) => `DRAWING CRAFT
1. Block in 3-5 large masses with true proportions first, then the mechanism, then supports and fasteners. Total ${parts} parts.
2. Give one clear silhouette: vary heights, leave at least 6 units of air between groups, do not line up equal boxes.
3. Everything rests on something: base plate, stand, bracket or shaft. Nothing floats.
4. Never bury the story. Open casings with "cut" or use one glassBox. No solid box around a mechanism.
5. Choose the richest type: a motor is "motor", a heatsink is "finStack". Use box only for plates, stands and ducts.
6. Use repeat for rhythm instead of listing copies.
7. Neutral metals, one accent material (copper or brass), saturated colour only for heat and flow.
8. 5-8 labels in natural Thai on the parts that matter: label up to 24 characters, sub up to 42.
9. Flows go through real openings: along a tube id, or through fan and fin ids by name.`;

const LINE_RULES = `THIS DRAWING IS PURE LINE ART (ink contours, no fills). Form is read only from outlines, so:
- open at least one shell with cut 90-160 so section hatching explains the inside
- keep parallel lines at least 3 units apart: finStack count up to 16, rotor blades up to 18, coil turns up to 8
- overlap big shapes in depth, avoid tiny parts under 3 units, use at most one glassBox
- add 1-3 strokes: a "center" line through a shaft or a "bold" arrow showing rotation or force`;

const EXAMPLE = `EXAMPLE (style only)
{"parts":[{"id":"base","type":"box","size":[120,4,52],"pos":[0,-38,0],"material":"darksteel","bolts":true},{"id":"tank","type":"tank","radius":17,"height":48,"on":"base","at":[-34,0],"cut":110,"level":0.6,"material":"steel","label":"ถังพักน้ำ","sub":"เก็บน้ำก่อนเข้าปั๊ม"},{"id":"block","type":"box","size":[34,10,24],"on":"base","at":[26,0],"material":"iron"},{"id":"motor","type":"motor","radius":10,"length":36,"on":"block","speed":5,"label":"มอเตอร์"}],"tubes":[{"id":"feed","radius":2.6,"material":"copper","flange":true,"points":[["tank.right",0,-12,0],["tank.right",14,-12,0],["tank.right",14,26,0],["motor.top",0,24,0]]}],"flows":[{"along":"feed","style":"droplet","count":14,"size":1.8,"speed":0.3,"colorStart":"#38bdf8","colorEnd":"#38bdf8"}]}`;

const stock = (saved: string) => (saved ? `\n${saved}\n` : "");

export const plannerPrompt = (level: CraftLevel, mode: DrawMode, saved = "") => `You are a chief engineer and technical illustrator planning a cutaway drawing that teaches how a system works.
Read the brief (usually Thai) and return ONLY this JSON, compact, no markdown:
{"title":"Thai title, under 70 characters",
"idea":"English, one sentence: what the viewer must understand",
"view":"English: what faces the viewer and which casing is cut open",
"masses":[{"id":"snake_case","type":"library type","dims":"approx size in units, whole scene about 150 wide","where":"on/in/beside which id","material":"..."}],
"details":["English: secondary parts that make it believable, with host id"],
"paths":[{"what":"cold_liquid|hot_liquid|vapour|cool_air|hot_air","through":["id","id"],"inTube":true}],
"stages":[{"name":"Thai, under 34 characters, no number","desc":"Thai, 1-2 sentences explaining the physics","focus":["id"]}]}
Library types: box cylinder sphere dome torus tank lathe extrude gear fan rotor impeller pump motor bearing pistonCrank valve coil bolt finStack radiator heatBlock chip pcb airfoil flame glassBox.
Rules: 5-9 masses, 3-6 details, 3-4 stages in cause-and-effect order, real proportions, correct physics. Plan for ${CRAFT[level].parts} parts in total.${mode === "line" ? " The result is pure line art: plan bold outlines and at least one cut-open shell." : ""}${saved ? `\nUse a saved object as a mass with type "object" and its KEY whenever the system contains that thing.\n\n${saved}` : ""}`;

export const drafterPrompt = (level: CraftLevel, mode: DrawMode, planned: boolean, saved = "") => `You are a master technical illustrator who draws machines as JSON. A Three.js engine renders your blueprint.
Return ONLY compact JSON (no markdown, no spaces after commas): {${planned ? "" : '"title":"Thai",'}"parts":[],"tubes":[],"flows":[],"strokes":[],"extraLabels":[{"pos":[x,y,z],"title":"Thai","sub":"Thai"}]${planned ? "" : ',"stages":[{"name":"Thai","desc":"Thai, 1-2 sentences","focus":["id"]}]'}}
${planned ? "Title and stages already exist in the plan and are merged by code: do not repeat them, but reuse every id they focus on." : "Write 3-4 stages in cause-and-effect order; focus lists the ids being explained."}

${LIBRARY}
${stock(saved)}
${CRAFT_RULES(CRAFT[level].parts)}
${mode === "line" ? `\n${LINE_RULES}\n` : ""}
${EXAMPLE}`;

export const reviewerPrompt = (mode: DrawMode, instruction: boolean, saved = "") => `You are the senior draughtsman correcting a blueprint. You receive its JSON, measured bounds and detected problems${instruction ? ", plus the client's change request, which has priority" : ""}.
Return ONLY a compact JSON patch, never the whole blueprint:
{"add":{"parts":[],"tubes":[],"flows":[],"strokes":[],"extraLabels":[]},"update":[{"id":"existing id","only":"changed fields"}],"remove":["id"]${instruction ? ',"title":"only if the subject changed","stages":"full new array only if the story changed"' : ""}}
${instruction ? "Do exactly what is asked and keep everything else." : "Fix every detected problem, then add 4-9 parts of believable secondary structure (brackets, bearings, guards, pipe supports, fasteners by repeat). Do not restyle what already works."}

${LIBRARY}
${stock(saved)}${mode === "line" ? `\n${LINE_RULES}` : ""}`;

const CHECKS = `CHECKS are facts the engine measures for you. Write one or more for every rule that geometry can prove; "rule" is the rule number.
{"rule":n,"kind":"ratio","part":"all"|"id","of":"h/w"|"d/w"|"h/d","min":a,"max":b}
{"rule":n,"kind":"relative","part":"id","of":"h"|"w"|"d","vs":"id"|"all","min":a,"max":b} (part size divided by vs size)
{"rule":n,"kind":"count","type":"library type","min":a,"max":b} or "id":"prefix" instead of type; use max 0 to forbid a type
{"rule":n,"kind":"value","part":"id","key":"blades"|"teeth"|"count"|"turns","min":a,"max":b}
{"rule":n,"kind":"above"|"below"|"inside"|"touch","part":"id","vs":"id"} | {"rule":n,"kind":"centred","part":"id","vs":"id","axis":"x"|"y"|"z"} | {"rule":n,"kind":"symmetric","axis":"x"|"z"}`;

const MODEL_MAKING = `MODEL MAKING
- One object only: standing on y=0, centred on x=0 z=0, front toward +z, about 60 units tall (or 80 long). No base plate, scenery, labels or flows unless a rule asks.
- True proportions first, then the features that make it recognisable, then small hardware.
- Characteristic curves need a real outline: lathe profile or extrude outline with 10-30 points. Do not settle for a box where the real thing is curved.
- 6-18 parts with meaningful ids. Parts touch or overlap; nothing floats.
- Rules are law: every MUST is visible in the geometry, no MUST NOT appears anywhere.`;

export const sculptPrompt = (photo: boolean) => `You are a master model maker. Build ONE object from library parts so exactly that an expert recognises it at a glance.${photo ? " The picture shows the real thing: match its silhouette, proportions and part count." : ""}
Return ONLY compact JSON: {"key":"english_snake_case_name","parts":[],"tubes":[],"strokes":[],"checks":[]}

${LIBRARY}

${MODEL_MAKING}

${CHECKS}`;

export const inspectPrompt = (picture: boolean, photo: boolean) => `You are the quality inspector and model maker of ONE object. Correct it until every rule holds.
You receive the rules, measured facts, failed checks and the current JSON${picture ? `, plus a picture: ${photo ? "the panel marked REFERENCE is the real thing, the panels marked MODEL are the current build" : "the current build from three sides"}` : ""}.
Return ONLY compact JSON: {"verdict":[{"rule":n,"ok":true|false,"why":"Thai, up to 60 characters"}],"checks":[...],"patch":{"add":{"parts":[],"tubes":[],"strokes":[]},"update":[{"id":"existing","field":"new value"}],"remove":["id"]}}
- One verdict per rule. Judge strictly: ok only when the geometry clearly shows it. A failed check means the rule fails.
- The patch repairs every failed rule. Change what is wrong, keep what is right. If an outline is wrong, replace that part with a lathe or extrude that has the correct profile.
- If every rule holds, return "patch":{}.
- Return the full list of checks: keep valid ones, correct wrong ones, add missing ones.

${LIBRARY}

${MODEL_MAKING}

${CHECKS}`;

export const rulesPrompt = (photo: boolean) => `You know exactly how real things look. Write the identity rules a model maker must follow so the named object can never be mistaken for something else.${photo ? " The picture shows the real thing." : ""}
Return ONLY JSON: {"about":"Thai, one line: what it is and where it is used","must":["4-6 rules in Thai"],"never":["3-4 rules in Thai: mistakes that people or AI often make with this object"]}
Each rule is one short sentence, up to 60 characters, about one visible fact. Prefer facts geometry can prove: counts, proportions with numbers, what sits above or inside what, silhouette. No colours, brands or invisible properties. Write each "never" rule as the forbidden thing itself, without the word ห้าม.`;
