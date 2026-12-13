#!/usr/bin/env python3
"""
Hinglish edge-tts (Microsoft Indian Neural Voice) + Broadcast Mastering + Exact WordBoundary Timings.
Reads:
  - script_tts.json  (Devanagari Hindi + English terms for native Hinglish pronunciation)
  - script.json      (Roman Hinglish lines for crisp editorial captions)
Writes:
  - audio/vo_raw.wav, audio/vo.wav, audio.m4a, audio/lines.json, audio/vo.words.json
"""
import asyncio
import json
import os
import subprocess
import sys

import edge_tts
import numpy as np
import soundfile as sf


async def synth_line(tts_text: str, voice: str, rate: str, mp3_path: str):
    comm = edge_tts.Communicate(tts_text, voice, rate=rate, boundary="WordBoundary")
    wb = []
    with open(mp3_path, "wb") as f:
        async for ch in comm.stream():
            if ch["type"] == "audio":
                f.write(ch["data"])
            elif ch["type"] == "WordBoundary":
                s = ch["offset"] / 10_000_000.0
                d = ch["duration"] / 10_000_000.0
                wb.append({"t": ch["text"], "s": s, "e": s + d})
    return wb


def align_cap_words(cap_line: str, wb: list, dur: float):
    cap_words = [w for w in cap_line.split() if w not in ("—", "-", "–")]
    if not cap_words:
        return []
    if not wb:
        step = dur / len(cap_words)
        return [
            {"w": w, "s": round(i * step, 3), "e": round((i + 1) * step, 3)}
            for i, w in enumerate(cap_words)
        ]

    out = []
    n_c = len(cap_words)
    n_w = len(wb)
    for i, w in enumerate(cap_words):
        if n_c == n_w:
            s = wb[i]["s"]
            e = wb[i + 1]["s"] if i + 1 < n_w else max(wb[i]["e"], dur)
        else:
            pos = i * (n_w - 1) / max(1, n_c - 1)
            lo = int(np.floor(pos))
            hi = min(n_w - 1, lo + 1)
            frac = pos - lo
            s = wb[lo]["s"] * (1 - frac) + wb[hi]["s"] * frac
            if i + 1 < n_c:
                pos2 = (i + 1) * (n_w - 1) / max(1, n_c - 1)
                lo2 = int(np.floor(pos2))
                hi2 = min(n_w - 1, lo2 + 1)
                frac2 = pos2 - lo2
                e = wb[lo2]["s"] * (1 - frac2) + wb[hi2]["s"] * frac2
            else:
                e = dur
        s = max(0.0, min(s, dur - 0.05))
        e = max(s + 0.06, min(e, dur))
        out.append({"w": w, "s": s, "e": e})
    return out


async def build_all(voice: str, base_rate_pct: int):
    os.makedirs("audio", exist_ok=True)
    with open("script_tts.json", encoding="utf-8") as f:
        tts_lines = json.load(f)
    with open("script.json", encoding="utf-8") as f:
        cap_lines = json.load(f)
    assert len(tts_lines) == len(cap_lines), "script_tts.json and script.json line counts differ!"

    out, t, meta, all_words = [], 0.0, [], []
    sr = 44100

    for i, (tts_line, cap_line) in enumerate(zip(tts_lines, cap_lines)):
        pct = base_rate_pct + (2 if i == 0 else -2 if i == len(tts_lines) - 1 else 0)
        rate = f"{pct:+d}%"
        mp3_path = f"audio/line_{i:02d}.mp3"
        wav_path = f"audio/line_{i:02d}.wav"

        wb = await synth_line(tts_line, voice, rate, mp3_path)
        subprocess.run(
            ["ffmpeg", "-y", "-v", "error", "-i", mp3_path, "-ac", "1", "-ar", str(sr), wav_path],
            check=True,
        )
        samples, _ = sf.read(wav_path, dtype="float32")

        idx = np.where(np.abs(samples) > 0.008)[0]
        trim_start_s = 0.0
        if len(idx) > 0:
            i0 = max(0, idx[0] - int(0.015 * sr))
            i1 = min(len(samples), idx[-1] + int(0.04 * sr))
            trim_start_s = i0 / sr
            samples = samples[i0:i1]
            sf.write(wav_path, samples, sr)

        dur = len(samples) / sr
        wb_shifted = [
            {"t": x["t"], "s": max(0.0, x["s"] - trim_start_s), "e": max(0.05, x["e"] - trim_start_s)}
            for x in wb
        ]
        line_ws = align_cap_words(cap_line, wb_shifted, dur)
        for w in line_ws:
            all_words.append({
                "w": w["w"],
                "s": round(t + w["s"], 3),
                "e": round(t + w["e"], 3),
            })

        meta.append({"i": i, "text": cap_line, "tts": tts_line, "start": round(t, 3), "dur": round(dur, 3)})
        out.append(samples)

        gap = 0.18 if cap_line.rstrip().endswith(("?", "!")) else 0.12
        out.append(np.zeros(int(gap * sr), dtype=samples.dtype))
        t += dur + gap

    raw_wav = os.path.join("audio", "vo_raw.wav")
    master_wav = os.path.join("audio", "vo.wav")
    sf.write(raw_wav, np.concatenate(out), sr)
    with open(os.path.join("audio", "lines.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2, ensure_ascii=False)
    with open(os.path.join("audio", "vo.words.json"), "w", encoding="utf-8") as f:
        json.dump(all_words, f, indent=0, ensure_ascii=False)

    af = (
        "highpass=f=85,"
        "equalizer=f=170:t=q:w=1.2:g=2.2,"
        "equalizer=f=3600:t=q:w=1.4:g=2.4,"
        "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=2,"
        "alimiter=limit=0.92"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", raw_wav, "-ac", "1", "-ar", str(sr), "-af", af, master_wav],
        check=True,
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", master_wav, "-c:a", "aac", "-b:a", "192k", "audio.m4a"],
        check=True,
    )
    print(f"Mastered {master_wav} ({t:.2f}s) using {voice} (edge-tts {base_rate_pct:+d}%)")
    for m in meta:
        print(f"  [{m['start']:5.2f}s] {m['text']}")


def main():
    voice = sys.argv[1] if len(sys.argv) > 1 else "hi-IN-SwaraNeural"
    rate_pct = int(sys.argv[2]) if len(sys.argv) > 2 else 10
    asyncio.run(build_all(voice, rate_pct))


if __name__ == "__main__":
    main()
