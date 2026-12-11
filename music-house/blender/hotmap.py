"""The hotspot map: the house overview with a numbered brass dot on every entry point, eggs as small stars,
and a two-column legend grouped by room."""
import sys, json
from PIL import Image, ImageDraw, ImageFont
img_p, js_p, out_p = sys.argv[1], sys.argv[2], sys.argv[3]
im = Image.open(img_p).convert('RGB'); W, H = im.size
pts = json.load(open(js_p))['overview']
CJK = '/usr/share/fonts/opentype/noto/NotoSansCJK-Medium.ttc'
CJKR = '/usr/share/fonts/opentype/noto/NotoSansCJK-Regular.ttc'
CJKB = '/usr/share/fonts/opentype/noto/NotoSansCJK-Bold.ttc'
DM = '/usr/share/fonts/truetype/google-fonts/ofl/dmsans/DMSans[opsz,wght].ttf'
def font(p, s, idx=2):
    try: return ImageFont.truetype(p, s, index=idx)
    except Exception: return ImageFont.truetype(p, s)
s = W / 1600
BRASS, INK, NAVY, IVORY, MUTED = (214, 178, 108), (38, 30, 24), (27, 31, 46), (241, 234, 220), (170, 164, 178)
PW = int(620 * s); C = Image.new('RGB', (W + PW, H), NAVY); C.paste(im, (0, 0)); d = ImageDraw.Draw(C)
num_f = font(DM, int(17 * s), 0)
spots = [p for p in pts if 'egg' not in p]; eggs = [p for p in pts if 'egg' in p]
r = int(15 * s)
for k, p in enumerate(spots, 1):
    x, y = p['x'] * W, p['y'] * H
    if p.get('hidden'):
        d.ellipse((x - r, y - r, x + r, y + r), fill=(27, 31, 46), outline=BRASS, width=max(2, int(3 * s)))
        d.text((x, y + 1), str(k), font=num_f, fill=BRASS, anchor='mm')
    else:
        d.ellipse((x - r - 2, y - r - 2, x + r + 2, y + r + 2), fill=(255, 248, 232))
        d.ellipse((x - r, y - r, x + r, y + r), fill=BRASS)
        d.text((x, y + 1), str(k), font=num_f, fill=INK, anchor='mm')
import math
def star(cx, cy, R, fill, outline=None):
    pts_ = [(cx + math.cos(-math.pi / 2 + i * math.pi / 5) * (R if i % 2 == 0 else R * 0.45), cy + math.sin(-math.pi / 2 + i * math.pi / 5) * (R if i % 2 == 0 else R * 0.45)) for i in range(10)]
    d.polygon(pts_, fill=fill, outline=outline)
for k, e in enumerate(eggs):
    x, y = e['x'] * W, e['y'] * H
    star(x, y, 15 * s, (255, 248, 232)); star(x, y, 11 * s, (180, 62, 74))
# legend
ROOMS = [('foyer', '门厅'), ('great', '大厅'), ('stage', '舞台'), ('control', '控制室'), ('booth', '录音间'), ('kitchen', '厨房'), ('library', '书房'), ('archive', '档案室')]
title_f, room_f, item_f, obj_f = font(CJKB, int(30 * s)), font(CJKB, int(17 * s)), font(CJK, int(18 * s)), font(CJKR, int(14 * s))
x0 = W + int(36 * s); y = int(38 * s)
d.text((x0, y), '主页入口地图', font=title_f, fill=IVORY); y += int(46 * s)
d.text((x0, y), '每个房间管一件事。实心：总览里就看得到；空心：进了房间才看得见', font=obj_f, fill=MUTED); y += int(40 * s)
colw = (PW - int(72 * s)) // 2; cols = [x0, x0 + colw + int(10 * s)]
blocks = []
for rid, zh in ROOMS:
    items = [(k, p) for k, p in enumerate(spots, 1) if p['room'] == rid]
    blocks.append((zh, items))
# split rooms into two columns with similar heights
lh, hh, gap = int(42 * s), int(30 * s), int(16 * s)
hts = [hh + len(it) * lh + gap for _, it in blocks]
best = min(range(1, len(blocks)), key=lambda i: abs(sum(hts[:i]) - sum(hts[i:])))
ytop = y
for ci, group in enumerate((blocks[:best], blocks[best:])):
    yy = ytop; cx = cols[ci]
    for zh, items in group:
        d.text((cx, yy), zh, font=room_f, fill=BRASS); yy += hh
        for k, p in items:
            rr = int(12 * s); cy = yy + int(10 * s)
            if p.get('hidden'):
                d.ellipse((cx, cy - rr, cx + 2 * rr, cy + rr), outline=BRASS, width=max(2, int(2 * s)))
                d.text((cx + rr, cy + 1), str(k), font=font(DM, int(13 * s), 0), fill=BRASS, anchor='mm')
            else:
                d.ellipse((cx, cy - rr, cx + 2 * rr, cy + rr), fill=BRASS)
                d.text((cx + rr, cy + 1), str(k), font=font(DM, int(13 * s), 0), fill=INK, anchor='mm')
            d.text((cx + 2 * rr + int(10 * s), yy - int(2 * s)), p['zh'], font=item_f, fill=IVORY)
            d.text((cx + 2 * rr + int(10 * s), yy + int(21 * s)), p['obj'], font=obj_f, fill=MUTED)
            yy += lh
        yy += gap
    y = max(y, yy)
y = max(y, ytop + max(sum(hts[:best]), sum(hts[best:]))) + int(4 * s)
d.line((x0, y, W + PW - int(36 * s), y), fill=(70, 74, 96), width=1); y += int(18 * s)
d.text((x0, y), '彩蛋', font=room_f, fill=BRASS); y += hh
for k, e in enumerate(eggs):
    cx = cols[0]; yy = y + k * int(30 * s)
    d2 = ImageDraw.Draw(C)
    R = 9 * s; cxx, cyy = cx + 12 * s, yy + 11 * s
    star(cxx, cyy, R, (180, 62, 74))
    d.text((cx + int(30 * s), yy), e['egg'].split('：')[0], font=item_f, fill=IVORY)
    d.text((cx + int(30 * s) + d.textlength(e['egg'].split('：')[0], font=item_f) + int(8 * s), yy + int(4 * s)), e['egg'].split('：')[1], font=obj_f, fill=MUTED)
C.save(out_p, quality=92)
print('saved', out_p, C.size)
