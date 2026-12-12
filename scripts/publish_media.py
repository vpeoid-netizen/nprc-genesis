#!/usr/bin/env python3
"""Build the photographs and records that the live site can serve.

Films stay on Google Drive. This writes resized photographs, small record
files, and public/catalog.json with a watch link for each film.
"""

import json
import os
import shutil
import sqlite3
import subprocess
import tempfile
from pathlib import Path

from PIL import Image, ImageOps

SITE = Path(__file__).resolve().parents[1]
DRIVE = SITE.parent
PUBLIC = SITE / "public"
MEDIA = PUBLIC / "media"
THUMBS = PUBLIC / "thumbs"
ACCOUNT = Path.home() / "Library/Application Support/Google/DriveFS/106006788672355417100/metadata_sqlite_db"
ROOT_PREFIX = "My Drive/NPRC-GENESIS/"

Image.MAX_IMAGE_PIXELS = 250_000_000


def load_catalog():
    proc = subprocess.run(
        [
            "node",
            "--input-type=module",
            "-e",
            "import { buildCatalog } from './server/drive.mjs'; process.stdout.write(JSON.stringify(buildCatalog()))",
        ],
        cwd=SITE,
        check=True,
        capture_output=True,
    )
    return json.loads(proc.stdout)


def drive_index():
    by_path = {}
    by_size = {}
    uri = f"file:{ACCOUNT}?mode=ro"
    con = sqlite3.connect(uri, uri=True)
    cur = con.cursor()
    items = {}
    for stable, fid, title, folder, trashed, size in cur.execute(
        "SELECT stable_id, id, local_title, is_folder, trashed, file_size FROM items"
    ):
        items[stable] = (fid, title or "", int(folder or 0), int(trashed or 0), int(size or 0))
    parents = {}
    for child, parent in cur.execute("SELECT item_stable_id, parent_stable_id FROM stable_parents"):
        parents.setdefault(child, []).append(parent)

    def path_of(stable):
        parts = []
        seen = set()
        current = stable
        for _ in range(25):
            if current in seen:
                break
            seen.add(current)
            info = items.get(current)
            if not info:
                break
            parts.append(info[1] or f"#{current}")
            above = parents.get(current) or []
            if not above:
                break
            current = above[0]
        return "/".join(reversed(parts))

    for stable, (fid, _title, folder, trashed, size) in items.items():
        if trashed or folder:
            continue
        full = path_of(stable)
        if not full.startswith(ROOT_PREFIX):
            continue
        rel = full[len(ROOT_PREFIX) :]
        by_path[rel] = fid
        by_size.setdefault(size, []).append((rel, fid))
    con.close()
    return by_path, by_size


def watch_url(rel, size, by_path, by_size):
    fid = by_path.get(rel)
    if not fid:
        for ext in (".mp4", ".mov", ".m4v", ".webm"):
            fid = by_path.get(rel + ext)
            if fid:
                break
    if not fid:
        stem = Path(rel).stem.casefold()
        hits = [
            item
            for item in by_size.get(size, [])
            if Path(item[0]).stem.casefold() == stem or stem in Path(item[0]).stem.casefold()
        ]
        if len(hits) == 1:
            fid = hits[0][1]
    if not fid:
        return None
    return f"https://drive.google.com/file/d/{fid}/view"


def has_alpha(image):
    if image.mode in ("RGBA", "LA"):
        return True
    return image.mode == "P" and "transparency" in image.info


def open_image(src):
    try:
        image = Image.open(src)
        image.load()
        return ImageOps.exif_transpose(image)
    except Exception:
        handle, name = tempfile.mkstemp(suffix=".png")
        os.close(handle)
        subprocess.run(
            ["sips", "-s", "format", "png", str(src), "--out", name],
            check=True,
            capture_output=True,
        )
        image = Image.open(name)
        image.load()
        image = ImageOps.exif_transpose(image)
        os.remove(name)
        return image


def save_image(src, dest, edge):
    image = open_image(src)
    ext = dest.suffix.lower()
    keep_png = ext == ".png" and has_alpha(image)
    if keep_png:
        image = image.convert("RGBA")
        image.thumbnail((edge, edge), Image.Resampling.LANCZOS)
        dest.parent.mkdir(parents=True, exist_ok=True)
        image.save(dest, "PNG", optimize=True)
        return
    if image.mode in ("RGBA", "LA") or (image.mode == "P" and "transparency" in image.info):
        image = image.convert("RGBA")
        background = Image.new("RGB", image.size, (255, 255, 255))
        background.paste(image, mask=image.getchannel("A"))
        image = background
    else:
        image = image.convert("RGB")
    image.thumbnail((edge, edge), Image.Resampling.LANCZOS)
    dest.parent.mkdir(parents=True, exist_ok=True)
    image.save(dest, "JPEG", quality=76, optimize=True)


def main():
    if MEDIA.exists():
        shutil.rmtree(MEDIA)
    if THUMBS.exists():
        shutil.rmtree(THUMBS)
    catalog = load_catalog()
    by_path, by_size = drive_index()
    missing = []
    images = 0
    for file in catalog["files"]:
        rel = file["path"]
        src = DRIVE / rel
        if file["kind"] == "video":
            url = watch_url(rel, src.stat().st_size, by_path, by_size)
            if not url:
                missing.append(rel)
                continue
            file["watchUrl"] = url
            continue
        if file["kind"] == "image":
            edge = 2000 if file["collection"] == "awards" else 1600
            large = MEDIA / rel
            thumb = THUMBS / rel
            save_image(src, large, edge)
            save_image(src, thumb, 640)
            file["bytes"] = large.stat().st_size
            images += 1
            if images % 40 == 0:
                print(f"photographs {images}", flush=True)
            continue
        if file["kind"] == "document":
            dest = MEDIA / rel
            dest.parent.mkdir(parents=True, exist_ok=True)
            shutil.copy2(src, dest)
            file["bytes"] = dest.stat().st_size
    if missing:
        raise SystemExit("No Google Drive link for:\n" + "\n".join(missing))
    catalog["drive"] = "GENESIS"
    PUBLIC.mkdir(parents=True, exist_ok=True)
    (PUBLIC / "catalog.json").write_text(json.dumps(catalog, ensure_ascii=False), encoding="utf-8")
    media_bytes = sum(path.stat().st_size for path in PUBLIC.rglob("*") if path.is_file())
    videos = sum(1 for file in catalog["files"] if file["kind"] == "video")
    print(f"images {images}")
    print(f"videos {videos}")
    print(f"public {media_bytes / 1024 / 1024:.1f} MB")


if __name__ == "__main__":
    main()
