#!/usr/bin/env python3
"""
High-energy manga/anime SFX (electric zap, heavy sub slams, comic whips) + punchy synth beat.
"""
import json
import numpy as np
import soundfile as sf
from scipy import signal

SR = 44100
rng = np.random.default_rng(77)


def T(n):
    return np.arange(n) / SR


def bp(x, lo, hi, order=2):
    b, a = signal.butter(order, [lo / (SR / 2), min(hi / (SR / 2), 0.99)], "band")
    return signal.lfilter(b, a, x)


def lp(x, f, order=2):
    b, a = signal.butter(order, min(f / (SR / 2), 0.99), "low")
    return signal.lfilter(b, a, x)


def hp(x, f, order=2):
    b, a = signal.butter(order, max(f / (SR / 2), 0.001), "high")
    return signal.lfilter(b, a, x)


def place(buf, x, at_s, g=1.0):
    i = int(at_s * SR)
    j = min(len(buf), i + len(x))
    if i < 0 or i >= len(buf) or j <= i:
        return
    buf[i:j] += x[: j - i] * g


def whip(dur=0.20, up=True):
    n = int(dur * SR)
    t = T(n)
    x = rng.standard_normal(n)
    lo, hi = bp(x, 320, 1500), bp(x, 1800, 6800)
    k = np.linspace(0, 1, n) if up else np.linspace(1, 0, n)
    return (lo * (1 - k) + hi * k) * (np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.3) * 1.5


def anime_slam(f0=54, dur=0.55):
    n = int(dur * SR)
    t = T(n)
    f = f0 * (1 + 2.8 * np.exp(-t * 28))
    sub = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 7.5)
    crunch = hp(rng.standard_normal(n), 1400) * np.exp(-t * 32) * 0.65
    return sub + crunch


def zap(dur=0.28):
    n = int(dur * SR)
    t = T(n)
    f = 950 + 650 * np.sin(2 * np.pi * 45 * t)
    buzz = np.sign(np.sin(2 * np.pi * np.cumsum(f) / SR)) * 0.35
    crackle = bp(rng.standard_normal(n), 2200, 7500) * np.exp(-t * 10)
    return (buzz * np.exp(-t * 14) + crackle) * 0.8


def kick(dur=0.20):
    n = int(dur * SR)
    t = T(n)
    f = 52 * (1 + 2.4 * np.exp(-t * 42))
    return np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14) * 0.85


def snare(dur=0.16):
    n = int(dur * SR)
    t = T(n)
    return (bp(rng.standard_normal(n), 1000, 5500) * np.exp(-t * 22) * 0.7 +
            np.sin(2 * np.pi * 190 * t) * np.exp(-t * 28) * 0.45)


def synth_bass(m, dur=0.18, g=0.48):
    n = int(dur * SR)
    t = T(n)
    f = 440.0 * 2.0 ** ((m - 69) / 12.0)
    saw = 2 * ((f * t) % 1) - 1
    return lp(saw, 620) * np.exp(-t * 8.5) * np.minimum(1, t / 0.003) * g


def main():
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

    # Punchy 132 BPM anime action groove (E minor -> C -> D -> B7)
    music = np.zeros(N)
    beat = 60.0 / 132.0
    roots = [40, 40, 36, 38]  # E2, E2, C2, D2
    t = 0.0
    bar = 0
    while t < dur - 0.1:
        r = roots[bar % len(roots)]
        for step in range(8):
            st = t + step * (beat / 2)
            if st < dur - 0.05:
                if step in (0, 3, 4):
                    place(music, kick(), st, 0.48)
                if step in (2, 6):
                    place(music, snare(), st, 0.36)
                note = r + (12 if step % 4 == 2 else 0)
                place(music, synth_bass(note, 0.19, 0.44 if step % 2 == 0 else 0.25), st)
        t += beat * 4
        bar += 1
    music = lp(music, 4800)

    # Comic slams & electric zaps
    sfx = np.zeros(N)
    place(sfx, zap(0.32), 0.04, 0.55)
    place(sfx, anime_slam(54, 0.55), 0.12, 0.72)

    for idx, ln in enumerate(lines):
        st = ln["start"]
        if idx > 0:
            place(sfx, whip(0.20, up=(idx % 2 == 1)), max(0.0, st - 0.10), 0.6)
            place(sfx, anime_slam(58, 0.40), st + 0.02, 0.65)
        if "upward" in ln["text"].lower() or "return stroke" in ln["text"].lower() or "fifty four" in ln["text"].lower():
            place(sfx, zap(0.35), st + 0.35, 0.6)

    venv = lp(np.abs(VO), 8.0)
    vtrack = np.clip(venv / 0.045, 0, 1)
    duck_music = 1.0 - 0.62 * vtrack
    duck_sfx = 1.0 - 0.32 * vtrack

    mixL = VO * 1.0 + music * 0.22 * duck_music + sfx * 0.55 * duck_sfx
    mixR = VO * 1.0 + np.roll(music, int(0.007 * SR)) * 0.22 * duck_music + sfx * 0.55 * duck_sfx
    out = np.stack([mixL, mixR], axis=1)

    fl = int(0.22 * SR)
    out[-fl:] *= np.linspace(1, 0, fl)[:, None]
    pk = np.max(np.abs(out))
    if pk > 0:
        out = out / pk * 0.89

    sf.write("audio/mix.wav", out, SR)
    print(f"Wrote audio/mix.wav ({dur:.2f}s)")


if __name__ == "__main__":
    main()
