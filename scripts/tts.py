#!/usr/bin/env python3
"""สร้างเสียงพากย์ไทยด้วย Edge TTS (ไมโครซอฟต์ ใช้ฟรี) ให้ทุกช็อตของ clip.json

- เสียงแต่ละช็อตถูกปรับความเร็วให้จบพอดีกับเวลาช็อต
- ปรับ segments ของบทพากย์ให้ตรงกับเสียงจริง (ใช้ตอนแสดงคำบรรยาย)
- สร้าง manifest.json ให้ตัวเล่นโหลดเสียง และไฟล์ SRT สำหรับอัปโหลด

ใช้:
  python3 scripts/tts.py examples/motorcycle-brake
  python3 scripts/tts.py                 # ทุกตัวอย่าง
  TTS_VOICE=th-TH-PremwadeeNeural python3 scripts/tts.py examples/gear-shift
"""
from __future__ import annotations

import asyncio
import json
import math
import os
import shutil
import subprocess
import sys
import venv
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
VENV = ROOT / ".venv-tts"
DEFAULT_VOICE = os.environ.get("TTS_VOICE", "th-TH-NiwatNeural")
SAMPLE_RATE = 48000


def ensure_edge_tts() -> None:
    """สร้าง venv ของโปรเจกต์แล้วติดตั้ง edge-tts ถ้ายังไม่มี (สลับไปรันใน venv เอง)"""
    py = VENV / "bin" / "python"
    if not py.exists():
        print("กำลังเตรียม venv สำหรับ Edge TTS ครั้งแรก…")
        venv.create(VENV, with_pip=True)
        subprocess.run([str(py), "-m", "pip", "install", "--quiet", "--upgrade", "pip"], check=True)
        subprocess.run([str(py), "-m", "pip", "install", "--quiet", "edge-tts"], check=True)
    try:
        import edge_tts  # noqa: F401
    except ModuleNotFoundError:
        os.execv(str(py), [str(py), __file__, *sys.argv[1:]])


def generate(text: str, voice: str, rate_pct: int, out: Path) -> None:
    import edge_tts

    async def run() -> None:
        com = edge_tts.Communicate(text, voice, rate=f"{rate_pct:+d}%")
        await com.save(str(out))

    asyncio.run(run())


def duration_of(path: Path) -> float:
    res = subprocess.run(
        ["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(path)],
        capture_output=True, text=True, check=True,
    )
    return float(res.stdout.strip())


def fit_voice(text: str, voice: str, window: float, out: Path) -> tuple[float, int]:
    """สร้างเสียงแล้วปรับความเร็วจนจบไม่เกินเวลาช็อต (คืน วินาที, เปอร์เซ็นต์ rate)"""
    rate = 0
    dur = 0.0
    for _ in range(4):
        generate(text, voice, rate, out)
        dur = duration_of(out)
        if abs(dur - window) <= max(0.35, window * 0.12):
            break
        if dur > window:
            need = math.ceil((dur / window - 1) * 100 * 1.2) + 4
            rate = min(70, max(rate + 5, need))
        else:
            # เสียงสั้นกว่าช็อตมาก: ช้าลงให้เนิบพอดี ไม่ต้องเต็มช็อตก็ได้
            if dur < window * 0.72 and rate > -35:
                rate = max(-35, rate - max(8, math.ceil((1 - dur / window) * 45)))
            else:
                break
    return dur, rate


def scale_segments(segs: list[dict], shot_start: float, factor: float) -> list[dict]:
    """ย่อ/ขยายเวลาช่วงคำบรรยายตามสัดส่วนเสียงจริง"""
    out = []
    for s in segs:
        start = shot_start + (float(s.get("startTime", shot_start)) - shot_start) * factor
        end = shot_start + (float(s.get("endTime", shot_start)) - shot_start) * factor
        if end > start:
            out.append({**s, "startTime": round(start, 3), "endTime": round(end, 3)})
    return out


def srt_time(t: float) -> str:
    ms = int(round(t * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def process_clip(clip_path: Path, voice: str) -> int:
    data = json.loads(clip_path.read_text(encoding="utf-8"))
    clip_id = data.get("id") or clip_path.parent.name
    out_dir = ROOT / "public" / "voice" / clip_id
    out_dir.mkdir(parents=True, exist_ok=True)

    shots = [s for sc in data.get("scenes", []) for s in sc.get("shots", [])]
    manifest: dict = {"clip": clip_id, "voice": voice, "shots": {}}
    made = 0

    for shot in shots:
        text = ((shot.get("narration") or {}).get("text") or "").strip()
        if not text:
            continue
        window = float(shot["endTime"]) - float(shot["startTime"])
        target = out_dir / f"{shot['id']}.mp3"
        dur, rate = fit_voice(text, voice, window, target)
        dur = min(dur, window)
        if shot.get("narration") is None:
            shot["narration"] = {}
        segs = (shot["narration"].get("segments")) or [{"text": text, "startTime": shot["startTime"], "endTime": shot["endTime"]}]
        factor = dur / window if window > 0 else 1
        shot["narration"]["segments"] = scale_segments(segs, float(shot["startTime"]), factor)
        manifest["shots"][shot["id"]] = {
            "file": f"voice/{clip_id}/{shot['id']}.mp3",
            "duration": round(dur, 3),
            "start": shot["startTime"],
            "end": shot["endTime"],
        }
        made += 1
        print(f"  {shot['id']}: {dur:.1f}/{window:.1f} วิ (rate {rate:+d}%)")

    (out_dir / "manifest.json").write_text(json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")

    # SRT ระดับคลิปจาก segments ที่ปรับแล้ว
    idx = 1
    lines = []
    for shot in shots:
        for seg in (shot.get("narration") or {}).get("segments", []):
            if not str(seg.get("text", "")).strip():
                continue
            lines.append(f"{idx}\n{srt_time(seg['startTime'])} --> {srt_time(seg['endTime'])}\n{seg['text']}\n")
            idx += 1
    (out_dir / f"{clip_id}.srt").write_text("\n".join(lines), encoding="utf-8")

    # เขียน clip.json กลับ (จังหวะคำบรรยายตรงเสียงจริง) และ-sync ไป public ถ้ามี
    clip_path.write_text(json.dumps(data, ensure_ascii=False, indent=2), encoding="utf-8")
    rel = clip_path.relative_to(ROOT)
    if rel.parts[0] == "examples":
        pub = ROOT / "public" / rel
        if pub.parent.exists():
            pub.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy(clip_path, pub)
            pub_manifest = ROOT / "public" / "voice" / clip_id
            # manifest/SRT อยู่ใน public อยู่แล้ว
    return made


def main(argv: list[str]) -> int:
    ensure_edge_tts()
    voice = DEFAULT_VOICE
    args = [a for a in argv if not a.startswith("--")]
    for a in argv:
        if a.startswith("--voice="):
            voice = a.split("=", 1)[1]

    paths: list[Path] = []
    for a in args or [str(p) for p in sorted((ROOT / "examples").glob("*/clip.json"))]:
        p = Path(a)
        if p.is_dir():
            p = p / "clip.json"
        paths.append(p if p.is_absolute() else ROOT / p)

    total = 0
    for p in paths:
        if not p.exists():
            print(f"ข้าม {p} (ไม่พบไฟล์)")
            continue
        print(f"{p.parent.name} · เสียง {voice}")
        total += process_clip(p, voice)
    print(f"เสร็จแล้ว {total} ช่วงพากย์ → public/voice/")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
