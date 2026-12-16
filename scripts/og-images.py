# Draws the 1200x630 share images (og:image) for the hub and each app.
#
#   python3 scripts/og-images.py <folder with the app icons>
#
# The icons are the App Store artwork (512x512), named after the app's folder
# (gloura.png, maxme.png, ...), and koza.png for the hub (koza-lab.co's
# favicon-192.png). Writes og/<app>.png. Needs Pillow and macOS's Avenir Next.
import sys
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
ICONS = Path(sys.argv[1])
OUT = ROOT / 'og'
FONT = '/System/Library/Fonts/Avenir Next.ttc'

# Name and line as the App Store and llms.txt give them.
CARDS = {
    'hub': ('Koza Lab apps', 'Six iPhone apps from Canggu, Bali', 'koza.png'),
    'gloura': ('Gloura', 'AI skin coach: Glow Score, routine and ingredient checker', 'gloura.png'),
    'maxme': ('MaxMe', 'Glow-up coach: a face scan turned into a daily plan', 'maxme.png'),
    'taller': ('TallerBoost', 'Height tracking, posture and daily habits', 'taller.png'),
    'focusbuddy': ('Focus Buddy', 'ADHD timer: a short routine for how you feel, then focus', 'focusbuddy.png'),
    'dailybites': ('Daily Bites', 'Key ideas from 500 nonfiction books, a few minutes a day', 'dailybites.png'),
    'baliguide': ('Bali Guide', 'Events with tickets and homes to rent or buy in Bali', 'baliguide.png'),
}

W, H = 1200, 630
BG = (10, 10, 13)
FG = (245, 245, 247)
MUTED = (160, 162, 170)


def font(size, index):
    # Avenir Next.ttc: 0 Bold, 7 Regular, 5 Medium (macOS 14+ order).
    return ImageFont.truetype(FONT, size, index=index)


def wrap(draw, text, f, width):
    lines, line = [], ''
    for word in text.split():
        test = f'{line} {word}'.strip()
        if draw.textlength(test, font=f) <= width:
            line = test
        else:
            lines.append(line)
            line = word
    return lines + [line]


def rounded(icon, size):
    icon = icon.convert('RGBA').resize((size, size), Image.LANCZOS)
    mask = Image.new('L', (size, size), 0)
    ImageDraw.Draw(mask).rounded_rectangle((0, 0, size, size), radius=int(size * 0.225), fill=255)
    icon.putalpha(mask)
    return icon


OUT.mkdir(exist_ok=True)
for key, (name, line, icon_file) in CARDS.items():
    img = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(img)
    size = 300
    icon = rounded(Image.open(ICONS / icon_file), size)
    img.paste(icon, (90, (H - size) // 2), icon)
    x, width = 450, W - 450 - 80
    title = font(76, 0)
    body = font(36, 7)
    small = font(26, 5)
    body_lines = wrap(draw, line, body, width)
    block = 92 + len(body_lines) * 50 + 70
    y = (H - block) // 2
    draw.text((x, y), name, font=title, fill=FG)
    y += 104
    for l in body_lines:
        draw.text((x, y), l, font=body, fill=MUTED)
        y += 50
    draw.text((x, y + 30), 'get.koza-lab.co  ·  iPhone  ·  App Store', font=small, fill=MUTED)
    img.save(OUT / f'{key}.png', optimize=True)
    print(OUT / f'{key}.png')
