#!/usr/bin/env python3
r"""
Automated YouTube Data API v3 Uploader + Scheduler + Captions + Thumbnail setter.
Usage:
  agy-video\.agents\kit\.venv\Scripts\python.exe youtube_upload.py [manifest_json]
Default manifest:
  final-videos/03-thorndike/upload_manifest.json
Requires Desktop OAuth credentials JSON matching *client_secret*.json in workspace root.
"""
import glob
import json
import os
import sys

from google.auth.transport.requests import Request
from google.oauth2.credentials import Credentials
from google_auth_oauthlib.flow import InstalledAppFlow
from googleapiclient.discovery import build
from googleapiclient.errors import HttpError
from googleapiclient.http import MediaFileUpload

SCOPES = [
    "https://www.googleapis.com/auth/youtube.upload",
    "https://www.googleapis.com/auth/youtube.force-ssl",
]
ROOT = os.path.dirname(os.path.realpath(__file__))
TOKEN_PATH = os.path.join(ROOT, "token.json")


def find_client_secret():
    matches = sorted(glob.glob(os.path.join(ROOT, "*client_secret*.json")))
    if not matches:
        sys.exit(
            "ERROR: No *client_secret*.json found in "
            f"{ROOT}\nDownload a Desktop App OAuth client JSON from Google Cloud Console "
            "(with YouTube Data API v3 enabled) and save it as client_secret.json here."
        )
    return matches[0]


def get_service():
    creds = None
    if os.path.exists(TOKEN_PATH):
        creds = Credentials.from_authorized_user_file(TOKEN_PATH, SCOPES)
    if not creds or not creds.valid:
        if creds and creds.expired and creds.refresh_token:
            creds.refresh(Request())
        else:
            secret_path = find_client_secret()
            flow = InstalledAppFlow.from_client_secrets_file(secret_path, SCOPES)
            creds = flow.run_local_server(port=0, prompt="consent")
        with open(TOKEN_PATH, "w", encoding="utf-8") as f:
            f.write(creds.to_json())
    return build("youtube", "v3", credentials=creds)


def upload_one(youtube, item: dict):
    video_path = os.path.join(ROOT, item["video"])
    srt_path = os.path.join(ROOT, item["srt"]) if item.get("srt") else None
    thumb_path = os.path.join(ROOT, item["thumbnail"]) if item.get("thumbnail") else None

    safe_title = item["title"][:100].rstrip()
    safe_desc = item["description"].replace("->", "to").replace("<", "").replace(">", "")
    body = {
        "snippet": {
            "title": safe_title,
            "description": safe_desc,
            "tags": item.get("tags", []),
            "categoryId": str(item.get("category_id", "27")),
            "defaultLanguage": "hi",
            "defaultAudioLanguage": "hi",
        },
        "status": {
            "privacyStatus": "private",
            "publishAt": item["publish_at"],
            "selfDeclaredMadeForKids": False,
        },
    }

    print(f"\n=== Uploading: {item['title']} ===")
    media = MediaFileUpload(video_path, mimetype="video/mp4", chunksize=4 * 1024 * 1024, resumable=True)
    req = youtube.videos().insert(part="snippet,status", body=body, media_body=media)
    resp = None
    while resp is None:
        status, resp = req.next_chunk()
        if status:
            print(f"  progress: {int(status.progress() * 100)}%")

    vid = resp["id"]
    print(f"  uploaded video_id={vid} | url=https://youtu.be/{vid} | scheduled={item.get('schedule_ist', item['publish_at'])}")

    if srt_path and os.path.exists(srt_path):
        try:
            youtube.captions().insert(
                part="snippet",
                body={
                    "snippet": {
                        "videoId": vid,
                        "language": "en",
                        "name": "Hinglish Captions",
                        "isDraft": False,
                    }
                },
                media_body=MediaFileUpload(srt_path, mimetype="application/octet-stream"),
            ).execute()
            print(f"  captions uploaded: {os.path.basename(srt_path)}")
        except HttpError as e:
            print(f"  captions warning: {e}")

    if thumb_path and os.path.exists(thumb_path):
        try:
            youtube.thumbnails().set(
                videoId=vid,
                media_body=MediaFileUpload(thumb_path, mimetype="image/png"),
            ).execute()
            print(f"  thumbnail set: {os.path.basename(thumb_path)}")
        except HttpError as e:
            print(f"  thumbnail note: {e}")

    # Optionally post first comment (pinned comment must be pinned manually in Studio)
    if item.get("pinned_comment"):
        try:
            youtube.commentThreads().insert(
                part="snippet",
                body={
                    "snippet": {
                        "videoId": vid,
                        "topLevelComment": {
                            "snippet": {"textOriginal": item["pinned_comment"]}
                        },
                    }
                },
            ).execute()
            print("  posted CTA comment (pin it in Studio once published/visible)")
        except HttpError as e:
            print(f"  comment note: {e}")

    return {"id": vid, "url": f"https://youtu.be/{vid}", "schedule_ist": item.get("schedule_ist")}


def main():
    manifest_rel = sys.argv[1] if len(sys.argv) > 1 else os.path.join("final-videos", "03-thorndike", "upload_manifest.json")
    manifest_path = os.path.join(ROOT, manifest_rel) if not os.path.isabs(manifest_rel) else manifest_rel
    with open(manifest_path, encoding="utf-8") as f:
        items = json.load(f)

    youtube = get_service()
    results = []
    for item in items:
        results.append(upload_one(youtube, item))

    out_log = os.path.join(os.path.dirname(manifest_path), "uploaded_results.json")
    with open(out_log, "w", encoding="utf-8") as f:
        json.dump(results, f, indent=2)
    print(f"\nAll done! Saved upload log to {out_log}")


if __name__ == "__main__":
    main()
