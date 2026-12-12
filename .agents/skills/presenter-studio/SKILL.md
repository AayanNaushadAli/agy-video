---
name: presenter-studio
description: Midnight Indigo & Coral/Mint standing animated presenter Shorts engine (1080x1920). Features a lip-synced, blinking, gesturing foreground SVG presenter ("Saba / Storyteller") standing in front of an animated dark studio background board with camera pans, architectural blueprint grid, Lora/Inter-Tight typography, and word-synced editorial captions. Use when the user wants a presenter-led explainer or story with an on-screen narrator.
---

# /presenter-studio — Animated Presenter + Studio Storyboard Shorts

A modern dark-studio (`#0B132B` -> `#14213D`) `1080×1920` animated explainer engine with a standing foreground SVG presenter explaining visual story scenes behind her.

## Visual Language
1. **Midnight Studio Backdrop (`#0B132B`)**: Deep indigo gradient with subtle cyan/coral radial studio glow and a `64px` blueprint grid (`#studio-grid`).
2. **Foreground Animated Presenter (`presenter.js`)**: `renderPresenter(container, t, isSpeaking)` drives natural breathing sway, periodic eye blinks, audio-synced mouth animation (`isSpeaking`), and pointing gestures toward the background board.
3. **Panoramic Storyboard (`#board`)**: `5200×2200` virtual canvas with `camera-frame` pans synced to `audio/lines.json`.
4. **Typography**: `Lora 700` (Editorial), `Inter Tight 800` (Display), `Inter 600` (Body), and `JetBrains Mono 500` (Mono badges), served from `.agents/kit/fonts/`.

## Pipeline
1. Copy `engine/` (`index.html`, `main.js`, `presenter.js`, `render.mjs`) into your episode folder.
2. Generate Hinglish TTS (`scripts/voice_hinglish.py`) + mix (`scripts/audio_mix.py`).
3. Author `src/board.js` driven by `audio/lines.json` and `audio/vo.words.json`.
4. Render QA stills (`node render.mjs stills ...`) and inspect before full `1080×1920` 30 fps TV-range `yuv420p` render.
