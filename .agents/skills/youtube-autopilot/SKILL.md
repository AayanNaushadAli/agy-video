---
name: youtube-autopilot
description: End-to-end YouTube Shorts packaging, .srt subtitle export, smart IST slot scheduling (12:30 PM & 8:30 PM IST), and automated YouTube Data API v3 upload/thumbnail/pinned-comment workflow (scripts/prepare_upload.py + youtube_upload.py + AGENT.md SOP).
---

# /youtube-autopilot — Packaging, Scheduling & Upload Automation

Implements the YouTube growth loop and automated publishing workflow documented in `AGENT.md` (Sections 6 & 7).

## Files
- `AGENT.md` — Master series SOP, zero-exam-jargon CTET syllabus rules, analytics scan loop, upload timing guide, and `start <topic>` autopilot.
- `scripts/prepare_upload.py` — Copies rendered MP4s into `final-videos/<NN-topic>/`, generates `.srt` caption files from `audio/vo.words.json`, assigns free `12:30 PM` / `8:30 PM IST` slots, and writes `upload_manifest.json`.
- `youtube_upload.py` — Uploads scheduled videos via YouTube Data API v3 (`token.json` + `*client_secret*.json`), attaches `.srt` captions, sets custom thumbnails, posts pinned CTA comments, and logs results to `uploaded_results.json`.

## Setup on a New Machine
1. Place your Google Cloud Desktop App OAuth JSON (`client_secret.json`) in the repo root (git-ignored).
2. Prepare a series manifest:
   ```powershell
   agy-video\.agents\kit\.venv\Scripts\python.exe scripts\prepare_upload.py <series_dir> final-videos/<NN-topic> <meta_json>
   ```
3. Upload & schedule:
   ```powershell
   agy-video\.agents\kit\.venv\Scripts\python.exe youtube_upload.py final-videos/<NN-topic>/upload_manifest.json
   ```
