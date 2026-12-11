"""A stylized fir frond (RGBA): a soft stem, paired branchlets, needles drawn as tapered strokes in three greens
with lighter new-growth tips. Clean and graphic rather than photographic."""
import math, random
from PIL import Image, ImageDraw, ImageFilter

def frond(path, seed=3, n=1024, greens=('#1f3d2c', '#2c5a3f', '#3f7a52'), tip='#8fb383'):
    rr = random.Random(seed); S = 2; N = n * S
    im = Image.new('RGBA', (N, N), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    def needle(x, y, ang, ln, w, col):
        dx, dy = math.cos(ang), math.sin(ang); px, py = -dy, dx
        pts = [(x + px * w, y + py * w), (x + dx * ln, y + dy * ln), (x - px * w, y - py * w)]
        d.polygon(pts, fill=col)
    def branch(x0, y0, ang, ln, w, depth):
        steps = int(ln / (4.5 * S)); x, y = x0, y0
        for i in range(steps):
            t = i / max(1, steps - 1); x += math.cos(ang) * 4.5 * S; y += math.sin(ang) * 4.5 * S
            ang += rr.uniform(-0.004, 0.004)
            nl = (0.075 * ln * (1 - 0.5 * t) + 9 * S) * rr.uniform(0.85, 1.1)
            for side in (-1, 1):
                a = ang + side * (0.8 + rr.uniform(-0.12, 0.12))
                col = greens[rr.randrange(3)] if t < 0.78 else (tip if rr.random() < 0.6 else greens[2])
                needle(x, y, a, nl, 4.2 * S, col)
        d.line([(x0, y0), (x, y)], fill='#3e3324', width=max(2, int(w * 0.6)))
        return x, y
    cx = N / 2; y0 = N * 0.97; top = N * 0.05
    body = Image.new('RGBA', (N, N), (0, 0, 0, 0)); bd = ImageDraw.Draw(body)
    bd.polygon([(cx, top + N * 0.03), (cx + N * 0.24, y0 - N * 0.16), (cx, y0 - N * 0.06), (cx - N * 0.24, y0 - N * 0.16)], fill=greens[0] + 'ff' if False else (31, 61, 44, 255))
    body = body.filter(ImageFilter.GaussianBlur(N * 0.012)); im.alpha_composite(body); d = ImageDraw.Draw(im)
    ang = -math.pi / 2; L = y0 - top
    # side branchlets, paired, shorter toward the tip
    k = 0; y = y0 - L * 0.08
    while y > top + L * 0.12:
        t = (y0 - y) / L; bl = L * 0.42 * (1 - t) ** 0.8 + L * 0.06
        for side in (-1, 1):
            a = ang + side * (1.05 - 0.3 * t) + rr.uniform(-0.06, 0.06)
            branch(cx, y, a, bl, 3 * S, 1)
        y -= L * 0.06 * (1 - 0.35 * t); k += 1
    branch(cx, y0, ang, L * 0.95, 5 * S, 0)
    im = im.resize((n, n), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.35))
    im.save(path)

if __name__ == '__main__':
    frond('/home/claude/house/tex/fir_soft_a.png', 3)
    frond('/home/claude/house/tex/fir_soft_b.png', 9, greens=('#244533', '#33654a', '#4b875c'), tip='#a3c095')
    im = Image.open('/home/claude/house/tex/fir_soft_a.png'); bg = Image.new('RGBA', im.size, (236, 228, 214, 255)); bg.alpha_composite(im); bg.convert('RGB').resize((512, 512)).save('/tmp/frond.png')
