#!/usr/bin/env python3
"""
Reusable cinematic studio audio mixer (lo-fi electric piano / soft bell + crisp transitions).
"""
import json
import sys
import numpy as np
import soundfile as sf
from scipy import signal

SR = 44100


def T(n):
    return np.arange(n) / SR


def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), 0.99)], "band")
    return signal.lfilter(b, a, x)


def lp(x, f, order=2):
    b, a = signal.butter(order, min(f / (SR / 2), 0.99), "low")
    return signal.lfilter(b, a, x)


def place(buf, x, at_s, g=1.0):
    i = int(at_s * SR)
    j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf) or j <= i:
        return
    buf[i:j] += x[: j - i] * g


def whoosh(rng, dur=0.30):
    n = int(dur * SR)
    t = T(n)
    x = bp(rng.standard_normal(n), 400, 2600)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.4
    return x * env * 0.9


def pop_click(f0=180, dur=0.14):
    n = int(dur * SR)
    t = T(n)
    f = f0 * (1 + 2.2 * np.exp(-t * 45))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 22) * 0.6


def glass_crash(rng, dur=0.38):
    n = int(dur * SR)
    t = T(n)
    x = bp(rng.standard_normal(n), 2200, 7200)
    ring = 0.35 * np.sin(2 * np.pi * 3150 * t) + 0.25 * np.sin(2 * np.pi * 4420 * t)
    return (x * 0.7 + ring * 0.4) * np.exp(-t * 11) * 0.65


def chime(dur=0.45):
    n = int(dur * SR)
    t = T(n)
    x = 0.55 * np.sin(2 * np.pi * 987.77 * t) + 0.35 * np.sin(2 * np.pi * 1479.98 * t)
    return x * np.exp(-t * 8.0) * np.minimum(1, t / 0.004) * 0.42


def epiano_note(m, dur=0.75, g=0.36):
    n = int(dur * SR)
    t = T(n)
    f = 440.0 * 2.0 ** ((m - 69) / 12.0)
    x = np.sin(2 * np.pi * f * t) + 0.20 * np.sin(4 * np.pi * f * t) * np.exp(-t * 9)
    return x * np.exp(-t * 4.0) * np.minimum(1, t / 0.004) * g


def pad_chord(notes, dur, g=0.13):
    n = int(dur * SR)
    t = T(n)
    x = np.zeros(n)
    for m in notes:
        f = 440.0 * 2.0 ** ((m - 69) / 12.0)
        x += np.sin(2 * np.pi * f * t) + 0.18 * np.sin(4 * np.pi * f * t)
    e = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.4)
    return lp(x / len(notes), 850) * e * g


def main():
    seed = int(sys.argv[1]) if len(sys.argv) > 1 else 3030
    rng = np.random.default_rng(seed)

    vo, vsr = sf.read("audio/vo.wav")
    if vo.ndim > 1:
        vo = vo.mean(1)
    if vsr != SR:
        vo = signal.resample_poly(vo, SR, vsr)

    with open("audio/lines.json", encoding="utf-8") as f:
        lines = json.load(f)

    dur = len(vo) / SR + 0.45
    N = int(dur * SR)
    VO = np.zeros(N)
    VO[: len(vo)] = vo

    music = np.zeros(N)
    beat = 60.0 / 98.0
    # Warm modern Em - C - G - D chord progression
    prog = [
        (40, (64, 67, 71)),
        (48, (60, 64, 67)),
        (43, (59, 62, 67)),
        (50, (62, 66, 69)),
    ]
    arp = [0, 1, 2, 1, 0, 2, 1, 2]
    t = 0.0
    bar = 0
    while t < dur - 0.1:
        root, chord = prog[bar % len(prog)]
        seg_d = min(beat * 4, dur - t)
        place(music, pad_chord(chord, seg_d, 0.14), t)
        for step in range(8):
            st = t + step * (beat / 2)
            if st < dur - 0.05:
                note = chord[arp[step]]
                place(music, epiano_note(note, 0.65, 0.28 if step % 2 == 0 else 0.18), st)
                if step in (0, 4):
                    place(music, epiano_note(root, 0.8, 0.32), st)
        t += beat * 4
        bar += 1
    music = lp(music, 3200)

    sfx = np.zeros(N)
    if seed == 3031:
        place(sfx, glass_crash(rng, 0.38), 0.25, 0.55)  # 15 cups crash hook!
    else:
        place(sfx, pop_click(220, 0.15), 0.15, 0.55)

    for idx, ln in enumerate(lines):
        st = ln["start"]
        if idx > 0:
            place(sfx, whoosh(rng, 0.28), max(0.0, st - 0.12), 0.45)
        if idx == len(lines) - 1:
            place(sfx, chime(0.45), st + 0.55, 0.45)

    venv = lp(np.abs(VO), 7.0)
    vtrack = np.clip(venv / 0.045, 0, 1)
    duck_music = 1.0 - 0.60 * vtrack
    duck_sfx = 1.0 - 0.25 * vtrack

    mixL = VO * 1.0 + music * 0.22 * duck_music + sfx * 0.45 * duck_sfx
    mixR = VO * 1.0 + np.roll(music, int(0.008 * SR)) * 0.22 * duck_music + sfx * 0.45 * duck_sfx
    out = np.stack([mixL, mixR], axis=1)

    fl = int(0.25 * SR)
    out[-fl:] *= np.linspace(1, 0, fl)[:, None]
    pk = np.max(np.abs(out))
    if pk > 0:
        out = out / pk * 0.89

    sf.write("audio/mix.wav", out, SR)
    print(f"Wrote audio/mix.wav ({dur:.2f}s)")


if __name__ == "__main__":
    main()
