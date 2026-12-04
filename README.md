# agy-video — Custom Animated Shorts Skills & Reference Videos

Two signature `1080×1920` YouTube Shorts animation skills (`SKILL.md` + rendering engines) and their rendered reference videos.

## 1. Skills (`.agents/skills/`)

* **`vox-collage`** (`.agents/skills/vox-collage/`)
  Tactile Vox / Johnny Harris mixed-media paper-and-sticker documentary engine: warm textured paper board, die-cut sticker illustrations with white borders and drop shadows, masking-taped archival cards, Lora 700 serif headlines with animated yellow highlighter sweeps, hand-drawn SVG sharpie circles/arrows, continuous virtual camera pans, and word-synced editorial captions.
* **`manga-pulse`** (`.agents/skills/manga-pulse/`)
  High-contrast Japanese manga / graphic-novel kinetic explainer engine: Ben-Day halftone paper, 7px black ink panels slamming onto screen with spring overshoot, animated radial SVG speed lines, comic action badges, Ken Burns panel motion, and ink-bordered word-highlighted narration captions.

## 2. Reference Videos (`shorts/`)

* **`shorts/short-3-vox-asml/asml-vox-collage.mp4`** — *"How One Tiny Dutch Town Controls Every AI Chip on Earth (ASML)"* (`vox-collage` reference, `1080×1920`, `30 fps`, `34.9s`).
* **`shorts/short-4-manga-lightning/lightning-manga-pulse.mp4`** — *"Why Lightning Actually Strikes UP From the Ground"* (`manga-pulse` reference, `1080×1920`, `30 fps`, `35.3s`).

## 3. Helpers (`tools/` & `.agents/kit/`)

* `tools/cutout.py` — Border-floodfill white background removal + white sticker outline generator (`Pillow` + `NumPy`).
* `tools/voice_master.py` — Local Kokoro TTS + FFmpeg broadcast vocal mastering chain.
* `.agents/kit/words.py` — Local NVIDIA Parakeet word-level timestamp alignment for synced captions.
* `.agents/kit/fonts/` — Local `.woff2` fonts (`Lora`, `Inter`, `Inter Tight`, `JetBrains Mono`, `Poppins`).

## Quick Setup (to render locally)

1. Install Node dependencies & Chromium in `.agents/kit/`:
   ```bash
   cd .agents/kit && npm install && npx playwright install chromium
   ```
2. Create a symlink / Windows directory junction (`mklink /J`) from a short's `node_modules` to `.agents/kit/node_modules`.
3. Render stills or video:
   ```bash
   node render.mjs stills 0.5,5.0,12.0 stills
   node render.mjs video silent.mp4 30
   ```
