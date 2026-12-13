#!/usr/bin/env python3
"""
Tactile paper-slide, sharpie scribble, felt thud, subtle logic-click SFX + warm curious Vox underscore
for short-5-vox-piaget.
"""
import json
import numpy as np
import soundfile as sf
from scipy import signal

SR = 44100
rng = np.random.default_rng(1920)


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


def paper_slide(dur=0.28):
    n = int(dur * SR)
    t = T(n)
    x = bp(rng.standard_normal(n), 900, 4200)
    env = np.sin(np.pi * np.clip(t / dur, 0, 1)) ** 1.3
    return x * env * 1.1


def felt_thud(f0=78, dur=0.24):
    n = int(dur * SR)
    t = T(n)
    f = f0 * (1 + 1.2 * np.exp(-t * 32))
    return (
        np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t * 14)
        + lp(rng.standard_normal(n), 600) * np.exp(-t * 40) * 0.4
    )


def scribble(dur=0.22):
    n = int(dur * SR)
    t = T(n)
    x = bp(rng.standard_normal(n), 1400, 5200)
    mod = 0.5 + 0.5 * np.sin(2 * np.pi * 28 * t)
    return x * mod * np.sin(np.pi * t / dur) * 0.75


def logic_chime(dur=0.45):
    n = int(dur * SR)
    t = T(n)
    x = 0.55 * np.sin(2 * np.pi * 880 * t) + 0.35 * np.sin(2 * np.pi * 1318.5 * t)
    return x * np.exp(-t * 8.5) * np.minimum(1, t / 0.004) * 0.45


def marimba_note(m, dur=0.65, g=0.45):
    n = int(dur * SR)
    t = T(n)
    f = 440.0 * 2.0 ** ((m - 69) / 12.0)
    x = np.sin(2 * np.pi * f * t) + 0.28 * np.sin(2 * np.pi * 4.0 * f * t) * np.exp(-t * 22)
    return x * np.exp(-t * 5.2) * np.minimum(1, t / 0.003) * g


def warm_pad(notes, dur, g=0.14):
    n = int(dur * SR)
    t = T(n)
    x = np.zeros(n)
    for m in notes:
        f = 440.0 * 2.0 ** ((m - 69) / 12.0)
        x += np.sin(2 * np.pi * f * t) + 0.25 * np.sin(4 * np.pi * f * t)
    e = np.minimum(1, t / 0.35) * np.minimum(1, (dur - t) / 0.4)
    return lp(x / len(notes), 900) * e * g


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

    # Warm curious documentary marimba + soft pad progression (Am -> F -> C -> G)
    music = np.zeros(N)
    beat = 60.0 / 106.0
    prog = [
        (45, (57, 60, 64)),  # Am
        (41, (53, 57, 60)),  # F
        (48, (60, 64, 67)),  # C
        (43, (55, 59, 62)),  # G
    ]
    arp = [0, 1, 2, 1, 0, 2, 1, 2]
    t = 0.0
    bar = 0
    while t < dur - 0.1:
        root, chord = prog[bar % len(prog)]
        seg_d = min(beat * 4, dur - t)
        place(music, warm_pad(chord, seg_d, 0.16), t)
        for step in range(8):
            st = t + step * (beat / 2)
            if st < dur - 0.05:
                note = chord[arp[step]]
                place(music, marimba_note(note, 0.55, 0.35 if step % 2 == 0 else 0.21), st)
                if step in (0, 4):
                    place(music, marimba_note(root - 12, 0.7, 0.40), st)
        t += beat * 4
        bar += 1
    music = lp(music, 3500)

    # Tactile paper-desk SFX synced to lines
    sfx = np.zeros(N)
    place(sfx, felt_thud(75, 0.25), 0.08, 0.5)
    place(sfx, scribble(0.24), 0.35, 0.45)

    for idx, ln in enumerate(lines):
        st = ln["start"]
        if idx in (2, 3, 4, 5, 6, 7, 8):
            place(sfx, paper_slide(0.28), max(0.0, st - 0.14), 0.55)
            place(sfx, felt_thud(82, 0.22), st + 0.05, 0.45)
        if idx in (1, 3, 5, 7):
            place(sfx, scribble(0.22), st + 0.40, 0.42)
        if idx == 6:  # "Around age seven, logic clicks..."
            place(sfx, logic_chime(0.45), st + 1.05, 0.55)

    venv = lp(np.abs(VO), 7.0)
    vtrack = np.clip(venv / 0.045, 0, 1)
    duck_music = 1.0 - 0.58 * vtrack
    duck_sfx = 1.0 - 0.28 * vtrack

    mixL = VO * 1.0 + music * 0.24 * duck_music + sfx * 0.50 * duck_sfx
    mixR = VO * 1.0 + np.roll(music, int(0.008 * SR)) * 0.24 * duck_music + sfx * 0.50 * duck_sfx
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
