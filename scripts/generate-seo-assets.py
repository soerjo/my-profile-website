"""Generate favicon/icons/OG image assets.

Usage: python3 scripts/generate-seo-assets.py
Requires Pillow (pip install Pillow) and DejaVu fonts (default on
most Linux distros) — paths below fall back gracefully if missing.

Icons (favicon.ico, icon-192/512.png, apple-touch-icon.png,
icon-maskable-512.png) are generated from public/logo.png (trimmed
transparency, padded into a square). The OG image uses the profile
photo (public/profile.jpg).
"""
from pathlib import Path

from PIL import Image, ImageChops, ImageDraw, ImageFilter, ImageFont

ROOT = Path(__file__).resolve().parent.parent
LOGO_SRC = ROOT / "public" / "logo.png"
PHOTO_SRC = ROOT / "public" / "profile.jpg"
BOLD = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"
REG = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
NAVY = (20, 16, 31)  # matches manifest background / dark theme


def font(path: str, size: int) -> ImageFont.FreeTypeFont:
    try:
        return ImageFont.truetype(path, size)
    except OSError:
        return ImageFont.load_default(size=size)  # type: ignore[arg-type]


# --- Logo square (trimmed, padded, transparent) ------------------------------
logo = Image.open(LOGO_SRC).convert("RGBA")
bbox = logo.getbbox()
trimmed = logo.crop(bbox) if bbox else logo
side = 1024
content = int(side * 0.84)
scale = content / max(trimmed.size)
resized = trimmed.resize(
    (round(trimmed.width * scale), round(trimmed.height * scale)),
    Image.LANCZOS,
)
logo_square = Image.new("RGBA", (side, side), (0, 0, 0, 0))
logo_square.paste(
    resized,
    ((side - resized.width) // 2, (side - resized.height) // 2),
    resized,
)
# Save the optimized (trimmed, 1024px) logo back as the public asset.
logo_square.save(LOGO_SRC)
print("logo optimized", logo_square.size)

# --- Icons -------------------------------------------------------------------
logo_square.resize((192, 192), Image.LANCZOS).save(ROOT / "public" / "icon-192.png")
logo_square.resize((512, 512), Image.LANCZOS).save(ROOT / "public" / "icon-512.png")
# ICO entries embed PNGs — they must be RGBA (Turbopack rejects RGB).
logo_square.save(
    ROOT / "app" / "favicon.ico",
    format="ICO",
    sizes=[(48, 48), (32, 32), (16, 16)],
)

# Apple touch icon + maskable icon need an opaque background.
apple = Image.new("RGBA", (180, 180), NAVY + (255,))
apple.alpha_composite(logo_square.resize((180, 180), Image.LANCZOS))
apple.convert("RGB").save(ROOT / "public" / "apple-touch-icon.png")

maskable = Image.new("RGBA", (512, 512), NAVY + (255,))
maskable.alpha_composite(logo_square.resize((512, 512), Image.LANCZOS))
maskable.convert("RGB").save(ROOT / "public" / "icon-maskable-512.png")
print("icons done")

# --- OG image 1200x630 (profile photo) -----------------------------------------
photo = Image.open(PHOTO_SRC).convert("RGB")
assert photo.size == (400, 400), f"expected square 400x400 source, got {photo.size}"

W, H = 1200, 630

# Diagonal gradient (deep navy -> violet -> indigo), built small then scaled.
small = Image.new("RGB", (120, 63))
px = small.load()
c1 = (13, 10, 26)
c2 = (76, 29, 149)
c3 = (14, 42, 67)
for y in range(63):
    for x in range(120):
        t = (x / 119) * 0.65 + (y / 62) * 0.35
        if t < 0.5:
            k = t / 0.5
            rgb = tuple(int(c1[i] + (c2[i] - c1[i]) * k) for i in range(3))
        else:
            k = (t - 0.5) / 0.5
            rgb = tuple(int(c2[i] + (c3[i] - c2[i]) * k) for i in range(3))
        px[x, y] = rgb
img = small.resize((W, H), Image.BICUBIC).convert("RGB")

# Soft glow blobs.
glow = Image.new("RGB", (W, H), (0, 0, 0))
gd = ImageDraw.Draw(glow)
gd.ellipse([760, -140, 1240, 340], fill=(60, 20, 90))
gd.ellipse([-160, 380, 320, 760], fill=(10, 60, 80))
glow = glow.filter(ImageFilter.GaussianBlur(90))
img = ImageChops.add(img, glow)

draw = ImageDraw.Draw(img)

# Photo in a circle on the right with a violet ring.
size = 400
circle_src = photo.resize((size, size), Image.LANCZOS)
mask = Image.new("L", (size, size), 0)
ImageDraw.Draw(mask).ellipse([0, 0, size, size], fill=255)
cx, cy = 1200 - 60 - size, (630 - size) // 2
draw.ellipse(
    [cx - 10, cy - 10, cx + size + 10, cy + size + 10],
    outline=(168, 85, 247),
    width=6,
)
img.paste(circle_src, (cx, cy), mask)

# Text on the left.
draw.text((70, 165), "Suryo Hastomo", font=font(BOLD, 76), fill=(255, 255, 255))
draw.text((72, 262), "Software Engineer", font=font(BOLD, 48), fill=(103, 232, 249))
draw.text(
    (72, 345),
    "TypeScript · .NET · Java · Go",
    font=font(REG, 34),
    fill=(203, 213, 225),
)
draw.text(
    (72, 395),
    "Healthcare · Fintech · GIS · IoT",
    font=font(REG, 34),
    fill=(148, 163, 184),
)
draw.rounded_rectangle([72, 470, 332, 482], radius=6, fill=(217, 70, 239))

img.save(ROOT / "public" / "og-image.jpg", quality=90)
print("og-image done", img.size)
