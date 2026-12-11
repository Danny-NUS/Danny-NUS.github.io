"""Stylized finish: a soft bloom around light sources and a gentle warm grade."""
import sys, numpy as np, cv2
src, dst = sys.argv[1], sys.argv[2]
im = cv2.imread(src, cv2.IMREAD_COLOR)[..., ::-1].astype(np.float32) / 255
lum = im @ np.array([0.2126, 0.7152, 0.0722], np.float32)
bright = im * np.clip((lum - 0.72) / 0.28, 0, 1)[..., None]
h = im.shape[0]
bloom = sum(cv2.GaussianBlur(bright, (0, 0), h * s) * w for s, w in ((0.004, 0.5), (0.012, 0.35), (0.03, 0.25)))
out = im + bloom * np.array([1.0, 0.85, 0.65], np.float32) * 0.9
# lift the shadows a touch toward plum, warm the highlights
out = out * 0.97 + 0.012 * np.array([0.9, 0.7, 1.0], np.float32)
out = np.clip(out, 0, 1) ** 0.98
cv2.imwrite(dst, (np.clip(out, 0, 1) * 255 + 0.5).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 93])
