#!/usr/bin/env python3
"""Write a JPEG thumbnail. Usage: make_thumb.py <src> <dest> <max-edge>"""

import sys
from PIL import Image, ImageOps

src, dest, width = sys.argv[1], sys.argv[2], int(sys.argv[3])
image = ImageOps.exif_transpose(Image.open(src))
if image.mode in ("RGBA", "LA") or (image.mode == "P" and "transparency" in image.info):
    image = image.convert("RGBA")
    background = Image.new("RGB", image.size, (255, 255, 255))
    background.paste(image, mask=image.getchannel("A"))
    image = background
else:
    image = image.convert("RGB")
image.thumbnail((width, width), Image.Resampling.LANCZOS)
image.save(dest, "JPEG", quality=78, optimize=True)
