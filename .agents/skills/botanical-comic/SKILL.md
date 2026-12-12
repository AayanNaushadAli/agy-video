---
name: botanical-comic
description: Botanical Sage & Deep Forest Comic-Storybook Shorts engine (1080x1920) with two-voice dialogue captions. Daylight sage paper backdrop (#F3FAF7 -> #DDF0E7) with organic dot grid, Poppins + PixelifySans typography, walking/talking SVG comic characters (walkAngles, charSvg), and speaker-colored dialogue captions. Use for character-driven moral dilemmas and multi-voice Hinglish story Shorts.
---

# /botanical-comic — Botanical Sage & Forest Comic-Storybook Shorts

A bright daylight (`#F3FAF7` -> `#DDF0E7`) comic-storybook `1080×1920` engine built for two-voice character dialogues and clear visual storytelling.

## Visual Language
1. **Botanical Daylight Paper**: Soft emerald-to-cream gradient (`#F3FAF7` -> `#DDF0E7`) with organic `38px` dot matrix (`#dot-bg`).
2. **Poppins + PixelifySans Typography**: `Poppins 500/600` + `Inter 700` paired with crisp retro `PixelifySans 700` stage/level badges (`#11332B` pill with `#A7F3D0` text).
3. **Walking & Talking SVG Characters (`comic.js`)**: `walkAngles(phase, amp)` + `charSvg({...})` support coat/hair/skin customization, glasses, flip, and `'smile' | 'talk' | 'sad'` mouth states.
4. **Two-Voice Dialogue Captions**: Driven by `scripts/voice_dialogue.py` (`audio/vo.words.json` with `speaker` metadata).

## Pipeline
1. Copy `engine/` (`index.html`, `main.js`, `comic.js`, `render.mjs`) into your episode folder.
2. Prepare `script_tts.json` (array of `{"speaker", "voice", "tts"}`) and `script.json` (Roman Hinglish caption lines).
3. Run `scripts/voice_dialogue.py` + `scripts/audio_mix.py` sequentially.
4. Author `src/board.js`, QA stills (`node render.mjs stills ...`), and render `1080×1920` 30 fps MP4.
