// Every texture in the studio is drawn here on a 2D canvas, so the scene needs no image files
// except the paper figures it frames on the wall.
import * as THREE from 'three';

export const SERIF = '"Source Serif 4", Georgia, serif';
export const SANS = 'Inter, system-ui, sans-serif';

export const CAT = {
  speech: { label: 'Voice', color: '#e2c285', deep: '#8a6a2c' },
  music: { label: 'Music & Audio', color: '#93cfbd', deep: '#2f6f5f' },
  human: { label: 'Human Animation', color: '#bcaae8', deep: '#5b4a92' },
  affective: { label: 'Affective', color: '#eaa5b3', deep: '#94435a' },
};

// Small deterministic random generator, so textures look the same on every visit.
export function rng(seed = 1) {
  let s = seed >>> 0 || 1;
  return () => {
    s ^= s << 13; s >>>= 0; s ^= s >>> 17; s ^= s << 5; s >>>= 0;
    return s / 4294967296;
  };
}
export function hash(text) {
  let h = 2166136261;
  for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619); }
  return h >>> 0;
}

export function makeCanvas(w, h) {
  const c = document.createElement('canvas');
  c.width = w; c.height = h;
  return c;
}

export function toTexture(canvas, { srgb = true, repeat = null, anisotropy = 8 } = {}) {
  const t = new THREE.CanvasTexture(canvas);
  if (srgb) t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = anisotropy;
  if (repeat) { t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(repeat[0], repeat[1]); }
  return t;
}

function wrapLines(g, text, maxWidth, maxLines) {
  const words = text.split(/\s+/);
  const lines = [];
  let line = '';
  for (const word of words) {
    const test = line ? `${line} ${word}` : word;
    if (g.measureText(test).width <= maxWidth || !line) line = test;
    else { lines.push(line); line = word; }
  }
  if (line) lines.push(line);
  if (lines.length > maxLines) {
    const kept = lines.slice(0, maxLines);
    let last = kept[maxLines - 1];
    while (g.measureText(`${last}…`).width > maxWidth && last.includes(' ')) last = last.slice(0, last.lastIndexOf(' '));
    kept[maxLines - 1] = `${last}…`;
    return kept;
  }
  return lines;
}

// Fit text into a box by shrinking the size until it wraps into maxLines.
function fitText(g, text, font, maxWidth, maxLines, start, min) {
  let size = start;
  for (; size > min; size -= 2) {
    g.font = font(size);
    const lines = wrapLines(g, text, maxWidth, 99);
    if (lines.length <= maxLines && lines.every((l) => g.measureText(l).width <= maxWidth)) return { size, lines };
  }
  g.font = font(min);
  return { size: min, lines: wrapLines(g, text, maxWidth, maxLines) };
}

function mix(a, b, t) {
  const pa = parseInt(a.slice(1), 16), pb = parseInt(b.slice(1), 16);
  const ch = (p, s) => (p >> s) & 255;
  const c = [16, 8, 0].map((s) => Math.round(ch(pa, s) + (ch(pb, s) - ch(pa, s)) * t));
  return `rgb(${c[0]},${c[1]},${c[2]})`;
}

// ------------------------------------------------------------------ floor

// Herringbone parquet. Blocks are one cell wide and K cells long; a cell belongs to a block
// lying along x when ((i - j) mod 2K) < K, and to one lying along y otherwise. The pattern
// repeats every 2K cells, so the canvas tiles without a seam.
export function herringboneTexture() {
  const N = 32, CELL = 32, K = 4, S = N * CELL;
  const c = makeCanvas(S, S), g = c.getContext('2d');
  const mod = (a, n) => ((a % n) + n) % n;
  g.fillStyle = '#5d3f25'; g.fillRect(0, 0, S, S);
  const seen = new Set();
  for (let j = -K; j < N + K; j++) {
    for (let i = -K; i < N + K; i++) {
      const m = mod(i - j, 2 * K);
      const along = m < K;
      const i0 = along ? i - m : i;
      const j0 = along ? j : j - (K - 1 - (m - K));
      const key = `${along ? 'h' : 'v'}${i0},${j0}`;
      if (seen.has(key)) continue;
      seen.add(key);
      const r = rng(hash(`${along ? 'h' : 'v'}${mod(i0, N)},${mod(j0, N)}`));
      r(); r();
      const x = i0 * CELL, y = j0 * CELL, w = (along ? K : 1) * CELL, h = (along ? 1 : K) * CELL;
      g.fillStyle = `hsl(${26 + r() * 5}, ${34 + r() * 7}%, ${29 + r() * 7}%)`;
      g.fillRect(x, y, w, h);
      g.save(); g.beginPath(); g.rect(x, y, w, h); g.clip();
      g.globalAlpha = 0.08;
      for (let q = 0; q < 9; q++) {
        g.strokeStyle = r() > 0.5 ? '#2a1708' : '#f3d3a6';
        g.lineWidth = 0.6 + r() * 1.3;
        g.beginPath();
        if (along) {
          const yy = y + 3 + r() * (h - 6);
          g.moveTo(x, yy); g.bezierCurveTo(x + w * 0.3, yy + (r() - 0.5) * 6, x + w * 0.7, yy + (r() - 0.5) * 6, x + w, yy + (r() - 0.5) * 4);
        } else {
          const xx = x + 3 + r() * (w - 6);
          g.moveTo(xx, y); g.bezierCurveTo(xx + (r() - 0.5) * 6, y + h * 0.3, xx + (r() - 0.5) * 6, y + h * 0.7, xx + (r() - 0.5) * 4, y + h);
        }
        g.stroke();
      }
      g.restore();
      g.strokeStyle = 'rgba(20,10,4,.5)'; g.lineWidth = 1.2;
      g.strokeRect(x + 0.6, y + 0.6, w - 1.2, h - 1.2);
    }
  }
  return toTexture(c, { repeat: [1, 1], anisotropy: 16 });
}

