#!/usr/bin/env python3
"""
Two-Voice Hinglish Dialogue TTS (edge-tts) + Broadcast Mastering + WordBoundary Sync.
Reads:
  - script_tts.json: list of {"speaker": "HEINZ"|"SABA", "voice": "hi-IN-MadhurNeural"|"hi-IN-SwaraNeural", "tts": "..."}
  - script.json: list of Roman Hinglish caption strings
Writes:
  - audio/vo_raw.wav, audio/vo.wav, audio.m4a, audio/lines.json, audio/vo.words.json (with speaker!)
"""
import asyncio
import json
import os
import subprocess
import sys

import edge_tts
import numpy as np
import soundfile as sf

SCRIPT_DIR = os.path.dirname(os.path.realpath(__file__))
sys.path.insert(0, SCRIPT_DIR)
from voice_hinglish import align_cap_words, synth_line  # noqa: E402


async def build_dialogue(base_rate_pct: int):
    os.makedirs("audio", exist_ok=True)
    with open("script_tts.json", encoding="utf-8") as f:
        tts_items = json.load(f)
    with open("script.json", encoding="utf-8") as f:
        cap_lines = json.load(f)
    assert len(tts_items) == len(cap_lines), "Line counts must match!"

    out, t, meta, all_words = [], 0.0, [], []
    sr = 44100

    for i, (item, cap_line) in enumerate(zip(tts_items, cap_lines)):
        voice = item.get("voice", "hi-IN-SwaraNeural")
        speaker = item.get("speaker", "SABA")
        tts_line = item["tts"]

        pct = base_rate_pct + (2 if i == 0 else -1 if i == len(tts_items) - 1 else 0)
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
                "spk": speaker,
            })

        meta.append({
            "i": i,
            "speaker": speaker,
            "voice": voice,
            "text": cap_line,
            "tts": tts_line,
            "start": round(t, 3),
            "dur": round(dur, 3),
        })
        out.append(samples)

        gap = 0.20 if cap_line.rstrip().endswith(("?", "!")) else 0.14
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
        "equalizer=f=165:t=q:w=1.2:g=2.4,"
        "equalizer=f=3500:t=q:w=1.4:g=2.3,"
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
    print(f"Mastered {master_wav} ({t:.2f}s) dialogue")
    for m in meta:
        print(f"  [{m['start']:5.2f}s] ({m['speaker']}) {m['text']}")


def main():
    rate_pct = int(sys.argv[1]) if len(sys.argv) > 1 else 10
    asyncio.run(build_dialogue(rate_pct))


if __name__ == "__main__":
    main()
