"""Carry baked corner colours from an uncompressed export onto the house's own (compressed, reordered) vertices.

Every vertex of the house is matched to the export's vertex at the same place whose faces turn the same way, so
split corners on a crease each find their own colour. Writes the page's colours file: a little-endian u32 length,
a JSON head [[key, count], ...] (key = "mesh:primitive" as the house glb numbers them), then RGB bytes per mesh.

python3 daycolors.py house_verts.bin raw_verts.bin out.bin [--check]   (--check: compare against the house's own colours)
"""
import sys, json, struct
import numpy as np
from scipy.spatial import cKDTree

def load(path):
    b = open(path, 'rb').read(); n = struct.unpack('<I', b[:4])[0]; head = json.loads(b[4:4 + n]); off = 4 + n
    out = []
    for key, count, _ in head:
        arr = np.frombuffer(b, np.float32, count * 9, off).reshape(3, count, 3); off += count * 36
        nrm = arr[1] / np.maximum(np.linalg.norm(arr[1], axis=1, keepdims=True), 1e-12)
        out.append((key, count, arr[0].copy(), nrm, arr[2].copy()))
    return out

house, raw = load(sys.argv[1]), load(sys.argv[2])
RP = np.concatenate([r[2] for r in raw]); RN = np.concatenate([r[3] for r in raw]); RC = np.concatenate([r[4] for r in raw])
tree = cKDTree(RP)
head, blobs, errs = [], [], []
for key, count, P, N, C in house:
    d, idx = tree.query(P, k=8, distance_upper_bound=0.004)
    best = np.full(count, -1)
    score = np.full(count, -np.inf)
    for j in range(idx.shape[1]):
        ok = idx[:, j] < len(RP)
        s = np.where(ok, (RN[np.minimum(idx[:, j], len(RP) - 1)] * N).sum(1) - d[:, j] * 50, -np.inf)
        better = s > score; best = np.where(better, idx[:, j], best); score = np.where(better, s, score)
    miss = best < 0
    if miss.any():                                    # nothing that close: take the nearest of any facing
        _, nn = tree.query(P[miss]); best[miss] = nn
    col = RC[best]
    if '--check' in sys.argv: errs.append(np.abs(col - C).mean(1))
    head.append([key, int(count)]); blobs.append(np.clip(col * 255 + 0.5, 0, 255).astype(np.uint8).tobytes())
    if miss.any(): print(key, 'unmatched', int(miss.sum()), 'of', count)
if errs:
    e = np.concatenate(errs); print('colour error vs house: mean', e.mean().round(4), 'p95', np.percentile(e, 95).round(4), 'p99.5', np.percentile(e, 99.5).round(4))
h = json.dumps(head).encode()
open(sys.argv[3], 'wb').write(struct.pack('<I', len(h)) + h + b''.join(blobs))
print('wrote', sys.argv[3], sum(len(x) for x in blobs) // 1024, 'KB')
