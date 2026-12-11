"""Procedural PBR texture library for the Music House.

Every map is generated here from noise and geometry, so the set is ours to tune and ship.
Outputs go to tex/<name>_col.jpg (sRGB colour), _nrm.png (OpenGL / glTF tangent normal),
_rgh.jpg (linear roughness). Tiling maps are seamless by construction (FFT noise, periodic patterns).
"""
import os, sys, math, time
import numpy as np, cv2
from scipy import ndimage

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex')
os.makedirs(OUT, exist_ok=True)
F32 = np.float32


# ------------------------------------------------------------------ helpers
def hexrgb(h):
    h = h.lstrip('#'); return np.array([int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)], F32)

def lerp(a, b, t):
    t = np.asarray(t, F32)
    if t.ndim == 2 and np.ndim(a) and np.shape(a)[-1] == 3: t = t[..., None]
    return a + (b - a) * t

def sstep(e0, e1, x):
    t = np.clip((x - e0) / (e1 - e0), 0, 1); return t * t * (3 - 2 * t)

def std(a):
    a = a - a.mean(); return (a / (a.std() + 1e-9)).astype(F32)

def spectral(n, beta=2.0, seed=0, m=None, ax=1.0, ay=1.0, angle=0.0, fmin=0.0, fmax=None):
    """Seamless Gaussian noise with a power-law spectrum. ay > ax stretches features along y."""
    m = m or n
    w = np.random.default_rng(seed).standard_normal((m, n)).astype(F32)
    fy = (np.fft.fftfreq(m) * m)[:, None]; fx = (np.fft.fftfreq(n) * n)[None, :]
    if angle:
        c, s = math.cos(angle), math.sin(angle); fx, fy = fx * c + fy * s, -fx * s + fy * c
    f = np.sqrt((fx * ax) ** 2 + (fy * ay) ** 2); f[0, 0] = 1
    filt = f ** (-beta / 2)
    if fmin: filt = filt * sstep(fmin * 0.7, fmin, f)
    if fmax: filt = filt * np.exp(-(f / fmax) ** 4)
    filt[0, 0] = 0
    return std(np.real(np.fft.ifft2(np.fft.fft2(w) * filt)))

def remap(img, mx, my):
    return cv2.remap(img.astype(F32), mx.astype(F32), my.astype(F32), cv2.INTER_LINEAR, borderMode=cv2.BORDER_WRAP)

def grid(n, m=None):
    m = m or n; y, x = np.mgrid[0:m, 0:n].astype(F32); return x, y

def normal(h, strength):
    dx = (np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5 * strength
    dy = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5 * strength
    n = np.stack([-dx, dy, np.ones_like(h)], -1); n /= np.linalg.norm(n, axis=-1, keepdims=True)
    return n * 0.5 + 0.5

def blend_normals(a, b):
    """Whiteout blend of two encoded normal maps."""
    na, nb = a * 2 - 1, b * 2 - 1
    n = np.stack([na[..., 0] + nb[..., 0], na[..., 1] + nb[..., 1], na[..., 2] * nb[..., 2]], -1)
    n /= np.linalg.norm(n, axis=-1, keepdims=True); return n * 0.5 + 0.5

def save(name, col=None, nrm=None, rgh=None, alpha=None):
    if col is not None:
        c = (np.clip(col, 0, 1) * 255 + 0.5).astype(np.uint8)
        if alpha is not None:
            a = (np.clip(alpha, 0, 1) * 255 + 0.5).astype(np.uint8)
            cv2.imwrite(f'{OUT}/{name}_col.png', np.dstack([c[..., ::-1], a]))
        else:
            cv2.imwrite(f'{OUT}/{name}_col.jpg', c[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 93])
    if nrm is not None:
        cv2.imwrite(f'{OUT}/{name}_nrm.png', (np.clip(nrm, 0, 1) * 255 + 0.5).astype(np.uint8)[..., ::-1])
    if rgh is not None:
        cv2.imwrite(f'{OUT}/{name}_rgh.jpg', (np.clip(rgh, 0, 1) * 255 + 0.5).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 93])

def shade(col, h, k):
    """Darken crevices: a cheap cavity term baked into colour."""
    return col * (1 - k + k * np.clip(h, 0, 1))[..., None]


# ------------------------------------------------------------------ woods
def pores_map(n, count, seed, lmin=6, lmax=34, density=None):
    """Fine vertical pore dashes, drawn crisp and wrapped."""
    r = np.random.default_rng(seed); img = np.zeros((n, n), np.uint8)
    xs, ys = r.uniform(0, n, count), r.uniform(0, n, count)
    if density is not None:
        keep = r.uniform(0, 1, count) < density[ys.astype(int) % n, xs.astype(int) % n]; xs, ys = xs[keep], ys[keep]
    ls = r.uniform(lmin, lmax, len(xs)); sl = r.normal(0, 0.02, len(xs))
    for x0, y0, L, k in zip(xs, ys, ls, sl):
        for ox in (0, -n, n):
            for oy in (0, -n, n):
                xa, ya = x0 + ox, y0 + oy
                if -40 < xa < n + 40 and -60 < ya < n + 60:
                    cv2.line(img, (int(xa * 4), int(ya * 4)), (int((xa + k * L) * 4), int((ya + L) * 4)), int(r.uniform(120, 255)), 1, cv2.LINE_AA, 2)
    return img.astype(F32) / 255

def walnut(n=2048, seed=1):
    x, y = grid(n); u, v = x / n, y / n
    warp = spectral(n, 4.2, seed, ay=2.5) * 0.8 + spectral(n, 3.0, seed + 1, ay=6) * 0.12
    cath = 0.7 * np.sin(2 * np.pi * (v * 2 + 0.12 * spectral(n, 3, seed + 2, ay=4))) * np.exp(-((u - 0.5) * 2.6) ** 2)
    t = u * 30 + warp + cath
    f = t - np.floor(t)
    late = sstep(0.62, 0.86, f) * (1 - sstep(0.9, 1.0, f))
    figure = sstep(0.3, 1.6, spectral(n, 2.2, seed + 3, ay=16))          # lighter caramel streaks
    tone = spectral(n, 3.2, seed + 4, ay=3)
    pores = pores_map(n, 60000, seed + 5, 8, 40, density=0.35 + 0.65 * late)
    early, latec, light = hexrgb('#5f402b'), hexrgb('#362215'), hexrgb('#775233')
    col = lerp(early, latec, late * 0.9)
    col = lerp(col, light, figure * 0.35 * (1 - late))
    col = col * (1 + 0.06 * tone)[..., None]
    col = lerp(col, col * hexrgb('#a993a7') * 1.18, 0.1 * sstep(0.6, 1.8, tone))
    col = col * (1 - 0.38 * pores)[..., None]
    h = -pores * 1.0 - late * 0.2
    rgh = 0.42 + 0.18 * pores + 0.03 * late
    nrm = normal(ndimage.gaussian_filter(h, 0.6, mode='wrap'), 1.4)
    save('walnut', col, nrm, rgh)
    s = (x % (n / 40)) / (n / 40)
    reed = np.sqrt(np.clip(1 - ((s - 0.5) / 0.47) ** 2, 0, 1))
    nf = blend_normals(normal(reed * 9.0, 1.0), nrm)
    save('walnut_fluted', col * (0.8 + 0.2 * reed)[..., None], nf, rgh + 0.05 * (1 - reed))

