# AGENT.md — Shorts Workspace & Psychology Series Guide

## 1. Workspace Structure
* **`c:\Users\LENOVO\OneDrive\Desktop\shorts\`** — Main shorts root directory. Dedicated topic series folders live directly here (e.g., `piaget-ctet/`).
* **`agy-video/`** — Base toolkit repository containing:
  * `.agents/skills/vox-collage/` and `.agents/skills/manga-pulse/` — HTML/JS rendering engines (`index.html`, `render.mjs`, `src/`).
  * `.agents/kit/` — Shared fonts (`.woff2`), Node dependencies (`node_modules` for Playwright + Three.js), local ONNX audio models (`models/`), Python virtual environment (`.venv/`), and `words.py`.
  * `tools/` — `voice_master.py` (Kokoro TTS + FFmpeg vocal mastering) and `cutout.py` (white-background removal + sticker outline).

## 2. Multi-Phase Series Workflow (Required for Complete Topics)
Never cram an entire multi-concept syllabus topic into a single 35–45s Short. Instead:
1. **Plan & Divide First**: Break the topic into focused **35–45 second episodes** (`Part 1`, `Part 2`, `Part 3`, ...), each covering 1 cohesive phase or stage in depth, and save a master `SCRIPT_PLAN.md` inside the series folder.
2. **Series Folder Layout**: Create `<series-name>/` directly inside `c:\Users\LENOVO\OneDrive\Desktop\shorts\`:
   * `SCRIPT_PLAN.md` — Full multi-part breakdown, concept checklist, and episode scripts.
   * `part-1-<slug>/`, `part-2-<slug>/`, ... — Self-contained short folders (each with `script.json`, `index.html`, `render.mjs`, `src/`, `assets/`, `audio/`, `audio_mix.py`, `node_modules` junction, and final `part-N-*.mp4`).
3. **Copy & Reuse**: Copy shared base engine files from `agy-video/.agents/skills/vox-collage/engine/` (or `manga-pulse/engine/`) and reuse/copy compatible cutout assets into the series folder; link `node_modules` via `mklink /J` to `agy-video\.agents\kit\node_modules`.

## 3. Examination-POV Content Rules (Upload-Ready YouTube Shorts)
All educational psychology Shorts must be **structured to cover the full CTET / teacher-eligibility examination syllabus**, while remaining **simple, engaging, and upload-ready for YouTube Shorts**:
* **NEVER Mention Any Exam**: Do **NOT** say `"CTET"`, `"exam"`, `"Paper 1/2"`, `"MCQ"`, or `"test prep"` anywhere in the spoken script or on-screen text/badges. Teach the topic directly as clear storytelling.
* **Simple, Understandable Language**: Keep narration conversational, punchy, and easy for anyone to follow in 35–45 seconds.
* **Exact Syllabus Terminology & Ages**: Naturally include and visually highlight the core terms and exact age brackets (`0–2 yrs`, `2–7 yrs`, `7–11 yrs`, `11+ yrs`): *Schema*, *Assimilation*, *Accommodation*, *Equilibration*, *Object Permanence*, *Animism*, *Egocentrism*, *Centration*, *Irreversibility*, *Conservation*, *Decentration*, *Seriation*, *Classification*, *Transitivity*, *Hypothetico-Deductive Reasoning*.
* **Classic Memorable Examples**: Use clear visual stories (Dog vs. Cat for Assimilation/Accommodation; Hidden toy under blanket for Object Permanence; Dolls & Three Mountains for Animism/Egocentrism; Tall thin vs. short wide juice glass for Centration/Conservation; $A > B, B > C \Rightarrow A > C$ for Transitivity).
* **Subtle Coverage of Conceptual Distinctions**: Teach key nuances clearly without exam jargon (e.g., children's thinking differs *qualitatively* from adults; concrete logic relies on *physical objects*; stages follow a fixed order; growth precedes learning).

## 4. Technical & Windows Execution Notes
* **Python**: Always invoke `agy-video\.agents\kit\.venv\Scripts\python.exe`.
* **UTF-8 without BOM**: Save all `script.json` files as UTF-8 **without BOM** (PowerShell 5.1 `Set-Content -Encoding UTF8` adds a BOM and breaks `json.load`).
* **Sequential Audio Execution**: On 8 GB RAM systems, run `voice_master.py` and `words.py` sequentially (never concurrently).
* **Visual QA Mandatory**: Render key stills (`node render.mjs stills ...`) and inspect every PNG before running the full `1080×1920` 30 fps render (`node render.mjs video silent.mp4 30`) and `ffmpeg` audio mux.

## 5. Hinglish Audio Engine Rule
* Use **`edge-tts`** (`hi-IN-MadhurNeural` / `hi-IN-SwaraNeural`, rate `+10%`) via `thorndike-ctet/_shared_assets/voice_hinglish.py` for natural Hinglish (Devanagari Hindi + English terms in `script_tts.json`, Roman Hinglish captions in `script.json`, exact `WordBoundary` sync). Do **NOT** use Kokoro `hm_omega` for mixed Hinglish.

## 6. YouTube Growth Loop & Upload SOP (`@sabaverse11`)
Run this **Pre-Upload Scan → Fix → Upload → Schedule** loop before every new upload batch:

### Step A — Pre-Upload Analytics Scan Loop (Mandatory Before Uploading)
1. Query recent uploads via Zapier YouTube MCP (`find_channel`, `video_in_playlist` on `UUyrKjsjSw5AVNRps5hrkQQg`, `get_report` with `video_top` and `video_traffic_source_type`).
2. Audit the last 5–10 uploads on:
   * **`SHORTS` vs `YT_SEARCH` split**: Check if `SHORTS` views are `0` or retention `<30%`.
   * **Avg View Duration & Retention %**: Search retention `>70%` proves body content works; `SHORTS` drop `<8s` means the **0–2s hook** must be punchier.
   * **Engagement**: Check likes, comments, shares, subscribers gained.
3. Log findings and apply fixes to **all upcoming scripts produced after the current 8-video queue**:
   * **0–2s Pattern-Interrupt Hook**: Open frame 0–2s with a sharp curiosity question + immediate character movement (no slow intro fade).
   * **Ideal Shorts Length (`30–40s`)**: Keeps pacing tight and avoids getting skipped by the Shorts feed (`100s` videos had `0` Shorts feed impressions).
   * **Clean Titles & Tags**: Zero typos (avoid `#cet`, `Ages7to11`); always include `#shorts` + topic keywords (`#ctet #cdp #psychology`).
   * **Pinned Comment CTA**: Pin a 1-line MCQ/question right after upload to trigger comments & rewatches.

