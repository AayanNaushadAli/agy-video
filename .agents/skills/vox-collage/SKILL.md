---
name: vox-collage
description: Tactile Vox / Johnny Harris style paper-and-sticker mixed-media documentary Shorts engine (1080x1920). Warm textured cream paper board, illustrated sticker cutouts with white borders and drop shadows, masking-taped archival cards, Lora 700 serif headlines with animated yellow highlighter sweeps, hand-drawn SVG sharpie circles and arrows, continuous virtual camera pans across a giant desk with parallax depth, and editorial word-synced captions. Use when the user asks for a Vox-style collage, documentary explainer, or mixed-media paper animation.
---

# /vox-collage — Tactile Paper & Sticker Documentary Shorts

A warm, editorial, hand-crafted documentary Shorts engine inspired by Vox / Johnny Harris mixed-media explainers.

## Visual Language (Non-Negotiable Rules)
1. **Paper World (`#F2ECE1`)**: Warm cream/kraft paper backdrop with SVG paper grain, faint desk grid, and soft vignette. Never pitch black or stark digital white.
2. **Sticker Cutouts**: Generate crisp illustrations isolated on white (`image-generator`), run `python tools/cutout.py in.png out.png --border 14`, and mount with soft paper drop-shadows + natural slight tilt (`-4deg..+4deg`) + gentle breathing drift.
3. **Virtual Camera (`CollageBoard`)**: One continuous physical evidence board. The camera smoothly glides, pans, and zooms between scene anchors across beats with parallax depth.
4. **Editorial Annotation Grammar**:
   - **Serif Headlines (`Lora 700`)**: Always over cream backing strips (`#FAF6EE`) so contrast never fails over maps/photos.
   - **Yellow Highlighter Sweeps (`#FFE14D`)**: Wipe left-to-right behind key phrases.
   - **Hand-Drawn Sharpie SVG**: Red circles & dashed arrows animate via `stroke-dashoffset`.
   - **Masking Tape & Label Chips**: Semi-transparent kraft tape strips and crisp mono chips (`$380M`, `50,000/SEC`).
5. **Word-Synced Editorial Captions**: Driven by Parakeet `audio/vo.words.json`, rendered on a high-contrast dark-ink editorial tape strip with yellow marker highlight on the active spoken word.

## Pipeline
1. Generate 3–5 custom illustrations via `image-generator` into `assets/raw/`, then run `python tools/cutout.py` into `assets/cutouts/`.
2. Write `script.json`, generate voice & timings (`tools/voice_master.py` + `.agents/kit/words.py`), and mix tactile paper-slide/scribble/thud SFX + warm acoustic/lo-fi underscore (`audio_mix.py`).
3. Author `src/board.js` defining camera keyframes (`CAM`), parallax layers, sticker cutouts, highlighter sweeps, and sharpie SVG overlays.
4. QA stills at every arrival (`node render.mjs stills ...`), inspect every PNG, then render `1080×1920` MP4.
