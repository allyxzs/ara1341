#!/usr/bin/env python3
"""Generate assets/logo.svg, assets/print.png and assets/demo.gif.

Velvet-red cinema room, mirroring the real page: marquee bulbs, glowing
screen with curtains, seat rows, ranked pick cards. PIL only.
"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ASSETS = ROOT / "assets"
ASSETS.mkdir(exist_ok=True)

BG = (20, 3, 10)
VELVET = (125, 18, 38)
VELVET_D = (77, 10, 24)
RED = (194, 36, 63)
GOLD = (232, 182, 76)
CREAM = (255, 233, 201)
SCREEN = (253, 246, 227)
MUTED = (217, 167, 173)
INK = (42, 6, 15)


def font(size, bold=False):
    names = [
        "/usr/share/fonts/truetype/dejavu/DejaVuSerif-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSerif.ttf",
        "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf" if bold
        else "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
    ]
    for name in names:
        try:
            return ImageFont.truetype(name, size)
        except OSError:
            continue
    return ImageFont.load_default()


def center(d, cx, y, text, fnt, fill):
    w = d.textlength(text, font=fnt)
    d.text((cx - w / 2, y), text, font=fnt, fill=fill)


def room(d, W, H, title, meta, story, phase=0, picks=None):
    for yy in range(H):
        t = yy / H
        d.line([(0, yy), (W, yy)], fill=(int(58 - 38 * t), int(8 - 5 * t), int(20 - 10 * t)))
    # marquee
    d.rounded_rectangle([36, 26, W - 36, 92], 18, outline=GOLD, width=3, fill=(24, 4, 12))
    for i in range(16):
        x = 70 + i * ((W - 140) / 15)
        on = (i + phase) % 2 == 0
        d.ellipse([x - 8, 36, x + 8, 52], fill=(255, 217, 138) if on else RED)
    center(d, W / 2, 56, "ARA 1341 · CLASSIC CINEMA GUIDE", font(25, True), CREAM)
    # screen with curtains
    sx0, sy0, sx1, sy1 = 90, 128, W - 90, 128 + int(H * 0.34)
    d.rounded_rectangle([sx0, sy0, sx1, sy1], 14, fill=SCREEN, outline=GOLD, width=2)
    cw = int((sx1 - sx0) * 0.09)
    for side in (sx0, sx1 - cw):
        for i in range(0, cw, 16):
            d.rectangle([side + i, sy0, side + i + 8, sy1], fill=VELVET if (i // 16) % 2 == 0 else VELVET_D)
    center(d, W / 2, sy0 + 26, "TONIGHT'S FEATURE", font(17, True), (138, 90, 29))
    center(d, W / 2, sy0 + 62, title, font(52, True), INK)
    center(d, W / 2, sy0 + 132, meta, font(21), (92, 70, 50))
    center(d, W / 2, sy0 + 172, story, font(21), INK)
    # seats
    y = sy1 + 34
    for r, count in enumerate((9, 11, 13)):
        total = count * 46
        x = (W - total) / 2
        for i in range(count):
            taken = r == 1 and i in (5, 6)
            d.rounded_rectangle([x + i * 46, y + r * 40, x + i * 46 + 38, y + r * 40 + 30],
                                9, fill=GOLD if taken else VELVET, outline=(160, 110, 60))
    if picks:
        cy = y + 3 * 40 + 26
        cw2 = (W - 108) / 3
        for i, (t1, t2) in enumerate(picks):
            x = 36 + i * (cw2 + 18)
            d.rounded_rectangle([x, cy, x + cw2, cy + 118], 16, fill=(52, 8, 20), outline=(150, 90, 70))
            d.text((x + 18, cy + 14), f"#{i + 1}", font=font(19, True), fill=GOLD)
            d.text((x + 18, cy + 44), t1, font=font(24, True), fill=CREAM)
            d.text((x + 18, cy + 80), t2, font=font(18), fill=MUTED)


def make_print():
    W, H = 1280, 860
    img = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(img)
    room(d, W, H, "Casablanca",
         "1942 · Directed by Michael Curtiz · 102 min · Golden age",
         "A cynical café owner must choose between love and virtue.",
         picks=[("Casablanca (1942)", "score 88.47 · romantic"),
                ("City Lights (1931)", "score 87.87 · romantic"),
                ("Vertigo (1958)", "score 74.93 · dark")])
    img.save(ASSETS / "print.png")


def make_gif():
    W, H = 880, 560
    shows = [
        ("Casablanca", "1942 · Michael Curtiz · 102 min",
         "A cynical café owner must choose between love and virtue."),
        ("City Lights", "1931 · Charlie Chaplin · 87 min",
         "A tramp loves a blind flower seller."),
        ("Seven Samurai", "1954 · Akira Kurosawa · 207 min",
         "Farmers hire seven swordsmen to defend their harvest."),
        ("Singin' in the Rain", "1952 · Kelly & Donen · 103 min",
         "Silent stars scramble to survive the arrival of sound."),
    ]
    frames = []
    for i, (title, meta, story) in enumerate(shows):
        for phase in (0, 1):
            img = Image.new("RGB", (W, H), BG)
            d = ImageDraw.Draw(img)
            room(d, W, H, title, meta, story, phase=phase)
            frames.append(img)
    frames[0].save(ASSETS / "demo.gif", save_all=True, append_images=frames[1:],
                   duration=620, loop=0)


def make_logo():
    bulbs = "".join(
        f'<circle cx="{18 + i * 26}" cy="16" r="6" fill="{"#ffd98a" if i % 2 == 0 else "#c2243f"}"/>'
        for i in range(9))
    seats = "".join(
        f'<rect x="{34 + i * 24}" y="150" width="18" height="15" rx="5" fill="{"#e8b64c" if i in (3, 4) else "#a31b34"}"/>'
        for i in range(8))
    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="256" height="192" viewBox="0 0 256 192" role="img" aria-label="ARA 1341 Classic Cinema Guide logo">
<rect width="256" height="192" rx="26" fill="#14030a"/>
<rect x="10" y="6" width="236" height="34" rx="14" fill="none" stroke="#e8b64c" stroke-width="2.5"/>
{bulbs}
<rect x="42" y="54" width="172" height="82" rx="8" fill="#fdf6e3"/>
<rect x="42" y="54" width="18" height="82" fill="#7d1226"/>
<rect x="196" y="54" width="18" height="82" fill="#7d1226"/>
<text x="128" y="94" fill="#2a060f" font-family="Georgia,serif" font-size="30" font-weight="bold" text-anchor="middle">1341</text>
<text x="128" y="120" fill="#8a5a1d" font-family="system-ui,sans-serif" font-size="11" letter-spacing="3" text-anchor="middle">CLASSIC CINEMA</text>
{seats}
</svg>
'''
    (ASSETS / "logo.svg").write_text(svg, encoding="utf-8")


if __name__ == "__main__":
    make_logo()
    make_print()
    make_gif()
    print("assets: logo.svg print.png demo.gif")