### Step B — Mandatory Per-Video Upload Assets
Every video uploaded to `@sabaverse11` MUST include:
1. **Proper Title & SEO Description** (topic summary + bullet takeaways + clean hashtags including `#shorts`).
2. **Subtitles (`.srt` / Caption Track)**: Export synced `.srt` from `audio/vo.words.json` alongside burned-in captions so YouTube Search indexes every spoken keyword.
3. **Custom Thumbnail / Cover Frame**: High-contrast `1080×1920` (or `1280×720`) thumbnail uploaded via `upload_video_thumbnail` / YouTube Studio.

### Step C — Upload Timing Guide (Backed by `@sabaverse11` Historical Data)
* **Top Proven Windows on This Channel (IST):**
  * **Afternoon (`12:30 PM – 4:30 PM IST`)**: Produced #1 (`3,931` views @ `12:27 PM`) and #3 (`597` views @ `4:31 PM`).
  * **Evening Prime (`8:15 PM – 9:00 PM IST`)**: Produced #2 (`744` views @ `8:49 PM`), #4 (`410` views @ `9:25 PM`), and #6 (`223` views @ `8:17 PM`).
* **Avoid `12:00 AM IST`** (`4` views) and **`6:00 AM IST`** (`11–30` views — weak initial velocity compared to afternoon/night slots).
* **Recommended 2-Videos/Day Schedule:** **`12:30 PM IST`** + **`8:30 PM IST`** (instead of `6:00 AM` + `6:00 PM`), or **`1` Short/day at `8:30 PM IST`** for maximum per-video reach.

## 7. One-Keyword Autopilot (`start <topic>`)
When the user replies with a simple trigger like **`start <topic>`** (e.g., `start Pavlov`, `start Skinner`, `start Kohlberg`):
1. **Scan Channel First (Zapier MCP)**: Run `find_channel`, `video_in_playlist` (`UUyrKjsjSw5AVNRps5hrkQQg`), and `get_report` (`video_top` + `video_traffic_source_type`) to inspect the latest uploads' views, `SHORTS` vs `YT_SEARCH` split, and retention.
2. **Plan & Write Hinglish Series (`30–35s` per Short)**:
   * Create `<topic>-ctet/` with `SCRIPT_PLAN.md` and `part-1-...` .. `part-N-...`.
   * Apply Section 6 fixes automatically: **0–2s pattern-interrupt hook** (visual surprise + fast question), **walking/acting animated characters**, zero exam words inside spoken audio/on-screen text, and clean `#shorts` titles.
   * Write `script_tts.json` (Devanagari + English terms) and `script.json` (Roman Hinglish captions).
3. **Generate Hinglish Audio + SFX**: Run `thorndike-ctet/_shared_assets/voice_hinglish.py hi-IN-MadhurNeural 10` and `thorndike-ctet/_shared_assets/audio_mix.py` sequentially for each part.
4. **Build Boards & QA Stills**: Author `src/board.js` (synced to exact `audio/lines.json` timestamps), render QA stills (`node render.mjs stills ...`), and visually inspect every PNG before full render.
5. **Render & Package**:
   * Render `1080×1920` `30 fps` MP4s (`node render.mjs video silent.mp4 30` + `ffmpeg` audio mux).
   * Render custom `1280×720` thumbnails (`part-N-thumb.png`) into `final-videos/<NN-topic>/`.
   * Run `agy-video\.agents\kit\.venv\Scripts\python.exe scripts\prepare_upload.py <series_dir> final-videos/<NN-topic> <meta_json>` to move MP4s, generate `.srt` subtitles, and auto-assign the next free **`12:30 PM IST` / `8:30 PM IST`** slots into `upload_manifest.json`.
6. **Upload & Schedule Automatically**:
   * Run `agy-video\.agents\kit\.venv\Scripts\python.exe youtube_upload.py final-videos/<NN-topic>/upload_manifest.json` (uses saved `token.json` — zero manual browser prompts unless token is missing/expired) and report all resulting `youtu.be/<id>` links and IST schedule times.
