/**
 * GET /api/tts?text=...&voice=th-TH-NiwatNeural&rate=%2B10%
 * สร้างเสียงพากย์ไทยด้วย Microsoft Edge Read Aloud (ฟรี) แล้วคืน audio/mpeg
 * ใช้ protocol เดียวกับสคริปต์ scripts/tts.py เพื่อให้เสียงตรงกับตัวอย่าง
 * หมายเหตุ: host แบบ static (เช่น Anybuild/Wasmer) ไม่รันไฟล์นี้ —
 * renderer จะ fallback ไปสังเคราะห์จากเบราว์เซอร์โดยตรงหรือใช้ speechSynthesis แทน
 *
 * ไฟล์นี้ตั้งใจให้เป็น self-contained (ไม่ import จาก src/) เพราะ Vercel bundle
 * api function แยกจากโปรเจกต์หลัก —โค้ดส่วนที่แชร์กับเบราว์เซอร์อยู่ที่ src/lib/edgeTts.ts
 */
import { createHash, randomBytes, randomUUID } from "node:crypto";
import type { IncomingMessage, ServerResponse } from "node:http";
import WebSocket from "ws";

export const config = { runtime: "nodejs", maxDuration: 30 };

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const WSS_URL = "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1";
const OUTPUT_FORMAT = "audio-24khz-48kbitrate-mono-mp3";
const AUDIO_DELIM = Buffer.from("Path:audio\r\n", "utf8");
const JSON_XML_DELIM = "\r\n\r\n";

const SWAP_FIRST = { swappedWord: 0xef0569fb, swappedSum: 0x76f50f34, swappedProduct: 0xc3efea97 };
const SWAP_SECOND = { swappedWord: 0xc31713db, swappedSum: 0x1881ce3c, swappedProduct: 0x35bd1ec9 };
const MIX_FIRST = [0xcf98b111, 0x87085b9f, 0x12ceb96d, 0x257e1d83];
const MIX_SECOND = [0xa27416f5, 0xd38396ff, 0x7c932b89, 0xbfa49f69];

const swapHalves = (v: number) => (((v << 16) | (v >>> 16)) >>> 0);
const imul = Math.imul;

function swapTerm(word: number, key: number, m: { swappedWord: number; swappedSum: number; swappedProduct: number }) {
  const sum = (imul(word, key) + imul(swapHalves(word), m.swappedWord)) >>> 0;
  const product = imul(swapHalves(sum), m.swappedSum) >>> 0;
  return (imul(swapHalves(product), m.swappedProduct) + product) >>> 0;
}

function swapAndMultiply(value: number, multipliers: number[]) {
  for (const m of multipliers) value = imul(swapHalves(value >>> 0), m) >>> 0;
  return value >>> 0;
}

function cs64(message: Uint8Array, digest: Uint8Array) {
  const dv = new DataView(digest.buffer, digest.byteOffset, digest.byteLength);
  const k1 = (dv.getUint32(0, true) | 1) >>> 0;
  const k2 = (dv.getUint32(4, true) | 1) >>> 0;
  const padded = new Uint8Array(Math.ceil(message.length / 8) * 8);
  padded.set(message);
  const words = new DataView(padded.buffer);
  let swapSum = 0, lastSwap = 0, mix = 0, mixSum = 0;
  for (let o = 0; o < padded.length; o += 8) {
    const w1 = words.getUint32(o, true), w2 = words.getUint32(o + 4, true);
    const s1 = swapTerm(w1, k1, SWAP_FIRST);
    lastSwap = swapTerm(w2, k2, SWAP_SECOND);
    swapSum = (swapSum + s1 + lastSwap) >>> 0;
    mix = swapAndMultiply((imul(mix + w1, k1)) >>> 0, MIX_FIRST);
    mixSum = (mixSum + mix) >>> 0;
    mix = swapAndMultiply((imul(mix + w2, k2)) >>> 0, MIX_SECOND);
    mixSum = (mixSum + mix) >>> 0;
  }
  const out = new Uint8Array(8);
  const odv = new DataView(out.buffer);
  odv.setUint32(0, lastSwap ^ mix, true);
  odv.setUint32(4, swapSum ^ mixSum, true);
  return out;
}

const upperHex = (b: Uint8Array) => Array.from(b, (x) => x.toString(16).padStart(2, "0")).join("").toUpperCase();

