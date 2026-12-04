#!/usr/bin/env python3
"""
Generate a broadcast-mastered Kokoro voiceover + exact word timings for a Short.
Usage (from a short project folder containing script.json):
  python ../../tools/voice_master.py [voice] [base_speed]
Example:
  python ../../tools/voice_master.py am_michael 1.12
"""
import json
import os
import shutil
import subprocess
import sys
import tempfile

import espeakng_loader
import numpy as np
import soundfile as sf
from kokoro_onnx import EspeakConfig, Kokoro

SCRIPT_DIR = os.path.dirname(os.path.realpath(__file__))
ROOT = os.path.dirname(SCRIPT_DIR)
KIT = os.path.join(ROOT, ".agents", "kit")


def main():
    voice = sys.argv[1] if len(sys.argv) > 1 else "am_michael"
    base_speed = float(sys.argv[2]) if len(sys.argv) > 2 else 1.12

    data = espeakng_loader.get_data_path()
    if len(data) > 100:
        short = os.path.join(tempfile.gettempdir(), "kokoro-espeak-ng-data")
        if not os.path.exists(os.path.join(short, "phontab")):
            shutil.rmtree(short, ignore_errors=True)
            shutil.copytree(data, short)
        data = short
    espeak = EspeakConfig(lib_path=espeakng_loader.get_library_path(), data_path=data)

    k = Kokoro(
        os.path.join(KIT, "models", "kokoro-v1.0.onnx"),
        os.path.join(KIT, "models", "voices-v1.0.bin"),
        espeak_config=espeak,
    )

    os.makedirs("audio", exist_ok=True)
    with open("script.json", encoding="utf-8") as f:
        lines = json.load(f)

    out, t, meta = [], 0.0, []
    for i, line in enumerate(lines):
        # Dynamic pacing: punchy hook, slightly heavier twist/payoff
        spd = base_speed * (1.03 if i == 0 else 0.97 if line.startswith("But ") else 1.0)
        samples, sr = k.create(line, voice=voice, speed=spd, lang="en-us")
        thr = 0.01
        idx = np.where(np.abs(samples) > thr)[0]
        if len(idx) > 0:
            samples = samples[max(0, idx[0] - int(0.015 * sr)) : idx[-1] + int(0.04 * sr)]
        sf.write(f"audio/line_{i:02d}.wav", samples, sr)

        dur = len(samples) / sr
        meta.append({"i": i, "text": line, "start": round(t, 3), "dur": round(dur, 3)})
        out.append(samples)

        # Dramatic beat before twist ("But ..."), tight Shorts pacing elsewhere
        next_is_twist = i + 1 < len(lines) and lines[i + 1].startswith("But ")
        gap = 0.24 if next_is_twist else (0.16 if i == 0 or line.rstrip().endswith(("?", "!")) else 0.11)
        out.append(np.zeros(int(gap * sr), dtype=samples.dtype))
        t += dur + gap

    raw_wav = os.path.join("audio", "vo_raw.wav")
    master_wav = os.path.join("audio", "vo.wav")
    sf.write(raw_wav, np.concatenate(out), sr)
    with open(os.path.join("audio", "lines.json"), "w", encoding="utf-8") as f:
        json.dump(meta, f, indent=2)

    # Studio vocal texture chain: clean sub-rumble, add chest warmth + crisp clarity, broadcast compression
    af = (
        "silenceremove=start_periods=1:start_threshold=-45dB,"
        "highpass=f=85,"
        "equalizer=f=145:t=q:w=1.2:g=3.0,"
        "equalizer=f=3400:t=q:w=1.4:g=2.6,"
        "acompressor=threshold=-18dB:ratio=3:attack=8:release=80:makeup=2,"
        "alimiter=limit=0.92"
    )
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", raw_wav, "-ac", "1", "-ar", "44100", "-af", af, master_wav],
        check=True,
    )
    # Also write audio.m4a for browser live preview
    subprocess.run(
        ["ffmpeg", "-y", "-v", "error", "-i", master_wav, "-c:a", "aac", "-b:a", "192k", "audio.m4a"],
        check=True,
    )

    print(f"Mastered {master_wav} ({t:.2f}s) using {voice}")
    for m in meta:
        print(f"  [{m['start']:5.2f}s] {m['text']}")


if __name__ == "__main__":
    main()
