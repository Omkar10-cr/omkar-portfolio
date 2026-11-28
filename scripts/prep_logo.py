"""Turns the supplied logo PNG into a transparent, web-sized asset.

The upload is cream artwork on a flat #2c2c2c plate. The plate is keyed out into
alpha (so the mark drops onto the navy business card and the dark section tile
without a grey box), the ink is unified to the sampled cream, and the canvas is
trimmed to the artwork with balanced padding.

Run: python3 scripts/prep_logo.py
"""
from PIL import Image

SRC = "public/Black & Grey Elegant Typography Monogram Logo.png"
OUT = "public/pixel-code-logo.png"
SIZE = 900
BG = 44.0        # sampled plate value of the upload
INK = 238.0      # sampled cream value of the artwork
PAD = 0.06       # breathing room around the inked box, as a fraction of the art


def main():
    im = Image.open(SRC).convert("RGB")
    px = im.load()
    w, h = im.size

    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    op = out.load()

    # average colour of the solid ink (edges excluded so the cream stays warm)
    total = [0, 0, 0]
    count = 0
    for y in range(0, h, 3):
        for x in range(0, w, 3):
            r, g, b = px[x, y]
            if min(r, g, b) >= 222:
                total[0] += r
                total[1] += g
                total[2] += b
                count += 1
    ink = tuple(round(c / max(count, 1)) for c in total)

    minx, miny, maxx, maxy = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            a = (max(r, g, b) - BG) / (INK - BG)
            a = 0.0 if a < 0 else (1.0 if a > 1 else a)
            if a <= 0.02:
                continue
            op[x, y] = (ink[0], ink[1], ink[2], int(round(a * 255)))
            if x < minx:
                minx = x
            if x > maxx:
                maxx = x
            if y < miny:
                miny = y
            if y > maxy:
                maxy = y

    art = out.crop((minx, miny, maxx + 1, maxy + 1))
    aw, ah = art.size

    # square canvas, artwork centred with even padding
    side = max(aw, ah)
    side = int(round(side * (1 + 2 * PAD)))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.alpha_composite(art, ((side - aw) // 2, (side - ah) // 2))

    canvas = canvas.resize((SIZE, SIZE), Image.LANCZOS)
    canvas.save(OUT, optimize=True)
    print(f"ink={ink} art={art.size} canvas={canvas.size} -> {OUT}")


if __name__ == "__main__":
    main()