// A worn hand-knotted rug: border, field, medallion and corner pieces. The fringe at the two
// short ends is drawn on transparent canvas, so the rug material is alpha-tested.
export function persianRugTexture() {
  const W = 1280, H = 1024, F = 30;
  const c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(23);
  const C = { field: '#7b3229', deep: '#5a2520', navy: '#1d2a3f', ivory: '#e7dcc3', ochre: '#c49c55', sage: '#587a6d', rose: '#b98068' };

  g.strokeStyle = C.ivory; g.lineWidth = 2.2; g.lineCap = 'round';
  for (let y = 5; y < H - 3; y += 5.5) {
    g.beginPath(); g.moveTo(2 + r() * 7, y + (r() - 0.5) * 4); g.lineTo(F + 3, y); g.stroke();
    g.beginPath(); g.moveTo(W - 2 - r() * 7, y + (r() - 0.5) * 4); g.lineTo(W - F - 3, y); g.stroke();
  }

  const X0 = F, BW = W - 2 * F;
  const band = (inset, color) => { g.fillStyle = color; g.fillRect(X0 + inset, inset, BW - 2 * inset, H - 2 * inset); };
  band(0, C.navy); band(9, C.ivory); band(16, C.deep); band(22, C.navy);
  band(100, C.ochre); band(107, C.ivory); band(113, C.field);

  const petal = (x, y, rad, n, fill, core) => {
    g.fillStyle = fill;
    for (let k = 0; k < n; k++) {
      const a = (k / n) * Math.PI * 2;
      g.beginPath(); g.ellipse(x + Math.cos(a) * rad * 0.55, y + Math.sin(a) * rad * 0.55, rad * 0.5, rad * 0.24, a, 0, 7); g.fill();
    }
    g.fillStyle = core; g.beginPath(); g.arc(x, y, rad * 0.26, 0, 7); g.fill();
  };
  const lozenge = (x, y, rw, rh, fill, stroke) => {
    g.beginPath(); g.moveTo(x - rw, y); g.lineTo(x, y - rh); g.lineTo(x + rw, y); g.lineTo(x, y + rh); g.closePath();
    g.fillStyle = fill; g.fill();
    if (stroke) { g.strokeStyle = stroke; g.lineWidth = 2.5; g.stroke(); }
  };

  // main border: a vine with alternating rosettes and lozenges
  const mid = 61, stepX = (BW - 2 * mid) / 14, stepY = (H - 2 * mid) / 11;
  g.strokeStyle = C.sage; g.lineWidth = 3;
  g.beginPath();
  for (let k = 0; k <= 14 * 8; k++) { const x = X0 + mid + (k / 8) * stepX, y = mid + Math.sin((k / 8) * Math.PI) * 13; k ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.beginPath();
  for (let k = 0; k <= 14 * 8; k++) { const x = X0 + mid + (k / 8) * stepX, y = H - mid - Math.sin((k / 8) * Math.PI) * 13; k ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.beginPath();
  for (let k = 0; k <= 11 * 8; k++) { const y = mid + (k / 8) * stepY, x = X0 + mid + Math.sin((k / 8) * Math.PI) * 13; k ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke(); g.beginPath();
  for (let k = 0; k <= 11 * 8; k++) { const y = mid + (k / 8) * stepY, x = X0 + BW - mid - Math.sin((k / 8) * Math.PI) * 13; k ? g.lineTo(x, y) : g.moveTo(x, y); }
  g.stroke();
  const borderMotif = (x, y, k) => (k % 2 ? lozenge(x, y, 17, 23, C.ochre, C.ivory) : petal(x, y, 25, 8, k % 4 ? C.rose : C.ivory, C.ochre));
  for (let k = 0; k <= 14; k++) { borderMotif(X0 + mid + k * stepX, mid, k); borderMotif(X0 + mid + k * stepX, H - mid, k); }
  for (let k = 1; k < 11; k++) { borderMotif(X0 + mid, mid + k * stepY, k); borderMotif(X0 + BW - mid, mid + k * stepY, k); }
  // guard stripe: small beads
  g.fillStyle = C.navy;
  for (let x = X0 + 118; x < X0 + BW - 112; x += 14) { g.fillRect(x, 108.5, 6, 3); g.fillRect(x, H - 111.5, 6, 3); }
  for (let y = 118; y < H - 112; y += 14) { g.fillRect(X0 + 108.5, y, 3, 6); g.fillRect(X0 + BW - 111.5, y, 3, 6); }

  // field: a quiet lattice of small flowers
  const fx0 = X0 + 113, fy0 = 113, fw = BW - 226, fh = H - 226, cx = W / 2, cy = H / 2;
  g.save(); g.beginPath(); g.rect(fx0, fy0, fw, fh); g.clip();
  let row = 0;
  for (let y = fy0 + 30; y < fy0 + fh; y += 46, row++) {
    for (let x = fx0 + 30 + (row % 2) * 34; x < fx0 + fw; x += 68) {
      const pick = (row + Math.round(x / 68)) % 3;
      g.globalAlpha = 0.8;
      if (pick === 0) petal(x, y, 11, 4, C.navy, C.ochre);
      else if (pick === 1) lozenge(x, y, 7, 9, C.ochre, null);
      else petal(x, y, 10, 6, C.rose, C.ivory);
      g.globalAlpha = 1;
    }
  }
  // corner pieces and the medallion share one scalloped outline
  const scallop = (x, y, rx, ry, lobes, depth) => {
    g.beginPath();
    for (let k = 0; k <= 180; k++) {
      const a = (k / 180) * Math.PI * 2, m = 1 + depth * Math.cos(a * lobes);
      const px = x + Math.cos(a) * rx * m, py = y + Math.sin(a) * ry * m;
      k ? g.lineTo(px, py) : g.moveTo(px, py);
    }
    g.closePath();
  };
  [[fx0, fy0], [fx0 + fw, fy0], [fx0, fy0 + fh], [fx0 + fw, fy0 + fh]].forEach(([x, y]) => {
    scallop(x, y, 190, 160, 12, 0.07); g.fillStyle = C.navy; g.fill(); g.strokeStyle = C.ivory; g.lineWidth = 5; g.stroke();
    scallop(x, y, 138, 116, 12, 0.07); g.strokeStyle = C.ochre; g.lineWidth = 3; g.stroke();
    scallop(x, y, 92, 78, 12, 0.07); g.fillStyle = C.sage; g.fill();
  });
  // pendants along the long axis
  [-1, 1].forEach((s) => {
    lozenge(cx + s * 330, cy, 46, 34, C.navy, C.ivory);
    lozenge(cx + s * 330, cy, 22, 16, C.ochre, null);
    lozenge(cx + s * 395, cy, 18, 13, C.ivory, null);
  });
  scallop(cx, cy, 262, 196, 16, 0.06); g.fillStyle = C.navy; g.fill(); g.strokeStyle = C.ivory; g.lineWidth = 6; g.stroke();
  scallop(cx, cy, 214, 158, 16, 0.06); g.fillStyle = C.ivory; g.fill();
  scallop(cx, cy, 204, 150, 16, 0.06); g.fillStyle = C.deep; g.fill();
  for (let k = 0; k < 16; k++) { const a = (k / 16) * Math.PI * 2; petal(cx + Math.cos(a) * 160, cy + Math.sin(a) * 116, 13, 6, k % 2 ? C.ochre : C.rose, C.ivory); }
  scallop(cx, cy, 118, 86, 8, 0.1); g.fillStyle = C.ochre; g.fill();
  scallop(cx, cy, 104, 75, 8, 0.1); g.fillStyle = C.navy; g.fill();
  petal(cx, cy, 58, 8, C.ivory, C.field);
  g.restore();

  // age: bands of slightly different dye, scuffs and a soft overall fade
  g.save(); g.beginPath(); g.rect(X0, 0, BW, H); g.clip();
  for (let y = 0; y < H; y += 26 + r() * 60) { g.fillStyle = r() > 0.5 ? 'rgba(255,236,200,.05)' : 'rgba(20,8,4,.06)'; g.fillRect(X0, y, BW, 14 + r() * 50); }
  for (let i = 0; i < 26000; i++) { g.fillStyle = r() > 0.55 ? 'rgba(255,240,214,.06)' : 'rgba(0,0,0,.07)'; g.fillRect(X0 + r() * BW, r() * H, 2, 2); }
  g.fillStyle = 'rgba(214,196,170,.07)'; g.fillRect(X0, 0, BW, H);
  g.restore();
  return toTexture(c, { anisotropy: 16 });
}

// The small round rug under the microphone.
export function stageRugTexture() {
  const S = 512, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(41), m = S / 2;
  const disc = (rad, fill) => { g.fillStyle = fill; g.beginPath(); g.arc(m, m, rad, 0, 7); g.fill(); };
  disc(m, '#e7dcc3'); disc(m - 7, '#1d2a3f'); disc(m - 46, '#c49c55'); disc(m - 51, '#232c3a');
  for (let k = 0; k < 28; k++) {
    const a = (k / 28) * Math.PI * 2, x = m + Math.cos(a) * (m - 27), y = m + Math.sin(a) * (m - 27);
    g.save(); g.translate(x, y); g.rotate(a);
    g.fillStyle = k % 2 ? '#c49c55' : '#b98068';
    g.beginPath(); g.moveTo(-11, 0); g.lineTo(0, -8); g.lineTo(11, 0); g.lineTo(0, 8); g.closePath(); g.fill();
    g.restore();
  }
  for (let i = 0; i < 7000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.04)' : 'rgba(0,0,0,.08)'; g.fillRect(r() * S, r() * S, 2, 2); }
  return toTexture(c);
}

// ------------------------------------------------------------------ materials drawn by hand

export function marbleTexture() {
  const S = 512, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(57);
  g.fillStyle = '#ece8e0'; g.fillRect(0, 0, S, S);
  for (let i = 0; i < 60; i++) {
    g.fillStyle = `rgba(${150 + r() * 60},${150 + r() * 55},${150 + r() * 50},${0.05 + r() * 0.06})`;
    g.beginPath(); g.ellipse(r() * S, r() * S, 40 + r() * 120, 14 + r() * 40, r() * 3, 0, 7); g.fill();
  }
  g.lineCap = 'round';
  for (let v = 0; v < 9; v++) {
    let x = r() * S, y = r() * S, a = r() * Math.PI * 2;
    g.strokeStyle = `rgba(88,90,94,${0.18 + r() * 0.3})`;
    g.lineWidth = 0.8 + r() * 2.4;
    g.beginPath(); g.moveTo(x, y);
    for (let k = 0; k < 40; k++) { a += (r() - 0.5) * 0.7; x += Math.cos(a) * 16; y += Math.sin(a) * 16; g.lineTo(x, y); }
    g.stroke();
  }
  return toTexture(c, { repeat: [1, 1] });
}

// Woven cane for the cabinet doors.
export function caneTexture() {
  const S = 128, c = makeCanvas(S, S), g = c.getContext('2d');
  g.fillStyle = '#3b2a18'; g.fillRect(0, 0, S, S);
  const strand = (x0, y0, x1, y1, w, color) => { g.strokeStyle = color; g.lineWidth = w; g.beginPath(); g.moveTo(x0, y0); g.lineTo(x1, y1); g.stroke(); };
  for (let k = -S; k <= 2 * S; k += 32) {
    strand(k, 0, k + S, S, 5, '#b98f55'); strand(k + S, 0, k, S, 5, '#c79f63');
  }
  for (let k = 0; k <= S; k += 32) {
    strand(k + 9, 0, k + 9, S, 6, '#d6b377'); strand(k + 23, 0, k + 23, S, 6, '#cfa96b');
    strand(0, k + 9, S, k + 9, 6, '#dcbb80'); strand(0, k + 23, S, k + 23, 6, '#d2ad70');
  }
  return toTexture(c, { repeat: [1, 1] });
}

// One tongue of flame, for the fireplace and the candles.
export function flameTexture() {
  const W = 128, H = 192, c = makeCanvas(W, H), g = c.getContext('2d');
  const tongue = (scale, fill) => {
    g.save(); g.translate(W / 2, H - 8); g.scale(scale, scale);
    g.beginPath(); g.moveTo(0, 0);
    g.bezierCurveTo(-58, -8, -52, -74, -16, -112); g.bezierCurveTo(-10, -132, -4, -150, 2, -172);
    g.bezierCurveTo(8, -140, 30, -120, 40, -86); g.bezierCurveTo(54, -42, 44, -6, 0, 0);
    g.closePath(); g.fillStyle = fill; g.fill(); g.restore();
  };
  g.filter = 'blur(5px)';
  tongue(1, 'rgba(255,96,24,.85)'); tongue(0.74, 'rgba(255,170,48,.95)'); tongue(0.46, 'rgba(255,238,170,1)');
  g.filter = 'none';
  return toTexture(c);
}

// A cream wool rug with a hand-drawn lattice, for the fireside.
export function woolRugTexture() {
  const W = 1024, H = 768, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(88);
  g.fillStyle = '#e8e0cf'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 26000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.10)' : 'rgba(120,100,70,.07)'; g.fillRect(r() * W, r() * H, 3, 2); }
  g.strokeStyle = 'rgba(58,44,34,.78)'; g.lineWidth = 7; g.lineCap = 'round'; g.lineJoin = 'round';
  const cols = 4, rows = 3, cw = (W - 120) / cols, ch = (H - 120) / rows;
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) {
    const x = 60 + (i + 0.5) * cw, y = 60 + (j + 0.5) * ch, jit = () => (r() - 0.5) * 14;
    g.beginPath(); g.moveTo(x - cw / 2 + jit(), y + jit()); g.lineTo(x + jit(), y - ch / 2 + jit()); g.lineTo(x + cw / 2 + jit(), y + jit()); g.lineTo(x + jit(), y + ch / 2 + jit()); g.closePath(); g.stroke();
  }
  g.lineWidth = 5; g.strokeRect(34, 34, W - 68, H - 68);
  return toTexture(c, { anisotropy: 8 });
}

// A soft round falloff, used for lamp halos.
export function glowTexture() {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const grad = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grad.addColorStop(0, 'rgba(255,255,255,1)'); grad.addColorStop(0.18, 'rgba(255,255,255,.55)');
  grad.addColorStop(0.5, 'rgba(255,255,255,.14)'); grad.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grad; g.fillRect(0, 0, S, S);
  return toTexture(c);
}

// Light washing down a wall from a picture light.
export function washTexture() {
  const W = 256, H = 256, c = makeCanvas(W, H), g = c.getContext('2d');
  const down = g.createLinearGradient(0, 0, 0, H);
  down.addColorStop(0, 'rgba(255,255,255,.9)'); down.addColorStop(0.35, 'rgba(255,255,255,.38)'); down.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = down; g.fillRect(0, 0, W, H);
  g.globalCompositeOperation = 'destination-in';
  const side = g.createLinearGradient(0, 0, W, 0);
  side.addColorStop(0, 'rgba(0,0,0,0)'); side.addColorStop(0.16, 'rgba(0,0,0,1)'); side.addColorStop(0.84, 'rgba(0,0,0,1)'); side.addColorStop(1, 'rgba(0,0,0,0)');
  g.fillStyle = side; g.fillRect(0, 0, W, H);
  return toTexture(c);
}

// ------------------------------------------------------------------ window

function towers(g, w, base, r, fill, lit, litChance) {
  let x = -20;
  while (x < w + 20) {
    const bw = 26 + r() * 52, bh = 60 + r() * 170;
    g.fillStyle = fill; g.fillRect(x, base - bh, bw, bh);
    if (r() > 0.6) g.fillRect(x + bw * 0.35, base - bh - 18 - r() * 20, 3, 30);
    for (let wy = base - bh + 8; wy < base - 6; wy += 9) {
      for (let wx = x + 5; wx < x + bw - 6; wx += 8) {
        if (r() < litChance) { g.fillStyle = lit(r()); g.fillRect(wx, wy, 4, 5); }
      }
    }
    x += bw + 3 + r() * 10;
  }
}

function marinaBaySands(g, cx, base, fill, glow) {
  const towerW = 34, towerH = 210, gap = 46;
  g.fillStyle = fill;
  for (let i = -1; i <= 1; i++) {
    const x = cx + i * (towerW + gap) - towerW / 2;
    g.beginPath();
    g.moveTo(x, base); g.lineTo(x - 6, base - towerH * 0.55); g.lineTo(x + 4, base - towerH);
    g.lineTo(x + towerW, base - towerH); g.lineTo(x + towerW, base);
    g.closePath(); g.fill();
  }
  // the SkyPark ship across the three roofs
  const deckY = base - towerH - 10;
  g.beginPath();
  g.moveTo(cx - 150, deckY + 4); g.quadraticCurveTo(cx - 40, deckY - 8, cx + 128, deckY - 2);
  g.lineTo(cx + 176, deckY - 6); g.lineTo(cx + 172, deckY + 6); g.lineTo(cx - 150, deckY + 12);
  g.closePath(); g.fill();
  if (glow) {
    g.fillStyle = glow;
    for (let i = -1; i <= 1; i++) {
      const x = cx + i * (towerW + gap) - towerW / 2;
      for (let y = base - towerH + 14; y < base - 8; y += 7) g.fillRect(x + 3, y, towerW - 6, 1.6);
    }
  }
}

function supertree(g, x, base, h, fill, lights) {
  g.fillStyle = fill;
  g.beginPath();
  g.moveTo(x - 5, base); g.lineTo(x - 3, base - h * 0.6);
  g.quadraticCurveTo(x - h * 0.42, base - h * 0.92, x - h * 0.36, base - h);
  g.lineTo(x + h * 0.36, base - h);
  g.quadraticCurveTo(x + h * 0.42, base - h * 0.92, x + 3, base - h * 0.6);
  g.lineTo(x + 5, base); g.closePath(); g.fill();
  if (lights) {
    for (let i = 0; i < 18; i++) {
      const t = i / 17;
      g.fillStyle = i % 3 ? lights[0] : lights[1];
      g.beginPath(); g.arc(x - h * 0.34 + t * h * 0.68, base - h + 2 + Math.sin(t * 9) * 2, 1.8, 0, 7); g.fill();
    }
  }
}

export function skylineTexture(mode) {
  const W = 1024, H = 640, base = 520;
  const c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(mode === 'night' ? 3 : 4);
  const night = mode === 'night';
  const sky = g.createLinearGradient(0, 0, 0, base);
  if (night) { sky.addColorStop(0, '#07122a'); sky.addColorStop(0.55, '#1a2e57'); sky.addColorStop(1, '#5a4a6e'); }
  else { sky.addColorStop(0, '#7fb6dc'); sky.addColorStop(0.6, '#bcd9e8'); sky.addColorStop(1, '#eee7d8'); }
  g.fillStyle = sky; g.fillRect(0, 0, W, H);

  if (night) {
    for (let i = 0; i < 160; i++) {
      g.fillStyle = `rgba(255,255,255,${0.25 + r() * 0.6})`;
      g.fillRect(r() * W, r() * base * 0.7, r() > 0.92 ? 2 : 1, r() > 0.92 ? 2 : 1);
    }
    const moon = g.createRadialGradient(812, 120, 10, 812, 120, 120);
    moon.addColorStop(0, 'rgba(255,240,205,.5)'); moon.addColorStop(1, 'rgba(255,240,205,0)');
    g.fillStyle = moon; g.fillRect(650, 0, 330, 260);
    g.fillStyle = '#f7eed6'; g.beginPath(); g.arc(812, 120, 30, 0, 7); g.fill();
    g.fillStyle = '#1a2e57'; g.beginPath(); g.arc(826, 112, 27, 0, 7); g.fill();
  } else {
    g.fillStyle = 'rgba(255,255,255,.75)';
    for (const [x, y, s] of [[180, 120, 1], [560, 80, 1.3], [860, 150, 0.9]]) {
      for (let k = 0; k < 6; k++) { g.beginPath(); g.ellipse(x + k * 26 * s, y + Math.sin(k) * 6, 34 * s, 18 * s, 0, 0, 7); g.fill(); }
    }
  }

  const farFill = night ? '#1c2a4a' : '#a9bccb';
  const nearFill = night ? '#0d172b' : '#7f97a9';
  const lit = night ? (v) => (v > 0.7 ? 'rgba(255,214,150,.95)' : 'rgba(255,236,196,.75)') : () => 'rgba(60,80,96,.35)';
  towers(g, W, base - 10, r, farFill, lit, night ? 0.22 : 0.3);
  marinaBaySands(g, 300, base + 6, nearFill, night ? 'rgba(255,220,170,.35)' : null);
  supertree(g, 610, base + 4, 70, nearFill, night ? ['#c08cff', '#ff9ed2'] : null);
  supertree(g, 660, base + 4, 92, nearFill, night ? ['#9ff0ff', '#c08cff'] : null);
  supertree(g, 712, base + 4, 62, nearFill, night ? ['#ff9ed2', '#9ff0ff'] : null);
  towers(g, W, base + 8, r, nearFill, lit, night ? 0.12 : 0.2);

  // the bay
  const water = g.createLinearGradient(0, base, 0, H);
  if (night) { water.addColorStop(0, '#132444'); water.addColorStop(1, '#081126'); }
  else { water.addColorStop(0, '#7aa9bf'); water.addColorStop(1, '#5d8ea6'); }
  g.fillStyle = water; g.fillRect(0, base + 8, W, H - base);
  for (let i = 0; i < 220; i++) {
    const x = r() * W, y = base + 14 + r() * (H - base - 20);
    g.fillStyle = night ? `rgba(255,${200 + r() * 40},${140 + r() * 60},${0.15 + r() * 0.35})` : 'rgba(255,255,255,.25)';
    g.fillRect(x, y, 6 + r() * 26, 1.5);
  }
  return toTexture(c);
}

// ------------------------------------------------------------------ records

const MOTIFS = {
  speech(g, x, y, w, h, ink, r) {
    const n = 44;
    for (let i = 0; i < n; i++) {
      const t = i / (n - 1);
      const env = Math.sin(t * Math.PI) * (0.35 + 0.65 * Math.abs(Math.sin(t * 7.3 + 1)));
      const bh = Math.max(4, h * env * (0.55 + r() * 0.45));
      g.fillStyle = ink;
      g.fillRect(x + t * w - 3, y + h / 2 - bh / 2, 6, bh);
    }
  },
  music(g, x, y, w, h, ink, r) {
    g.strokeStyle = ink; g.globalAlpha = 0.35; g.lineWidth = 2;
    for (let i = 0; i < 5; i++) { g.beginPath(); g.moveTo(x, y + i * (h / 4)); g.lineTo(x + w, y + i * (h / 4)); g.stroke(); }
    g.globalAlpha = 1; g.fillStyle = ink;
    let cx = x + 6;
    while (cx < x + w - 30) {
      const len = 30 + r() * 70, row = Math.floor(r() * 8);
      g.fillRect(cx, y + row * (h / 8) - 6, len, 12);
      cx += len + 10 + r() * 18;
    }
  },
  human(g, x, y, w, h, ink, r) {
    g.strokeStyle = ink; g.lineWidth = 5; g.lineCap = 'round';
    for (let k = 0; k < 5; k++) {
      const px = x + 30 + k * (w - 60) / 4, s = 0.65 + k * 0.08, ang = Math.sin(k * 1.3) * 0.7;
      g.beginPath(); g.arc(px, y + 18, 11 * s, 0, 7); g.stroke();
      g.beginPath(); g.moveTo(px, y + 30); g.lineTo(px, y + h * 0.62);
      g.moveTo(px, y + 42); g.lineTo(px - 26 * Math.cos(ang), y + 42 - 24 * Math.sin(ang + 0.8));
      g.moveTo(px, y + 42); g.lineTo(px + 26 * Math.cos(ang), y + 42 - 24 * Math.sin(-ang + 0.8));
      g.moveTo(px, y + h * 0.62); g.lineTo(px - 14, y + h);
      g.moveTo(px, y + h * 0.62); g.lineTo(px + 14, y + h);
      g.stroke();
    }
  },
  affective(g, x, y, w, h, ink) {
    g.strokeStyle = ink; g.lineWidth = 3;
    for (let k = 0; k < 7; k++) {
      g.globalAlpha = 1 - k * 0.12;
      g.beginPath(); g.ellipse(x + w * 0.3, y + h / 2, 18 + k * 16, 12 + k * 10, 0, 0, 7); g.stroke();
      g.beginPath(); g.ellipse(x + w * 0.72, y + h / 2, 14 + k * 13, 10 + k * 8, 0, 0, 7); g.stroke();
    }
    g.globalAlpha = 1;
  },
};

const ROLE_TEXT = {
  first: 'First author', cofirst: 'Co-first author', corresponding: 'Corresponding author', coauthor: 'Co-author',
};

export function sleeveTexture(paper) {
  const S = 512, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(hash(paper.id));
  const cat = CAT[paper.cats[0]];
  const ink = '#14201f';
  g.fillStyle = cat.color; g.fillRect(0, 0, S, S);
  // a second colour block when the paper spans two areas
  if (paper.cats[1]) { g.fillStyle = CAT[paper.cats[1]].color; g.fillRect(S * 0.62, 0, S * 0.38, S); }
  // paper grain
  for (let i = 0; i < 5000; i++) { g.fillStyle = r() > 0.5 ? 'rgba(255,255,255,.08)' : 'rgba(0,0,0,.05)'; g.fillRect(r() * S, r() * S, 1.5, 1.5); }
  // top line: venue and year
  g.fillStyle = ink; g.font = `600 26px ${SANS}`; g.textBaseline = 'alphabetic';
  g.fillText(`${paper.venue} ${paper.year}`, 34, 58);
  g.font = `500 20px ${SANS}`; g.globalAlpha = 0.72;
  const role = ROLE_TEXT[paper.role];
  g.fillText(role, S - 34 - g.measureText(role).width, 58);
  g.globalAlpha = 1;
  g.fillRect(34, 76, S - 68, 3);
  // the motif in the middle band
  MOTIFS[paper.cats[0]](g, 40, 110, S - 80, 120, ink, r);
  // title
  const name = paper.short || paper.title;
  const big = Boolean(paper.short);
  const fit = fitText(g, name, (s) => `${big ? 650 : 600} ${s}px ${SERIF}`, S - 68, big ? 2 : 5, big ? 104 : 46, big ? 44 : 26);
  g.fillStyle = ink;
  const lh = fit.size * (big ? 1.02 : 1.16);
  let y = S - 40 - (fit.lines.length - 1) * lh;
  if (big && paper.title !== name) {
    g.font = `500 21px ${SANS}`; g.globalAlpha = 0.78;
    const subtitle = wrapLines(g, paper.title.slice(name.length + 2), S - 68, 2);
    y -= subtitle.length * 26 + 14;
    subtitle.forEach((line, i) => g.fillText(line, 34, S - 40 - (subtitle.length - 1 - i) * 26));
    g.globalAlpha = 1;
  }
  g.font = `${big ? 650 : 600} ${fit.size}px ${SERIF}`;
  fit.lines.forEach((line, i) => g.fillText(line, 32, y + i * lh));
  if (paper.isNew) {
    g.fillStyle = ink; g.beginPath(); g.arc(S - 62, 160, 34, 0, 7); g.fill();
    g.fillStyle = cat.color; g.font = `700 20px ${SANS}`; g.textAlign = 'center'; g.fillText('NEW', S - 62, 167); g.textAlign = 'left';
  }
  return toTexture(c);
}

export function sleeveBackTexture(paper) {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const cat = CAT[paper.cats[0]];
  g.fillStyle = mix(cat.color, '#1a1a1a', 0.35); g.fillRect(0, 0, S, S);
  g.strokeStyle = 'rgba(255,255,255,.18)'; g.lineWidth = 2;
  for (let i = 0; i < 9; i++) { g.beginPath(); g.moveTo(24, 60 + i * 18); g.lineTo(S - 24 - (i % 3) * 30, 60 + i * 18); g.stroke(); }
  return toTexture(c);
}

export function vinylTexture() {
  const S = 1024, c = makeCanvas(S, S), g = c.getContext('2d');
  g.fillStyle = '#0b0b0c'; g.beginPath(); g.arc(S / 2, S / 2, S / 2, 0, 7); g.fill();
  for (let rr = S * 0.17; rr < S * 0.49; rr += 2.2) {
    g.strokeStyle = `rgba(255,255,255,${0.025 + (Math.sin(rr * 0.9) + 1) * 0.02})`;
    g.lineWidth = 1; g.beginPath(); g.arc(S / 2, S / 2, rr, 0, 7); g.stroke();
  }
  const sheen = g.createConicGradient(0.6, S / 2, S / 2);
  sheen.addColorStop(0, 'rgba(255,255,255,0)'); sheen.addColorStop(0.08, 'rgba(255,255,255,.12)');
  sheen.addColorStop(0.16, 'rgba(255,255,255,0)'); sheen.addColorStop(0.5, 'rgba(255,255,255,0)');
  sheen.addColorStop(0.58, 'rgba(255,255,255,.1)'); sheen.addColorStop(0.66, 'rgba(255,255,255,0)');
  g.fillStyle = sheen; g.beginPath(); g.arc(S / 2, S / 2, S * 0.49, 0, 7); g.arc(S / 2, S / 2, S * 0.17, 0, 7, true); g.fill();
  return toTexture(c);
}

export function labelTexture(paper) {
  const S = 256, c = makeCanvas(S, S), g = c.getContext('2d');
  const cat = paper ? CAT[paper.cats[0]] : CAT.speech;
  g.fillStyle = cat.color; g.beginPath(); g.arc(S / 2, S / 2, S / 2, 0, 7); g.fill();
  g.fillStyle = '#14201f'; g.textAlign = 'center';
  const name = paper ? (paper.short || paper.venue) : 'Side A';
  const fit = fitText(g, name, (s) => `650 ${s}px ${SERIF}`, S * 0.7, 2, 40, 18);
  g.font = `650 ${fit.size}px ${SERIF}`;
  fit.lines.forEach((line, i) => g.fillText(line, S / 2, 92 + i * fit.size));
  if (paper) { g.font = `600 17px ${SANS}`; g.fillText(`${paper.venue} ${paper.year}`, S / 2, 196); }
  g.beginPath(); g.arc(S / 2, S / 2, 6, 0, 7); g.fillStyle = '#0b0b0c'; g.fill();
  return toTexture(c);
}

// ------------------------------------------------------------------ the corkboard

export function corkTexture(notes) {
  const W = 1024, H = 720, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(31);
  g.fillStyle = '#b98a57'; g.fillRect(0, 0, W, H);
  for (let i = 0; i < 9000; i++) {
    g.fillStyle = r() > 0.5 ? 'rgba(90,52,20,.35)' : 'rgba(240,200,150,.25)';
    g.beginPath(); g.arc(r() * W, r() * H, 0.8 + r() * 2.2, 0, 7); g.fill();
  }
  const paperColors = ['#f4efe2', '#d9efe6', '#f6e2a8', '#f3d2da', '#e4dcf6', '#f4efe2'];
  const slots = [[40, 40], [370, 30], [690, 52], [70, 380], [395, 365], [700, 390]];
  notes.slice(0, 6).forEach((note, i) => {
    const [x, y] = slots[i], w = 290, h = 280, rot = (r() - 0.5) * 0.12;
    g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot);
    g.fillStyle = 'rgba(40,20,5,.3)'; g.fillRect(-w / 2 + 6, -h / 2 + 8, w, h);
    g.fillStyle = paperColors[i]; g.fillRect(-w / 2, -h / 2, w, h);
    g.fillStyle = '#14201f';
    g.font = `600 24px ${SANS}`; g.fillText(note.date, -w / 2 + 24, -h / 2 + 52);
    const fit = fitText(g, note.text, (s) => `600 ${s}px ${SERIF}`, w - 48, 4, 40, 24);
    g.font = `600 ${fit.size}px ${SERIF}`;
    fit.lines.forEach((line, k) => g.fillText(line, -w / 2 + 24, -h / 2 + 108 + k * fit.size * 1.12));
    g.fillStyle = ['#c8463d', '#2f6f8f', '#3c8a5a'][i % 3];
    g.beginPath(); g.arc(0, -h / 2 + 18, 11, 0, 7); g.fill();
    g.fillStyle = 'rgba(255,255,255,.55)'; g.beginPath(); g.arc(-3, -h / 2 + 14, 3.5, 0, 7); g.fill();
    g.restore();
  });
  return toTexture(c);
}

