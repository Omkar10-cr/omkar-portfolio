"""Draws the site icons from the ON monogram (public/omkar-monogram.png).

Run: python3 scripts/make_icons.py   (writes into public/)
"""
from PIL import Image, ImageDraw

MARK = "public/omkar-monogram.png"
SIZE = 1024
BASE = "#0b0d13"
FILL = 0.66          # the mark's width as a fraction of the icon


def make():
    img = Image.new("RGBA", (SIZE, SIZE), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([0, 0, SIZE - 1, SIZE - 1], radius=int(SIZE * 0.22), fill=BASE)

    mark = Image.open(MARK).convert("RGBA")
    box = mark.getbbox()
    if box:
        mark = mark.crop(box)

    target = int(SIZE * FILL)
    ratio = target / mark.width
    mark = mark.resize((target, max(1, int(mark.height * ratio))), Image.LANCZOS)
    img.alpha_composite(mark, ((SIZE - mark.width) // 2, (SIZE - mark.height) // 2))
    return img


def main():
    icon = make()
    icon.resize((512, 512), Image.LANCZOS).save("public/icon-512.png", optimize=True)
    icon.resize((192, 192), Image.LANCZOS).save("public/icon-192.png", optimize=True)
    icon.resize((180, 180), Image.LANCZOS).save("public/apple-touch-icon.png", optimize=True)
    icon.resize((32, 32), Image.LANCZOS).save("public/favicon-32.png", optimize=True)
    icon.resize((512, 512), Image.LANCZOS).save("artifacts/site-icon-512.png")
    print("icons written from", MARK)


if __name__ == "__main__":
    main()
