"""Ink lines from normal and depth renders, laid over a colour render; plus the soft bloom."""
import sys, numpy as np, cv2
col_p, base, out_p, width = sys.argv[1], sys.argv[2], sys.argv[3], float(sys.argv[4]) if len(sys.argv) > 4 else 1.0
col = cv2.imread(col_p, cv2.IMREAD_COLOR)[..., ::-1].astype(np.float32) / 255
if base != '-':
    nrm = cv2.imread(base + '_normal.png', cv2.IMREAD_UNCHANGED)[..., ::-1].astype(np.float32) / 65535
    dep = cv2.imread(base + '_depth.png', cv2.IMREAD_UNCHANGED)[..., 0].astype(np.float32) / 65535
    nrm = cv2.resize(nrm, (col.shape[1], col.shape[0])); dep = cv2.resize(dep, (col.shape[1], col.shape[0]))
    gn = sum(np.abs(cv2.Sobel(nrm[..., c], cv2.CV_32F, 1, 0, ksize=3)) + np.abs(cv2.Sobel(nrm[..., c], cv2.CV_32F, 0, 1, ksize=3)) for c in range(3))
    gd = np.abs(cv2.Sobel(dep, cv2.CV_32F, 1, 0, ksize=3)) + np.abs(cv2.Sobel(dep, cv2.CV_32F, 0, 1, ksize=3))
    gd = gd / (dep + 0.02)
    edge = np.clip((gn - 0.9) * 1.2, 0, 1) * 0.8 + np.clip((gd - 0.25) * 3, 0, 1)
    edge = np.clip(edge, 0, 1)
    if width > 1: edge = cv2.dilate(edge, np.ones((int(width), int(width)), np.uint8))
    edge = cv2.GaussianBlur(edge, (0, 0), 0.6)
    ink = np.array([0.2, 0.14, 0.11], np.float32)
    col = col * (1 - 0.75 * edge[..., None]) + ink * 0.75 * edge[..., None]
lum = col @ np.array([0.2126, 0.7152, 0.0722], np.float32)
bright = col * np.clip((lum - 0.72) / 0.28, 0, 1)[..., None]; h = col.shape[0]
bloom = sum(cv2.GaussianBlur(bright, (0, 0), h * s) * w for s, w in ((0.004, 0.5), (0.012, 0.35), (0.03, 0.25)))
col = np.clip(col + bloom * np.array([1.0, 0.85, 0.65], np.float32) * 0.8, 0, 1)
cv2.imwrite(out_p, (col * 255 + 0.5).astype(np.uint8)[..., ::-1], [cv2.IMWRITE_JPEG_QUALITY, 92])
