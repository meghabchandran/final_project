import os
from supabase import create_client

BUCKET = "videos"
_client = None


def _get_client():
    global _client
    if _client is None:
        _client = create_client(
            os.environ["SUPABASE_URL"],
            os.environ["SUPABASE_SECRET_KEY"],
        )
    return _client


def upload_video(local_path, remote_name):
    with open(local_path, "rb") as f:
        _get_client().storage.from_(BUCKET).upload(
            remote_name, f.read(), {"content-type": "video/mp4", "upsert": "true"}
        )
    return remote_name


def download_video(remote_name, local_path):
    data = _get_client().storage.from_(BUCKET).download(remote_name)
    with open(local_path, "wb") as f:
        f.write(data)
    return local_path


def get_signed_url(remote_name, expires_in=3600):
    res = _get_client().storage.from_(BUCKET).create_signed_url(remote_name, expires_in)
    return res["signedURL"]