def oak_floor(n=2048, seed=11):
    """Pale white-oak planks, 2.4 m tile, 0.2 m wide boards running along u."""
    x, y = grid(n)
    rows = 12; ph = n / rows
    r = np.random.default_rng(seed)
    row = (y // ph).astype(int)
    pid = np.zeros((n, n), int); ofs = np.zeros((rows * 40, 3), F32); k = 0
    for i in range(rows):
        start = r.uniform(0, n); cuts = [start]
        while cuts[-1] < start + n: cuts.append(cuts[-1] + r.uniform(0.38, 0.95) * n)
        xs = (x[0] - start) % n; edges = np.array(cuts) - start
        idx = np.searchsorted(edges, xs, side='right') - 1
        for j in range(len(cuts)): ofs[k + j] = [r.uniform(0, n), r.uniform(0, n), r.normal(0, 1)]
        ys = np.where(row[:, 0] == i)[0]; pid[ys[0]:ys[-1] + 1, :] = (idx + k)[None, :]
        k += len(cuts)
    cath = spectral(n, 3.2, seed + 2, ax=3, ay=1)
    gx = ((x + ofs[pid, 0]) % n).astype(F32); gy = ((y + ofs[pid, 1]) % n).astype(F32)
    t = gy / n * 64 + remap(cath, gx, gy) * 2.6
    lines = 1 - sstep(0.0, 0.16, np.abs(t - np.round(t)))
    fine = remap(spectral(n, 1.0, seed + 1, ax=40, ay=1), gx, gy)
    rays = remap(sstep(2.0, 2.8, spectral(n, 0.8, seed + 3, ax=10, ay=1, fmin=60)), gx, gy)
    pores = np.ascontiguousarray(pores_map(n, 26000, seed + 6, 6, 30).T)
    pores = remap(pores, gx, gy)
    tone = ofs[pid, 2]
    base, dark, light = hexrgb('#dac7a6'), hexrgb('#b4936a'), hexrgb('#eadbc0')
    col = lerp(base, dark, np.clip(0.42 * lines + 0.05 * fine, 0, 1))
    col = lerp(col, light, 0.45 * rays)
    col = col * (1 - 0.16 * pores)[..., None]
    col = col * (1 + 0.05 * tone)[..., None] * (1 + 0.025 * spectral(n, 3, seed + 4))[..., None]
    yy = (y % ph) / ph; edge_y = np.minimum(yy, 1 - yy) * ph
    left = np.roll(pid, 1, 1) != pid; ex = ndimage.distance_transform_edt(~(left | np.roll(left, -1, 1)))
    edge = np.minimum(edge_y, ex)
    bevel = sstep(0, 2.2, edge)
    col = col * (0.72 + 0.28 * bevel)[..., None]
    h = bevel * 2.5 - lines * 0.15 - pores * 0.35
    rgh = 0.5 + 0.08 * pores + 0.1 * (1 - bevel)
    save('oak_floor', col, normal(h, 1.0), rgh)

# ------------------------------------------------------------------ walls and stone
def limewash(n=2048, seed=21):
    clouds = spectral(n, 3.4, seed) * 0.6 + spectral(n, 2.4, seed + 1) * 0.4
    s1 = spectral(n, 2.0, seed + 2, ax=1, ay=7, angle=0.5, fmin=6); s2 = spectral(n, 2.0, seed + 3, ax=1, ay=7, angle=-0.6, fmin=6)
    strokes = np.tanh(s1 * 0.8) * 0.6 + np.tanh(s2 * 0.8) * 0.4
    grain = spectral(n, 0.4, seed + 4, fmin=200)
    base = hexrgb('#ece5d9')
    col = base * (1 + 0.035 * clouds + 0.018 * strokes + 0.01 * grain)[..., None]
    col = lerp(col, col * hexrgb('#f3ead9') / hexrgb('#ece5d9'), 0.4 * sstep(0, 2, clouds))
    h = strokes * 0.5 + grain * 0.25 + clouds * 0.2
    rgh = 0.9 + 0.04 * strokes
    save('limewash', col, normal(h, 0.9), rgh)

def marble(n=2048, seed=31):
    x, y = grid(n); u, v = x / n, y / n
    w1 = spectral(n, 4.0, seed) * 0.5 + spectral(n, 2.8, seed + 1) * 0.08
    t = np.sin(2 * np.pi * (u * 1 + v * 2) + w1 * 3.2)
    major = ndimage.gaussian_filter((1 - sstep(0.0, 0.22, np.abs(t))) ** 1.4, 1.5, mode='wrap')
    halo = 1 - sstep(0.0, 0.75, np.abs(t))
    w2 = spectral(n, 3.6, seed + 2) * 0.5 + spectral(n, 2.4, seed + 6) * 0.06
    t2 = np.sin(2 * np.pi * (u * 3 - v * 1) + w2 * 4.5)
    minor = (1 - sstep(0.0, 0.05, np.abs(t2))) * sstep(-0.4, 0.6, spectral(n, 3, seed + 3))
    cloud = spectral(n, 3.4, seed + 4)
    base = hexrgb('#f0ece6')
    col = base * (1 - 0.025 * cloud)[..., None]
    col = lerp(col, hexrgb('#857b70'), major * (0.75 + 0.25 * sstep(-1, 1, spectral(n, 2.6, seed + 5))))
    col = lerp(col, hexrgb('#cfc6ba'), halo * 0.22)
    col = lerp(col, hexrgb('#b8a383'), major * 0.25 * sstep(0, 1.5, cloud))
    col = lerp(col, hexrgb('#a59c92'), minor * 0.55)
    rgh = 0.12 + 0.05 * major + 0.02 * cloud
    save('marble', col, normal(-major * 0.15, 1.0), rgh)

def limestone(n=2048, seed=41):
    """Honed limestone, 2.4 m tile of 1.2 x 0.6 m stones."""
    x, y = grid(n)
    base = hexrgb('#e3dccf'); r = np.random.default_rng(seed)
    cw, ch = n / 2, n / 4
    ix, iy = (x // cw).astype(int), (y // ch).astype(int)
    tone = r.normal(0, 1, (4, 2))[iy, ix]
    mott = spectral(n, 2.6, seed) ; speck = spectral(n, 0.3, seed + 1, fmin=300)
    fos = sstep(2.4, 3.2, spectral(n, 1.2, seed + 2, fmin=80))
    col = base * (1 + 0.025 * tone + 0.015 * mott + 0.03 * speck)[..., None]
    col = lerp(col, hexrgb('#c9bda9'), fos * 0.6)
    ex = np.minimum(x % cw, cw - x % cw); ey = np.minimum(y % ch, ch - y % ch); e = np.minimum(ex, ey)
    joint = 1 - sstep(0.8, 2.4, e)
    col = lerp(col, hexrgb('#b5aa98'), joint * 0.8)
    rgh = 0.5 + 0.06 * mott + 0.2 * joint
    save('limestone', col, normal(-joint * 2 + speck * 0.05 - fos * 0.1, 1.0), rgh)

# ------------------------------------------------------------------ textiles
def boucle(n=1024, seed=51):
    a = spectral(n, 0.2, seed, fmin=70, fmax=130); b = spectral(n, 0.2, seed + 1, fmin=120, fmax=220)
    loops = sstep(-0.2, 1.4, a) * 0.7 + sstep(0.2, 1.6, b) * 0.4
    h = ndimage.gaussian_filter(loops, 0.8, mode='wrap')
    base = hexrgb('#e8e0d2')
    col = shade(base * (1 + 0.02 * spectral(n, 2.5, seed + 2))[..., None] * np.ones((n, n, 1), F32), h / max(h.max(), 1e-6), 0.28)
    save('boucle', col, normal(h, 3.0), 0.97 + 0 * h)

def linen(n=1024, seed=61, color='#e2d8c6', name='linen'):
    x, y = grid(n); th = 8.0
    i, j = (x // th).astype(int), (y // th).astype(int)
    sx, sy = (x % th) / th, (y % th) / th
    r = np.random.default_rng(seed)
    slubx = 1 + 0.35 * spectral(n, 2.0, seed, ax=1, ay=12)        # warp yarns vary in thickness along their length
    sluby = 1 + 0.35 * spectral(n, 2.0, seed + 1, ax=12, ay=1)
    warp = np.cos(np.pi * (sx - 0.5)) ** 2 * slubx
    weft = np.cos(np.pi * (sy - 0.5)) ** 2 * sluby
    up = ((i + j) % 2 == 0)
    h = np.where(up, warp * (0.6 + 0.4 * np.sin(np.pi * sy)), weft * (0.6 + 0.4 * np.sin(np.pi * sx)))
    ytone = r.normal(0, 1, n // int(th) + 1)
    tone = np.where(up, ytone[i], ytone[j] * 0.8)
    base = hexrgb(color)
    col = shade(base * (1 + 0.035 * tone + 0.02 * spectral(n, 2.6, seed + 2))[..., None], h / h.max(), 0.3)
    save(name, col, normal(h, 2.0), 0.93 + 0.03 * (1 - h / h.max()))

def velvet(n=1024, seed=71):
    crush = spectral(n, 2.6, seed, ax=1, ay=2.5) * 0.7 + spectral(n, 1.6, seed + 1, ax=1, ay=4) * 0.3
    pile = spectral(n, 0.3, seed + 2, fmin=250)
    for name, c in (('velvet_green', '#2b4a3b'), ('velvet_wine', '#5f1f2b')):
        col = hexrgb(c) * (1 + 0.09 * np.tanh(crush) + 0.02 * pile)[..., None]
        save(name, col, None, None)
    save('velvet', None, normal(crush * 0.6 + pile * 0.1, 1.0), 0.8 + 0.08 * np.tanh(crush))

def knit(n=1024, seed=81):
    """Stockinette: columns of V-shaped stitches."""
    x, y = grid(n); cw, ch = n / 16, n / 20
    s, t = (x % cw) / cw, (y % ch) / ch
    def lobe(cx, ang):
        c, si = math.cos(ang), math.sin(ang); dx, dy = s - cx, t - 0.5
        a = (dx * c - dy * si) / 0.24; b = (dx * si + dy * c) / 0.62
        return np.clip(1 - (a * a + b * b), 0, 1) ** 0.6
    h = np.maximum(lobe(0.29, 0.38), lobe(0.71, -0.38))
    ply = 0.5 + 0.5 * np.sin((s * 3 + t * 9) * 2 * np.pi)
    h = h * (0.9 + 0.1 * ply) + 0.03 * spectral(n, 1, seed)
    for name, c in (('knit_cream', '#efe7d8'), ('knit_wine', '#6a2230'), ('knit_green', '#2d4b3c'), ('cashmere_rust', '#9c5232')):
        col = shade(hexrgb(c) * (1 + 0.03 * spectral(n, 2.4, seed + 1))[..., None], h, 0.35)
        save(name, col, None, None)
    save('knit', None, normal(h, 3.5), 0.95 + 0 * h)

def wool_loop(n=1024, seed=91):
    """Charcoal loop-pile wool for studio and library rugs, heathered."""
    x, y = grid(n); cw = n / 128
    j = (y // cw).astype(int); xo = x + (j % 2) * cw / 2
    i = (xo // cw).astype(int) % 128
    s, t = (xo % cw) / cw, (y % cw) / cw
    h = np.clip(1 - ((s - 0.5) ** 2 + (t - 0.5) ** 2) * 3.2, 0, 1) ** 0.7
    h = h * (0.8 + 0.2 * spectral(n, 1.5, seed))
    r = np.random.default_rng(seed); pick = r.integers(0, 3, (130, 130))[j, i]
    h = ndimage.gaussian_filter(h, 0.7, mode='wrap')
    tones = np.stack([hexrgb('#2f3033'), hexrgb('#3e3f43'), hexrgb('#4b4b4f')])
    col = shade(tones[pick] * (1 + 0.04 * spectral(n, 2.8, seed + 1))[..., None], h, 0.4)
    save('wool_charcoal', col, normal(h, 2.5), 0.98 + 0 * h)

# ------------------------------------------------------------------ metals, paper, leather
def brass(n=1024, seed=101):
    lines = spectral(n, 0.8, seed, ax=60, ay=1)
    col = hexrgb('#c7a46d') * (1 + 0.03 * lines + 0.03 * spectral(n, 3, seed + 1))[..., None]
    save('brass', col, normal(lines * 0.05, 1.0), 0.3 + 0.07 * np.tanh(lines))

def black_steel(n=512, seed=111):
    peel = spectral(n, 1.6, seed, fmin=20)
    save('black_steel', hexrgb('#1b1b1c') * (1 + 0.04 * peel)[..., None] * np.ones((n, n, 1), F32), normal(peel * 0.12, 1.0), 0.52 + 0.04 * peel)

def kraft(n=1024, seed=121):
    fib = spectral(n, 1.0, seed, ax=6, ay=1, angle=0.3) * 0.5 + spectral(n, 1.0, seed + 1, ax=6, ay=1, angle=-1.1) * 0.5
    blot = spectral(n, 2.8, seed + 2)
    col = hexrgb('#c29f74') * (1 + 0.05 * fib + 0.05 * blot)[..., None]
    save('kraft', col, normal(fib * 0.2, 1.0), 0.85 + 0.03 * fib)

def leather(n=1024, seed=131):
    pts = np.random.default_rng(seed).uniform(0, n, (2600, 2))
    from scipy.spatial import cKDTree
    tile = np.concatenate([pts + [dx, dy] for dx in (-n, 0, n) for dy in (-n, 0, n)])
    x, y = grid(n); d, _ = cKDTree(tile).query(np.stack([x.ravel(), y.ravel()], -1), k=2)
    edge = (d[:, 1] - d[:, 0]).reshape(n, n)
    h = sstep(0, 9, edge) * 0.6 + 0.4 + 0.1 * spectral(n, 1.5, seed)
    col = shade(hexrgb('#6b5444') * (1 + 0.05 * spectral(n, 2.6, seed + 1))[..., None], h, 0.12)
    save('leather', col, normal(h, 1.6), 0.5 + 0.1 * (1 - h))

def lacquer(n=512, seed=141):
    swirl = spectral(n, 1.2, seed, ax=1, ay=8, angle=0.7) * 0.5 + spectral(n, 1.2, seed + 1, ax=1, ay=8, angle=-0.4) * 0.5
    save('lacquer', None, None, 0.06 + 0.02 * sstep(1.0, 2.5, swirl))

# ------------------------------------------------------------------ the Persian rug (one image, not tiled)
def persian(KW=352, KH=400, px=5, seed=151, flat=False):
    """A faded Heriz / Serapi: geometric, drawn knot by knot on a KW x KH grid, then knotted up."""
    r = np.random.default_rng(seed)
    P = {k: hexrgb(v) for k, v in dict(rust='#a04e38', rust2='#8c4231', indigo='#283452', indigo2='#33405f', ivory='#e7d9bd', wine='#6c2733',
                                       gold='#c69b57', green='#5b6c50', camel='#b88b5f', brown='#3d2b24', sky='#7f95a8').items()}
    y, x = np.mgrid[0:KH, 0:KW]; cx, cy = (KW - 1) / 2, (KH - 1) / 2
    col = np.empty((KH, KW, 3), F32); col[:] = P['rust']
    abr = ndimage.gaussian_filter1d(np.cumsum(r.normal(0, 1, KH)), 10); abr = (abr - abr.mean()) / (abr.std() + 1e-9)
    col = lerp(col, P['rust2'], np.clip(0.4 + 0.3 * abr, 0, 1)[:, None].repeat(KW, 1))
    def put(mask, c, a=1.0):
        nonlocal col; m = np.clip(mask.astype(F32), 0, 1) * a; col = col * (1 - m[..., None]) + P[c] * m[..., None]
    d = np.minimum(np.minimum(x, KW - 1 - x), np.minimum(y, KH - 1 - y))
    B = 46                                     # border depth in knots
    fx, fy = np.abs(x - cx), np.abs(y - cy)
    # ---------- field: spandrels, medallion, pendants, scattered motifs
    inf = d >= B
    cxd, cyd = np.minimum(x - B, KW - 1 - B - x), np.minimum(y - B, KH - 1 - B - y)
    sp = (cxd + cyd)
    step = lambda v, q=3: (v // q) * q
    spand = inf & (step(cxd) + step(cyd) < 66)
    put(spand, 'ivory'); put(inf & (np.abs(step(cxd) + step(cyd) - 66) < 3), 'indigo')
    put(inf & (np.abs(step(cxd) + step(cyd) - 58) < 2), 'wine')
    rx, ry = 92.0, 118.0
    md = step(fx, 2) / rx + step(fy, 2) / ry
    put(md < 1.06, 'ivory'); put(md < 1.0, 'indigo'); put(md < 0.74, 'ivory'); put(md < 0.70, 'rust2')
    put(md < 0.46, 'ivory'); put(md < 0.42, 'indigo2'); put(md < 0.2, 'gold')
    put((md < 0.16) & ((fx < 2) | (fy < 2)), 'ivory'); put(md < 0.06, 'wine')
    # hooks along the medallion edge
    along = (x + y) % 10; hk = (md >= 1.06) & (md < 1.16) & (along < 3) & (((x - y) % 10) < 3)
    put(hk, 'ivory')
    # little rosettes inside the indigo band of the medallion
    for k in range(16):
        a = 2 * np.pi * k / 16; px0, py0 = cx + np.cos(a) * rx * 0.86 * 0.62, cy + np.sin(a) * ry * 0.86 * 0.62
        m = (np.abs(x - px0) + np.abs(y - py0) < 4); put(m, 'gold'); put(np.abs(x - px0) + np.abs(y - py0) < 2, 'wine')
    for sgn in (-1, 1):
        py = cy + sgn * 152; pd = step(np.abs(x - cx), 2) / 24 + step(np.abs(y - py), 2) / 28
        put(pd < 1.12, 'ivory'); put(pd < 1.0, 'indigo'); put(pd < 0.55, 'gold'); put(pd < 0.25, 'wine')
        put((np.abs(x - cx) < 2) & (np.minimum(y, py) < np.maximum(y, py)) & ((y - cy) * sgn > ry - 2) & ((y - py) * sgn < -26), 'ivory')
        crown = (np.abs(x - cx) < 14) & ((y - py) * sgn > 26) & ((y - py) * sgn < 32) & ((x % 4) < 2); put(crown, 'ivory')
    # scattered angular motifs over the open field
    free = inf & ~spand & (md > 1.25)
    for gy0 in range(B + 10, KH - B - 6, 22):
        for gx0 in range(B + 10, KW - B - 6, 22):
            jx, jy = gx0 + r.integers(-3, 4), gy0 + r.integers(-3, 4)
            if not free[min(jy, KH - 1), min(jx, KW - 1)]: continue
            kind = r.integers(0, 4); c1 = ['indigo', 'ivory', 'green', 'gold', 'wine', 'camel'][r.integers(0, 6)]
            ax, ay = np.abs(x - jx), np.abs(y - jy); near = (ax < 7) & (ay < 7)
            if kind == 0: put(near & ((ax < 2) & (ay < 6) | (ay < 2) & (ax < 6)), c1); put(near & (ax < 1) & (ay < 1), 'ivory' if c1 != 'ivory' else 'wine')
            elif kind == 1: put(near & (ax + ay < 5), c1); put(near & (ax + ay < 2), 'rust2')
            elif kind == 2: put(near & ((ax == ay) & (ax < 5) | (ax < 1) & (ay < 6)), c1)
            else: put(near & ((ax < 5) & (ay < 1) | (ay < 4) & (ax < 1) & (y < jy)), c1); put(near & (ax < 2) & (ay < 2) & (y > jy), 'ivory')
    # ---------- borders
    put(d < 2, 'brown'); put((d >= 2) & (d < 4), 'ivory')
    put((d >= 4) & (d < 9), 'indigo'); put((d >= 4) & (d < 9) & ((((x + y) // 2) % 3) == 0), 'ivory')
    put((d >= 9) & (d < 11), 'wine')
    main = (d >= 11) & (d < 35); put(main, 'indigo')
    # turtle rosettes on the main border, with leafy hooks between them
    along = np.where(np.minimum(x, KW - 1 - x) < np.minimum(y, KH - 1 - y), y, x)
    pos = (along % 30) - 15; off = d - 23
    rad = np.abs(pos) + np.abs(off)
    put(main & (rad < 10), 'ivory'); put(main & (rad < 7), 'rust'); put(main & (rad < 4), 'gold'); put(main & (rad < 2), 'wine')
    put(main & (np.abs(np.abs(pos) - 13) < 1) & (np.abs(off) < 8) & ((np.abs(off) % 3) < 2), 'camel')
    put(main & (np.abs(off) > 9) & (np.abs(pos) < 2), 'green')
    put((d >= 35) & (d < 37), 'ivory')
    zz = ((along + np.abs(d - 39) * 2) % 8) < 4
    put((d >= 37) & (d < 42), 'camel'); put((d >= 37) & (d < 42) & zz, 'indigo')
    put((d >= 42) & (d < 44), 'ivory'); put((d >= 44) & (d < B), 'brown')
    # ---------- knot up, then age it
    W, H = KW * px, KH * px
    if flat:
        big = cv2.resize(col, (W, H), interpolation=cv2.INTER_NEAREST)
        big = cv2.GaussianBlur(big, (0, 0), 1.2)
        grey = big.mean(-1, keepdims=True); big = lerp(big, grey, 0.12) * 1.04 + 0.01
        save('persian_flat', big, None, None); return
    big = cv2.resize(col, (W, H), interpolation=cv2.INTER_NEAREST)
    Y, X = np.mgrid[0:H, 0:W].astype(F32)
    kj = r.normal(0, 1, (KH, KW)).astype(F32); kj = cv2.resize(kj, (W, H), interpolation=cv2.INTER_NEAREST)
    big = big * (1 + 0.04 * kj)[..., None]
    big = cv2.GaussianBlur(big, (0, 0), 0.55)
    N = max(W, H)
    wear = (sstep(1.0, 2.3, spectral(N, 2.4, seed + 3)[:H, :W]) * 0.65 + sstep(1.9, 2.7, spectral(N, 1.6, seed + 4)[:H, :W]) * 0.35)
    wear = wear * (0.6 + 0.4 * sstep(0.2, 0.0, np.abs(Y / H - 0.5) - 0.25))        # the middle is walked on more
    grey = big.mean(-1, keepdims=True)
    big = lerp(big, grey, 0.2) * 1.05 + 0.015
    warp = ((X % px) < 1.2).astype(F32)
    big = lerp(big, lerp(big, P['ivory'], 0.25 + 0.25 * warp), wear * 0.5)
    s, t = (X % px) / px, (Y % px) / px
    pile = np.clip(1 - ((s - 0.5) ** 2 + (t - 0.5) ** 2) * 2.4, 0, 1)
    hgt = pile * (1 - 0.7 * wear)
    save('persian', big, normal(hgt, 2.2), 0.96 - 0.06 * wear)

# ------------------------------------------------------------------ fir fronds for the tree and the garland (alpha cards)
def fir(n=1024, seed=161):
    r = np.random.default_rng(seed)
    img = np.zeros((n, n, 3), np.uint8); a = np.zeros((n, n), np.uint8)
    greens = [(40, 72, 47), (32, 60, 40), (48, 84, 56), (27, 52, 35), (55, 92, 63), (36, 66, 52)]
    def needle(x0, y0, ang, L, wdt):
        x1, y1 = x0 + math.cos(ang) * L, y0 + math.sin(ang) * L
        c = greens[r.integers(len(greens))]
        cv2.line(img, (int(x0 * 4), int(y0 * 4)), (int(x1 * 4), int(y1 * 4)), c, wdt, cv2.LINE_AA, 2)
        cv2.line(a, (int(x0 * 4), int(y0 * 4)), (int(x1 * 4), int(y1 * 4)), 255, wdt + 1, cv2.LINE_AA, 2)
        hl = tuple(min(255, int(v * 1.5)) for v in c)          # a lighter underside line
        cv2.line(img, (int(x0 * 4), int(y0 * 4)), (int((x0 + x1) / 2 * 4), int((y0 + y1) / 2 * 4)), hl, max(1, wdt // 3), cv2.LINE_AA, 2)
    def twig(x0, y0, ang, L, dens, nl):
        steps = int(L / dens)
        for i in range(steps):
            f = i / steps; px, py = x0 + math.cos(ang) * L * f, y0 + math.sin(ang) * L * f
            for side in (-1, 1):
                needle(px, py, ang + side * (1.0 + r.normal(0, 0.14)) - 0.25 * side * f, nl * (1 - 0.4 * f) * r.uniform(0.8, 1.1), 3)
        cv2.line(img, (int(x0 * 4), int(y0 * 4)), (int((x0 + math.cos(ang) * L) * 4), int((y0 + math.sin(ang) * L) * 4)), (84, 66, 46), 4, cv2.LINE_AA, 2)
        cv2.line(a, (int(x0 * 4), int(y0 * 4)), (int((x0 + math.cos(ang) * L) * 4), int((y0 + math.sin(ang) * L) * 4)), 255, 4, cv2.LINE_AA, 2)
    # main stem from the bottom centre, side twigs alternating
    base_x, base_y = n / 2, n - 20
    stem_ang = -math.pi / 2; L = n * 0.9
    for i in range(14):
        f = i / 14; px, py = base_x, base_y - L * f
        for side in (-1, 1):
            if r.random() < 0.92: twig(px, py, stem_ang + side * (0.85 - 0.25 * f) + r.normal(0, 0.06), (n * 0.36) * (1 - 0.75 * f) * r.uniform(0.85, 1.05), 3.2, 30)
    twig(base_x, base_y, stem_ang, L, 3.2, 32)
    img = cv2.GaussianBlur(img, (0, 0), 0.6); a = cv2.GaussianBlur(a, (0, 0), 0.6)
    col = img.astype(F32) / 255
    # needle normal: a soft dome across each needle from the blurred alpha
    hgt = ndimage.gaussian_filter(a.astype(F32) / 255, 2.0)
    save('fir', col, normal(hgt, 4.0), 0.55 + 0 * hgt, alpha=a.astype(F32) / 255)


ALL = dict(walnut=walnut, oak_floor=oak_floor, limewash=limewash, marble=marble, limestone=limestone, boucle=boucle,
           linen=linen, velvet=velvet, knit=knit, wool_loop=wool_loop, brass=brass, black_steel=black_steel, kraft=kraft,
           leather=leather, lacquer=lacquer, persian=persian, fir=fir)



# ------------------------------------------------------------------ the city at night, for the windows
def skyline(w=4096, h=1600, seed=171):
    r = np.random.default_rng(seed)
    yy = np.linspace(0, 1, h, dtype=F32)[:, None, None]
    sky = hexrgb('#070d1c') + (hexrgb('#24345a') - hexrgb('#070d1c')) * np.clip(yy * 1.15, 0, 1)
    sky = sky + np.exp(-((1 - yy) / 0.3) ** 2) * hexrgb('#3a3346') * 0.6
    img = (np.broadcast_to(sky, (h, w, 3)) * 255).astype(np.uint8).copy()
    def layer(n, hmin, hmax, wmin, wmax, base, lit, p_lit, snow):
        x = -40
        while x < w:
            bw = int(r.uniform(wmin, wmax)); bh = int(r.uniform(hmin, hmax)); y0 = h - bh
            cv2.rectangle(img, (x, y0), (x + bw, h), base, -1)
            if snow: cv2.rectangle(img, (x, y0 - 2), (x + bw, y0 + 1), (200, 208, 222), -1)
            if r.random() < 0.35:                    # a water tower on the roof
                tx = x + int(bw * r.uniform(0.2, 0.7)); cv2.rectangle(img, (tx, y0 - 34), (tx + 26, y0 - 12), tuple(int(c * 0.8) for c in base), -1)
                pts = np.array([[tx - 3, y0 - 34], [tx + 13, y0 - 50], [tx + 29, y0 - 34]], np.int32); cv2.fillPoly(img, [pts], tuple(int(c * 0.8) for c in base))
                cv2.line(img, (tx + 4, y0 - 12), (tx + 4, y0), base, 3); cv2.line(img, (tx + 22, y0 - 12), (tx + 22, y0), base, 3)
                if snow: cv2.line(img, (tx - 2, y0 - 35), (tx + 13, y0 - 50), (210, 216, 228), 2); cv2.line(img, (tx + 13, y0 - 50), (tx + 28, y0 - 35), (210, 216, 228), 2)
            fl = r.integers(14, 22); cols = max(2, bw // 13)
            for yy in range(y0 + 10, h - 6, fl):
                for k in range(cols):
                    if r.random() < p_lit:
                        c = lit[r.integers(len(lit))]; xx = x + 6 + k * (bw - 12) // cols
                        cv2.rectangle(img, (xx, yy), (xx + max(3, (bw - 12) // cols - 5), yy + fl // 2), c, -1)
            x += bw + int(r.uniform(0, 8))
    warm = [(255, 205, 140), (255, 190, 120), (250, 214, 160), (255, 226, 180)]; cool = [(205, 222, 255), (180, 200, 235)]
    layer(0, 420, 900, 60, 150, (22, 32, 54), warm[:1] + cool, 0.12, False)
    # the spire, lit red and green for the season
    sx = int(w * 0.52); cv2.rectangle(img, (sx, h - 1180), (sx + 110, h), (20, 28, 46), -1); cv2.rectangle(img, (sx + 22, h - 1290), (sx + 88, h - 1180), (20, 28, 46), -1)
    cv2.rectangle(img, (sx + 46, h - 1420), (sx + 64, h - 1290), (20, 28, 46), -1)
    cv2.rectangle(img, (sx + 22, h - 1272), (sx + 88, h - 1250), (225, 70, 60), -1); cv2.rectangle(img, (sx + 22, h - 1240), (sx + 88, h - 1218), (100, 200, 110), -1)
    layer(1, 260, 640, 90, 220, (14, 21, 37), warm + cool, 0.3, True)
    layer(2, 120, 360, 120, 260, (9, 13, 24), warm, 0.36, True)
    out = cv2.GaussianBlur(img, (0, 0), 0.8).astype(F32) / 255
    sn = r.uniform(0, 1, (h, w)) < 0.0016
    out[sn] = out[sn] * 0.3 + 0.7
    out = cv2.GaussianBlur(out, (0, 0), 0.7)
    save('skyline', out, None, None)

ALL['skyline'] = skyline



# ------------------------------------------------------------------ stylized set: designed colour, no photographic detail
def walnut_soft(n=1024, seed=201):
    x, y = grid(n); u = x / n
    warp = spectral(n, 4.5, seed, ay=3) * 0.35
    t = u * 7 + warp
    band = 0.5 + 0.5 * np.sin(2 * np.pi * t)
    tone = spectral(n, 4.0, seed + 1, ay=2)
    col = lerp(hexrgb('#6b4731'), hexrgb('#59392a'), sstep(0.35, 0.85, band))
    col = col * (1 + 0.035 * tone)[..., None]
    save('walnut_soft', col, None, None)

def oak_soft(n=2048, seed=211):
    x, y = grid(n); rows = 12; ph = n / rows; r = np.random.default_rng(seed)
    row = (y // ph).astype(int)
    pid = np.zeros((n, n), int); tones = []; k = 0
    for i in range(rows):
        start = r.uniform(0, n); cuts = [start]
        while cuts[-1] < start + n: cuts.append(cuts[-1] + r.uniform(0.4, 0.95) * n)
        xs = (x[0] - start) % n; idx = np.searchsorted(np.array(cuts) - start, xs, side='right') - 1
        ys = np.where(row[:, 0] == i)[0]; pid[ys[0]:ys[-1] + 1, :] = (idx + k)[None, :]
        tones += list(r.normal(0, 1, len(cuts))); k += len(cuts)
    tone = np.array(tones, F32)[pid]
    broad = spectral(n, 3.6, seed + 1, ax=6, ay=1)
    col = hexrgb('#cfaa7e') * (1 + 0.045 * tone + 0.02 * np.tanh(broad))[..., None]
    yy = (y % ph) / ph; edge_y = np.minimum(yy, 1 - yy) * ph
    left = np.roll(pid, 1, 1) != pid; ex = ndimage.distance_transform_edt(~(left | np.roll(left, -1, 1)))
    seam = 1 - sstep(0.0, 1.6, np.minimum(edge_y, ex))
    col = col * (1 - 0.14 * seam)[..., None]
    save('oak_soft', col, normal(-seam * 0.6, 1.0), None)

def marble_soft(n=1024, seed=221):
    x, y = grid(n); u, v = x / n, y / n
    w1 = spectral(n, 4.4, seed) * 0.45
    t = np.sin(2 * np.pi * (u + v * 2) + w1 * 3)
    vein = ndimage.gaussian_filter(1 - sstep(0.0, 0.3, np.abs(t)), 3, mode='wrap')
    col = lerp(hexrgb('#f1ede7'), hexrgb('#c9c0b5'), vein * 0.7)
    save('marble_soft', col, None, None)

ALL.update(walnut_soft=walnut_soft, oak_soft=oak_soft, marble_soft=marble_soft, persian_flat=lambda: persian(flat=True))

# ------------------------------------------------------------------ the refined set: finer figure, richer stone, chevron oak
def walnut_fine(n=1024, seed=301):
    """Quarter-sawn walnut: fine straight grain with a gentle cathedral, low contrast."""
    x, y = grid(n); u, v = x / n, y / n
    warp = spectral(n, 4.2, seed, ay=4) * 0.08
    t = u * 26 + warp * 6 + 0.6 * np.sin(2 * np.pi * v * 1.0 + u * 3)
    fine = 0.5 + 0.5 * np.sin(2 * np.pi * t)
    tone = spectral(n, 3.4, seed + 1, ax=1, ay=5)
    pores = spectral(n, 1.2, seed + 2, ax=1, ay=12)
    col = lerp(hexrgb('#6a4630'), hexrgb('#5a3a28'), sstep(0.3, 0.9, fine) * 0.55)
    col = col * (1 + 0.05 * np.tanh(tone) - 0.03 * sstep(0.6, 1.4, pores))[..., None]
    save('walnut_fine', col, normal(-sstep(0.6, 1.4, pores) * 0.2, 1.0), None)

def oak_chevron(n=2048, seed=311, cols=6, rows=24):
    """Chevron (point de Hongrie) oak: columns of planks slanted +/-45 degrees, each plank its own tone."""
    x, y = grid(n); P = n / cols; W = n / rows; r = np.random.default_rng(seed)
    c = (x // P).astype(int); xl = x - c * P; d = np.where(c % 2 == 0, 1.0, -1.0)
    t = (y + d * xl) % n; row = (t // W).astype(int) % rows
    pid = (c % cols) * rows + row
    tone = r.normal(0, 1, cols * rows).astype(F32)[pid]; warm = r.normal(0, 1, cols * rows).astype(F32)[pid]
    grain = spectral(n, 2.6, seed + 1, ax=1, ay=1)
    gr = np.sin((xl - d * (t % W)) * 0.0 + (t % W) / W * 2 * np.pi * 0.0 + (xl * 0.7071 + d * (t % W) * 0.0) * 0.0)
    along = (xl + d * 0.0)
    base = hexrgb('#cda67a')
    col = base * (1 + 0.06 * tone + 0.025 * np.tanh(grain))[..., None]
    col = col * np.stack([1 + 0.015 * warm, np.ones_like(warm), 1 - 0.02 * warm], -1)
    ey = np.minimum(t % W, W - (t % W)) * 0.7071
    ex = np.minimum(xl, P - xl)
    seam = 1 - sstep(0.0, 1.5, np.minimum(ey, ex))
    col = col * (1 - 0.18 * seam)[..., None]
    save('oak_chevron', col, normal(-seam * 0.7, 1.0), None)

def _veins(n, seed, freq, width, warpamp):
    x, y = grid(n); u, v = x / n, y / n
    w1 = spectral(n, 4.8, seed); w1 = w1 / (np.abs(w1).max() + 1e-6)
    w2 = spectral(n, 4.2, seed + 5); w2 = w2 / (np.abs(w2).max() + 1e-6)
    t = np.sin(2 * np.pi * (u * freq[0] + v * freq[1]) + w1 * 5 * warpamp)
    wv = width * (0.35 + 1.1 * sstep(-0.6, 0.8, w2))
    main = 1 - sstep(0.0, 1.0, np.abs(t) / wv)
    t2 = np.sin(2 * np.pi * (u * freq[0] * 2 - v * freq[1]) + w2 * 6 * warpamp + 1.3)
    hair = (1 - sstep(0.0, width * 0.22, np.abs(t2))) * sstep(0.1, 0.8, w1 * 0.5 + 0.5)
    return main, hair

def marble_cal(n=1024, seed=321):
    """Calacatta: warm white with bold grey-gold veins and fine hairlines."""
    main, hair = _veins(n, seed, (1, 1), 0.16, 0.7)
    cloud = spectral(n, 3.6, seed + 3)
    col = hexrgb('#f3eee6') * (1 + 0.02 * np.tanh(cloud))[..., None]
    col = lerp(col, hexrgb('#9d9284'), ndimage.gaussian_filter(main, 2.0, mode='wrap')[..., None] * 0.8)
    col = lerp(col, hexrgb('#b9a27a'), ndimage.gaussian_filter(main, 6, mode='wrap')[..., None] * 0.25)
    col = lerp(col, hexrgb('#bdb5aa'), hair[..., None] * 0.5)
    save('marble_cal', col, None, None)

def marble_viola(n=1024, seed=331):
    """Calacatta viola: ivory ground, wine and plum veins, for the fireplace and the foyer console."""
    main, hair = _veins(n, seed, (1, 2), 0.22, 0.9)
    col = hexrgb('#efe7dd') * (1 + 0.02 * np.tanh(spectral(n, 3.6, seed + 3)))[..., None]
    col = lerp(col, hexrgb('#6e2a35'), ndimage.gaussian_filter(main, 2.2, mode='wrap')[..., None] * 0.85)
    col = lerp(col, hexrgb('#9b6a6e'), ndimage.gaussian_filter(main, 7, mode='wrap')[..., None] * 0.35)
    col = lerp(col, hexrgb('#8a5a60'), hair[..., None] * 0.55)
    save('marble_viola', col, None, None)

def limewash_mottle(n=1024, seed=341):
    """Limewash: a soft cloudy mottle and faint brush sweeps."""
    a = spectral(n, 3.2, seed); b = spectral(n, 2.2, seed + 1, ax=3, ay=1)
    col = hexrgb('#ddcbb1') * (1 + 0.035 * np.tanh(a) + 0.012 * np.tanh(b))[..., None]
    save('limewash_mottle', col, None, None)

ALL.update(walnut_fine=walnut_fine, oak_chevron=oak_chevron, marble_cal=marble_cal, marble_viola=marble_viola, limewash_mottle=limewash_mottle)

def oushak(KW=352, KH=400, px=5, seed=161):
    """A soft vintage Oushak: ivory field with a lobed rose medallion, a fine floral lattice, a rose vine border."""
    r = np.random.default_rng(seed)
    P = {k: hexrgb(v) for k, v in dict(ivory='#e8dcc6', ivory2='#ddcfb6', rose='#bd9284', rose2='#a47e72', sage='#a0a893', sage2='#7f8b78',
                                       gold='#c8a874', slate='#737a87', brown='#6b5546', blush='#dcc2b5').items()}
    y, x = np.mgrid[0:KH, 0:KW].astype(F32); cx, cy = (KW - 1) / 2, (KH - 1) / 2
    col = np.empty((KH, KW, 3), F32); col[:] = P['ivory']
    abr = ndimage.gaussian_filter1d(np.cumsum(r.normal(0, 1, KH)), 12); abr = (abr - abr.mean()) / (abr.std() + 1e-9)
    col = lerp(col, P['ivory2'], np.clip(0.35 + 0.3 * abr, 0, 1)[:, None].repeat(KW, 1))
    def put(mask, c, a=1.0):
        nonlocal col; m = np.clip(mask.astype(F32), 0, 1) * a; col = col * (1 - m[..., None]) + P[c] * m[..., None]
    d = np.minimum(np.minimum(x, KW - 1 - x), np.minimum(y, KH - 1 - y))
    B = 44
    field = d >= B
    # lattice of small blossoms and leafy diamonds over the field
    s = 20.0
    u = (x - cx) / s; v = (y - cy) / s
    a_ = (u + v) / 2; b_ = (u - v) / 2
    da = np.abs(a_ - np.round(a_)); db = np.abs(b_ - np.round(b_))
    put(field & (np.minimum(da, db) < 0.035), 'sage', 0.55)
    gu = u - np.round(u); gv = v - np.round(v); rr = np.hypot(gu, gv) * s; th = np.arctan2(gv, gu)
    on = ((np.round(u) + np.round(v)) % 2 == 0)
    petal = rr < (4.2 + 1.6 * np.cos(5 * th))
    put(field & on & petal, 'rose', 0.9); put(field & on & (rr < 1.8), 'gold')
    put(field & ~on & (rr < 2.6 + 1.0 * np.cos(4 * th)), 'sage', 0.8)
    # spandrels in the field corners
    fx0, fx1, fy0, fy1 = B, KW - 1 - B, B, KH - 1 - B
    for (qx, qy) in ((fx0, fy0), (fx1, fy0), (fx0, fy1), (fx1, fy1)):
        e = np.hypot((x - qx) / 58, (y - qy) / 66)
        put(field & (e < 1.0), 'rose', 0.95); put(field & (e < 1.0) & (e > 0.9), 'ivory'); put(field & (e < 0.55), 'blush')
        put(field & (np.abs(e - 0.72) < 0.03), 'gold')
    # the central lobed medallion with pendants
    ex, ey = (x - cx) / 72, (y - cy) / 96; rad = np.hypot(ex, ey); ang = np.arctan2(ey, ex)
    lobe = 1 + 0.1 * np.cos(10 * ang)
    put(rad < 1.0 * lobe, 'rose'); put(np.abs(rad - 0.95 * lobe) < 0.025, 'ivory')
    put(rad < 0.7 * (1 + 0.08 * np.cos(8 * ang)), 'blush'); put(np.abs(rad - 0.68) < 0.018, 'gold')
    put(rad < 0.45 * (1 + 0.12 * np.cos(6 * ang)), 'sage'); put(rad < 0.22, 'ivory'); put(rad < 0.1, 'gold')
    for k in range(16):
        aa = k * np.pi / 8; px_, py_ = cx + np.cos(aa) * 72 * 0.57, cy + np.sin(aa) * 96 * 0.57
        put(np.hypot(x - px_, y - py_) < 3.2, 'rose2'); put(np.hypot(x - px_, y - py_) < 1.3, 'gold')
    for k in range(8):
        aa = k * np.pi / 4; px_, py_ = cx + np.cos(aa) * 72 * 0.82, cy + np.sin(aa) * 96 * 0.82
        put(np.hypot(x - px_, y - py_) < 5, 'sage2')
    for sgn in (-1, 1):
        pe = np.hypot((x - cx) / 22, (y - (cy + sgn * 122)) / 26)
        put(pe < 1.0, 'rose'); put(pe < 0.5, 'gold'); put((np.abs(x - cx) < 1.2) & (np.abs(y - (cy + sgn * 108)) < 12), 'rose2')
    # border: guards, a rose ground with an ivory vine and gold rosettes
    put((d >= 4) & (d < 8), 'slate', 0.9); put((d >= 8) & (d < 11), 'gold', 0.9)
    band = (d >= 11) & (d < 37); put(band, 'rose2')
    along = np.where(np.minimum(x, KW - 1 - x) < np.minimum(y, KH - 1 - y), y, x)
    mid = 24.0; wv = mid + 7 * np.sin(along / 11.0)
    put(band & (np.abs(d - wv) < 1.4), 'ivory')
    ph = (along / 11.0) % (2 * np.pi)
    rose_pos = band & (np.hypot((along % 34.5) - 17, d - mid) < 4.5)
    put(rose_pos, 'blush'); put(band & (np.hypot((along % 34.5) - 17, d - mid) < 1.8), 'gold')
    put((d >= 37) & (d < 40), 'gold', 0.9); put((d >= 40) & (d < 44), 'slate', 0.85)
    put(d < 4, 'ivory2')
    # knots, wear, upscale
    col = col * (1 + 0.035 * r.normal(0, 1, (KH, KW, 1)).astype(F32))
    img = np.repeat(np.repeat(col, px, 0), px, 1)
    n = img.shape[0]; m = img.shape[1]
    wear = ndimage.zoom(r.normal(0, 1, (KH // 8, KW // 8)).astype(F32), (n / (KH // 8), m / (KW // 8)), order=3)[:n, :m]
    img = lerp(img, hexrgb('#efe6d6'), np.clip(wear * 0.12, 0, 0.25)[..., None])
    img = ndimage.gaussian_filter(img, (1.1, 1.1, 0))
    save('oushak', img, None, None)

ALL.update(oushak=oushak)

if __name__ == '__main__':
    names = sys.argv[1:] or list(ALL)
    for nm in names:
        t = time.time(); ALL[nm](); print(f'{nm:12s} {time.time() - t:5.1f}s', flush=True)