// ------------------------------------------------------------------ the music on the piano

// "Eighteen" for 18, so the titles keep up as papers are added.
const UNITS = ['Zero', 'One', 'Two', 'Three', 'Four', 'Five', 'Six', 'Seven', 'Eight', 'Nine', 'Ten', 'Eleven', 'Twelve', 'Thirteen', 'Fourteen', 'Fifteen', 'Sixteen', 'Seventeen', 'Eighteen', 'Nineteen'];
const TENS = ['', '', 'Twenty', 'Thirty', 'Forty', 'Fifty', 'Sixty', 'Seventy', 'Eighty', 'Ninety'];
export function countWord(n) {
  if (n < 20) return UNITS[n];
  if (n < 100) return TENS[Math.floor(n / 10)] + (n % 10 ? `-${UNITS[n % 10].toLowerCase()}` : '');
  return String(n);
}

export function scoreTexture(melody) {
  const W = 1024, H = 640, c = makeCanvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#f5f0e4'; g.fillRect(0, 0, W, H);
  g.fillStyle = '#1b1b1b'; g.textAlign = 'center';
  g.font = `600 46px ${SERIF}`; g.fillText(`${countWord(melody.length)} Papers`, W / 2, 74);
  g.font = `500 22px ${SANS}`; g.fillText('for piano, in order of publication', W / 2, 108);
  g.textAlign = 'right'; g.fillText('J. Zhao', W - 60, 108); g.textAlign = 'left';
  const systems = 3, top = 160, gap = 150, step = 14;
  const perLine = Math.ceil(melody.length / systems);
  for (let s = 0; s < systems; s++) {
    const y0 = top + s * gap;
    g.strokeStyle = '#2a2a2a'; g.lineWidth = 2;
    for (let l = 0; l < 5; l++) { g.beginPath(); g.moveTo(60, y0 + l * step); g.lineTo(W - 60, y0 + l * step); g.stroke(); }
    g.beginPath(); g.moveTo(60, y0); g.lineTo(60, y0 + 4 * step); g.stroke();
    g.beginPath(); g.moveTo(W - 60, y0); g.lineTo(W - 60, y0 + 4 * step); g.stroke();
    const notes = melody.slice(s * perLine, (s + 1) * perLine);
    notes.forEach((note, i) => {
      const x = 150 + i * ((W - 250) / perLine);
      // diatonic position of the top pitch relative to E4 (bottom line of the treble staff)
      const pcStep = [0, 0, 1, 1, 2, 3, 3, 4, 4, 5, 5, 6];
      const pos = (Math.floor(note.midi / 12) - 5) * 7 + pcStep[note.midi % 12] - 2;
      const y = y0 + 4 * step - pos * (step / 2);
      g.fillStyle = '#1b1b1b';
      for (let ly = y0 + 5 * step; ly <= y + 1; ly += step) { g.fillRect(x - 16, ly - 1, 32, 2); }
      for (let ly = y0 - step; ly >= y - 1; ly -= step) { g.fillRect(x - 16, ly - 1, 32, 2); }
      g.beginPath(); g.ellipse(x, y, 10, 7.5, -0.35, 0, 7); g.fill();
      g.fillRect(pos < 4 ? x + 8 : x - 10, pos < 4 ? y - 46 : y, 2.4, 46);
    });
  }
  return toTexture(c);
}

