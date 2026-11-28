"""Builds public/og-image.png (1200x630) for link previews.

Run: python3 scripts/make_og.py
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter

W, H = 1200, 630
BG = (11, 13, 19)
INK = (245, 247, 250)
MIST = (150, 160, 178)
NEON = (57, 255, 20)
SANS = "/tmp/pc/inter.ttf"
OUT = "public/og-image.png"


def tracked(draw, xy, text, font, fill, tracking):
    x, y = xy
    for ch in text:
        draw.text((x, y), ch, font=font, fill=fill)
        x += draw.textlength(ch, font=font) + tracking


def main():
    img = Image.new("RGB", (W, H), BG)

    # ambient light, matching the site's aurora mesh
    glow = Image.new("RGB", (W, H), BG)
    g = ImageDraw.Draw(glow)
    g.ellipse([-260, -320, 700, 420], fill=(22, 30, 48))
    g.ellipse([700, 240, 1420, 900], fill=(14, 24, 40))
    glow = glow.filter(ImageFilter.GaussianBlur(120))
    img = Image.blend(img, glow, 0.9)

    d = ImageDraw.Draw(img)

    kicker = ImageFont.truetype(SANS, 22)
    head = ImageFont.truetype(SANS, 74)
    sub = ImageFont.truetype(SANS, 26)
    small = ImageFont.truetype(SANS, 21)

    tracked(d, (84, 92), "FULL-STACK WEB DEVELOPER  ·  BENGALURU", kicker, MIST, 5.4)

    d.text((82, 150), "I build and ship", font=head, fill=INK)
    d.text((82, 238), "production web apps", font=head, fill=(158, 169, 188))

    d.line([(84, 380), (168, 380)], fill=NEON, width=3)
    d.text((188, 360), "React · Next.js · Python · Node · MySQL", font=sub, fill=(205, 213, 226))

    d.text(
        (84, 480),
        "Nine projects with live front ends. Client work through Pixel Code.",
        font=small,
        fill=MIST,
    )

    d.ellipse([(86, 540), (98, 552)], fill=NEON)
    tracked(d, (114, 534), "OMKAR-PORTFOLIO-PUBLIC.VERCEL.APP", small, (214, 222, 235), 2.2)

    # the monogram, held on the right
    icon = Image.open("public/icon-512.png").convert("RGBA").resize((264, 264), Image.LANCZOS)
    img.paste(icon, (858, 183), icon)

    img.save(OUT, optimize=True)
    print("wrote", OUT)


if __name__ == "__main__":
    main()
