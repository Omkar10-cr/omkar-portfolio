"""Prepares the supplied ON monogram for the dark UI.

The upload is black letterforms on a flat #efefef plate. The plate is keyed out
into alpha, the ink is recoloured to the site's cream, and the canvas is trimmed
to the mark with even padding, so it reads on the dark glass header.

Run: python3 scripts/prep_monogram.py
"""
from PIL import Image

SRC = "Black and White Typographic The Dev Logo (2).png"
OUT = "public/omkar-monogram.png"
SIZE = 900
BG = 239.0          # plate value
INK = 0.0           # letterform value
CREAM = (242, 236, 225)
PAD = 0.04


def main():
    im = Image.open(SRC).convert("RGB")
    px = im.load()
    w, h = im.size

    out = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    op = out.load()

    minx, miny, maxx, maxy = w, h, 0, 0
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            lum = (r + g + b) / 3.0
            a = (BG - lum) / (BG - INK)
            a = 0.0 if a < 0 else (1.0 if a > 1 else a)
            if a <= 0.03:
                continue
            op[x, y] = (CREAM[0], CREAM[1], CREAM[2], int(round(a * 255)))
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

    side = int(round(max(aw, ah) * (1 + 2 * PAD)))
    canvas = Image.new("RGBA", (side, side), (0, 0, 0, 0))
    canvas.alpha_composite(art, ((side - aw) // 2, (side - ah) // 2))

    canvas.resize((SIZE, SIZE), Image.LANCZOS).save(OUT, optimize=True)
    print(f"art={art.size} -> {OUT}")


if __name__ == "__main__":
    main()
