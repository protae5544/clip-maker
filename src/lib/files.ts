export function saveBlob(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 4000);
}

export function fileName(title: unknown, ext: string) {
  const clean = String(title || "blueprint").replace(/[\\/:*?"<>|\n]+/g, " ").replace(/\s+/g, " ").trim();
  // ตัดที่ขอบคำ ชื่อไฟล์ภาษาไทยจะได้ไม่ขาดกลางคำ
  const Segmenter = (Intl as unknown as { Segmenter?: new (l: string, o: object) => { segment(s: string): Iterable<{ segment: string }> } }).Segmenter;
  let base = "";
  for (const { segment } of Segmenter ? new Segmenter("th", { granularity: "word" }).segment(clean) : clean.split(/(?= )/).map((w) => ({ segment: w }))) {
    if ((base + segment).length > 48) break;
    base += segment;
  }
  base = base.trim();
  return `${base || "blueprint"}.${ext}`;
}

/** ย่อรูปอ้างอิงก่อนเก็บ ให้พอดีทั้งพื้นที่เบราว์เซอร์และโควตาภาพของโมเดล */
export async function readPhoto(file: File, limit = 640): Promise<string> {
  const image = await createImageBitmap(file);
  const k = Math.min(1, limit / Math.max(image.width, image.height));
  const canvas = document.createElement("canvas");
  canvas.width = Math.max(1, Math.round(image.width * k));
  canvas.height = Math.max(1, Math.round(image.height * k));
  const ctx = canvas.getContext("2d")!;
  ctx.fillStyle = "#fff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
  image.close();
  return canvas.toDataURL("image/jpeg", 0.82);
}
