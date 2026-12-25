/**
 * Edge TTS (Microsoft Read Aloud) — ไคลเอนต์ที่ใช้ได้ทั้งเบราว์เซอร์และ Node
 * WebSocket ไม่ติด CORS จึงเรียกจาก static hosting ได้โดยไม่ต้องมี server
 * โปรโตคอลเดียวกับ scripts/tts.py เพื่อให้เสียงตรงกับตัวอย่าง
 */

const TRUSTED_CLIENT_TOKEN = "6A5AA1D4EAFF4E9FB37E23D68491D6F4";
const WSS_URL = "wss://speech.platform.bing.com/consumer/speech/synthesize/readaloud/edge/v1";
export const OUTPUT_FORMAT = "audio-24khz-48kbitrate-mono-mp3";
export const AUDIO_DELIM = "Path:audio\r\n";
export const JSON_XML_DELIM = "\r\n\r\n";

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
  const message = new TextEncoder().encode("Copyright (C) Microsoft Corporation. All rights reserved." + `${rounded * 10000000}${token}`);
  const digest = new Uint8Array(await crypto.subtle.digest("SHA-256", message));
  return `${upperHex(cs64(message, digest))}-${upperHex(digest)}`;
}

const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&apos;");

const voiceLocale = (voice: string) => {
  const m = /^([a-z]{2,3}-[A-Za-z]{2,})-/.exec(voice);
  return m ? m[1] : "en-US";
};

export async function edgeWsUrl() {
  const gec = await secMsGec(TRUSTED_CLIENT_TOKEN);
  return `${WSS_URL}?TrustedClientToken=${TRUSTED_CLIENT_TOKEN}&Sec-MS-GEC=${gec}&Sec-MS-GEC-Version=2-143.0.3650.96&ConnectionId=${crypto.randomUUID()}`;
}

export const SPEECH_CONFIG = JSON.stringify({
  context: {
    synthesis: {
      audio: {
        metadataoptions: { sentenceBoundaryEnabled: "false", wordBoundaryEnabled: "false" },
        outputFormat: OUTPUT_FORMAT,
      },
    },
  },
});

export function ssmlFor(text: string, voice: string, ratePct: number) {
  const rate = ratePct === 0 ? "default" : `${ratePct > 0 ? "+" : ""}${ratePct}%`;
  return (
    `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xmlns:mstts="https://www.w3.org/2001/mstts" xml:lang="${voiceLocale(voice)}">` +
    `<voice name="${voice}"><prosody pitch="default" rate="${rate}" volume="default">${esc(text)}</prosody></voice></speak>`
  );
}

/**
 * สังเคราะห์ข้อความเป็น MP3 คืน Uint8Array
 * ใช้ WebSocket มาตรฐาน (เบราว์เซอร์/Node 22+) ไม่ต้องมี server คั่น
 */
export async function synthesize(text: string, voice: string, ratePct = 0, timeoutMs = 25000): Promise<Uint8Array> {
  const url = await edgeWsUrl();
  const requestId = Array.from(crypto.getRandomValues(new Uint8Array(16)), (b) => b.toString(16).padStart(2, "0")).join("");
  const chunks: Uint8Array[] = [];
  let total = 0;

  return new Promise<Uint8Array>((resolve, reject) => {
    const ws = new WebSocket(url);
    ws.binaryType = "arraybuffer";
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
      else {
        const out = new Uint8Array(total);
        let off = 0;
        for (const c of chunks) {
          out.set(c, off);
          off += c.length;
        }
        resolve(out);
      }
    };
    const timer = setTimeout(() => done(new Error("Edge TTS ใช้เวลานานเกินไป")), timeoutMs);

    ws.onopen = () => {
      ws.send(`Content-Type:application/json; charset=utf-8\r\nPath:speech.config${JSON_XML_DELIM}` + SPEECH_CONFIG);
      ws.send(`X-RequestId:${requestId}\r\nContent-Type:application/ssml+xml\r\nPath:ssml${JSON_XML_DELIM}` + ssmlFor(text, voice, ratePct));
    };
    ws.onmessage = (ev) => {
      const buf = typeof ev.data === "string" ? new TextEncoder().encode(ev.data) : new Uint8Array(ev.data as ArrayBuffer);
      const head = new TextDecoder().decode(buf.subarray(0, 64));
      if (head.includes(AUDIO_DELIM)) {
        const at = indexOfBytes(buf, new TextEncoder().encode(AUDIO_DELIM));
        if (at >= 0) {
          const data = buf.subarray(at + AUDIO_DELIM.length);
          chunks.push(data);
          total += data.length;
        }
        return;
      }
      const msg = new TextDecoder().decode(buf);
      if (msg.includes("Path:turn.end")) done();
    };
    ws.onerror = () => done(new Error("เชื่อมต่อ Edge TTS ไม่ได้"));
    ws.onclose = () => {
      if (!settled) done(total ? undefined : new Error("Edge TTS ปิดการเชื่อมต่อก่อนส่งเสียงกลับ"));
    };
  });
}

function indexOfBytes(hay: Uint8Array, needle: Uint8Array) {
  outer: for (let i = 0; i + needle.length <= hay.length; i++) {
    for (let j = 0; j < needle.length; j++) if (hay[i + j] !== needle[j]) continue outer;
    return i;
  }
  return -1;
}