// ------------------------------------------------------------------ the wall frames

export function frameMatTexture(image, caption) {
  const W = 768, H = 600, c = makeCanvas(W, H), g = c.getContext('2d');
  g.fillStyle = '#f6f4ee'; g.fillRect(0, 0, W, H);
  const box = { x: 46, y: 46, w: W - 92, h: H - 150 };
  const scale = Math.min(box.w / image.width, box.h / image.height);
  const iw = image.width * scale, ih = image.height * scale;
  g.drawImage(image, box.x + (box.w - iw) / 2, box.y + (box.h - ih) / 2, iw, ih);
  g.fillStyle = '#1b1b1b'; g.font = `600 30px ${SERIF}`; g.textAlign = 'center';
  g.fillText(caption, W / 2, H - 50);
  return toTexture(c);
}

// ------------------------------------------------------------------ finer finishes

// Wood grain, drawn pale so the material colour tints it: long streaks that wander a little,
// darker late-wood bands and fine pores.
export function woodTexture(seed = 7, { streaks = 70, contrast = 0.28 } = {}) {
  const W = 512, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(seed);
  g.fillStyle = '#ececec'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < streaks; k++) {
    const y0 = r() * H, amp = 2 + r() * 9, freq = 0.004 + r() * 0.01, phase = r() * 6.28;
    const dark = 0.55 + r() * 0.4, width = 0.6 + r() * (r() < 0.2 ? 6 : 2.2);
    g.strokeStyle = `rgba(${Math.round(120 * dark)},${Math.round(110 * dark)},${Math.round(100 * dark)},${(contrast * (0.4 + r() * 0.6)).toFixed(3)})`;
    g.lineWidth = width;
    g.beginPath();
    for (let x = -10; x <= W + 10; x += 8) {
      const y = y0 + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 3.1 + phase * 2) * amp * 0.25;
      x < 0 ? g.moveTo(x, y) : g.lineTo(x, y);
    }
    g.stroke();
    // wrap so the texture tiles top to bottom
    g.save(); g.translate(0, y0 > H / 2 ? -H : H); g.stroke(); g.restore();
  }
  const img = g.getImageData(0, 0, W, H), d = img.data;
  for (let i = 0; i < d.length; i += 4) { const n = (r() - 0.5) * 14; d[i] += n; d[i + 1] += n; d[i + 2] += n; }
  g.putImageData(img, 0, 0);
  return toTexture(c, { repeat: [1, 1] });
}

