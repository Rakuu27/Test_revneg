from PIL import Image, ImageFilter, ImageEnhance
import math
from pathlib import Path

root = Path(__file__).resolve().parents[2]
source = root / ".build/pixel-city/source.jpg"
output = root / "pixel-city-phone.gif"
base = Image.open(source).convert("RGB")
width, height = 480, 1067
base = base.resize((width, height), Image.Resampling.LANCZOS)
base = ImageEnhance.Brightness(base).enhance(1.12)
base = ImageEnhance.Color(base).enhance(1.18)
base = ImageEnhance.Contrast(base).enhance(1.06)

pixels = base.load()
cyan = Image.new("L", (width, height), 0)
magenta = Image.new("L", (width, height), 0)
cp, mp = cyan.load(), magenta.load()
for y in range(height):
    for x in range(width):
        r, g, b = pixels[x, y]
        if b > 95 and g > 65 and b > r * 1.35 and r < 145:
            cp[x, y] = min(220, max(0, b - 40) * 2)
        if r > 90 and b > 105 and g < 120 and b > g * 1.15:
            mp[x, y] = min(180, max(0, b - g) * 2)
cyan = cyan.filter(ImageFilter.GaussianBlur(7))
magenta = magenta.filter(ImageFilter.GaussianBlur(7))

frames = []
for i in range(24):
    phase = 2 * math.pi * i / 24
    cyan_alpha = 0.16 + 0.14 * (0.5 + 0.5 * math.sin(phase))
    magenta_alpha = 0.13 + 0.12 * (0.5 + 0.5 * math.sin(phase - math.pi / 2))
    frame = base.convert("RGBA")
    for mask, color, alpha in (
        (cyan, (26, 183, 255), cyan_alpha),
        (magenta, (190, 76, 255), magenta_alpha),
    ):
        overlay = Image.new("RGBA", (width, height), color + (0,))
        overlay.putalpha(mask.point(lambda value: min(130, int(value * alpha))))
        frame = Image.alpha_composite(frame, overlay)
    frames.append(frame.convert("RGB").quantize(colors=96, method=Image.Quantize.MEDIANCUT, dither=Image.Dither.NONE))

frames[0].save(output, save_all=True, append_images=frames[1:], duration=100, loop=0, optimize=True, disposal=1)
print(f"Built {output}: {width}x{height}, {len(frames)} frames, 2.4s loop, {output.stat().st_size:,} bytes")
