---
name: hinglish-tts
description: Natural Hinglish TTS + WordBoundary sync + broadcast mastering pipeline powered by Microsoft Indian Neural Voices (edge-tts: hi-IN-MadhurNeural, hi-IN-SwaraNeural). Supports both single-narrator Hinglish (scripts/voice_hinglish.py) and two-voice character dialogues (scripts/voice_dialogue.py), plus FFmpeg mastering and lo-fi underscore/SFX mixing (scripts/audio_mix.py).
---

# /hinglish-tts — Hinglish Voiceover, Dialogue & Audio Mixing

Replaces local Kokoro TTS for mixed Hindi + English (Hinglish) educational Shorts where natural pronunciation and exact word-level caption sync are required.

## Files
- `scripts/voice_hinglish.py` — Single-narrator Hinglish TTS (`edge-tts`) + `WordBoundary` alignment between Devanagari `script_tts.json` and Roman Hinglish `script.json`.
- `scripts/voice_dialogue.py` — Two-voice dialogue TTS reading `[{"speaker", "voice", "tts"}]` from `script_tts.json` and tagging `audio/vo.words.json` with `speaker`.
- `scripts/audio_mix.py` — Lo-fi electric piano / soft bell underscore + transition SFX + vocal ducking.

## Usage
```powershell
agy-video\.agents\kit\.venv\Scripts\python.exe scripts\voice_hinglish.py hi-IN-MadhurNeural 10
# or for two-voice dialogue:
agy-video\.agents\kit\.venv\Scripts\python.exe scripts\voice_dialogue.py 10
# then mix underscore & SFX:
agy-video\.agents\kit\.venv\Scripts\python.exe scripts\audio_mix.py
```

## Outputs
- `audio/vo_raw.wav`, `audio/vo.wav`, `audio.m4a`
- `audio/lines.json` (exact per-line start/end timestamps)
- `audio/vo.words.json` (word-level timings for animated captions & `.srt` export)
