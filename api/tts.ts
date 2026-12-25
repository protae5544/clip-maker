/**
 * GET /api/tts?text=...&voice=th-TH-NiwatNeural&rate=%2B10%
 * สร้างเสียงพากย์ไทยด้วย Microsoft Edge Read Aloud (ฟรี) แล้วคืน audio/mpeg
 * ใช้ protocol เดียวกับสคริปต์ scripts/tts.py เพื่อให้เสียงตรงกับตัวอย่าง
 * หมายเหตุ: host แบบ static (เช่น Anybuild/Wasmer) ไม่รันไฟล์นี้ —
 * renderer จะ fallback ไปสังเคราะห์จากเบราว์เซอร์โดยตรงหรือใช้ speechSynthesis แทน
 */
import { randomBytes } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import { WebSocket } from "ws";
import { AUDIO_DELIM, JSON_XML_DELIM, SPEECH_CONFIG, edgeWsUrl, ssmlFor } from "../src/lib/edgeTts";

export const config = { runtime: "nodejs", maxDuration: 30 };

const AUDIO_DELIM_BUF = Buffer.from(AUDIO_DELIM, "utf8");

/** สังเคราะห์ข้อความเป็น MP3 คืน Buffer (ฝั่ง server ส่ง header ปลอมเป็น Edge เพื่อให้ endpoint ยอมรับ) */
export async function synthesize(text: string, voice: string, ratePct = 0): Promise<Buffer> {
  const url = await edgeWsUrl();
  const requestId = randomBytes(16).toString("hex");
  const chunks: Buffer[] = [];

  return new Promise<Buffer>((resolve, reject) => {
    const ws = new WebSocket(url, {
      headers: {
        "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36 Edg/143.0.0.0",
        Origin: "chrome-extension://jdiccldimpdaibmpdkjnbmckianbfold",
      },
    });
    let settled = false;
    const done = (err?: Error) => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      try {
        ws.close();
      } catch {
        // ปิดไปแล้ว
      }
      if (err) reject(err);
      else resolve(Buffer.concat(chunks));
    };
    const timer = setTimeout(() => done(new Error("Edge TTS ใช้เวลานานเกินไป")), 25000);

    ws.on("open", () => {
      ws.send(`Content-Type:application/json; charset=utf-8\r\nPath:speech.config${JSON_XML_DELIM}` + SPEECH_CONFIG);
      ws.send(`X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml${JSON_XML_DELIM}` + ssmlFor(text, voice, ratePct));
    });

    ws.on("message", (data: Buffer | ArrayBuffer) => {
      const buf = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
      const at = buf.indexOf(AUDIO_DELIM_BUF);
      if (at >= 0) {
        chunks.push(buf.subarray(at + AUDIO_DELIM_BUF.length));
        return;
      }
      const msg = buf.toString("utf8");
      if (msg.includes("Path:turn.end")) done();
    });

    ws.on("error", (err) => done(err instanceof Error ? err : new Error(String(err))));
    ws.on("unexpected-response", (_req, res) => done(new Error(`Edge TTS ตอบ ${res.statusCode}`)));
    ws.on("close", () => {
      if (!settled) done(chunks.length ? undefined : new Error("Edge TTS ปิดการเชื่อมต่อก่อนส่งเสียงกลับ"));
    });
  });
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  const url = new URL(req.url ?? "/", "http://localhost");
  const text = (url.searchParams.get("text") ?? "").trim().slice(0, 600);
  const voice = (url.searchParams.get("voice") ?? "th-TH-NiwatNeural").replace(/[^a-zA-Z0-9-]/g, "");
  const rate = Math.max(-50, Math.min(100, Number(url.searchParams.get("rate") ?? "0") || 0));

  res.setHeader("Access-Control-Allow-Origin", "*");
  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }
  if (!text) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "ต้องส่ง text" }));
    return;
  }
  try {
    const audio = await synthesize(text, voice, rate);
    if (!audio.length) throw new Error("ไม่ได้รับข้อมูลเสียงกลับมา");
    res.writeHead(200, {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=86400",
      "Content-Length": audio.length,
    });
    res.end(audio);
  } catch (err) {
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : "สร้างเสียงไม่สำเร็จ" }));
  }
}
