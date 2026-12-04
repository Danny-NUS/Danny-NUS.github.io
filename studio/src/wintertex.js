// Textures for the winter things: fir sprigs, knitting, fur, wrapping paper, the firebox's
// bricks, frost on the glass, a tartan throw, and the snowy night outside the window. Like the
// rest of the studio they are drawn on 2D canvases, so there are no image files to load.
import * as THREE from 'three';
import { makeCanvas, toTexture, rng } from './textures.js';

const cache = new Map();
const once = (key, make) => { if (!cache.has(key)) cache.set(key, make()); return cache.get(key); };

// A sprig of fir seen from above: a twig with side shoots and short needles in several greens.
// Transparent around the needles, for cards with alphaTest. Rows of the atlas hold four sprigs.
export function firTexture() {
  return once('fir', () => {
    const S = 256, c = makeCanvas(S * 2, S * 2), g = c.getContext('2d');
    const greens = ['#17331f', '#1d3f28', '#244c31', '#2d5a3a', '#376a45', '#4a7d52'];
    for (let cell = 0; cell < 4; cell++) {
      const r = rng(31 + cell * 17), ox = (cell % 2) * S, oy = Math.floor(cell / 2) * S;
      g.save(); g.translate(ox + S / 2, oy + S - 8);
      const twig = (len, ang, w, depth) => {
        g.save(); g.rotate(ang);
        g.strokeStyle = '#4a3324'; g.lineWidth = w; g.lineCap = 'round';
        g.beginPath(); g.moveTo(0, 0); g.quadraticCurveTo(len * 0.06, -len * 0.5, 0, -len); g.stroke();
        const n = Math.floor(len / 4.2);
        for (let i = 2; i < n; i++) {
          const y = -(i / n) * len, l = (9 + r() * 7) * (1 - (i / n) * 0.35) * (depth ? 0.85 : 1.1);
          [-1, 1].forEach((side) => {
            g.strokeStyle = greens[Math.floor(r() * greens.length)];
            g.lineWidth = 2.2 + r() * 1.2;
            const a = side * (0.75 + r() * 0.35);
            g.beginPath(); g.moveTo(0, y); g.lineTo(Math.sin(a) * l, y - Math.cos(a) * l * 0.55); g.stroke();
          });
          if (r() < 0.35) { g.strokeStyle = 'rgba(160,200,150,.35)'; g.lineWidth = 1; g.beginPath(); g.moveTo(0, y); g.lineTo((r() - 0.5) * 14, y - 6); g.stroke(); }
        }
        if (!depth) {
          for (let k = 0; k < 7; k++) {
            const at = 0.2 + k * 0.1 + r() * 0.04;
            g.save(); g.translate(0, -at * len);
            twig(len * (0.42 - k * 0.035), (k % 2 ? 1 : -1) * (0.55 + r() * 0.25), w * 0.6, 1);
            g.restore();
          }
        }
        g.restore();
      };
      twig(S * 0.92, (r() - 0.5) * 0.1, 3.2, 0);
      g.restore();
    }
    const t = toTexture(c, { anisotropy: 4 });
    return t;
  });
}

