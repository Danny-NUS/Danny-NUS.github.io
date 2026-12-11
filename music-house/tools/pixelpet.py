"""A pet drawn as pixel art from a few shapes, then outlined like a cosy farm-game sprite; the same drawing,
given depth part by part, becomes a voxel model. Writes <name>.png (sprite, scaled copy) and <name>_vox.json."""
import json, sys, math
import numpy as np
from PIL import Image
W, H = 36, 30
PAL = {'K': '#3b2213', 'D': '#b46a28', 'G': '#d99645', 'L': '#efbd6a', 'C': '#f7dfa6', 'F': '#93531f', 'N': '#1c1210', 'W': '#ffffff', 'P': '#de6f7c', 'S': '#c27c35'}
col = np.full((H, W), '.', dtype='<U1'); part = np.full((H, W), '', dtype=object)

def ell(cx, cy, rx, ry, c, p, shade=None):
    for y in range(H):
        for x in range(W):
            if ((x + 0.5 - cx) / rx) ** 2 + ((y + 0.5 - cy) / ry) ** 2 <= 1:
                cc = c
                if shade: cc = shade(x, y, c)
                col[y, x] = cc; part[y, x] = p
def rect(x0, y0, x1, y1, c, p):
    for y in range(y0, y1 + 1):
        for x in range(x0, x1 + 1): col[y, x] = c; part[y, x] = p
def line(x0, y0, x1, y1, r, c, p, tip=None):
    n = int(max(abs(x1 - x0), abs(y1 - y0)) * 3) + 1
    for k in range(n + 1):
        t = k / n; cx = x0 + (x1 - x0) * t; cy = y0 + (y1 - y0) * t
        ell(cx, cy, r * (1 - 0.35 * t), r * (1 - 0.35 * t), tip if (tip and t > 0.6) else c, p)

top_light = lambda cy: (lambda x, y, c: 'L' if y < cy - 1 else ('S' if y > cy + 2 else c))
# far side first
rect(9, 19, 11, 26, 'F', 'leg_far'); rect(22, 19, 24, 26, 'F', 'leg_far')
line(7, 15, 2, 7, 2.2, 'G', 'tail', tip='L')
ell(14.5, 15.5, 9.5, 5.0, 'G', 'body', shade=lambda x, y, c: 'L' if y < 12 else ('C' if y > 18 else c))
ell(10, 18, 3.6, 3.8, 'G', 'thigh', shade=lambda x, y, c: 'S' if x < 8 else c)
rect(10, 20, 12, 26, 'G', 'leg_near'); rect(10, 27, 13, 27, 'C', 'leg_near')
rect(24, 18, 26, 26, 'G', 'leg_near'); rect(24, 27, 27, 27, 'C', 'leg_near')
rect(9, 27, 12, 27, 'F', 'leg_far') if False else None
ell(23.5, 14.5, 4.2, 4.6, 'C', 'chest')
ell(24, 11, 3.6, 3.8, 'G', 'neck')
ell(27.5, 8.2, 5.4, 5.0, 'G', 'head', shade=lambda x, y, c: 'L' if y < 6 else c)
ell(32.2, 10.2, 3.1, 2.3, 'C', 'snout')
ell(24.2, 9.6, 2.3, 4.4, 'D', 'ear')
# face
col[6, 29] = 'N'; col[6, 30] = 'N'; col[7, 29] = 'N'; col[7, 30] = 'N'; col[6, 29] = 'W'
col[9, 34] = 'N'; col[9, 35] = 'N'; col[10, 34] = 'N'
col[12, 31] = 'N'; col[12, 32] = 'N'; col[12, 33] = 'N'; col[13, 32] = 'P'; col[13, 33] = 'P'
for (x, y) in [(28, 6)]: part[y, x] = 'head'
# tidy: drop lone pixels that stick out of an edge (they read as notches once outlined)
for _ in range(2):
    for y in range(1, H - 1):
        for x in range(1, W - 1):
            if col[y, x] != '.' and col[y - 1, x] == '.' and col[y, x - 1] == '.' and col[y, x + 1] == '.': col[y, x] = '.'
# outline: every empty cell touching a filled one
filled = col != '.'
out = col.copy()
for y in range(H):
    for x in range(W):
        if filled[y, x]: continue
        if any(0 <= y + dy < H and 0 <= x + dx < W and filled[y + dy, x + dx] for dx, dy in ((1, 0), (-1, 0), (0, 1), (0, -1))):
            out[y, x] = 'K'
# inner lines where a near part sits over the body (legs, ear edge), as in hand-drawn sprites
for y in range(1, H - 1):
    for x in range(1, W - 1):
        if part[y, x] in ('ear',) and part[y, x - 1] not in ('ear', '') and out[y, x - 1] != 'K': out[y, x - 1] = 'D'
name = sys.argv[1] if len(sys.argv) > 1 else 'golden'
rgba = np.zeros((H, W, 4), np.uint8)
for y in range(H):
    for x in range(W):
        c = out[y, x]
        if c == '.': continue
        h = PAL[c].lstrip('#'); rgba[y, x] = [int(h[i:i + 2], 16) for i in (0, 2, 4)] + [255]
img = Image.fromarray(rgba, 'RGBA'); img.save(f'/home/claude/house/web/build/pixel/{name}.png')
img.resize((W * 12, H * 12), Image.NEAREST).save(f'/home/claude/house/web/build/pixel/{name}_x12.png')
# voxels: each drawn pixel becomes a run of voxels across the body's depth, shaped by its part
DEPTH = {'body': 5.5, 'thigh': 4.5, 'chest': 4.5, 'neck': 3.6, 'head': 4.4, 'snout': 2.4, 'tail': 1.2, 'leg_near': 1.2, 'leg_far': 1.2, 'ear': 0.8}
CENTRE = {'leg_near': 3.0, 'leg_far': -3.0, 'ear': 4.2}
vox = []
cy_of = {'body': 15.5, 'thigh': 18, 'chest': 14.5, 'neck': 11, 'head': 8.2, 'snout': 10.2}
for y in range(H):
    for x in range(W):
        c = out[y, x]; p = part[y, x]
        if c == '.' or c == 'K': continue
        d = DEPTH.get(p, 1.0); z0 = CENTRE.get(p, 0.0)
        if p in cy_of:                                           # rounded cross-section: thinner toward top and bottom
            ry = {'body': 5.0, 'thigh': 3.8, 'chest': 4.6, 'neck': 3.8, 'head': 5.0, 'snout': 2.3}[p]
            t = min(1, abs(y + 0.5 - cy_of[p]) / ry); d = max(1.0, d * math.sqrt(max(0, 1 - t * t * 0.85)))
        zs = [z0] if d <= 1.2 else list(np.arange(-d + 0.5, d, 1.0) + z0)
        for z in zs:
            zz = int(round(z))
            vox.append([x, H - 1 - y, zz, c])
            if p == 'ear': vox.append([x, H - 1 - y, -zz, c])
# face details on the far side too (eyes, nose), mirrored
json.dump({'size': [W, H], 'voxels': vox, 'palette': PAL}, open(f'/home/claude/house/web/build/pixel/{name}_vox.json', 'w'))
print('voxels', len(vox))
