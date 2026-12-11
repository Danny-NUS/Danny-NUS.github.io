"""The 'Sky' finish: depth haze, a soft diffusion glow, a warm bloom, floating light motes and a gentle grade."""
import sys, numpy as np, cv2
col_p, base, out_p = sys.argv[1], sys.argv[2], sys.argv[3]
HAZE = float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
col = cv2.imread(col_p, cv2.IMREAD_COLOR)[..., ::-1].astype(np.float32) / 255
H, W = col.shape[:2]
dep = cv2.imread(base + '_depth.png', cv2.IMREAD_UNCHANGED)
dep = cv2.resize(dep[..., 0] if dep.ndim == 3 else dep, (W, H)).astype(np.float32) / 65535 * 40   # metres
yy = np.linspace(0, 1, H, dtype=np.float32)[:, None]
haze = (1 - np.exp(-np.clip(dep - 2.0, 0, None) * 0.03)) * HAZE
fog = (np.array([0.98, 0.78, 0.6], np.float32) * (1 - yy) + np.array([0.55, 0.62, 0.85], np.float32) * yy)[:, None, :] if False else \
      (np.array([0.62, 0.66, 0.9], np.float32)[None, None, :] * (1 - yy[..., None]) + np.array([1.0, 0.8, 0.62], np.float32)[None, None, :] * yy[..., None])
col = col * (1 - 0.28 * haze[..., None]) + fog * 0.28 * haze[..., None] * 0.55
# diffusion: a little of a wide blur screened over everything
soft = cv2.GaussianBlur(col, (0, 0), H * 0.012)
col = 1 - (1 - col) * (1 - 0.11 * soft)
# warm bloom from the bright parts
lum = col @ np.array([0.2126, 0.7152, 0.0722], np.float32)
bright = col * np.clip((lum - 0.68) / 0.32, 0, 1)[..., None]
bloom = sum(cv2.GaussianBlur(bright, (0, 0), H * s) * w for s, w in ((0.004, 0.6), (0.014, 0.45), (0.04, 0.35)))
col = col + bloom * np.array([1.0, 0.82, 0.6], np.float32)
# floating motes, thicker toward the warm lights
r = np.random.default_rng(3); motes = np.zeros((H, W), np.float32)
for i in range(160):
    x, y = int(r.uniform(0, W)), int(r.uniform(0.05, 0.85) * H)
    cv2.circle(motes, (x, y), int(r.uniform(1, 3)), float(r.uniform(0.25, 0.8)), -1, cv2.LINE_AA)
motes = cv2.GaussianBlur(motes, (0, 0), 1.6)
col = col + motes[..., None] * np.array([1.0, 0.86, 0.62], np.float32) * 0.5
# grade: shadows lifted toward violet-blue, highlights kept warm, a touch more colour, soft vignette
col = col * 0.94 + np.array([0.035, 0.03, 0.06], np.float32)
g = col.mean(-1, keepdims=True); col = g + (col - g) * 1.18
vx = np.linspace(-1, 1, W, dtype=np.float32)[None, :]; vy = np.linspace(-1, 1, H, dtype=np.float32)[:, None]
col = col * (1 - 0.16 * np.clip(vx ** 2 * 0.6 + vy ** 2 * 0.8 - 0.25, 0, 1))[..., None]
cv2.imwrite(out_p, (np.clip(col, 0, 1) * 255 + 0.5).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 93])