async function secMsGec(token: string) {
  const ticks = Math.floor(Date.now() / 1000) + 11644473600;
  const rounded = ticks - (ticks % 300);
  const input = `${rounded * 10000000}${token}`;
  const message = new TextEncoder().encode("Copyright (C) Microsoft Corporation. All rights reserved." + input);
  const digest = new Uint8Array(createHash("sha256").update(message).digest());
  return `${upperHex(cs64(message, digest))}-${upperHex(digest)}`;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const voiceLocale = (voice: string) => {
  const m = /^([a-z]{2,3}-[A-Za-z]{2,})-/.exec(voice);
  return m ? m[1] : "en-US";
};

async function edgeWsUrl() {
  const gec = await secMsGec(TRUSTED_CLIENT_TOKEN);
  return `${WSS_URL}?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${gec}&Sec-MS-GEC-Version=2-143.0.3650.96&ConnectionId=${randomUUID()}`;
}

function ssmlFor(text: string, voice: string, ratePct: number) {
  const rate = ratePct === 0 ? "default" : `${ratePct > 0 ? "+" : ""}${ratePct}%`;
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${voiceLocale(voice)}">` +
    `<voice name="${voice}"><prosody pitch="default" rate="${rate}" volume="default">${esc(text)}</prosody></voice></speak>`
  );
}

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
      ws.send(
        `Content-Type:application/json; charset=utf-8\r\nPath:speech.config${JSON_XML_DELIM}` +
          JSON.stringify({
            context: {
              synthesis: {
                audio: {
                  metadataoptions: { sentenceBoundaryEnabled: "false", wordBoundaryEnabled: "false" },
                  outputFormat: OUTPUT_FORMAT,
                },
              },
            },
          }),
      );
      ws.send(`X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml${JSON_XML_DELIM}` + ssmlFor(text, voice, ratePct));
    });

    ws.on("message", (data: Buffer | ArrayBuffer) => {
      const buf = Buffer.isBuffer(data) ? data : Buffer.from(data as ArrayBuffer);
      const at = buf.indexOf(AUDIO_DELIM);
      if (at >= 0) {
        chunks.push(buf.subarray(at + AUDIO_DELIM.length));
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

const DEFAULT_VOICE = "th-TH-NiwatNeural";
const VOICE_PATTERN = /^[a-z]{2,3}-[A-Z]{2}-[A-Za-z0-9]+Neural$/;

function isAllowedOrigin(origin: string | undefined, host: string | undefined): boolean {
  if (!origin || !host) return false;
  try {
    return new URL(origin).host === host;
  } catch {
    return false;
  }
}

export default async function handler(req: IncomingMessage, res: ServerResponse) {
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("Vary", "Origin");
  const origin = req.headers.origin;
  if (isAllowedOrigin(origin, req.headers.host)) {
    res.setHeader("Access-Control-Allow-Origin", origin!);
    res.setHeader("Access-Control-Allow-Methods", "GET, OPTIONS");
  }

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }
  if (req.method !== "GET") {
    res.setHeader("Allow", "GET, OPTIONS");
    res.writeHead(405, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "Method Not Allowed" }));
    return;
  }

  const url = new URL(req.url ?? "/", "http://localhost");
  const text = (url.searchParams.get("text") ?? "").replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "").trim().slice(0, 600);
  const rawVoice = (url.searchParams.get("voice") ?? DEFAULT_VOICE).trim();
  const voice = VOICE_PATTERN.test(rawVoice) ? rawVoice : "";
  const rate = Math.max(-50, Math.min(100, Number(url.searchParams.get("rate") ?? "0") || 0));

  if (!text) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "ต้องส่ง text" }));
    return;
  }
  if (!voice) {
    res.writeHead(400, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: "รูปแบบชื่อเสียงไม่ถูกต้อง" }));
    return;
  }
  try {
    const audio = await synthesize(text, voice, rate);
    if (!audio.length) throw new Error("ไม่ได้รับข้อมูลเสียงกลับมา");
    res.writeHead(200, {
      "Content-Type": "audio/mpeg",
      "Cache-Control": "public, max-age=86400, s-maxage=86400",
      "Content-Length": audio.length,
    });
    res.end(audio);
  } catch (err) {
    res.writeHead(502, { "Content-Type": "application/json" });
    res.end(JSON.stringify({ error: err instanceof Error ? err.message : "สร้างเสียงไม่สำเร็จ" }));
  }
}
