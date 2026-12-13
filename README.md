# agy-video — Custom Animated Shorts Skills, Hinglish Pipeline & YouTube Autopilot

Custom `1080×1920` YouTube Shorts animation skills (`.agents/skills/`), Hinglish TTS & audio mixing pipeline (`scripts/`), automated YouTube upload/scheduling (`youtube_upload.py`), and educational Shorts projects (`shorts/`).

## 1. Skills (`.agents/skills/`)

* **`vox-collage`** (`.agents/skills/vox-collage/`)
  Tactile Vox / Johnny Harris mixed-media paper-and-sticker documentary engine: warm textured paper board, die-cut sticker illustrations with white borders and drop shadows, masking-taped archival cards, Lora 700 serif headlines with animated yellow highlighter sweeps, hand-drawn SVG sharpie circles/arrows, continuous virtual camera pans, and word-synced editorial captions.
* **`manga-pulse`** (`.agents/skills/manga-pulse/`)
  High-contrast Japanese manga / graphic-novel kinetic explainer engine: Ben-Day halftone paper, 7px black ink panels slamming onto screen with spring overshoot, animated radial SVG speed lines, comic action badges, Ken Burns panel motion, and ink-bordered word-highlighted narration captions.
* **`presenter-studio`** (`.agents/skills/presenter-studio/`)
  Midnight Indigo & Coral/Mint standing animated presenter engine (`presenter.js`): lip-synced, blinking, gesturing foreground SVG presenter in front of an animated blueprint studio board (`piaget-moral-ctet` style).
* **`botanical-comic`** (`.agents/skills/botanical-comic/`)
  Daylight Botanical Sage & Deep Forest comic-storybook engine (`comic.js`) with `Poppins` + `PixelifySans` typography and two-voice character dialogue captions (`kohlberg-ctet` style).
* **`hinglish-tts`** (`.agents/skills/hinglish-tts/`)
  Natural Hinglish `edge-tts` voiceover & two-voice dialogue (`scripts/voice_hinglish.py`, `scripts/voice_dialogue.py`) with `WordBoundary` sync and lo-fi underscore/SFX mixing (`scripts/audio_mix.py`).
* **`youtube-autopilot`** (`.agents/skills/youtube-autopilot/`)
  Pre-upload analytics loop, `.srt` subtitle generation, smart `12:30 PM` / `8:30 PM IST` slot scheduling (`scripts/prepare_upload.py`), and YouTube Data API v3 uploader (`youtube_upload.py`) guided by `AGENT.md`.

## 2. Projects (`shorts/`)

* **`shorts/short-3-vox-asml/`** — ASML (`vox-collage` reference).
* **`shorts/short-4-manga-lightning/`** — Lightning (`manga-pulse` reference).
* **`shorts/short-5-vox-piaget/`** — Jean Piaget (`vox-collage`).
* **`shorts/colonial-era-ncert/`** — Class 8 NCERT *The Age of Colonialism* silent storyboard (`SCRIPT.md` + TV-range `yuv420p` Windows-compatible `render.mjs`).
* **`shorts/piaget-moral-ctet/`** — 3-part Piaget Moral Development series (`presenter-studio` + `hi-IN-SwaraNeural`).
* **`shorts/kohlberg-ctet/`** — 4-part Lawrence Kohlberg Moral Development series (`botanical-comic` + two-voice dialogue).
* **`shorts/final-videos/`** — `.srt` subtitles, `1280×720` thumbnails, and upload manifests (`.mp4` files are git-ignored).

## 3. Helpers & Automation (`tools/`, `scripts/`, `AGENT.md`)

* `AGENT.md` — Master workflow, zero-exam-jargon educational content rules, Windows UTF-8 (no BOM) notes, YouTube Growth Loop, and `start <topic>` autopilot.
* `tools/cutout.py` — Border-floodfill white background removal + white sticker outline generator (`Pillow` + `NumPy`).
* `tools/voice_master.py` — Local Kokoro TTS + FFmpeg broadcast vocal mastering chain.
* `scripts/voice_hinglish.py` & `scripts/voice_dialogue.py` — `edge-tts` Hinglish single-narrator and two-voice dialogue generators.
* `scripts/audio_mix.py` — Lo-fi underscore & SFX mixer.
* `scripts/prepare_upload.py` & `youtube_upload.py` — `.srt` export, IST slot scheduling, and YouTube upload/caption/thumbnail/comment automation.
* `.agents/kit/words.py` & `.agents/kit/fonts/` — Local Parakeet word alignment and bundled `.woff2` fonts (`Lora`, `Inter`, `Inter Tight`, `JetBrains Mono`, `Poppins`, `PixelifySans`).

## Quick Setup (on a New System)

1. Install Node dependencies & Chromium in `.agents/kit/`:
   ```bash
   cd .agents/kit && npm install && npx playwright install chromium
   ```
2. Install Python dependencies (including `edge-tts`, `soundfile`, `scipy`, `numpy`, `google-api-python-client`, `google-auth-oauthlib`):
   ```bash
   python -m venv .agents/kit/.venv
   ```
3. Create a symlink / Windows directory junction (`mklink /J`) from a short's `node_modules` to `.agents/kit/node_modules`.
4. Render stills or video:
   ```bash
   node render.mjs stills 0.5,5.0,12.0 stills
   node render.mjs video silent.mp4 30
   ```
5. For YouTube upload automation, place your own Google Cloud Desktop App OAuth `client_secret.json` in the repo root (git-ignored).
