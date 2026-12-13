#!/usr/bin/env python3
r"""
Prepare .srt subtitles, smart IST schedule slots (12:30 PM & 8:30 PM IST),
and upload_manifest.json for any new Shorts series before running youtube_upload.py.

Usage:
  agy-video\.agents\kit\.venv\Scripts\python.exe scripts\prepare_upload.py <series_dir> <final_dir> <meta_json> [start_date_YYYY-MM-DD]
"""
import glob
import json
import os
import shutil
import sys
from datetime import datetime, timedelta, timezone

ROOT = os.path.dirname(os.path.dirname(os.path.realpath(__file__)))
IST = timezone(timedelta(hours=5, minutes=30))


def fmt_ts(sec: float) -> str:
    ms = int(round(sec * 1000))
    h, ms = divmod(ms, 3600000)
    m, ms = divmod(ms, 60000)
    s, ms = divmod(ms, 1000)
    return f"{h:02d}:{m:02d}:{s:02d},{ms:03d}"


def build_srt(words_json_path: str, out_srt_path: str) -> int:
    with open(words_json_path, encoding="utf-8") as f:
        ws = json.load(f)
    chunks, cur = [], []
    for i, w in enumerate(ws):
        cur.append(w)
        txt = " ".join(x["w"] for x in cur)
        stop = w["w"].endswith((".", "!", "?"))
        if stop or len(cur) >= 5 or len(txt) >= 28:
            s0 = cur[0]["s"]
            e0 = (
                ws[i + 1]["s"]
                if (i + 1 < len(ws) and ws[i + 1]["s"] - cur[-1]["e"] < 0.25)
                else cur[-1]["e"] + 0.15
            )
            chunks.append((s0, max(s0 + 0.2, e0), txt))
            cur = []
    if cur:
        chunks.append((cur[0]["s"], cur[-1]["e"] + 0.25, " ".join(x["w"] for x in cur)))

    with open(out_srt_path, "w", encoding="utf-8") as f:
        for idx, (s0, e0, txt) in enumerate(chunks, 1):
            f.write(f"{idx}\n{fmt_ts(s0)} --> {fmt_ts(e0)}\n{txt}\n\n")
    return len(chunks)


def existing_scheduled_ist() -> set:
    used = set()
    for p in glob.glob(os.path.join(ROOT, "final-videos", "*", "uploaded_results.json")):
        try:
            for row in json.load(open(p, encoding="utf-8")):
                if row.get("schedule_ist"):
                    used.add(row["schedule_ist"])
        except Exception:
            pass
    return used


def next_slots(count: int, start_date_str: str | None = None):
    used = existing_scheduled_ist()
    now_ist = datetime.now(IST)
    if start_date_str:
        day = datetime.strptime(start_date_str, "%Y-%m-%d").replace(tzinfo=IST)
    else:
        day = now_ist.replace(hour=0, minute=0, second=0, microsecond=0)

    slots = []
    while len(slots) < count:
        for hr, mn in ((12, 30), (20, 30)):
            dt_ist = day.replace(hour=hr, minute=mn, second=0, microsecond=0)
            if dt_ist <= now_ist + timedelta(minutes=30):
                continue
            label = dt_ist.strftime("%Y-%m-%d %I:%M %p IST")
            if label in used:
                continue
            dt_utc = dt_ist.astimezone(timezone.utc)
            slots.append((dt_utc.strftime("%Y-%m-%dT%H:%M:%SZ"), label))
            used.add(label)
            if len(slots) == count:
                break
        day += timedelta(days=1)
    return slots


def main():
    if len(sys.argv) < 4:
        sys.exit(__doc__)
    series_dir = os.path.abspath(sys.argv[1])
    final_dir = os.path.abspath(sys.argv[2])
    meta_path = os.path.abspath(sys.argv[3])
    start_date = sys.argv[4] if len(sys.argv) > 4 else None

    os.makedirs(final_dir, exist_ok=True)
    with open(meta_path, encoding="utf-8") as f:
        items = json.load(f)

    slots = next_slots(len(items), start_date)
    manifest = []

    for item, (pub_utc, pub_ist) in zip(items, slots):
        part_folder = os.path.join(series_dir, item["part_dir"])
        mp4_src = os.path.join(part_folder, item["source_mp4"])
        mp4_dst = os.path.join(final_dir, item["final_mp4"])
        if os.path.exists(mp4_src) and not os.path.exists(mp4_dst):
            shutil.move(mp4_src, mp4_dst)

        words_json = os.path.join(part_folder, "audio", "vo.words.json")
        srt_name = os.path.splitext(item["final_mp4"])[0] + ".srt"
        srt_dst = os.path.join(final_dir, srt_name)
        if os.path.exists(words_json):
            build_srt(words_json, srt_dst)

        manifest.append({
            "video": os.path.relpath(mp4_dst, ROOT).replace("\\", "/"),
            "srt": os.path.relpath(srt_dst, ROOT).replace("\\", "/"),
            "thumbnail": os.path.relpath(os.path.join(final_dir, item["thumbnail"]), ROOT).replace("\\", "/"),
            "title": item["title"],
            "description": item["description"],
            "tags": item.get("tags", []),
            "category_id": str(item.get("category_id", "27")),
            "publish_at": pub_utc,
            "schedule_ist": pub_ist,
            "pinned_comment": item.get("pinned_comment", ""),
        })

    out_manifest = os.path.join(final_dir, "upload_manifest.json")
    with open(out_manifest, "w", encoding="utf-8") as f:
        json.dump(manifest, f, indent=2, ensure_ascii=False)
    print(f"Wrote {out_manifest} ({len(manifest)} videos)")
    for m in manifest:
        print(f"  - {m['schedule_ist']} | {m['title']}")


if __name__ == "__main__":
    main()