// Speaker cloth: a fine basket weave.
export function grilleClothTexture() {
  const W = 256, H = 256, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(31);
  g.fillStyle = '#2a2622'; g.fillRect(0, 0, W, H);
  for (let y = 0; y < H; y += 4) for (let x = 0; x < W; x += 4) {
    const v = 36 + r() * 16 + (((x + y) / 4) % 2 ? 8 : 0);
    g.fillStyle = `rgb(${v + 6},${v + 2},${v - 2})`; g.fillRect(x, y, 3, 3);
  }
  return toTexture(c, { repeat: [6, 9] });
}

// The maker's name in gold on the fallboard.
export function nameplateTexture(name) {
  const W = 1024, H = 160, c = makeCanvas(W, H), g = c.getContext('2d');
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `italic 400 104px ${SERIF}`;
  const grad = g.createLinearGradient(0, 30, 0, 130);
  grad.addColorStop(0, '#f6dc9a'); grad.addColorStop(0.5, '#c99a45'); grad.addColorStop(1, '#8c6526');
  g.fillStyle = grad; g.fillText(name, W / 2, H / 2 + 4);
  g.font = `500 22px ${SANS}`; g.fillStyle = 'rgba(214,176,96,0.85)';
  return toTexture(c);
}

// Inside the grand: the gold iron plate with its openings, the spruce soundboard and bridge
// showing through, tuning pins, felt dampers, copper-wound bass strings and steel trebles.
// Drawn in the plate's own coordinates: x 0..4.1 along the strings, z 0..3.05 across them.
export function pianoInteriorTexture(world) {
  const W = 1640, H = 1220, sx = W / 4.1, sz = H / 3.05;
  const c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(88);
  const P = (x, z) => [x * sx, z * sz];
  // soundboard
  g.fillStyle = '#b4844c'; g.fillRect(0, 0, W, H);
  for (let k = 0; k < 140; k++) {
    const y = r() * H; g.strokeStyle = `rgba(150,105,55,${(0.06 + r() * 0.12).toFixed(3)})`; g.lineWidth = 1 + r() * 3;
    g.beginPath(); g.moveTo(0, y); g.lineTo(W, y + (r() - 0.5) * 30); g.stroke();
  }
  // string geometry from the world layout, in plate coordinates
  // 88 notes: one copper string each in the low bass, two higher up, three steel from the tenor on
  const strings = [];
  for (let i = 0; i < 88; i++) {
    const t = i / 87, count = i < 10 ? 1 : i < 26 ? 2 : 3;
    for (let k = 0; k < count; k++) {
      const zw = 0.32 + t * 2.35 + (k - (count - 1) / 2) * 0.0055, xEnd = 3.6 - t * t * 1.75 - t * 0.3;
      strings.push({ t, note: i, bass: i < 20, a: world(0.75, zw), b: world(xEnd, zw * 0.92 + 0.05) });
    }
  }
  const N = strings.length;
  // the bridge on the soundboard, under the strings
  g.strokeStyle = '#7a4a26'; g.lineWidth = 16; g.lineCap = 'round';
  g.beginPath(); strings.forEach((s, i) => { const x = s.a[0] + (s.b[0] - s.a[0]) * 0.86, z = s.a[1] + (s.b[1] - s.a[1]) * 0.86; const [px, pz] = P(x, z); i ? g.lineTo(px, pz) : g.moveTo(px, pz); }); g.stroke();
  // the plate: gold everywhere, then openings cut over the soundboard
  const gold = g.createLinearGradient(0, 0, W, H);
  gold.addColorStop(0, '#d2a24c'); gold.addColorStop(0.45, '#b4842f'); gold.addColorStop(1, '#8f6522');
  const openings = [[0.12, 0.86], [0.98, 1.62], [1.74, 2.32]].map(([z0, z1]) => {
    const pts = [];
    for (let k = 0; k <= 12; k++) pts.push(P(1.05, z0 + (z1 - z0) * (k / 12)));
    for (let k = 12; k >= 0; k--) {
      const z = z0 + (z1 - z0) * (k / 12);
      const s = strings.reduce((best, st) => (Math.abs(st.a[1] - z) < Math.abs(best.a[1] - z) ? st : best), strings[0]);
      pts.push(P(Math.max(1.3, s.b[0] - 0.34), z));
    }
    const hole = new Path2D(); pts.forEach(([x, y], i) => (i ? hole.lineTo(x, y) : hole.moveTo(x, y))); hole.closePath();
    return hole;
  });
  const plate = new Path2D(); plate.rect(0, 0, W, H);
  openings.forEach((h) => plate.addPath(h));
  g.fillStyle = gold; g.fill(plate, 'evenodd');
  // soft rounded rims round the openings
  g.lineJoin = 'round';
  openings.forEach((h) => {
    g.strokeStyle = 'rgba(90,62,20,0.55)'; g.lineWidth = 10; g.stroke(h);
    g.strokeStyle = 'rgba(255,232,170,0.5)'; g.lineWidth = 3; g.save(); g.translate(-3, -3); g.stroke(h); g.restore();
  });
  // hammered finish on the gold
  for (let k = 0; k < 9000; k++) { const x = r() * W, y = r() * H; g.fillStyle = `rgba(${r() < 0.5 ? '255,240,200' : '90,60,20'},${(0.05 + r() * 0.07).toFixed(3)})`; g.fillRect(x, y, 2, 2); }
  // bolts on the struts
  [[1.0, 0.92], [1.6, 0.94], [2.2, 0.9], [1.0, 1.68], [1.5, 1.7], [0.95, 2.4], [1.2, 2.42], [2.7, 0.5], [2.1, 1.3]].forEach(([x, z]) => {
    const [px, pz] = P(x, z); g.fillStyle = '#6d5020'; g.beginPath(); g.arc(px, pz, 11, 0, 7); g.fill();
    g.fillStyle = '#f2d590'; g.beginPath(); g.arc(px - 2, pz - 2, 6, 0, 7); g.fill();
  });
  // the maker's name cast into the plate
  g.save(); const [nx, nz] = P(2.35, 0.55); g.translate(nx, nz); g.rotate(-0.08);
  g.font = `italic 400 64px ${SERIF}`; g.textAlign = 'center'; g.fillStyle = 'rgba(110,78,26,0.75)'; g.fillText('Chanson', 2, 3);
  g.fillStyle = 'rgba(255,234,180,0.6)'; g.fillText('Chanson', 0, 0); g.restore();
  // tuning pins in the pinblock
  strings.forEach((s, i) => {
    const [px, pz] = P(0.34 + (i % 3) * 0.075, s.a[1]);
    g.fillStyle = '#5a5b5e'; g.beginPath(); g.arc(px + 1.5, pz + 1.5, 3.6, 0, 7); g.fill();
    g.fillStyle = '#dfe2e6'; g.beginPath(); g.arc(px, pz, 2.9, 0, 7); g.fill();
  });
  // felt dampers over all but the top strings
  strings.forEach((s, i) => {
    if (s.note > 70 || (i && strings[i - 1].note === s.note)) return;
    const [px, pz] = P(s.a[0] + 0.1, s.a[1]);
    g.fillStyle = '#18181a'; g.fillRect(px, pz - 4, 34, 11);
    g.fillStyle = 'rgba(255,255,255,0.12)'; g.fillRect(px, pz - 4, 34, 2);
  });
  // the strings: copper-wound in the bass, bright steel above
  strings.forEach((s) => {
    const [ax, az] = P(...s.a), [bx, bz] = P(...s.b), bass = s.bass;
    g.lineCap = 'butt';
    g.strokeStyle = 'rgba(30,20,8,0.4)'; g.lineWidth = bass ? 4.6 : 2;
    g.beginPath(); g.moveTo(ax + 1.5, az + 2); g.lineTo(bx + 1.5, bz + 2); g.stroke();
    g.strokeStyle = bass ? '#cf7d3e' : '#e4e2dc'; g.lineWidth = bass ? 3.4 : 1.2;
    g.beginPath(); g.moveTo(ax, az); g.lineTo(bx, bz); g.stroke();
    if (bass) { g.strokeStyle = 'rgba(255,214,160,0.55)'; g.lineWidth = 1; g.beginPath(); g.moveTo(ax, az - 0.8); g.lineTo(bx, bz - 0.8); g.stroke(); }
    // hitch pin
    g.fillStyle = '#e9e4d6'; g.beginPath(); g.arc(bx, bz, 2.6, 0, 7); g.fill();
  });
  const t = toTexture(c, { anisotropy: 8 });
  t.repeat.set(1 / 4.1, 1 / 3.05); t.offset.set(0, 1);
  return t;
}
