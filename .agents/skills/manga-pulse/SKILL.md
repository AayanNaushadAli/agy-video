---
name: manga-pulse
description: High-contrast Manga & Comic-Book Kinetic Explainer Shorts engine (1080x1920). Bold 7px black ink comic panels slamming onto halftone-textured paper with spring overshoot, animated SVG speed lines, comic starburst action badges, Ken Burns panel motion, and ink-bordered word-highlighted narration boxes. Use when the user asks for a manga-pulse video, comic-book animation, or anime-panel explainer Short.
---

# /manga-pulse — Kinetic Manga & Comic-Panel Shorts

A high-energy graphic-novel Shorts engine blending Spider-Verse / Japanese manga aesthetics with documentary facts.

## Visual Language
1. **Halftone Comic Paper (`#F5EFE2`)**: Off-white manga paper with Ben-Day halftone dot gradients and subtle paper grain.
2. **Ink-Framed Panels**: `7px solid #111114` borders, `12px 12px 0 #111114` hard ink shadows, staggered spring-slam entrances, tilted panel compositions (`-2deg..+2deg`), and Ken Burns slow zoom inside every panel.
3. **Speed Lines & Impact Flashes**: Animated radial SVG speed lines and brief white/yellow comic impact flashes on plot twists.
4. **Action Badges & Narration Boxes**: Bold ink-outlined yellow (`#FFE135`), crimson (`#FF2A4B`), and cyan (`#00E5FF`) callout tags + black-bordered comic narration box synced word-for-word to Parakeet `words.json`.

## Pipeline
1. Generate 4 bold manga comic illustrations via `image-generator` into `assets/`.
2. Write `script.json`, generate mastered voiceover + timings (`tools/voice_master.py` + `.agents/kit/words.py`), and mix punchy electric/impact/whoosh SFX + energetic synth-rock/hip-hop beat (`audio_mix.py`).
3. Author `src/comic.js` defining panel beats, Ken Burns pans, speed-line intensity, and starburst badges.
4. Visual QA via `node render.mjs stills ...`, inspect every PNG, then render `1080×1920` MP4.
