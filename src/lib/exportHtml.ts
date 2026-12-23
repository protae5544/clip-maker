import type { ViewState } from "../engine/engine.js";
import blueprintSrc from "../engine/blueprint.js?raw";
import engineSrc from "../engine/engine.js?raw";
import labelsSrc from "../engine/labels.js?raw";
import lineworkSrc from "../engine/linework.js?raw";
import partsSrc from "../engine/parts.js?raw";
import shapesSrc from "../engine/shapes.js?raw";
import type { RawBlueprint } from "./demos";

const inline = (src: string) =>
  src
    .replace(/^import\s[\s\S]*?from\s+'[^']+';\r?\n/gm, "")
    .replace(/^export\s+(?=(?:const|let|function|class|async)\b)/gm, "")
    .trim();

const CLOSE = "</" + "script>";
const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const data = (v: unknown) => JSON.stringify(v, null, 1).replace(/</g, "\\u003c");

/** ไฟล์เดียวเปิดได้เลย ใช้เอนจินชุดเดียวกับในสตูดิโอ ภาพที่ได้จึงตรงกัน */
export function compileStandaloneHtml(spec: RawBlueprint, view: ViewState): string {
  const title = esc(String(spec.title || "แบบจำลองวิศวกรรม 3D"));
  const { mode, paper, weight, hatch, spot, xray, labels, parallel, speed, author } = view;
  return `<!doctype html>
<html lang="th">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${title}</title>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IBM+Plex+Sans+Thai:wght@400;600&display=swap" media="print" onload="this.media='all'" />
<style>
  *{box-sizing:border-box}
  body{margin:0;height:100dvh;display:grid;grid-template-rows:minmax(0,1fr) auto;background:#0b0e14;color:#eef2f7;font-family:"IBM Plex Sans Thai","Noto Sans Thai",system-ui,sans-serif}
  #view{position:relative;min-height:0}
  footer{padding:12px 16px 14px;border-top:1px solid #2a3343;background:#12161f}
  .row{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
  .row>div{display:flex;gap:6px;overflow-x:auto}
  .end{margin-left:auto}
  button{font:inherit;font-size:14px;min-height:38px;padding:6px 12px;border:1px solid #3d4a60;border-radius:6px;background:transparent;color:#c6d0de;cursor:pointer;white-space:nowrap}
  button:hover{border-color:#7c8ca5;color:#fff}
  button[aria-pressed=true]{background:#e8edf4;border-color:#e8edf4;color:#10141c}
  button:focus-visible{outline:2px solid #5cc4f2;outline-offset:2px}
  #caption{margin:10px 0 0;max-width:75ch;font-size:15px;line-height:1.6;color:#c6d0de;min-height:1.6em;text-wrap:pretty}
</style>
<script type="importmap">
{"imports":{"three":"https://unpkg.com/three@0.160.0/build/three.module.js","three/addons/":"https://unpkg.com/three@0.160.0/examples/jsm/"}}
${CLOSE}
</head>
<body>
<main id="view"></main>
<footer>
  <div class="row"><div id="steps"></div><div id="modes" class="end"></div></div>
  <p id="caption"></p>
</footer>
<script type="module">
import * as THREE from 'three';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { SVGLoader } from 'three/addons/loaders/SVGLoader.js';
import { toCreasedNormals } from 'three/addons/utils/BufferGeometryUtils.js';

// ===== ข้อมูลแบบ แก้ตัวเลขตรงนี้แล้วรีเฟรชได้เลย =====
const SPEC = ${data(spec)};
const VIEW = ${data({ mode, paper, weight, hatch, spot, xray, labels, parallel, speed, author })};

// ===== เอนจินวาดแบบ =====
${[shapesSrc, partsSrc, blueprintSrc, lineworkSrc, labelsSrc, engineSrc].map(inline).join("\n\n")}

// ===== หน้าเว็บ =====
const engine = createEngine(document.getElementById('view'), VIEW);
const info = engine.load(SPEC, { author: VIEW.author });
const steps = document.getElementById('steps'), modes = document.getElementById('modes'), caption = document.getElementById('caption');
const button = (parent, text, press) => {
  const b = document.createElement('button');
  b.type = 'button';
  b.textContent = text;
  b.onclick = () => press(b);
  parent.appendChild(b);
  return b;
};
const only = (parent, b) => [...parent.children].forEach((q) => q.setAttribute('aria-pressed', String(q === b)));
const show = (i, b) => {
  engine.setStage(i);
  only(steps, b);
  caption.textContent = i < 0 ? info.title : info.stages[i].desc;
};
show(-1, button(steps, 'ภาพรวม', (b) => show(-1, b)));
info.stages.forEach((s, i) => button(steps, (i + 1) + '. ' + s.name.replace(/^\\d+[.)]\\s*/, ''), (b) => show(i, b)));
only(steps, steps.firstChild);
[['solid', 'เนื้อวัสดุ'], ['mixed', 'เนื้อ + เส้น'], ['line', 'ลายเส้นล้วน']].forEach(([id, text]) => {
  const b = button(modes, text, () => { engine.set({ mode: id }); only(modes, b); });
  b.setAttribute('aria-pressed', String(id === VIEW.mode));
});
let playing = true;
button(modes, 'หยุด', (b) => { playing = !playing; engine.set({ playing }); b.textContent = playing ? 'หยุด' : 'เล่นต่อ'; });
${CLOSE}
</body>
</html>
`;
}