// Plain knitting (rows of little V stitches) with fair-isle bands: a stripe of snowflakes, a
// zigzag and a row of dots. a is the ground colour, b the pattern colour.
export function knitTexture(a, b, seed = 1) {
  return once(`knit${a}${b}${seed}`, () => {
    const W = 256, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(seed);
    g.fillStyle = a; g.fillRect(0, 0, W, H);
    const sw = 8, sh = 8;
    const cols = W / sw, rows = H / sh;
    const grid = [];
    for (let y = 0; y < rows; y++) grid.push(new Array(cols).fill(0));
    const band = (y0, rowsArr) => rowsArr.forEach((line, dy) => { for (let x = 0; x < cols; x++) if (line[x % line.length] === '#') grid[y0 + dy][x] = 1; });
    band(6, ['#.......', '##.....#', '.##...##', '..##.##.', '...###..', '..##.##.', '.##...##', '##.....#', '#.......'].map((l) => l));
    band(18, ['...#....', '..###...', '.#.#.#..', '#######.', '.#.#.#..', '..###...', '...#....']);
    band(28, ['#...', '.#.#', '..#.']);
    band(40, ['..#...#.', '.###.###', '..#...#.']);
    band(50, ['##..', '..##']);
    for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
      const px = x * sw, py = y * sh, on = grid[y][x];
      const base = on ? b : a;
      // each stitch is two slanted loops
      g.fillStyle = base; g.fillRect(px, py, sw, sh);
      g.fillStyle = 'rgba(0,0,0,.16)'; g.fillRect(px + sw / 2 - 0.5, py, 1, sh);
      g.fillStyle = 'rgba(255,255,255,.10)';
      g.beginPath(); g.ellipse(px + sw * 0.27, py + sh * 0.5, sw * 0.22, sh * 0.46, -0.45, 0, 7); g.fill();
      g.beginPath(); g.ellipse(px + sw * 0.73, py + sh * 0.5, sw * 0.22, sh * 0.46, 0.45, 0, 7); g.fill();
      g.fillStyle = 'rgba(0,0,0,.10)'; g.fillRect(px, py + sh - 1, sw, 1);
      if (r() < 0.04) { g.fillStyle = 'rgba(255,255,255,.08)'; g.fillRect(px, py, sw, sh); }
    }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// White fur for stocking cuffs and the tree skirt's edge: soft clumps, as a colour and bump map.
export function furTexture() {
  return once('fur', () => {
    const S = 256, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(9);
    g.fillStyle = '#ece6dc'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 5200; i++) {
      const x = r() * S, y = r() * S, l = 3 + r() * 7, a = r() * Math.PI * 2;
      g.strokeStyle = r() < 0.5 ? `rgba(255,255,255,${0.35 + r() * 0.4})` : `rgba(150,140,128,${0.12 + r() * 0.2})`;
      g.lineWidth = 1 + r();
      g.beginPath(); g.moveTo(x, y); g.lineTo(x + Math.cos(a) * l, y + Math.sin(a) * l); g.stroke();
    }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// Wrapping papers: stripes, dots, stars, a tartan and brown kraft paper.
export function wrapTexture(kind) {
  return once(`wrap${kind}`, () => {
    const S = 256, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(kind.length * 13);
    const fill = (col) => { g.fillStyle = col; g.fillRect(0, 0, S, S); };
    if (kind === 'stripes') {
      fill('#efe6d2');
      g.save(); g.translate(S / 2, S / 2); g.rotate(-Math.PI / 4); g.translate(-S, -S);
      for (let x = 0; x < S * 2; x += 32) { g.fillStyle = '#a3262c'; g.fillRect(x, 0, 12, S * 2); g.fillStyle = '#c9a25d'; g.fillRect(x + 16, 0, 3, S * 2); }
      g.restore();
    } else if (kind === 'dots') {
      fill('#24503a');
      for (let y = 0; y < S; y += 32) for (let x = 0; x < S; x += 32) { g.fillStyle = '#e9d9a8'; g.beginPath(); g.arc(x + ((y / 32) % 2) * 16 + 8, y + 8, 4.5, 0, 7); g.fill(); }
    } else if (kind === 'stars') {
      fill('#1f3a5c');
      const star = (x, y, s) => { g.beginPath(); for (let k = 0; k < 10; k++) { const a = (k / 10) * Math.PI * 2 - Math.PI / 2, rr = k % 2 ? s * 0.42 : s; g.lineTo(x + Math.cos(a) * rr, y + Math.sin(a) * rr); } g.closePath(); g.fill(); };
      for (let i = 0; i < 26; i++) { g.fillStyle = r() < 0.7 ? '#e5c477' : '#f3ecd8'; star(r() * S, r() * S, 5 + r() * 7); }
    } else if (kind === 'tartan') {
      fill('#8e1f26');
      const band = (pos, w, col, alpha) => { g.globalAlpha = alpha; g.fillStyle = col; g.fillRect(pos, 0, w, S); g.fillRect(0, pos, S, w); g.globalAlpha = 1; };
      [[0, 64, '#1d3b2c', 0.7], [96, 40, '#1d3b2c', 0.7], [72, 6, '#e2c06e', 0.9], [160, 64, '#11161c', 0.55], [200, 4, '#f0e6d0', 0.8]].forEach(([p, w, col, al]) => band(p, w, col, al));
      for (let y = 0; y < S; y += 3) { g.fillStyle = 'rgba(0,0,0,.06)'; g.fillRect(0, y, S, 1); }
    } else {
      fill('#b48a5e');
      for (let i = 0; i < 2600; i++) { g.fillStyle = r() < 0.5 ? 'rgba(90,60,30,.10)' : 'rgba(255,240,210,.08)'; g.fillRect(r() * S, r() * S, 1 + r() * 3, 1); }
      g.fillStyle = 'rgba(255,248,232,.85)';
      for (let i = 0; i < 9; i++) { const x = r() * S, y = r() * S; for (let k = 0; k < 6; k++) { const a = (k / 6) * Math.PI * 2; g.fillRect(x, y, 1.5, 1.5); g.save(); g.translate(x, y); g.rotate(a); g.fillRect(0, -0.75, 9, 1.5); g.restore(); } }
    }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// The inside of the firebox: old bricks in a running bond, blackened toward the top and middle.
export function brickTexture() {
  return once('brick', () => {
    const W = 512, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(404);
    g.fillStyle = '#2a1c17'; g.fillRect(0, 0, W, H);
    const bw = 64, bh = 24;
    for (let y = 0, row = 0; y < H; y += bh, row++) {
      for (let x = -(row % 2) * bw / 2; x < W; x += bw) {
        const hue = [[122, 58, 40], [104, 48, 34], [138, 70, 46], [92, 44, 33], [116, 66, 52]][Math.floor(r() * 5)];
        g.fillStyle = `rgb(${hue[0]},${hue[1]},${hue[2]})`;
        g.fillRect(x + 2, y + 2, bw - 4, bh - 4);
        for (let k = 0; k < 30; k++) { g.fillStyle = `rgba(${r() < 0.5 ? '0,0,0' : '255,210,170'},${0.05 + r() * 0.08})`; g.fillRect(x + 2 + r() * (bw - 6), y + 2 + r() * (bh - 6), 2 + r() * 4, 1 + r() * 2); }
      }
    }
    // soot: heavy at the top and over the fire, fading toward the bottom corners
    const soot = g.createRadialGradient(W / 2, H * 0.15, 20, W / 2, H * 0.35, W * 0.75);
    soot.addColorStop(0, 'rgba(8,6,5,.95)'); soot.addColorStop(0.55, 'rgba(10,8,6,.72)'); soot.addColorStop(1, 'rgba(12,9,7,.25)');
    g.fillStyle = soot; g.fillRect(0, 0, W, H);
    const top = g.createLinearGradient(0, 0, 0, H * 0.45); top.addColorStop(0, 'rgba(5,4,3,.9)'); top.addColorStop(1, 'rgba(5,4,3,0)');
    g.fillStyle = top; g.fillRect(0, 0, W, H * 0.45);
    return toTexture(c, { anisotropy: 4 });
  });
}

// Glowing coals: dark lumps with orange cracks, for the ember bed under the logs.
export function emberTexture() {
  return once('ember', () => {
    const W = 512, H = 128, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(77);
    g.fillStyle = '#1a0d07'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) {
      const x = r() * W, y = r() * H, s = 6 + r() * 16, hot = r();
      const grad = g.createRadialGradient(x, y, 0, x, y, s);
      grad.addColorStop(0, hot > 0.4 ? 'rgba(255,190,80,.95)' : 'rgba(255,110,30,.8)');
      grad.addColorStop(0.5, 'rgba(200,60,10,.55)'); grad.addColorStop(1, 'rgba(40,10,0,0)');
      g.fillStyle = grad; g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    }
    for (let i = 0; i < 120; i++) { g.fillStyle = `rgba(20,10,6,${0.5 + r() * 0.4})`; g.beginPath(); g.ellipse(r() * W, r() * H, 4 + r() * 10, 3 + r() * 7, r() * 3, 0, 7); g.fill(); }
    return toTexture(c, { anisotropy: 4 });
  });
}

// Bark for the logs, with a charred, glowing band where the fire licks them.
export function barkTexture() {
  return once('bark', () => {
    const W = 256, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(51);
    g.fillStyle = '#3a2a1f'; g.fillRect(0, 0, W, H);
    for (let i = 0; i < 900; i++) {
      const x = r() * W, y = r() * H, l = 20 + r() * 60;
      g.strokeStyle = r() < 0.5 ? `rgba(20,13,9,${0.4 + r() * 0.4})` : `rgba(110,84,62,${0.25 + r() * 0.3})`;
      g.lineWidth = 1 + r() * 3; g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 6, y + l); g.stroke();
    }
    const char = g.createLinearGradient(0, 0, W, 0);
    char.addColorStop(0, 'rgba(10,6,4,.85)'); char.addColorStop(0.45, 'rgba(10,6,4,.2)'); char.addColorStop(1, 'rgba(10,6,4,0)');
    g.fillStyle = char; g.fillRect(0, 0, W, H);
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// Frost growing in from the edges and corners of a pane, clear in the middle. White on
// transparent, so it can sit on the glass.
export function frostTexture() {
  return once('frost', () => {
    const W = 512, H = 384, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(1212);
    const edge = (x, y) => Math.min(x, W - x, y * 1.4, (H - y) * 0.8) / (W * 0.5);
    // a soft haze along the edges, thicker at the bottom
    const haze = g.createLinearGradient(0, H, 0, H * 0.55); haze.addColorStop(0, 'rgba(235,244,255,.42)'); haze.addColorStop(1, 'rgba(235,244,255,0)');
    g.fillStyle = haze; g.fillRect(0, 0, W, H);
    [[0, 0], [W, 0], [0, H], [W, H]].forEach(([x, y]) => { const rg = g.createRadialGradient(x, y, 0, x, y, W * 0.32); rg.addColorStop(0, 'rgba(235,244,255,.5)'); rg.addColorStop(1, 'rgba(235,244,255,0)'); g.fillStyle = rg; g.fillRect(0, 0, W, H); });
    // fern-like crystals
    const fern = (x, y, a, len, w, depth) => {
      const x2 = x + Math.cos(a) * len, y2 = y + Math.sin(a) * len;
      g.strokeStyle = `rgba(245,250,255,${0.25 + 0.25 * (depth / 3)})`; g.lineWidth = w;
      g.beginPath(); g.moveTo(x, y); g.lineTo(x2, y2); g.stroke();
      if (depth > 0) {
        const n = 3 + Math.floor(r() * 3);
        for (let i = 1; i <= n; i++) {
          const t = i / (n + 1), px = x + (x2 - x) * t, py = y + (y2 - y) * t;
          [-1, 1].forEach((s) => fern(px, py, a + s * (0.6 + r() * 0.4), len * (0.32 + r() * 0.15), w * 0.7, depth - 1));
        }
      }
    };
    for (let i = 0; i < 70; i++) {
      // seeds along the edges, growing inward
      const roll = r(), side = roll < 0.5 ? 0 : roll < 0.7 ? 1 : roll < 0.9 ? 2 : 3;   // mostly from the bottom
      let x, y, a;
      if (side === 0) { x = r() * W; y = H; a = -Math.PI / 2 + (r() - 0.5) * 1.3; }
      else if (side === 1) { x = 0; y = H * (0.3 + r() * 0.7); a = (r() - 0.5) * 1.3; }
      else if (side === 2) { x = W; y = H * (0.3 + r() * 0.7); a = Math.PI + (r() - 0.5) * 1.3; }
      else { x = r() * W; y = 0; a = Math.PI / 2 + (r() - 0.5) * 1.3; }
      const len = (side === 0 ? 70 : side === 3 ? 26 : 38) * (0.6 + r() * 0.8);
      fern(x, y, a, len, 1.6, 3);
    }
    // sparkle
    for (let i = 0; i < 900; i++) {
      const x = r() * W, y = r() * H, e = edge(x, y);
      if (r() > Math.max(0, 0.55 - e * 2.6)) continue;
      g.fillStyle = `rgba(255,255,255,${0.3 + r() * 0.6})`; g.fillRect(x, y, 1.2, 1.2);
    }
    return toTexture(c);
  });
}

// A red and green tartan for the throw on the daybed in the holidays.
export function plaidTexture() {
  return once('plaid', () => {
    const S = 512, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(64);
    g.fillStyle = '#7c1d22'; g.fillRect(0, 0, S, S);
    const set = [[0, 90, '#173326', 0.78], [150, 70, '#173326', 0.78], [112, 14, '#0f1a14', 0.7], [260, 120, '#0e151b', 0.5], [400, 10, '#e4c47a', 0.85], [440, 6, '#efe7d6', 0.8]];
    set.forEach(([p, w, col, al]) => { g.globalAlpha = al * 0.55; g.fillStyle = col; g.fillRect(p, 0, w, S); g.globalAlpha = al * 0.55; g.fillRect(0, p, S, w); });
    g.globalAlpha = 1;
    // twill weave
    for (let y = 0; y < S; y += 4) for (let x = (y / 4) % 4; x < S; x += 4) { g.fillStyle = 'rgba(0,0,0,.08)'; g.fillRect(x, y, 2, 2); }
    for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(255,255,255,${r() * 0.05})`; g.fillRect(r() * S, r() * S, 2, 1); }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// Boucle: a looped cream wool, as a bump and colour map for the daybed's cushion.
export function boucleTexture() {
  return once('boucle', () => {
    const S = 256, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(15);
    g.fillStyle = '#d9d1c1'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 2600; i++) {
      const x = r() * S, y = r() * S, s = 1.5 + r() * 3.5;
      g.strokeStyle = r() < 0.55 ? `rgba(255,255,250,${0.35 + r() * 0.4})` : `rgba(120,108,90,${0.2 + r() * 0.25})`;
      g.lineWidth = 1 + r() * 0.8; g.beginPath(); g.arc(x, y, s, r() * 6, r() * 6 + 4); g.stroke();
    }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// ------------------------------------------------------------------ outside the window

// The winter night sky: deep blue overhead, a pale glow over the hills, stars and a halo for the
// moon. day: a pale overcast winter sky.
export function winterSkyTexture(day) {
  return once(`sky${day}`, () => {
    const W = 2048, H = 1024, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(day ? 5 : 6);
    const sky = g.createLinearGradient(0, 0, 0, H);
    if (day) { sky.addColorStop(0, '#9fb8cf'); sky.addColorStop(0.55, '#c9d6e1'); sky.addColorStop(0.85, '#e6e8ea'); sky.addColorStop(1, '#eeecea'); }
    else { sky.addColorStop(0, '#050b1d'); sky.addColorStop(0.38, '#0d1d3d'); sky.addColorStop(0.7, '#25365e'); sky.addColorStop(0.9, '#4a4f77'); sky.addColorStop(1, '#6b6282'); }
    g.fillStyle = sky; g.fillRect(0, 0, W, H);
    if (!day) {
      for (let i = 0; i < 1500; i++) {
        const y = Math.pow(r(), 1.6) * H * 0.8, b = r();
        g.fillStyle = `rgba(${230 + r() * 25},${235 + r() * 20},255,${(0.25 + b * 0.75) * (1 - y / (H * 0.85))})`;
        const s = b > 0.97 ? 2.4 : b > 0.85 ? 1.6 : 1;
        g.fillRect(r() * W, y, s, s);
      }
      // a faint milky band
      g.save(); g.translate(W * 0.5, H * 0.3); g.rotate(-0.35);
      const band = g.createLinearGradient(0, -120, 0, 120); band.addColorStop(0, 'rgba(160,180,230,0)'); band.addColorStop(0.5, 'rgba(160,180,230,.07)'); band.addColorStop(1, 'rgba(160,180,230,0)');
      g.fillStyle = band; g.fillRect(-W, -120, W * 2, 240); g.restore();
    } else {
      for (let i = 0; i < 40; i++) {
        const x = r() * W, y = r() * H * 0.6, w = 200 + r() * 500;
        const cl = g.createRadialGradient(x, y, 0, x, y, w); cl.addColorStop(0, 'rgba(255,255,255,.18)'); cl.addColorStop(1, 'rgba(255,255,255,0)');
        g.fillStyle = cl; g.fillRect(x - w, y - w, w * 2, w * 2);
      }
    }
    const t = toTexture(c, { anisotropy: 2 });
    return t;
  });
}

// The moon: a soft disc with faint seas, on transparent.
export function moonTexture() {
  return once('moon', () => {
    const S = 256, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(2);
    const halo = g.createRadialGradient(S / 2, S / 2, S * 0.12, S / 2, S / 2, S / 2);
    halo.addColorStop(0, 'rgba(255,246,220,.55)'); halo.addColorStop(0.35, 'rgba(255,240,210,.14)'); halo.addColorStop(1, 'rgba(255,240,210,0)');
    g.fillStyle = halo; g.fillRect(0, 0, S, S);
    g.fillStyle = '#fbf3dc'; g.beginPath(); g.arc(S / 2, S / 2, S * 0.12, 0, 7); g.fill();
    for (let i = 0; i < 9; i++) { g.fillStyle = `rgba(190,180,160,${0.15 + r() * 0.2})`; g.beginPath(); g.arc(S / 2 + (r() - 0.5) * S * 0.16, S / 2 + (r() - 0.5) * S * 0.16, 3 + r() * 8, 0, 7); g.fill(); }
    return toTexture(c);
  });
}

// A ridge of hills or mountains, filled below the line, with snow catching light on the tops.
// Transparent above. tone: [top colour, bottom colour] for night and day.
export function ridgeTexture(seed, { peaks = 5, rough = 0.5, snowline = 0.35, forest = false, night = true } = {}) {
  return once(`ridge${seed}${peaks}${rough}${snowline}${forest}${night}`, () => {
    const W = 2048, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(seed);
    const ys = [];
    const ph = [...Array(peaks)].map(() => [r() * W, 0.25 + r() * 0.5, 120 + r() * 380]);
    for (let x = 0; x <= W; x += 4) {
      let y = 0.9;
      ph.forEach(([px, h, w]) => { y = Math.min(y, 1 - h * Math.exp(-Math.pow((x - px) / w, 2))); });
      y += (Math.sin(x * 0.013 + seed) * 0.02 + Math.sin(x * 0.051) * 0.01) * rough * 2;
      ys.push(Math.max(0.05, y) * H);
    }
    g.beginPath(); g.moveTo(0, H);
    ys.forEach((y, i) => g.lineTo(i * 4, y));
    g.lineTo(W, H); g.closePath();
    const body = g.createLinearGradient(0, H * 0.1, 0, H);
    if (night) { body.addColorStop(0, '#9fb0d0'); body.addColorStop(snowline, '#6d7fa6'); body.addColorStop(1, '#2d3a5c'); }
    else { body.addColorStop(0, '#f4f6f8'); body.addColorStop(snowline, '#d7dee6'); body.addColorStop(1, '#a9b6c4'); }
    g.fillStyle = body; g.fill();
    // shaded faces: darker streaks down the slopes
    g.save(); g.clip();
    for (let i = 0; i < 260; i++) {
      const x = r() * W, i0 = Math.floor(x / 4), y = ys[Math.min(ys.length - 1, i0)];
      g.strokeStyle = night ? `rgba(30,40,70,${0.04 + r() * 0.08})` : `rgba(120,135,155,${0.04 + r() * 0.08})`;
      g.filter = 'blur(3px)';
      g.lineWidth = 6 + r() * 14; g.beginPath(); g.moveTo(x, y + 4); g.lineTo(x + (r() - 0.3) * 60, y + 40 + r() * 140); g.stroke();
      g.filter = 'none';
    }
    if (forest) {
      // a dark band of fir trees along the lower slopes
      for (let x = 0; x < W; x += 3) {
        const base = H * (0.62 + Math.sin(x * 0.004 + seed) * 0.08), h = 14 + r() * 26;
        g.fillStyle = night ? `rgba(14,24,34,${0.75 + r() * 0.2})` : `rgba(60,78,72,${0.6 + r() * 0.25})`;
        g.beginPath(); g.moveTo(x - 5, base); g.lineTo(x, base - h); g.lineTo(x + 5, base); g.closePath(); g.fill();
        if (r() < 0.5) { g.fillStyle = night ? 'rgba(170,190,220,.35)' : 'rgba(255,255,255,.6)'; g.fillRect(x - 1, base - h * 0.7, 2, 2); }
      }
      g.fillStyle = night ? 'rgba(14,24,34,.8)' : 'rgba(70,86,80,.6)';
      g.fillRect(0, H * 0.7, W, H * 0.3);
    }
    g.restore();
    const t = toTexture(c, { anisotropy: 2 }); t.wrapS = THREE.RepeatWrapping;
    return t;
  });
}

// Snow lying on the ground: soft drifts and a few sparkles. Repeats.
export function snowGroundTexture() {
  return once('snowground', () => {
    const S = 512, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(808);
    g.fillStyle = '#ffffff'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 60; i++) {
      const x = r() * S, y = r() * S, w = 40 + r() * 120;
      const d = g.createRadialGradient(x, y, 0, x, y, w); d.addColorStop(0, 'rgba(150,170,205,.16)'); d.addColorStop(1, 'rgba(150,170,205,0)');
      g.fillStyle = d; g.fillRect(x - w, y - w, w * 2, w * 2);
    }
    for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(255,255,255,${r()})`; g.fillRect(r() * S, r() * S, 1.5, 1.5); }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// A lit cottage window: warm light with a cross of glazing bars and a curtain edge.
export function litWindowTexture() {
  return once('litwin', () => {
    const W = 64, H = 80, c = makeCanvas(W, H), g = c.getContext('2d');
    const glow = g.createRadialGradient(W / 2, H * 0.6, 4, W / 2, H / 2, W * 0.8);
    glow.addColorStop(0, '#fff1c4'); glow.addColorStop(0.6, '#ffc46a'); glow.addColorStop(1, '#d9802e');
    g.fillStyle = glow; g.fillRect(0, 0, W, H);
    g.fillStyle = 'rgba(120,50,20,.55)'; g.fillRect(0, 0, 10, H); g.fillRect(W - 10, 0, 10, H);
    g.fillStyle = '#3a2416'; g.fillRect(W / 2 - 2, 0, 4, H); g.fillRect(0, H / 2 - 2, W, 4);
    g.strokeStyle = '#3a2416'; g.lineWidth = 6; g.strokeRect(0, 0, W, H);
    return toTexture(c, { anisotropy: 2 });
  });
}

// A soft round puff for chimney smoke, glows and falling snow.
export function puffTexture() {
  return once('puff', () => {
    const S = 128, c = makeCanvas(S, S), g = c.getContext('2d');
    const rg = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
    rg.addColorStop(0, 'rgba(255,255,255,1)'); rg.addColorStop(0.35, 'rgba(255,255,255,.55)'); rg.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = rg; g.fillRect(0, 0, S, S);
    return toTexture(c, { anisotropy: 1 });
  });
}

// ------------------------------------------------------------------ surfaces for the furniture

// Fine pebbled grain for leather, as a bump map.
export function leatherGrainTexture() {
  return once('leathergrain', () => {
    const S = 256, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(321);
    g.fillStyle = '#808080'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 2400; i++) {
      const x = r() * S, y = r() * S, s = 2 + r() * 4;
      g.fillStyle = `rgba(${r() < 0.5 ? '255,255,255' : '0,0,0'},${0.08 + r() * 0.14})`;
      g.beginPath(); g.ellipse(x, y, s, s * (0.6 + r() * 0.5), r() * 3, 0, 7); g.fill();
    }
    const t = toTexture(c, { srgb: false, anisotropy: 4 }); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(3, 3);
    return t;
  });
}

// Honed limestone for the chimneypiece: warm off-white with fossil flecks and faint bedding lines.
export function limestoneTexture() {
  return once('limestone', () => {
    const S = 512, c = makeCanvas(S, S), g = c.getContext('2d'), r = rng(909);
    g.fillStyle = '#e9e2d3'; g.fillRect(0, 0, S, S);
    for (let i = 0; i < 26; i++) {
      const y = r() * S, a = (r() - 0.5) * 0.05;
      g.strokeStyle = `rgba(${150 + r() * 40},${135 + r() * 30},${110 + r() * 20},${0.06 + r() * 0.08})`;
      g.lineWidth = 2 + r() * 10; g.beginPath(); g.moveTo(0, y); g.bezierCurveTo(S * 0.3, y + a * S + (r() - 0.5) * 12, S * 0.7, y - a * S, S, y + (r() - 0.5) * 16); g.stroke();
    }
    for (let i = 0; i < 4200; i++) {
      const x = r() * S, y = r() * S, s = r() < 0.92 ? 0.8 + r() * 1.4 : 2 + r() * 3;
      g.fillStyle = r() < 0.7 ? `rgba(120,104,84,${0.15 + r() * 0.3})` : `rgba(255,255,250,${0.3 + r() * 0.4})`;
      g.beginPath(); g.arc(x, y, s, 0, 7); g.fill();
    }
    const t = toTexture(c, { anisotropy: 8 }); t.wrapS = t.wrapT = THREE.RepeatWrapping;
    return t;
  });
}

// ------------------------------------------------------------------ house plants

// A snake plant's leaf: dark green with wavy grey-green bands and yellow margins.
export function snakeLeafTexture() {
  return once('snakeleaf', () => {
    const W = 128, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(73);
    g.fillStyle = '#233f27'; g.fillRect(0, 0, W, H);
    for (let y = 0; y < H; y += 6 + r() * 10) {
      g.strokeStyle = `rgba(${130 + r() * 40},${160 + r() * 30},${120 + r() * 20},${0.25 + r() * 0.35})`;
      g.lineWidth = 1.5 + r() * 3.5;
      g.beginPath();
      for (let x = 0; x <= W; x += 8) { const yy = y + Math.sin(x * 0.12 + y) * 4 + (r() - 0.5) * 3; x ? g.lineTo(x, yy) : g.moveTo(x, yy); }
      g.stroke();
    }
    for (let i = 0; i < 900; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '10,30,14' : '160,190,140'},${r() * 0.12})`; g.fillRect(r() * W, r() * H, 2, 3); }
    // yellow margins, wider toward the base
    const edge = g.createLinearGradient(0, 0, W, 0);
    edge.addColorStop(0, '#d9c65e'); edge.addColorStop(0.07, '#c9b54a'); edge.addColorStop(0.1, 'rgba(201,181,74,0)');
    edge.addColorStop(0.9, 'rgba(201,181,74,0)'); edge.addColorStop(0.93, '#c9b54a'); edge.addColorStop(1, '#d9c65e');
    g.fillStyle = edge; g.fillRect(0, 0, W, H);
    // a darker midline where the leaf folds
    const mid = g.createLinearGradient(0, 0, W, 0); mid.addColorStop(0.45, 'rgba(0,0,0,0)'); mid.addColorStop(0.5, 'rgba(10,25,12,.25)'); mid.addColorStop(0.55, 'rgba(0,0,0,0)');
    g.fillStyle = mid; g.fillRect(0, 0, W, H);
    const t = toTexture(c, { anisotropy: 4 });
    return t;
  });
}

// A broad paddle leaf (bird of paradise): a pale midrib, fine parallel veins running out to the
// edge, a little tearing at the margin, transparent outside the leaf.
export function paddleLeafTexture() {
  return once('paddleleaf', () => {
    const W = 256, H = 512, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(57);
    const half = (y) => Math.sin(Math.PI * Math.min(1, Math.max(0, y / H))) ** 0.75 * (W / 2 - 4);
    g.beginPath(); g.moveTo(W / 2, 0);
    for (let y = 0; y <= H; y += 4) g.lineTo(W / 2 + half(y), y);
    for (let y = H; y >= 0; y -= 4) g.lineTo(W / 2 - half(y), y);
    g.closePath();
    const body = g.createLinearGradient(0, 0, W, 0);
    body.addColorStop(0, '#2c5a35'); body.addColorStop(0.5, '#3f7a45'); body.addColorStop(1, '#2c5a35');
    g.fillStyle = body; g.fill();
    g.save(); g.clip();
    for (let y = 6; y < H; y += 5) {
      [-1, 1].forEach((s) => {
        g.strokeStyle = `rgba(${r() < 0.5 ? '120,170,110' : '20,50,25'},${0.18 + r() * 0.15})`; g.lineWidth = 1;
        g.beginPath(); g.moveTo(W / 2, y); g.lineTo(W / 2 + s * W / 2, y - 60); g.stroke();
      });
    }
    // tears: a few slits from the edge toward the midrib
    for (let i = 0; i < 6; i++) {
      const y = 60 + r() * (H - 120), s = r() < 0.5 ? -1 : 1, len = 20 + r() * 50;
      g.strokeStyle = 'rgba(0,0,0,1)'; g.globalCompositeOperation = 'destination-out'; g.lineWidth = 2.5;
      g.beginPath(); g.moveTo(W / 2 + s * (W / 2), y - len * 0.9); g.lineTo(W / 2 + s * (W / 2 - len), y); g.stroke();
      g.globalCompositeOperation = 'source-over';
    }
    g.restore();
    g.fillStyle = '#c9d8a0'; g.fillRect(W / 2 - 3, 0, 6, H);
    const t = toTexture(c, { anisotropy: 4 });
    return t;
  });
}

// A reactive glaze for a plant pot: deep teal breaking to brown at the rim, with drips.
export function glazeTexture() {
  return once('glaze', () => {
    const W = 512, H = 256, c = makeCanvas(W, H), g = c.getContext('2d'), r = rng(19);
    const base = g.createLinearGradient(0, 0, 0, H);
    base.addColorStop(0, '#8a5a3a'); base.addColorStop(0.18, '#5b4a3c'); base.addColorStop(0.35, '#1f4a4c'); base.addColorStop(1, '#16393b');
    g.fillStyle = base; g.fillRect(0, 0, W, H);
    for (let x = 0; x < W; x += 3 + r() * 6) {
      const len = 30 + r() * 90;
      const d = g.createLinearGradient(0, 0, 0, len); d.addColorStop(0, 'rgba(150,100,64,.55)'); d.addColorStop(1, 'rgba(150,100,64,0)');
      g.fillStyle = d; g.fillRect(x, 20, 2 + r() * 4, len);
    }
    for (let i = 0; i < 1800; i++) { g.fillStyle = `rgba(${r() < 0.5 ? '230,220,200' : '0,0,0'},${r() * 0.12})`; g.fillRect(r() * W, r() * H, 1.5, 1.5); }
    const t = toTexture(c, { anisotropy: 4 }); t.wrapS = THREE.RepeatWrapping;
    return t;
  });
}

// A sleigh and eight reindeer, in silhouette, for crossing the moon. Drawn facing left; the
// leader's nose glows red.
export function sleighTexture() {
  return once('sleigh', () => {
    const W = 1024, H = 256, c = makeCanvas(W, H), g = c.getContext('2d');
    const paint = (ink, nose) => {
    g.fillStyle = ink; g.strokeStyle = ink; g.lineCap = 'round'; g.lineJoin = 'round';
    const deer = (x, y, s, phase, lead) => {
      g.save(); g.translate(x, y); g.scale(s, s); g.rotate(-0.08);
      g.beginPath(); g.ellipse(0, 0, 34, 12, -0.08, 0, Math.PI * 2); g.fill();                // body
      g.lineWidth = 6; g.beginPath(); g.moveTo(-26, -4); g.quadraticCurveTo(-38, -16, -44, -26); g.stroke();   // neck
      g.beginPath(); g.ellipse(-50, -28, 11, 6, -0.4, 0, Math.PI * 2); g.fill();              // head
      g.lineWidth = 2.6;                                                                       // antlers
      [[-44, -33, -36, -52], [-40, -46, -30, -50], [-48, -34, -46, -54], [-46, -46, -56, -52]].forEach(([a, b, cx, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(cx, d); g.stroke(); });
      g.lineWidth = 4.5;                                                                       // legs, mid-leap
      const f = phase ? 1 : -1;
      [[-22, 6, -44, 18 + f * 4], [-16, 8, -36, 26], [22, 6, 44, 20 - f * 4], [26, 4, 50, 10]].forEach(([a, b, cx, d]) => { g.beginPath(); g.moveTo(a, b); g.lineTo(cx, d); g.stroke(); });
      g.lineWidth = 3; g.beginPath(); g.moveTo(32, -2); g.lineTo(40, -8); g.stroke();       // tail
      if (lead && nose) { g.fillStyle = '#ff3b2e'; g.beginPath(); g.arc(-61, -27, 4.5, 0, Math.PI * 2); g.fill(); g.fillStyle = ink; }
      g.restore();
    };
    const team = [];
    for (let k = 0; k < 4; k++) team.push([70 + k * 118, 118 + Math.sin(k * 1.3) * 10]);
    team.forEach(([x, y], k) => { deer(x, y, 0.9, k % 2, k === 0); deer(x + 26, y + 18, 0.82, (k + 1) % 2, false); });
    // reins from the team back to the sleigh
    g.lineWidth = 1.6; g.beginPath(); g.moveTo(60, 100); g.bezierCurveTo(300, 150, 520, 110, 640, 150); g.stroke();
    // the sleigh: a curled runner, a high-backed body, a sack and the driver
    g.save(); g.translate(700, 150);
    g.lineWidth = 5; g.beginPath(); g.moveTo(-60, 44); g.lineTo(150, 44); g.quadraticCurveTo(190, 44, 182, 10); g.stroke();
    g.beginPath(); g.moveTo(-30, 44); g.lineTo(-26, 26); g.moveTo(110, 44); g.lineTo(106, 26); g.stroke();
    g.beginPath(); g.moveTo(-46, 26); g.quadraticCurveTo(-66, -4, -40, -12); g.quadraticCurveTo(-30, 4, -20, 0); g.lineTo(120, 0); g.quadraticCurveTo(140, -40, 132, -58); g.lineTo(150, -54); g.quadraticCurveTo(156, 0, 140, 26); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(92, -22, 34, 30, 0, 0, Math.PI * 2); g.fill();                    // the sack
    g.beginPath(); g.ellipse(36, -20, 22, 24, 0, 0, Math.PI * 2); g.fill();                    // the driver
    g.beginPath(); g.arc(30, -52, 11, 0, Math.PI * 2); g.fill();
    g.beginPath(); g.moveTo(20, -58); g.quadraticCurveTo(32, -86, 52, -72); g.lineTo(42, -58); g.closePath(); g.fill();
    g.beginPath(); g.arc(54, -72, 5, 0, Math.PI * 2); g.fill();
    g.lineWidth = 4; g.beginPath(); g.moveTo(20, -24); g.lineTo(-8, -30); g.stroke();           // arm on the reins
    g.restore();
    };
    // a soft moonlit halo first, so the silhouette reads against the night sky, then the shapes
    g.filter = 'blur(6px)'; paint('rgba(200,218,255,.85)', false);
    g.filter = 'blur(2px)'; paint('rgba(220,232,255,.6)', false);
    g.filter = 'none'; paint('#0b1124', true);
    return toTexture(c, { anisotropy: 2 });
  });
}
