import type { Engine } from "../engine/engine.js";

const SIDE = 448;

/** รวมรูปอ้างอิงกับภาพชิ้นงานหลายมุมเป็นภาพเดียว โมเดลจึงเทียบได้ในคำขอเดียว (นับเป็น 1 ภาพ) */
export async function composeLook(engine: Engine | null, photo: string): Promise<string> {
  const views = photo ? ([[38, 20], [90, 5]] as [number, number][]) : ([[38, 20], [0, 5], [90, 5]] as [number, number][]);
  const names = photo ? ["MODEL 3/4", "MODEL SIDE"] : ["MODEL 3/4", "MODEL FRONT", "MODEL SIDE"];
  const model = engine?.capture({ size: SIDE, angles: views, mode: "mixed" });
  if (!model) return photo;
  const canvas = document.createElement("canvas");
  canvas.width = SIDE * (views.length + (photo ? 1 : 0));
  canvas.height = SIDE;
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  let x = 0;
  if (photo) {
    const img = new Image();
    img.src = photo;
    await img.decode();
    const k = Math.min(SIDE / img.width, (SIDE - 28) / img.height);
    ctx.drawImage(img, (SIDE - img.width * k) / 2, 28 + (SIDE - 28 - img.height * k) / 2, img.width * k, img.height * k);
    x = SIDE;
  }
  ctx.drawImage(model, x, 0);
  ctx.font = "bold 17px sans-serif";
  (photo ? ["REFERENCE", ...names] : names).forEach((name, i) => {
    ctx.fillStyle = "#10141c";
    ctx.fillRect(i * SIDE, 0, SIDE, 26);
    ctx.fillStyle = "#fff";
    ctx.fillText(name, i * SIDE + 10, 19);
  });
  return canvas.toDataURL("image/jpeg", 0.85);
}
