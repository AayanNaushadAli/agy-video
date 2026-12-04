#!/usr/bin/env python3
"""
cutout.py — convert an "isolated on white" illustration into a transparent Vox-style sticker cutout.
Uses border floodfill + soft alpha ramp so white highlights INSIDE the subject stay opaque!

Usage:
  python tools/cutout.py in.png out.png [--border 14] [--tol 36] [--soft 28]
"""
import argparse
import os
import sys
from collections import deque

import numpy as np
from PIL import Image, ImageFilter


def border_floodfill_matte(img: Image.Image, tol: float, soft: float) -> Image.Image:
    arr = np.asarray(img.convert("RGB"), dtype=np.float32)
    h, w, _ = arr.shape
    dist = np.sqrt(((255.0 - arr) ** 2).sum(axis=2))
    bg_candidate = dist <= (tol + soft)

    visited = np.zeros((h, w), dtype=bool)
    q = deque()

    for x in range(w):
        if bg_candidate[0, x]:
            visited[0, x] = True
            q.append((0, x))
        if bg_candidate[h - 1, x] and not visited[h - 1, x]:
            visited[h - 1, x] = True
            q.append((h - 1, x))
    for y in range(1, h - 1):
        if bg_candidate[y, 0] and not visited[y, 0]:
            visited[y, 0] = True
            q.append((y, 0))
        if bg_candidate[y, w - 1] and not visited[y, w - 1]:
            visited[y, w - 1] = True
            q.append((y, w - 1))

    while q:
        cy, cx = q.popleft()
        for ny, nx in ((cy - 1, cx), (cy + 1, cx), (cy, cx - 1), (cy, cx + 1)):
            if 0 <= ny < h and 0 <= nx < w and not visited[ny, nx] and bg_candidate[ny, nx]:
                visited[ny, nx] = True
                q.append((ny, nx))

    alpha = np.full((h, w), 255.0, dtype=np.float32)
    # Only pixels reachable from the outside border become transparent
    ramp = np.clip((dist - tol) / max(soft, 1e-6), 0.0, 1.0) * 255.0
    alpha[visited] = ramp[visited]
    return Image.fromarray(alpha.astype("uint8"), "L")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("inp")
    ap.add_argument("out")
    ap.add_argument("--tol", type=float, default=32)
    ap.add_argument("--soft", type=float, default=26)
    ap.add_argument("--feather", type=float, default=0.8)
    ap.add_argument("--border", type=int, default=14)
    ap.add_argument("--pad", type=int, default=20)
    args = ap.parse_args()

    img = Image.open(args.inp)
    matte = border_floodfill_matte(img, args.tol, args.soft)
    matte = matte.filter(ImageFilter.MinFilter(3))
    if args.feather > 0:
        matte = matte.filter(ImageFilter.GaussianBlur(args.feather))

    out = img.convert("RGBA")
    out.putalpha(matte)

    bbox = matte.getbbox()
    if bbox is None:
        sys.exit(f"cutout.py: empty matte for {args.inp}")

    p = args.pad + args.border
    l = max(0, bbox[0] - p)
    t = max(0, bbox[1] - p)
    r = min(out.width, bbox[2] + p)
    b = min(out.height, bbox[3] + p)
    out = out.crop((l, t, r, b))

    if args.border > 0:
        a = out.getchannel("A").filter(ImageFilter.MaxFilter(args.border * 2 + 1))
        a = a.filter(ImageFilter.GaussianBlur(0.8))
        sticker = Image.new("RGBA", out.size, (255, 255, 255, 0))
        white = Image.new("RGBA", out.size, (252, 250, 245, 255))
        sticker = Image.composite(white, sticker, a)
        sticker.putalpha(a)
        sticker.alpha_composite(out)
        out = sticker

    os.makedirs(os.path.dirname(os.path.abspath(args.out)), exist_ok=True)
    out.save(args.out)
    print(f"cutout: {args.inp} -> {args.out} ({out.width}x{out.height})")


if __name__ == "__main__":
    main()
