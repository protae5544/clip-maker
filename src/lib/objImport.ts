import type { ObjectShape } from "./objects";

type Json = Record<string, unknown>;

export interface ObjImportResult {
  shape: ObjectShape;
  size: [number, number, number];
  suggestedName: string;
  partCount: number;
  triangles: number;
  notes: string[];
}

interface Face {
  verts: number[]; // 0-based vertex indices (fan-triangulated later)
  norms: number[]; // per-corner normal index or -1
  group: string;
  material: string;
}

const r2 = (v: number) => Math.round(v * 100) / 100;
const slug = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .slice(0, 24) || "part";

function parseMtl(text: string): Map<string, { color?: string; opacity?: number }> {
  const out = new Map<string, { color?: string; opacity?: number }>();
  let name = "";
  for (const line of text.split(/\r?\n/)) {
    const t = line.trim();
    if (t.startsWith("newmtl ")) {
      name = t.slice(7).trim();
      out.set(name, {});
    } else if (name && t.startsWith("Kd ")) {
      const [r, g, b] = t.slice(3).trim().split(/\s+/).map(Number);
      if ([r, g, b].every(Number.isFinite)) {
        const hex = (n: number) => Math.round(Math.max(0, Math.min(1, n)) * 255).toString(16).padStart(2, "0");
        out.get(name)!.color = `#${hex(r)}${hex(g)}${hex(b)}`;
      }
    } else if (name && /^d\s/.test(t)) {
      const v = Number(t.slice(1).trim());
      if (Number.isFinite(v)) out.get(name)!.opacity = Math.max(0.05, Math.min(1, v));
    } else if (name && t.startsWith("Tr ")) {
      const v = Number(t.slice(3).trim());
      if (Number.isFinite(v)) out.get(name)!.opacity = Math.max(0.05, Math.min(1, 1 - v));
    }
  }
  return out;
}

/**
 * แปลงไฟล์ OBJ (+MTL) เป็น ObjectShape แบบ meshPart:
 * - Auto-Normalize: ย่อ/ขยายให้ด้านยาวสุด = targetSize และจัดกึ่งกลางที่จุดกำเนิด
 * - Auto-Split: แยกตามกลุ่มวัตถุ/วัสดุ และตามชิ้นที่ไม่ได้เชื่อมติดกัน (connected components)
 * - แต่ละชิ้นเก็บ pivot = จุดกึ่งกลางกล่องครอบของชิ้นนั้น ผิวเก็บแบบสัมพัทธ์กับ pivot
 *   จึงหมุนรอบตัวเองได้โดยไม่แกว่ง และระเบิดชิ้นออกจากกันได้ตามทิศจากศูนย์กลางโมเดล
 */
