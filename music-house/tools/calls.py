"""Find single barks and meows in the public-domain ESC-50 clips: events in the loudness envelope, how far each
stands above the room noise, how long it lasts, its pitch and brightness, and which come as a pair."""
import sys, json, glob, os
import numpy as np
from scipy.io import wavfile
from scipy.signal import butter, sosfiltfilt
rows = []
for path in sorted(glob.glob('/tmp/dl_git/ESC-50/audio/*.wav')):
    sr, x = wavfile.read(path); x = x.astype(np.float32) / 32768.0
    if x.ndim > 1: x = x.mean(1)
    sos = butter(4, 150, 'highpass', fs=sr, output='sos'); x = sosfiltfilt(sos, x)
    hop = int(0.01 * sr); n = len(x) // hop
    rms = np.sqrt(np.array([np.mean(x[i * hop:(i + 1) * hop] ** 2) for i in range(n)]) + 1e-12)
    db = 20 * np.log10(rms)
    floor = np.percentile(db, 15); peak = db.max()
    thr = max(floor + 12, peak - 22)
    on = db > thr
    ev = []; i = 0
    while i < n:
        if on[i]:
            j = i
            while j < n and (on[j] or (j + 3 < n and on[j:j + 4].any())): j += 1
            ev.append((i, j)); i = j
        else: i += 1
    cat = 'dog' if path.endswith('-0.wav') else 'cat'
    for (a, b) in ev:
        dur = (b - a) * 0.01
        if dur < 0.06: continue
        seg = x[a * hop:b * hop]
        # pitch by autocorrelation in the loudest 60 ms
        k = a + int(np.argmax(rms[a:b]))
        w = x[max(0, k * hop - int(0.03 * sr)):k * hop + int(0.03 * sr)]
        w = w - w.mean(); ac = np.correlate(w, w, 'full')[len(w) - 1:]
        lo, hi = int(sr / 1500), int(sr / 120)
        lag = lo + int(np.argmax(ac[lo:hi])) if hi < len(ac) else lo
        voiced = ac[lag] / (ac[0] + 1e-9)
        spec = np.abs(np.fft.rfft(seg * np.hanning(len(seg)))); f = np.fft.rfftfreq(len(seg), 1 / sr)
        cen = float((spec * f).sum() / (spec.sum() + 1e-9))
        rows.append(dict(file=os.path.basename(path), cat=cat, t0=round(a * 0.01, 2), t1=round(b * 0.01, 2), dur=round(dur, 2), snr=round(float(db[a:b].max() - floor), 1),
                         f0=round(sr / lag), voiced=round(float(voiced), 2), centroid=round(cen), peak=round(float(db[a:b].max()), 1), n_events=len(ev)))
json.dump(rows, open('/home/claude/house/web/build/sounds/events.json', 'w'), indent=0)
for r in rows: print(r['cat'], r['file'], r['t0'], r['dur'], 'snr', r['snr'], 'f0', r['f0'], 'v', r['voiced'], 'cen', r['centroid'], 'n', r['n_events'])