export function parseObj(text: string, mtlText = "", opts: { targetSize?: number; split?: boolean; fileName?: string } = {}): ObjImportResult {
  const target = opts.targetSize ?? 120;
  const verts: [number, number, number][] = [];
  const norms: [number, number, number][] = [];
  const faces: Face[] = [];
  let group = "default";
  let material = "";
  for (const rawLine of text.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const sp = line.indexOf(" ");
    if (sp < 0) continue;
    const kw = line.slice(0, sp);
    const rest = line.slice(sp + 1).trim();
    if (kw === "v") {
      const [x, y, z] = rest.split(/\s+/).map(Number);
      if ([x, y, z].every(Number.isFinite)) verts.push([x, y, z]);
    } else if (kw === "vn") {
      const [x, y, z] = rest.split(/\s+/).map(Number);
      norms.push([x, y, z].every(Number.isFinite) ? [x, y, z] : [0, 1, 0]);
    } else if (kw === "o" || kw === "g") {
      group = rest.split(/\s+/)[0] || group;
    } else if (kw === "usemtl") {
      material = rest.split(/\s+/)[0] || "";
    } else if (kw === "f") {
      const corners = rest.split(/\s+/).filter(Boolean);
      const vs: number[] = [];
      const ns: number[] = [];
      let bad = false;
      for (const c of corners) {
        const [vi, , ni] = c.split("/");
        const idx = Number(vi) - 1;
        const nidx = ni === undefined || ni === "" ? -1 : Number(ni) - 1;
        if (!Number.isInteger(idx) || idx < 0 || idx >= verts.length) {
          bad = true;
          break;
        }
        vs.push(idx);
        ns.push(Number.isInteger(nidx) && nidx >= 0 && nidx < norms.length ? nidx : -1);
      }
      if (bad || vs.length < 3) continue;
      // fan triangulation
      for (let i = 1; i < vs.length - 1; i++) {
        faces.push({ verts: [vs[0], vs[i], vs[i + 1]], norms: [ns[0], ns[i], ns[i + 1]], group, material });
      }
    }
  }
  if (!verts.length || !faces.length) throw new Error("ไฟล์ OBJ นี้ไม่มีผิวสามเหลี่ยมให้อ่าน ตรวจว่าไฟล์สมบูรณ์และเป็นรูปทรง 3D ไม่ใช่เส้น/จุด");

  // Auto-Normalize: กึ่งกลางกล่องครอบรวม + ด้านยาวสุดเป็น targetSize
  const min: [number, number, number] = [Infinity, Infinity, Infinity];
  const max: [number, number, number] = [-Infinity, -Infinity, -Infinity];
  for (const v of verts) for (let i = 0; i < 3; i++) {
    min[i] = Math.min(min[i], v[i]);
    max[i] = Math.max(max[i], v[i]);
  }
  const center = min.map((m, i) => (m + max[i]) / 2);
  const span = Math.max(...max.map((m, i) => m - min[i]), 1e-6);
  const s = target / span;
  const nrm = (v: [number, number, number]): [number, number, number] => [
    (v[0] - center[0]) * s,
    (v[1] - center[1]) * s,
    (v[2] - center[2]) * s,
  ];
  const size: [number, number, number] = [r2((max[0] - min[0]) * s), r2((max[1] - min[1]) * s), r2((max[2] - min[2]) * s)];

  const mtl = parseMtl(mtlText);
  const split = opts.split !== false;

  // จัดกลุ่มสามเหลี่ยม: แยกตาม (กลุ่มวัตถุ+วัสดุ) แล้วแยกต่อด้วยชิ้นที่เชื่อมติดกันผ่านจุดร่วม
  type Bucket = { group: string; material: string; tris: Face[] };
  const byKey = new Map<string, Face[]>();
  for (const f of faces) {
    const key = `${f.group}|${f.material}`;
    if (!byKey.has(key)) byKey.set(key, []);
    byKey.get(key)!.push(f);
  }

  const buckets: Bucket[] = [];
  for (const [key, tris] of byKey) {
    const [group, material] = key.split("|");
    if (!split || tris.length < 2) {
      buckets.push({ group, material, tris });
      continue;
    }
    // union-find บนจุดของสามเหลี่ยมในกลุ่มเดียวกัน
    const parent = new Map<number, number>();
    const find = (x: number): number => {
      let r = x;
      while (parent.get(r) !== r) r = parent.get(r)!;
      let c = x;
      while (parent.get(c) !== r) {
        const n = parent.get(c)!;
        parent.set(c, r);
        c = n;
      }
      return r;
    };
    for (const t of tris) {
      for (const v of t.verts) if (!parent.has(v)) parent.set(v, v);
      const [a, b, c] = t.verts;
      for (const [x, y] of [[a, b], [b, c]] as const) {
        const ra = find(x), rb = find(y);
        if (ra !== rb) parent.set(ra, rb);
      }
    }
    const comps = new Map<number, Face[]>();
    for (const t of tris) {
      const root = find(t.verts[0]);
      if (!comps.has(root)) comps.set(root, []);
      comps.get(root)!.push(t);
    }
    for (const c of comps.values()) buckets.push({ group, material, tris: c });
  }

  const usedIds = new Set<string>();
  const parts: Json[] = [];
  const notes: string[] = [];
  let triTotal = 0;
  buckets.forEach((b, bi) => {
    triTotal += b.tris.length;
    const usedVerts = [...new Set(b.tris.flatMap((t) => t.verts))];
    const pts = usedVerts.map((vi) => nrm(verts[vi]));
    const lo = [Infinity, Infinity, Infinity];
    const hi = [-Infinity, -Infinity, -Infinity];
    for (const p of pts) for (let i = 0; i < 3; i++) {
      lo[i] = Math.min(lo[i], p[i]);
      hi[i] = Math.max(hi[i], p[i]);
    }
    const pivot = lo.map((m, i) => r2((m + hi[i]) / 2));
    const positions: number[] = [];
    const normals: number[] = [];
    let flat = 0;
    for (const t of b.tris) {
      const tri = t.verts.map((vi) => nrm(verts[vi]));
      const a = tri[0], bb = tri[1], c = tri[2];
      const ux = bb[0] - a[0], uy = bb[1] - a[1], uz = bb[2] - a[2];
      const vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
      let nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx;
      const len = Math.hypot(nx, ny, nz) || 1;
      nx /= len; ny /= len; nz /= len;
      t.verts.forEach((_vi, ci) => {
        const p = tri[ci];
        positions.push(r2(p[0] - pivot[0]), r2(p[1] - pivot[1]), r2(p[2] - pivot[2]));
        const ni = t.norms[ci];
        const n = ni >= 0 ? norms[ni] : null;
        if (n && Math.hypot(n[0], n[1], n[2]) > 1e-6) {
          const l = Math.hypot(n[0], n[1], n[2]);
          normals.push(r2(n[0] / l), r2(n[1] / l), r2(n[2] / l));
        } else {
          normals.push(r2(nx), r2(ny), r2(nz));
          flat++;
        }
      });
    }
    void flat;
    const mat = mtl.get(b.material);
    let id = `${slug(b.group)}_${bi + 1}`;
    while (usedIds.has(id)) id += "_b";
    usedIds.add(id);
    const label = b.group && b.group !== "default" ? b.group : `ชิ้นส่วน ${bi + 1}`;
    parts.push({
      id,
      type: "meshPart",
      label,
      sub: b.material || undefined,
      material: "steel",
      ...(mat?.color ? { color: mat.color } : {}),
      ...(mat?.opacity !== undefined ? { opacity: mat.opacity } : {}),
      pos: pivot,
      pivot,
      mesh: { positions, normals },
    });
  });

  if (parts.length > 90) notes.push(`แยกได้ ${parts.length} ชิ้น เกินเพดาน 90 ชิ้นต่อแบบ ระบบจะแสดง 90 ชิ้นแรก`);
  if (triTotal > 60000) notes.push(`โมเดลหนัก ${triTotal.toLocaleString()} สามเหลี่ยม อาจช้าหนือเซฟลงคลังไม่ไหว แนะนำลดรูปก่อนนำเข้า`);

  const suggestedName = (opts.fileName || "โมเดล OBJ").replace(/\.(obj|mtl)$/i, "");
  return { shape: { parts: parts.slice(0, 90) }, size, suggestedName, partCount: parts.length, triangles: triTotal, notes };
}

/** อ่านชุดไฟล์ OBJ/MTL จาก input หรือ drag & drop แล้วแปลงเป็นรูปทรงคลัง */
export async function filesToObjShape(files: Iterable<File>): Promise<ObjImportResult> {
  const list = [...files];
  const obj = list.find((f) => /\.obj$/i.test(f.name)) ?? list[0];
  if (!obj) throw new Error("ไม่พบไฟล์ .obj ในชุดไฟล์ที่เลือก");
  const rest = list.filter((f) => f !== obj);
  const mtlFile =
    rest.find((f) => /\.mtl$/i.test(f.name) && f.name.replace(/\.mtl$/i, "") === obj.name.replace(/\.obj$/i, "")) ??
    rest.find((f) => /\.mtl$/i.test(f.name));
  const [text, mtlText] = await Promise.all([obj.text(), mtlFile ? mtlFile.text() : Promise.resolve("")]);
  return parseObj(text, mtlText, { fileName: obj.name });
}

export const isObjFile = (f: File) => /\.(obj|mtl)$/i.test(f.name);
