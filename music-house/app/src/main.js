// The Music House: the homepage as a whole house. The house is modelled and lit in Blender, its light
// baked into a lightmap and into the colours of small things, and shown here the way it was baked.
// Eight rooms, each with one job; in each room a few places (brass dots) open a card. Things in the
// house answer: records fly to the turntable, piano keys go down, harp strings shine, the studio
// screen shows what is playing.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { OutputPass } from 'three/examples/jsm/postprocessing/OutputPass.js';
import * as A from './audio.js';
import * as MUS from './music.js';
import { parseMidi, performance as perform, recording } from './midi.js';
import { createMusic, remembersOff } from './bgm.js';
import { makeCity } from './city.js';
import { makePets } from './pets.js';
import { authorLine, authorLegend } from './publication-authors.js';

const asset = (p) => new URL(p, import.meta.url).href;
const $ = (s, el = document) => el.querySelector(s);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const today = new Date();
const festive = (today.getMonth() === 11) || (today.getMonth() === 0 && today.getDate() <= 6);
const TEXT_VERSION = '#read" onclick="var r=document.getElementById(\'read\');r.hidden=false;r.classList.add(\'on\')';

// ------------------------------------------------------------------ the house's map: rooms, and the places in them
const ROOMS = [
  { id: 'foyer', name: 'Foyer', theme: 'Welcome' },
  { id: 'great', name: 'Great room', theme: 'Records, piano and harp' },
  { id: 'stage', name: 'Stage', theme: 'Performance' },
  { id: 'control', name: 'Control room', theme: 'Speech lab' },
  { id: 'booth', name: 'Booth', theme: 'Singing' },
  { id: 'kitchen', name: 'Kitchen', theme: 'Code and data' },
  { id: 'library', name: 'Library', theme: 'About me' },
  { id: 'archive', name: 'Archive', theme: 'Audio and writing' },
];
const ROOM = Object.fromEntries(ROOMS.map((r) => [r.id, r]));
const PLACE_LIST = [
  ['foyer', 'hello', 'Hello', 'the name on the wall'], ['foyer', 'news', 'News', 'the corkboard'], ['foyer', 'contact', 'Contact', 'the old telephone'],
  ['great', 'papers', 'Publications', 'the record crate'], ['great', 'piano', 'Piano', 'the grand piano'], ['great', 'harp', 'Harp', 'the concert harp'], ['great', 'window', 'Window', 'the city in the snow'],
  ['stage', 'stage', 'On stage', 'the microphone'], ['stage', 'motion', 'Human motion', 'the music stand'],
  ['control', 'voice', 'Speech synthesis', 'the mixing desk'], ['control', 'honours', 'Honours', 'the gold records'],
  ['booth', 'singing', 'Singing voice', 'the booth microphone'],
  ['kitchen', 'code', 'Code and data', 'the cookbook'],
  ['library', 'about', 'About', 'the desk'], ['library', 'teaching', 'Teaching', 'the chalkboard'], ['library', 'service', 'Service', 'the globe'],
  ['archive', 'audio', 'Audio codecs', 'the tape machine'], ['archive', 'blog', 'Blog', 'the typewriter'], ['archive', 'career', 'Experience', 'the microphone cabinet'],
];
// where each room's name stands in the dollhouse view
const LABEL_AT = { foyer: [1.8, 2.9, -5.5], great: [7.2, 3.4, -6.5], stage: [12.1, 2.0, -1.9], control: [16.0, 2.9, -6.4],
  booth: [20.3, 2.9, -6.4], kitchen: [18.8, 2.4, -1.2], library: [16.4, 6.1, -5.6], archive: [20.4, 6.1, -5.6] };
const EXTRA_AT = { harp: [10.0, 1.25, -11.0], window: [5.6, 2.5, -11.85] };
// a few places are best seen from a viewpoint made for them
const FOCUS_VIEW = { papers: 'listening', blog: 'blog', piano: 'keys', harp: 'harpside', window: 'window' };
// from the piano bench, looking over the keyboard toward the window
const EXTRA_VIEWS = { keys: { pos: [7.32, 1.42, -9.0], look: [8.5, 0.7, -9.2], vfov: 50 }, harpside: { pos: [10.9, 1.5, -9.2], look: [10.0, 1.15, -11.0], vfov: 50 },
  window: { pos: [5.9, 1.62, -10.3], look: [6.9, 1.75, -16], vfov: 62 } };
const CATS = { speech: 'Voice', music: 'Music & audio', human: 'Human animation', affective: 'Affective' };
const CAT_COLOR = { speech: '#e2c285', music: '#93cfbd', human: '#bcaae8', affective: '#eaa5b3' };
const SINGING = ['sintechsvs', 'spsinger', 'comelsinger'];
const AUDIO = ['anyband', 'codecflow', 'pace'];
// the turntable and the crate, in the house's own coordinates
const PLATTER = new THREE.Vector3(8.07, 0.806, -11.6), CRATE = new THREE.Vector3(6.72, 0.62, -11.45);

// ------------------------------------------------------------------ page furniture
const stageEl = $('#stage');
const loadEl = $('#loading'), loadBar = $('#load-bar'), loadText = $('#load-text');
const dotsEl = $('#dots'), labelsEl = $('#labels'), guideEl = $('#guide');
const card = $('#card'), cardWhere = $('#card-where'), cardTitle = $('#card-title'), cardBody = $('#card-body');
const captionEl = $('#caption');
const roomBar = $('#rooms');
const pill = $('#pill'), pillTitle = $('#pill-title'), pillBar = $('#pill-bar');
const glowEl = $('#egg-glow');

roomBar.innerHTML = `<button type="button" data-room="overview" aria-pressed="true"><b>The house</b><span>All the rooms</span></button>`
  + ROOMS.map((r) => `<button type="button" data-room="${r.id}" aria-pressed="false"><b>${r.name}</b><span>${r.theme}</span></button>`).join('')
  + `<a href="#read">Read the full page</a>`;
const shade = $('#shade');
// on a phone the rooms open as a sheet from the room's name; tapping outside closes it
function sheet(open) {
  document.body.classList.toggle('sheet', open);
  guideEl.querySelector('.g-switch')?.setAttribute('aria-expanded', String(open));
  if (open) { shade.hidden = false; requestAnimationFrame(() => shade.classList.add('on')); roomBar.querySelector('[aria-pressed=true]')?.focus({ preventScroll: true }); }
  else { shade.classList.remove('on'); setTimeout(() => { if (!document.body.classList.contains('sheet')) shade.hidden = true; }, 300); }
}
shade.addEventListener('click', () => sheet(false));

function caption(text, ms = 0) {
  captionEl.textContent = text || ''; captionEl.classList.toggle('on', !!text); clearTimeout(caption.t);
  if (ms) caption.t = setTimeout(() => { if (captionEl.textContent === text) caption(''); }, ms);
}
function toast(text) {
  const t = $('#toast'); t.textContent = text; t.classList.add('on');
  clearTimeout(toast.timer); toast.timer = setTimeout(() => t.classList.remove('on'), 2600);
}

// ------------------------------------------------------------------ renderer, camera, and a little glow on the lights
let renderer;
try {
  renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
} catch (e) {
  document.documentElement.classList.add('no-webgl');
  loadText.innerHTML = `This browser cannot draw the house. <a href="${TEXT_VERSION}">Read the text version</a>.`;
  throw e;
}
const small = matchMedia('(max-width: 700px)').matches;
renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.6 : 1.75));
renderer.outputColorSpace = THREE.SRGBColorSpace;
renderer.toneMapping = THREE.AgXToneMapping;
renderer.toneMappingExposure = 1.04;
stageEl.appendChild(renderer.domElement);
const scene = new THREE.Scene();
// the city outside is drawn first, with its own lens; the house is drawn over it
const city = makeCity({ small, pixelRatio: renderer.getPixelRatio() });
const camera = new THREE.PerspectiveCamera(46, 1, 0.05, 200);
// a soft warm haze inside the rooms, as in the renders; none over the dollhouse
const haze = new THREE.FogExp2(new THREE.Color().setRGB(0.12, 0.09, 0.068), 0);
const HAZE_NIGHT = haze.color.clone();
scene.fog = haze;
// motes of dust drifting in the lamplight of the great room and the library
const motes = (() => {
  const N = small ? 160 : 300, pos = new Float32Array(N * 3), seed = new Float32Array(N);
  for (let i = 0; i < N; i++) {
    const up = i % 4 === 3;               // a quarter of them upstairs
    pos[i * 3] = up ? 14.9 + Math.random() * 6.8 : 3.9 + Math.random() * 10.2;
    pos[i * 3 + 1] = up ? 3.9 + Math.random() * 2.9 : 0.4 + Math.random() * 6.4;
    pos[i * 3 + 2] = -0.6 - Math.random() * 11;
    seed[i] = Math.random();
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('seed', new THREE.BufferAttribute(seed, 1));
  const m = new THREE.ShaderMaterial({
    uniforms: { time: { value: 0 }, size: { value: 30 * renderer.getPixelRatio() } },
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float seed; uniform float time; uniform float size; varying float vA;
      void main() {
        vec3 p = position; float t = time * 0.05 + seed * 6.2831;
        p.x += sin(t * 1.3 + seed * 11.0) * 0.25; p.y += sin(t * 0.7 + seed * 5.0) * 0.35; p.z += cos(t * 1.1 + seed * 7.0) * 0.25;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        gl_PointSize = size * (0.35 + 0.65 * fract(seed * 13.7)) / -mv.z;
        vA = 0.3 + 0.7 * (0.5 + 0.5 * sin(time * 0.6 + seed * 40.0));
      }`,
    fragmentShader: `varying float vA; void main() { float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d) * vA;
      gl_FragColor = vec4(vec3(1.0, 0.84, 0.6) * a * 0.55, a * 0.55); }`,
  });
  const pts = new THREE.Points(g, m); pts.frustumCulled = false; pts.visible = false; scene.add(pts);
  return { pts, m };
})();
const MOTE_ROOMS = new Set(['great', 'foyer', 'stage', 'library', 'archive']);
const CITY_ROOMS = new Set(['great', 'stage', 'foyer', 'library']);
let composer = null;
if (!small && renderer.capabilities.isWebGL2) {
  const target = new THREE.WebGLRenderTarget(2, 2, { type: THREE.HalfFloatType, samples: 4 });
  composer = new EffectComposer(renderer, target);
  composer.addPass(new RenderPass(city.scene, city.camera));
  const housePass = new RenderPass(scene, camera); housePass.clear = false; housePass.clearDepth = true;
  composer.addPass(housePass);
  composer.addPass(new UnrealBloomPass(new THREE.Vector2(2, 2), 0.3, 0.4, 3.0));
  composer.addPass(new OutputPass());
}
let dirty = true, shift = 0, shiftY = 0;
function resize() {
  const w = stageEl.clientWidth, h = stageEl.clientHeight;
  renderer.setSize(w, h, false); camera.aspect = w / h; camera.updateProjectionMatrix();
  if (composer) { composer.setPixelRatio(renderer.getPixelRatio()); composer.setSize(w, h); }
  dirty = true;
}
// a tall, narrow screen steps back from the dollhouse until all of it fits
const ovFit = () => Math.max(1, 1.3 / Math.max(0.3, camera.aspect));
addEventListener('resize', resize);

// ------------------------------------------------------------------ loading
async function fetchWithProgress(urls) {
  const sizes = await Promise.all(urls.map((u) => fetch(u, { method: 'HEAD' }).then((r) => Number(r.headers.get('content-length')) || 0).catch(() => 0)));
  const total = sizes.reduce((a, b) => a + b, 0);
  let got = 0;
  const show = () => {
    const mb = (x) => (x / 1048576).toFixed(1);
    loadText.textContent = total ? `Opening the house, ${mb(got)} of ${mb(total)} MB` : `Opening the house, ${mb(got)} MB`;
    loadBar.style.width = total ? `${Math.min(100, (got / total) * 100)}%` : '40%';
  };
  return Promise.all(urls.map(async (u) => {
    const r = await fetch(u);
    if (!r.ok) throw new Error(`${r.status} ${u}`);
    const reader = r.body.getReader(), parts = [];
    for (;;) { const { done, value } = await reader.read(); if (done) break; parts.push(value); got += value.length; show(); }
    return new Blob(parts);
  }));
}
const defs = await (await fetch(asset('scene.json?v=20261218-news'))).json();
const lmFiles = defs.lightmaps ? (small && defs.lightmapsSmall ? defs.lightmapsSmall : defs.lightmaps) : { A: defs.lightmap };
const zones = Object.keys(lmFiles);
let glbBlob, lmBlobs;
try { [glbBlob, ...lmBlobs] = await fetchWithProgress([asset(defs.glb || 'house.glb'), ...zones.map((z) => asset(lmFiles[z]))]); }
catch (e) { loadText.innerHTML = `The house could not be opened just now. <a href="${TEXT_VERSION}">Read the text version</a>, or reload to try again.`; throw e; }
const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
const gltf = await loader.parseAsync(await glbBlob.arrayBuffer(), asset('./'));
const lightmaps = {};
for (const [i, z] of zones.entries()) {
  const t = new THREE.Texture(await createImageBitmap(lmBlobs[i], { imageOrientation: 'none' }));
  t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.channel = 1;
  t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.needsUpdate = true;
  lightmaps[z] = t;
}
const aniso = Math.min(8, renderer.capabilities.getMaxAnisotropy());

// Everything is shown as it was baked: the lightmap or the baked corner colours carry the light,
// glowing things carry their own colour, glass is a faint tint.
const ovHide = [], outside = [];
const converted = new Map();
const GLOW_NAMES = new Set();
const GLOW = {
  flame: [1.0, 0.5, 0.16, 7], log: [0.9, 0.28, 0.06, 2.2], shade: [1.0, 0.8, 0.58, 1.6], shade_linen: [1.0, 0.8, 0.58, 1.5],
  shade_silk: [1.0, 0.78, 0.52, 1.5], opal: [1.0, 0.84, 0.64, 2.2], opal_lux: [1.0, 0.82, 0.6, 2.4], candle_flame: [1.0, 0.62, 0.25, 6], candle_flame2: [1.0, 0.66, 0.3, 6],
};
// lamp shades and opal globes. A flat colour reads as a white cut-out; light seen through glass or linen is brightest
// where you look straight through it and falls away to a warmer, deeper edge, and a shade is lit from inside, so its
// rim (where the cloth is seen edge-on, and thicker) carries a brighter line than its face
function glowMaterial(name, r, g, b, k, side) {
  const opal = /opal/.test(name);
  return new THREE.ShaderMaterial({
    name, side, fog: false,
    uniforms: { uCore: { value: new THREE.Color(r * k * (opal ? 0.95 : 0.4), g * k * (opal ? 0.92 : 0.33), b * k * (opal ? 0.86 : 0.24)) },
      uEdge: { value: new THREE.Color(r * k * 0.55, g * k * 0.42, b * k * 0.28) }, uOpal: { value: opal ? 1 : 0 } },
    vertexShader: `varying vec3 vN; varying vec3 vV;
      void main() { vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `uniform vec3 uCore; uniform vec3 uEdge; uniform float uOpal; varying vec3 vN; varying vec3 vV;
      void main() {
        float l = length(vN); float f = l > 1e-4 ? abs(dot(vN / l, normalize(vV))) : 1.0;
        vec3 c = uOpal > 0.5 ? mix(uEdge, uCore, pow(f, 0.8))
                             : mix(uCore * 1.25, uCore * 0.9, smoothstep(0.0, 0.6, f)) + uEdge * 0.5 * pow(1.0 - f, 3.0);
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
}
const flickers = [], live = { strings: [], screen: null, keys: [] };
// the framed photo on the library desk. Until a photo is chosen the frame holds a bare ivory mount; to fill it, set
// DESK_PHOTO to an image under assets (portrait, about 17 x 22) and the picture goes in on load
const DESK_PHOTO = null;
function deskPhoto(out) {
  const c = document.createElement('canvas'); c.width = 170; c.height = 220;
  const g = c.getContext('2d');
  g.fillStyle = '#e9e0cf'; g.fillRect(0, 0, 170, 220);
  g.fillStyle = '#d9cdb6'; g.fillRect(22, 24, 126, 166);           // the window cut in the mount
  g.strokeStyle = 'rgba(255,255,255,.55)'; g.lineWidth = 2; g.strokeRect(21, 23, 128, 168);
  const blank = new THREE.CanvasTexture(c); blank.colorSpace = THREE.SRGBColorSpace; blank.flipY = false;
  out.map = blank; out.color.setRGB(1, 1, 1).multiplyScalar(out.vertexColors ? defs.k : 1);
  if (DESK_PHOTO) new THREE.TextureLoader().load(asset(DESK_PHOTO), (t) => { t.colorSpace = THREE.SRGBColorSpace; t.flipY = blank.flipY; out.map = t; out.needsUpdate = true; dirty = true; });
}
// surface detail drawn in the shader, in world space, so no texture has to be baked or sent: the bouquets' smooth balls
// broken into florets, and a fine grain on the cloth and leather (a weave, boucle loops, a knit, a pebbled hide). Every
// pattern fades out as it gets smaller than a few pixels, so nothing shimmers at a distance
const GRAIN = {
  petal: 'floret', petal_blush: 'floret',
  linen: 'weave', felt: 'weave', felt_green: 'weave', felt_black: 'weave', cashmere_rust: 'weave', silk_champagne: 'weave', sheer: 'weave', velvet_panel: 'weave',
  shade_linen: 'weave', shade_silk: 'weave',
  boucle: 'boucle', knit_cream: 'knit', knit_green: 'knit', knit_wine: 'knit',
  velvet_green: 'velvet', velvet_wine: 'velvet', velvet_champagne: 'velvet',
  leather: 'hide', leather_cognac: 'hide', tolex: 'hide',
  walnut_dark: 'wood', rosewood: 'wood', maple: 'wood', spruce: 'wood', log: 'bark', bark: 'bark', fig_bark: 'bark',
  limestone: 'stone', dark_stone: 'stone', slab_white: 'stone', pebble: 'stone', stone_bowl: 'stone', plinth: 'stone', fire_stones: 'stone',
  brass: 'brushed', bronze: 'brushed', nickel: 'brushed', steel: 'brushed', black_steel: 'brushed', gold_leaf: 'brushed', reel_alu: 'brushed', piano_plate: 'brushed',
  ceramic: 'glaze', ceramic_sage: 'glaze', pot_charcoal: 'glaze', enamel_wine: 'glaze', wax: 'glaze', ivory: 'glaze',
  paper: 'paper', sheet: 'paper', kraft: 'paper', label: 'paper', label_red: 'paper', nb_cover: 'paper',
  ceiling: 'plaster', matte_black: 'plaster', amp_panel: 'plaster',
};
for (const n of ['book_0', 'book_1', 'book_2', 'book_3', 'book_4', 'book_5', 'book_6', 'book_7', 'book_8', 'book_9', 'book_green', 'book_sand', 'book_#5c3e2b', 'book_#7d2c33', 'book_#cfc6b8', 'bc_bk0', 'bc_bk1', 'bc_bk2', 'bc_bk3', 'bc_bk4']) GRAIN[n] = 'cloth';
for (let i = 0; i <= 10; i++) GRAIN['sleeve_' + i] = 'paper';
for (const n of ['card_0', 'card_1', 'card_2', 'card_x0', 'card_x1', 'card_x2']) GRAIN[n] = 'paper';
const GRAIN_GLSL = `varying vec3 vWp;
  vec3 h3(vec3 p) { p = vec3(dot(p, vec3(127.1, 311.7, 74.7)), dot(p, vec3(269.5, 183.3, 246.1)), dot(p, vec3(113.5, 271.9, 124.6))); return fract(sin(p) * 43758.5453); }
  vec2 cells(vec3 p, out float id) {
    vec3 i = floor(p), f = fract(p); float d1 = 8.0, d2 = 8.0; id = 0.0;
    for (int x = -1; x <= 1; x++) for (int y = -1; y <= 1; y++) for (int z = -1; z <= 1; z++) {
      vec3 g = vec3(x, y, z), o = h3(i + g); float d = length(g + o - f);
      if (d < d1) { d2 = d1; d1 = d; id = o.x; } else if (d < d2) d2 = d;
    }
    return vec2(d1, d2);
  }
  float vnoise(vec3 p) { vec3 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(mix(h3(i).x, h3(i + vec3(1, 0, 0)).x, f.x), mix(h3(i + vec3(0, 1, 0)).x, h3(i + vec3(1, 1, 0)).x, f.x), f.y),
               mix(mix(h3(i + vec3(0, 0, 1)).x, h3(i + vec3(1, 0, 1)).x, f.x), mix(h3(i + vec3(0, 1, 1)).x, h3(i + vec3(1, 1, 1)).x, f.x), f.y), f.z); }
  float near(float freq) { return 1.0 - smoothstep(0.25, 0.8, length(fwidth(vWp)) * freq); }
  // a 2D pattern laid on the plane the surface faces most, so threads run along a face, not through it
  vec2 onFace(vec3 p) { vec3 n = abs(normalize(cross(dFdx(vWp), dFdy(vWp)))); return n.x > n.y && n.x > n.z ? p.zy : (n.y > n.z ? p.xz : p.xy); }
`;
const GRAIN_BODY = {
  floret: `{ float id; vec2 c = cells(vWp * 64.0, id); float gap = smoothstep(0.02, 0.16, c.y - c.x);
      float k = near(64.0); diffuseColor.rgb *= mix(1.0, mix(0.7, 1.04, gap) * (1.0 - 0.14 * smoothstep(0.0, 0.7, c.x)) * (0.92 + 0.16 * id), k); }`,
  weave: `{ vec2 q = onFace(vWp) * 420.0; float k = near(420.0);
      float w = 0.5 + 0.5 * sin(q.x * 6.2832) * sin(q.y * 6.2832); float slub = vnoise(vWp * 60.0);
      diffuseColor.rgb *= 1.0 + k * (0.07 * (w - 0.5)) + 0.05 * (slub - 0.5) * near(60.0); }`,
  boucle: `{ float id; vec2 c = cells(vWp * 160.0, id); float k = near(160.0);
      float loop = smoothstep(0.15, 0.55, c.x) * (1.0 - smoothstep(0.55, 0.9, c.x));
      diffuseColor.rgb *= 1.0 + k * (0.16 * loop - 0.09 + 0.06 * (id - 0.5)); }`,
  knit: `{ vec2 q = onFace(vWp) * vec2(90.0, 130.0); float k = near(130.0);
      float v = abs(fract(q.x) - 0.5) * 2.0; float row = fract(q.y + v * 0.5); float st = smoothstep(0.0, 0.25, row) * (1.0 - smoothstep(0.6, 1.0, row));
      diffuseColor.rgb *= 1.0 + k * (0.14 * st - 0.08); }`,
  velvet: `{ float m = vnoise(vWp * 14.0) * 0.6 + vnoise(vWp * 41.0) * 0.4; diffuseColor.rgb *= 0.95 + 0.1 * m * near(41.0) + 0.05 * (1.0 - near(41.0)); }`,
  hide: `{ float id; vec2 c = cells(vWp * 240.0, id); float k = near(240.0); float crease = smoothstep(0.0, 0.1, c.y - c.x);
      diffuseColor.rgb *= 1.0 + k * (0.05 * crease - 0.035 + 0.03 * (id - 0.5)) + 0.04 * (vnoise(vWp * 9.0) - 0.5); }`,
};
Object.assign(GRAIN_BODY, {
  // long fibres running along the face, wavering, with darker late-wood lines and the odd broad figure
  wood: `{ vec2 q = onFace(vWp); float k = near(140.0);
      float w = q.y * 70.0 + vnoise(vec3(q * vec2(3.0, 24.0), 1.0)) * 5.0 + vnoise(vec3(q * vec2(0.8, 6.0), 4.0)) * 9.0;
      float line = smoothstep(0.75, 1.0, 0.5 + 0.5 * sin(w));
      float fibre = vnoise(vec3(q * vec2(6.0, 380.0), 2.0));
      diffuseColor.rgb *= 1.0 - 0.13 * line * near(70.0) + k * 0.06 * (fibre - 0.5) + 0.07 * (vnoise(vec3(q * 2.5, 7.0)) - 0.5); }`,
  bark: `{ vec2 q = onFace(vWp); float r = vnoise(vec3(q * vec2(9.0, 60.0), 3.0)); float c = smoothstep(0.55, 0.8, r);
      diffuseColor.rgb *= 1.0 - 0.3 * c * near(60.0) + 0.1 * (vnoise(vWp * 20.0) - 0.5); }`,
  // stone: soft clouding over several scales, a few fine speckles
  stone: `{ float m = vnoise(vWp * 3.0) * 0.5 + vnoise(vWp * 11.0) * 0.3 + vnoise(vWp * 37.0) * 0.2;
      float id; vec2 c = cells(vWp * 260.0, id); float sp = step(0.93, id) * (1.0 - smoothstep(0.0, 0.35, c.x)) * near(260.0);
      diffuseColor.rgb *= 0.93 + 0.14 * m - 0.12 * sp; }`,
  // metal: fine brushing along one direction, and a slow uneven patina
  brushed: `{ vec2 q = onFace(vWp); float b = vnoise(vec3(q.x * 900.0, q.y * 6.0, 5.0)); float k = near(900.0);
      diffuseColor.rgb *= 1.0 + k * 0.08 * (b - 0.5) + 0.08 * (vnoise(vWp * 6.0) - 0.5); }`,
  glaze: `{ float m = vnoise(vWp * 9.0) * 0.6 + vnoise(vWp * 30.0) * 0.4;
      float id; vec2 c = cells(vWp * 320.0, id); float pin = step(0.96, id) * (1.0 - smoothstep(0.0, 0.25, c.x)) * near(320.0);
      diffuseColor.rgb *= 0.96 + 0.08 * m - 0.08 * pin; }`,
  paper: `{ float f = vnoise(vWp * 220.0) * 0.6 + vnoise(vWp * 60.0) * 0.4; diffuseColor.rgb *= 0.97 + 0.06 * f * near(220.0) + 0.03 * (1.0 - near(220.0)); }`,
  cloth: `{ vec2 q = onFace(vWp) * 520.0; float k = near(520.0); float w = 0.5 + 0.5 * sin(q.x * 6.2832) * sin(q.y * 6.2832);
      diffuseColor.rgb *= 1.0 + k * 0.06 * (w - 0.5) + 0.06 * (vnoise(vWp * 25.0) - 0.5); }`,
  plaster: `{ float m = vnoise(vWp * 1.6) * 0.5 + vnoise(vWp * 7.0) * 0.3 + vnoise(vWp * 40.0) * 0.2 * near(40.0); diffuseColor.rgb *= 0.965 + 0.07 * m; }`,
});
function grain(out, kind) {
  out.onBeforeCompile = (sh) => {
    sh.vertexShader = 'varying vec3 vWp;\n' + sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\n vWp = (modelMatrix * vec4(transformed, 1.0)).xyz;');
    sh.fragmentShader = GRAIN_GLSL + sh.fragmentShader.replace('#include <map_fragment>', '#include <map_fragment>\n' + GRAIN_BODY[kind]);
  };
  out.customProgramCacheKey = () => 'grain_' + kind;
}
function convert(m, cls, zone = 'A') {
  const key = `${m.uuid}|${cls}|${zone}`;
  if (converted.has(key)) return converted.get(key);
  let out;
  if (GLOW[m.name]) {
    const [r, g, b, k] = GLOW[m.name];
    out = /shade|opal/.test(m.name) ? glowMaterial(m.name, r, g, b, k, m.side) : new THREE.MeshBasicMaterial({ color: new THREE.Color(r * k, g * k, b * k), side: m.side, name: m.name, fog: false });
    if (m.name === 'flame' || m.name === 'log') flickers.push({ m: out, base: out.color.clone(), phase: Math.random() * 6 });
    converted.set(key, out); return out;
  }
  const emissive = m.emissive ? m.emissive.clone().multiplyScalar(m.emissiveIntensity ?? 1) : new THREE.Color(0, 0, 0);
  const glow = Math.max(emissive.r, emissive.g, emissive.b);
  if (cls === 'glass') {
    // a pale tint would lay a grey veil over the night outside (the tone curve lifts it); a faint dark one only deepens it
    out = new THREE.MeshBasicMaterial({ color: new THREE.Color().setRGB(0.012, 0.014, 0.018), transparent: true, opacity: 0.14, depthWrite: false, fog: false });
  } else if (cls === 'emit' || cls === 'outside' || glow > 0.8 || m.emissiveMap) {
    out = new THREE.MeshBasicMaterial({ color: glow > 0 ? emissive : m.color, map: m.emissiveMap || m.map || null });
    if (m.emissiveMap) out.color = emissive;
    out.fog = false;                     // lights and the night outside stay clear of the haze
  } else {
    out = new THREE.MeshBasicMaterial({ color: m.color.clone(), map: m.map || null });
    if (cls === 'atlas') { out.lightMap = lightmaps[zone] || lightmaps.A; out.lightMapIntensity = defs.k; }
    else { out.vertexColors = true; out.color.multiplyScalar(defs.k); }
  }
  if (out.map) out.map.anisotropy = aniso;
  if (m.map && (m.transparent || m.alphaTest > 0)) { out.alphaTest = 0.5; out.transparent = false; }
  if (m.name === 'portrait') deskPhoto(out);
  if (GRAIN[m.name] && !out.isShaderMaterial) grain(out, GRAIN[m.name]);
  // linen and silk lamp shades bake to a burnt-out white; light through cloth is warm and a little lower than the bulb
  if (/^shade_(linen|silk)$/.test(m.name) && out.color) out.color.multiply(new THREE.Color(0.8, 0.7, 0.56));
  out.side = m.side; out.name = m.name;
  if (/nylon|harp_str/i.test(m.name)) live.strings.push({ m: out, base: out.color.clone() });
  if (m.name === 'daw') live.screen = { m: out, still: out.map };
  converted.set(key, out);
  return out;
}
const keyMeshes = new Map();
gltf.scene.traverse((o) => {
  if (!o.isMesh) return;
  let p = o, cls = null, ovh = false, keyNode = null, zone = null;
  while (p && cls === null) { cls = p.userData?.cls ?? null; zone = zone || p.userData?.zone || null; ovh = ovh || !!p.userData?.ovhide; if (/^pkey_\d+/.test(p.name)) keyNode = p; p = p.parent; }
  cls = cls || 'vert';
  if (cls === 'vert' && !o.geometry.attributes.color) cls = 'atlas';
  o.material = Array.isArray(o.material) ? o.material.map((m) => convert(m, cls, zone || 'A')) : convert(o.material, cls, zone || 'A');
  if ([].concat(o.material).some((m) => m.isShaderMaterial) && !o.geometry.attributes.normal) o.geometry.computeVertexNormals();
  if (cls === 'outside') { o.visible = false; return; }   // the old painted skyline; the city is drawn live now
  if (ovh) ovHide.push(o);
  if (keyNode || cls === 'key') {
    const midi = Number(((keyNode || o).name.match(/pkey_(\d+)/) || [])[1]);
    if (midi) {
      o.material = (Array.isArray(o.material) ? o.material[0] : o.material).clone();
      keyMeshes.set(midi, { mesh: o, base: o.position.clone(), color: o.material.color.clone(), until: 0, tint: null });
      return;
    }
  }
  o.matrixAutoUpdate = false; o.updateMatrix();
});
scene.add(gltf.scene);
gltf.scene.updateMatrixWorld(true);
// the kitchen's flowers were remade after the house was baked: drop the old mounded bouquet's faces here, and bring
// the new hydrangeas (baked in the same light) in once the house is up
{
  const c = new THREE.Vector3(17.25, 1.36, -3.5), R2 = 0.46 * 0.46, old = new Set(['petal', 'petal_blush', 'leaf_dark']);
  const a = new THREE.Vector3(), b = new THREE.Vector3(), d = new THREE.Vector3();
  gltf.scene.traverse((o) => {
    if (!o.isMesh || !old.has(o.material?.name) || !o.geometry.index) return;
    const g = o.geometry, pos = g.attributes.position, idx = g.index.array, keep = [];
    for (let i = 0; i < idx.length; i += 3) {
      a.fromBufferAttribute(pos, idx[i]); b.fromBufferAttribute(pos, idx[i + 1]); d.fromBufferAttribute(pos, idx[i + 2]);
      a.add(b).add(d).multiplyScalar(1 / 3).applyMatrix4(o.matrixWorld);
      if (a.distanceToSquared(c) > R2) keep.push(idx[i], idx[i + 1], idx[i + 2]);
    }
    if (keep.length < idx.length) g.setIndex(keep);
  });
}
loader.load(asset(defs.hydrangea || 'hydrangea.glb'), (h) => {
  h.scene.traverse((o) => { if (o.isMesh) { o.material = convert(o.material, 'vert'); o.matrixAutoUpdate = false; o.updateMatrix(); } });
  scene.add(h.scene); dirty = true;
}, undefined, (e) => console.warn('flowers', e));
loadEl.classList.add('done');
setTimeout(() => loadEl.remove(), 900);
// the pets come in once the house is up; the house does not wait for them
let pets = null;
const petAsset = (path) => `${asset(path)}?v=20261211-pets3`;
fetch(petAsset('pets/pets.json')).then((r) => r.json()).then((info) => {
  const files = Object.fromEntries(['golden', 'collie', 'cat'].map((k) => [k, petAsset(info.files?.[k] || `pets/${k}.glb`)]));
  return makePets({ scene, camera, small, files, info, reduceMotion, soundUrl: (f) => petAsset(`pets/${f}`) });
}).then((p) => { pets = p; pets.setDay(document.body.dataset.theme === 'day'); dirty = true; }).catch((e) => console.warn('pets', e));

// ------------------------------------------------------------------ views, places and moving between them
const V3 = (a) => new THREE.Vector3(a[0], a[1], a[2]);
const VIEWS = Object.fromEntries(Object.entries({ ...defs.views, ...EXTRA_VIEWS }).map(([k, v]) => [k, { pos: V3(v.pos), look: V3(v.look), fov: v.vfov }]));
const spotAt = Object.fromEntries(defs.hotspots.map((h) => [h.id, h.at]));
const PLACES = PLACE_LIST.map(([roomId, id, name, thing]) => ({ room: roomId, id, name, thing, at: V3(EXTRA_AT[id] || spotAt[id]) })).filter((p) => p.at && !Number.isNaN(p.at.x));
const PLACE = Object.fromEntries(PLACES.map((p) => [p.id, p]));
const EGGS = defs.eggs.filter((e) => e.id !== 'harp').map((e) => ({ ...e, at: V3(e.at) }));
const cam = { pos: VIEWS.overview.pos.clone(), look: VIEWS.overview.look.clone(), fov: VIEWS.overview.fov };
let mode = 'overview', room = null, focus = null, flight = null;
const drag = { yaw: 0, pitch: 0, tyaw: 0, tpitch: 0, zoom: 1, tzoom: 1 };

function setCeilings(show) { ovHide.forEach((o) => { o.visible = show; }); city.group.visible = show; }
setCeilings(false);
// two ways to see the whole house: from above at an angle (every room in sight), or face on, like a dollhouse cut open
let view = 'front';
try { const v = localStorage.getItem('mh-view'); if (v === '3d' || v === 'front') view = v; } catch (e) { /* no storage */ }
function frontPose() {
  const fov = 24, look = new THREE.Vector3(11.1, 3.15, -6.0);
  const half = THREE.MathUtils.degToRad(fov / 2), aspect = Math.max(0.8, camera.aspect);
  const dist = Math.max(12.9 / (Math.tan(half) * aspect), 5.6 / Math.tan(half)) + 6;
  const el = THREE.MathUtils.degToRad(5);
  return { pos: look.clone().add(new THREE.Vector3(0, Math.sin(el), Math.cos(el)).multiplyScalar(dist)), look, fov };
}
const PHONE = { az: 90, el: 58, w: 7.0, h: 12.0 };
window.__phone = (az, el, w, h) => { Object.assign(PHONE, { az, el, w, h }); goRoom('overview'); };
function overviewPose() {
  if (view === 'front' && camera.aspect >= 0.8) return frontPose();
  const o = VIEWS.overview, k = ovFit() * (small ? 1 : 1.16);
  if (camera.aspect < 0.8) {
    // a tall screen: turn the house so its long side runs down the screen, and let it fill the width
    const look = new THREE.Vector3(11.0, 1.6, -6.0), el = THREE.MathUtils.degToRad(PHONE.el), az = THREE.MathUtils.degToRad(PHONE.az);
    const half = THREE.MathUtils.degToRad(o.fov / 2), halfW = Math.atan(Math.tan(half) * camera.aspect);
    // fit it to the band between the name and the list of rooms, not to the whole screen
    const H = stageEl.clientHeight || innerHeight, top = $('.id')?.getBoundingClientRect().bottom || 0, foot = roomBar.getBoundingClientRect().top || H;
    const frac = THREE.MathUtils.clamp((foot - top - 24) / H, 0.35, 1);
    const dist = Math.max(PHONE.w / Math.tan(halfW), PHONE.h / (Math.tan(half) * frac));
    const dir = new THREE.Vector3(Math.sin(az) * Math.cos(el), Math.sin(el), Math.cos(az) * Math.cos(el));
    return { pos: look.clone().addScaledVector(dir, dist), look, fov: o.fov };
  }
  const lift = new THREE.Vector3(0, small ? 0 : 1.1, 0);   // a little higher, so the house sits low enough for the names above it
  return { pos: o.look.clone().add(o.pos.clone().sub(o.look).multiplyScalar(k)).add(lift), look: o.look.clone().add(lift), fov: o.fov };
}
function poseFor(target) {
  if (target === 'overview') return overviewPose();
  if (target.startsWith('__')) return VIEWS[target.slice(2)];
  if (VIEWS[target] && ROOM[target]) return VIEWS[target];
  const p = PLACE[target];
  if (!p) return overviewPose();
  if (FOCUS_VIEW[p.id] && VIEWS[FOCUS_VIEW[p.id]]) return VIEWS[FOCUS_VIEW[p.id]];
  // walk from the room's own viewpoint toward the thing, along the line the room already sees it by
  const base = VIEWS[p.room] || VIEWS.great;
  const line = p.at.clone().sub(base.pos), far = line.length();
  const D = Math.min(far, { piano: 3.0, hello: 2.6, stage: 2.6, harp: 2.6, news: 2.0 }[p.id] || 2.1) * (small ? 1.45 : 1);
  const pos = base.pos.clone().addScaledVector(line.normalize(), Math.max(0, far - D));
  pos.y = THREE.MathUtils.lerp(base.pos.y, p.at.y + 0.45, 0.6);
  return { pos, look: p.at.clone(), fov: 46 };
}
const floorOf = (v) => (v.y > 3.4 ? 1 : 0);
const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const lookTmp = new THREE.Vector3();
function currentLook() { camera.getWorldDirection(lookTmp); return camera.position.clone().addScaledVector(lookTmp, 6); }
// A short move stays inside; a move to another room rises just enough to clear the walls between.
function flyTo(pose, { lift = 0, secs = 1.1 } = {}) {
  const from = { pos: camera.position.clone(), look: currentLook(), fov: camera.fov };
  const mid = from.pos.clone().lerp(pose.pos, 0.5);
  if (lift) { mid.y = Math.max(from.pos.y, pose.pos.y) + lift; mid.z = Math.max(mid.z, 1.5); setCeilings(false); }
  flight = { from, to: pose, mid, t0: performance.now(), secs: reduceMotion ? 0.01 : secs };
  drag.tyaw = drag.tpitch = 0; drag.tzoom = 1;
  dirty = true;
}
function liftBetween(a, b) {
  if (!a || !b) return 4;
  if (a === b) return 0;
  return floorOf(VIEWS[a].pos) !== floorOf(VIEWS[b].pos) ? 3.6 : 2.4;
}
function markRoom() {
  roomBar.querySelectorAll('[data-room]').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.room === (room || 'overview'))));
  document.body.dataset.mode = mode;
  buildMarks(); buildGuide();
}
function goRoom(id, { fromHash = false } = {}) {
  closeCard(false); sheet(false); caption('');
  const was = mode === 'overview' ? null : room;
  if (id === 'overview') { mode = 'overview'; room = null; sway.phase = 0; flyTo(overviewPose(), { lift: 2, secs: 1.4 }); }
  else { mode = 'room'; room = id; flyTo(VIEWS[id], { lift: liftBetween(was, id), secs: was === null ? 1.5 : (was === id ? 0.8 : 1.35) }); }
  markRoom();
  if (!fromHash) setHash(room || '');
}
function setHash(h) { try { history.replaceState(null, '', h ? `#${h}` : location.pathname + location.search); } catch (e) { /* sandboxed */ } }

// ------------------------------------------------------------------ marks on the picture: room names in the dollhouse, dots in a room
let marks = [];
const canHover = matchMedia('(hover: hover)').matches;
// resting on a room's name opens its directory after a breath, and leaving keeps it a moment, so the pointer can cross
// to the places without the panel closing under it; only one is open at a time, and it keeps inside the window
function plaque(el, on, wait = on ? 90 : 220) {
  clearTimeout(el._t);
  el._t = setTimeout(() => {
    if (on) labelsEl.querySelectorAll('.room-tag.open').forEach((o) => { if (o !== el) { clearTimeout(o._t); o.classList.remove('open'); o.style.removeProperty('--nudge'); } });
    el.classList.toggle('open', on);
    el.querySelectorAll('.plaque-places button').forEach((b) => { b.tabIndex = on ? 0 : -1; });
    if (!on) { el.style.removeProperty('--nudge'); return; }
    // where the open panel will reach, worked out before it grows, so it never has to slide back in afterwards
    const ul = el.querySelector('.plaque-places'), nm = el.querySelector('.room-name');
    const w = Math.max(ul.scrollWidth + 18, nm.scrollWidth + 40), x = el.getBoundingClientRect().left, pad = 16;
    const dx = x - w / 2 < pad ? pad - (x - w / 2) : (x + w / 2 > innerWidth - pad ? innerWidth - pad - (x + w / 2) : 0);
    if (dx) el.style.setProperty('--nudge', `${dx}px`); else el.style.removeProperty('--nudge');
  }, wait);
}
const calloutsEl = $('#callouts'), coSvg = calloutsEl.querySelector('svg');
let callouts = [];
function buildCallouts() {
  calloutsEl.querySelectorAll('.co').forEach((e) => e.remove()); coSvg.innerHTML = ''; callouts = [];
  if (mode !== 'overview' || small) return;
  const NS = 'http://www.w3.org/2000/svg';
  ROOMS.forEach((r, i) => {
    const el = document.createElement('div');
    el.className = 'co'; el.style.setProperty('--i', i); el.dataset.room = r.id;
    el.innerHTML = `<button type="button" class="co-name" data-room="${r.id}" aria-label="${esc(r.name)}: ${esc(r.theme)}"><b>${esc(r.name)}</b><span>${esc(r.theme)}</span></button>
      <div class="co-places"><ul>${PLACES.filter((p) => p.room === r.id).map((p, k) => `<li><button type="button" data-place="${p.id}" style="--k:${k}" tabindex="-1"><i aria-hidden="true"></i><b>${esc(p.name)}</b><span>${esc(p.thing)}</span></button></li>`).join('')}</ul></div>`;
    const line = document.createElementNS(NS, 'path'); line.setAttribute('class', 'co-line');
    const ring = document.createElementNS(NS, 'circle'); ring.setAttribute('class', 'co-ring'); ring.setAttribute('r', '6');
    const pin = document.createElementNS(NS, 'circle'); pin.setAttribute('class', 'co-pin'); pin.setAttribute('r', '2.6');
    coSvg.append(line, ring, pin);
    const a = LABEL_AT[r.id], up = a[1] > 5;
    const c = { el, line, ring, pin, at: V3([a[0], up ? 3.72 : (r.id === 'stage' ? 0.42 : 0.06), a[2]]), up, id: r.id, w: 0, h: 0 };
    const hi = (on) => { line.classList.toggle('hi', on); ring.classList.toggle('hi', on); };
    const open = (on, wait = on ? 90 : 240) => {
      clearTimeout(el._t);
      el._t = setTimeout(() => {
        if (on) callouts.forEach((o) => { if (o !== c && o.el.classList.contains('open')) { o.el.classList.remove('open'); o.line.classList.remove('hi'); o.ring.classList.remove('hi'); } });
        el.classList.toggle('open', on); hi(on);
        el.querySelectorAll('.co-places button').forEach((b) => { b.tabIndex = on ? 0 : -1; });
      }, wait);
    };
    if (canHover) { el.addEventListener('pointerenter', () => open(true)); el.addEventListener('pointerleave', () => open(false)); }
    el.addEventListener('focusin', () => open(true, 0));
    el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) open(false, 0); });
    calloutsEl.appendChild(el); callouts.push(c);
  });
  requestAnimationFrame(() => callouts.forEach((c) => { const n = c.el.querySelector('.co-name'); c.w = n.offsetWidth; c.h = n.offsetHeight; }));
}
calloutsEl.addEventListener('click', (e) => {
  const pl = e.target.closest('[data-place]'); if (pl) { openPlace(pl.dataset.place); return; }
  const rm = e.target.closest('[data-room]'); if (rm) goRoom(rm.dataset.room);
});
// lay the names out in their rows: each wants to sit over its own pin; neighbours push apart until none touch,
// and the row slides back inside the window. Face on, they all stand in one row under the floor, like captions
function placeCallouts() {
  const hide = mode !== 'overview' || small || !!flight;
  calloutsEl.classList.toggle('off', hide);
  if (hide || !callouts.length) return;
  const w = stageEl.clientWidth, h = stageEl.clientHeight;
  for (const c of callouts) { proj.copy(c.at).project(camera); c.px = ((proj.x + 1) / 2) * w; c.py = ((1 - proj.y) / 2) * h; }
  // the upstairs rooms are named along the head of the picture, the downstairs ones along its foot
  const top = callouts.filter((c) => c.up), bot = callouts.filter((c) => !c.up);
  const idBox = $('.id').getBoundingClientRect(), ctl = $('#dock').getBoundingClientRect();
  const sy = (x, y, z) => { proj.set(x, y, z).project(camera); return ((1 - proj.y) / 2) * h; };
  const roofY = Math.min(sy(11, 7.4, 0), sy(11, 7.4, -12)), floorY = Math.max(sy(11, -0.35, 0), sy(2, -0.35, 0), sy(21, -0.35, 0));
  const rowTop = Math.max(ctl.bottom + 56, Math.min(roofY - 22, 200)), rowBot = Math.min(h - 64, Math.max(floorY + 30, h * 0.72));
  const spread = (row, lo, hi) => {
    row.sort((a, b) => a.px - b.px);
    const gap = 26; let x = -Infinity;
    for (const c of row) { const half = (c.w || 120) / 2; c.x = Math.max(c.px, x + half + gap); x = c.x + half; }
    const over = row.length ? row[row.length - 1].x + (row[row.length - 1].w || 120) / 2 - hi : 0;
    if (over > 0) row.forEach((c) => { c.x -= over; });
    let xx = Infinity;
    for (let i = row.length - 1; i >= 0; i--) { const c = row[i], half = (c.w || 120) / 2; c.x = Math.min(c.x, xx - half - gap); xx = c.x - half; }
    const under = row.length ? lo - (row[0].x - (row[0].w || 120) / 2) : 0;
    if (under > 0) row.forEach((c) => { c.x += under; });
  };
  spread(top, idBox.right + 40, w - 24); spread(bot, 24, w - 24);
  for (const c of top) {
    c.el.className = 'co top' + (c.el.classList.contains('open') ? ' open' : '');
    c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${(rowTop - c.h).toFixed(1)}px) translateX(-50%)`;
    const y0 = rowTop + 2, y1 = Math.min(c.py - 10, y0 + 18);
    c.line.setAttribute('d', `M${c.x.toFixed(1)},${y0.toFixed(1)} L${c.x.toFixed(1)},${y1.toFixed(1)} L${c.px.toFixed(1)},${c.py.toFixed(1)}`);
  }
  for (const c of bot) {
    c.el.className = 'co bot' + (c.el.classList.contains('open') ? ' open' : '');
    c.el.style.transform = `translate(${c.x.toFixed(1)}px, ${(rowBot + c.h).toFixed(1)}px) translate(-50%, -100%)`;
    const y0 = rowBot - 2, y1 = Math.max(c.py + 10, y0 - 18);
    c.line.setAttribute('d', `M${c.x.toFixed(1)},${y0.toFixed(1)} L${c.x.toFixed(1)},${y1.toFixed(1)} L${c.px.toFixed(1)},${c.py.toFixed(1)}`);
  }
  for (const c of callouts) { c.pin.setAttribute('cx', c.px.toFixed(1)); c.pin.setAttribute('cy', c.py.toFixed(1)); c.ring.setAttribute('cx', c.px.toFixed(1)); c.ring.setAttribute('cy', c.py.toFixed(1)); }
}
function buildMarks() {
  dotsEl.innerHTML = ''; labelsEl.innerHTML = ''; marks = [];
  buildCallouts();
  if (mode === 'overview') return;   // wide: the callouts name the rooms; a phone lists them under the picture
  if (false) {
    ROOMS.forEach((r, i) => {
      const el = document.createElement('div');
      el.className = 'room-tag'; el.style.setProperty('--i', i);
      el.innerHTML = `<div class="plaque"><ul class="plaque-places">${PLACES.filter((p) => p.room === r.id).map((p, k) => `<li><button type="button" data-place="${p.id}" style="--k:${k}" tabindex="-1"><i aria-hidden="true"></i><b>${esc(p.name)}</b><span>${esc(p.thing)}</span></button></li>`).join('')}</ul>
        <button type="button" class="room-name" data-room="${r.id}" aria-label="${esc(r.name)}: ${esc(r.theme)}"><b>${esc(r.name)}</b><span>${esc(r.theme)}</span></button></div>`;
      if (canHover) {
        el.addEventListener('pointerenter', () => plaque(el, true));
        el.addEventListener('pointerleave', () => plaque(el, false));
      }
      el.addEventListener('focusin', () => plaque(el, true, 0));
      el.addEventListener('focusout', (e) => { if (!el.contains(e.relatedTarget)) plaque(el, false, 0); });
      labelsEl.appendChild(el); marks.push({ el, at: V3(LABEL_AT[r.id]) });
    });
    return;
  }
  PLACES.filter((p) => p.room === room).forEach((p) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'dot'; b.dataset.id = p.id;
    b.setAttribute('aria-label', `${p.name}, ${p.thing}`);
    b.innerHTML = `<span class="dot-mark" aria-hidden="true"></span><span class="dot-tag"><b>${esc(p.name)}</b><span>${esc(p.thing)}</span></span>`;
    b.addEventListener('click', () => openPlace(p.id));
    b.addEventListener('pointerenter', () => hiGuide(p.id, true)); b.addEventListener('pointerleave', () => hiGuide(p.id, false));
    dotsEl.appendChild(b); marks.push({ el: b, at: p.at, id: p.id });
  });
}
labelsEl.addEventListener('click', (e) => {
  const pl = e.target.closest('[data-place]'); if (pl) { openPlace(pl.dataset.place); return; }
  const rm = e.target.closest('[data-room]'); if (rm) goRoom(rm.dataset.room);
});
// the room guide: the room's name and job, and its places as a short list beside the picture
function buildGuide() {
  if (mode === 'overview') { guideEl.hidden = true; return; }
  const r = ROOM[room];
  guideEl.innerHTML = `<a class="g-home" href="#" data-room="overview" aria-label="Junchuan Zhao: back to the whole house">Junchuan Zhao</a>
    <button class="g-switch" type="button" aria-expanded="${document.body.classList.contains('sheet')}" aria-controls="rooms" aria-label="${esc(r.name)}: choose another room"><span>${esc(r.name)}</span><svg viewBox="0 0 10 10" aria-hidden="true"><path d="M1.5 3.5l3.5 3.5 3.5-3.5"/></svg></button>
    <h2 class="g-room">${esc(r.name)}</h2><p class="g-theme">${esc(r.theme)}</p>
    <ul class="g-places">${PLACES.filter((p) => p.room === room).map((p) => `<li><button type="button" data-place="${p.id}" aria-pressed="${p.id === focus}"><i aria-hidden="true"></i><b>${esc(p.name)}</b><span>${esc(p.thing)}</span></button></li>`).join('')}</ul>`;
  guideEl.hidden = false;
}
function hiGuide(id, on) {
  guideEl.querySelector(`[data-place="${id}"]`)?.classList.toggle('hi', on);
  dotsEl.querySelector(`[data-id="${id}"]`)?.classList.toggle('hi', on);
}
guideEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-place]'); if (b) { if (b.dataset.place === focus && card.hidden) leaveFocus(); else openPlace(b.dataset.place); return; }
  const h = e.target.closest('[data-room]'); if (h) { e.preventDefault(); goRoom(h.dataset.room); return; }
  if (e.target.closest('.g-switch')) sheet(!document.body.classList.contains('sheet'));
});
guideEl.addEventListener('pointerover', (e) => { const b = e.target.closest('[data-place]'); if (b) hiGuide(b.dataset.place, true); });
guideEl.addEventListener('pointerout', (e) => { const b = e.target.closest('[data-place]'); if (b) hiGuide(b.dataset.place, false); });

const proj = new THREE.Vector3();
function placeMarks() {
  placeCallouts();
  const w = stageEl.clientWidth, h = stageEl.clientHeight;
  for (const d of marks) {
    proj.copy(d.at).project(camera);
    const vis = proj.z < 1 && Math.abs(proj.x) < 1.05 && Math.abs(proj.y) < 1.05 && !flight && !(d.id && d.id === focus);   // the place you are looking at needs no mark
    d.el.classList.toggle('off', !vis);
    if (vis) d.el.style.transform = `translate(${(((proj.x + 1) / 2) * w).toFixed(1)}px, ${(((1 - proj.y) / 2) * h).toFixed(1)}px)`;
    if (d.id) { d.el.classList.toggle('active', d.id === focus); d.el.classList.toggle('flip', proj.x > 0.42); }
  }
}

// ------------------------------------------------------------------ pointer: look around; the little surprises glow when found
const ray = new THREE.Raycaster(), ndc = new THREE.Vector2();
const eggTargets = EGGS.map((e) => {
  const m = new THREE.Mesh(new THREE.SphereGeometry(e.id === 'tree' ? 1.3 : 0.6, 8, 6), new THREE.MeshBasicMaterial({ visible: false }));
  m.position.copy(e.at); if (e.id === 'fire') m.position.y = 0.9; m.userData.egg = e.id; scene.add(m); return m;
});
let down = null, hoverEgg = null;
const canvas = renderer.domElement;
function petAt(e) {
  if (!pets || mode === 'overview' || flight) return null;
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  return pets.hit(ndc);
}
function eggAt(e) {
  if (mode === 'overview' || flight) return null;
  const r = canvas.getBoundingClientRect();
  ndc.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  return ray.intersectObjects(eggTargets, false)[0]?.object || null;
}
canvas.addEventListener('pointerdown', (e) => { touched(); down = { x: e.clientX, y: e.clientY, yaw: drag.tyaw, pitch: drag.tpitch, moved: false }; canvas.setPointerCapture(e.pointerId); A.audio(); startMusicOnce(); });
canvas.addEventListener('pointermove', (e) => {
  if (!down) {
    const hit = eggAt(e), pet = hit ? null : petAt(e);
    if (hit !== hoverEgg) { hoverEgg = hit; dirty = true; }
    canvas.style.cursor = hit || pet ? 'pointer' : '';
    return;
  }
  const dx = e.clientX - down.x, dy = e.clientY - down.y;
  if (Math.hypot(dx, dy) > 4) down.moved = true;
  touched();
  const span = mode === 'overview' ? 0.6 : 0.75;
  drag.tyaw = THREE.MathUtils.clamp(down.yaw - dx * 0.004, -span, span);
  drag.tpitch = THREE.MathUtils.clamp(down.pitch + dy * 0.003, -0.28, 0.28);
  dirty = true;
});
canvas.addEventListener('pointerup', (e) => {
  if (down && !down.moved) { const pet = petAt(e); if (pet) pets.call(pet); else { const hit = eggAt(e); if (hit) egg(hit.userData.egg); } }
  down = null;
});
canvas.addEventListener('pointerleave', () => { hoverEgg = null; canvas.style.cursor = ''; dirty = true; });
canvas.addEventListener('wheel', (e) => {
  if (mode !== 'overview') return;
  e.preventDefault(); touched(); drag.tzoom = THREE.MathUtils.clamp(drag.tzoom * (1 + e.deltaY * 0.001), 0.55, 1.25); dirty = true;
}, { passive: false });

// ------------------------------------------------------------------ the record that flies to the turntable
const disc = new THREE.Group();
{
  const vinyl = new THREE.Mesh(new THREE.CylinderGeometry(0.148, 0.148, 0.004, 64), new THREE.MeshBasicMaterial({ color: 0x0c0c0d }));
  const grooves = new THREE.Mesh(new THREE.RingGeometry(0.06, 0.145, 64, 6), new THREE.MeshBasicMaterial({ color: 0x1c1c1f, transparent: true, opacity: 0.85 }));
  grooves.rotation.x = -Math.PI / 2; grooves.position.y = 0.0022;
  const label = new THREE.Mesh(new THREE.CircleGeometry(0.05, 48), new THREE.MeshBasicMaterial({ color: 0xe2c285 }));
  label.rotation.x = -Math.PI / 2; label.position.y = 0.0024; label.name = 'label';
  const spot = new THREE.Mesh(new THREE.CircleGeometry(0.008, 16), new THREE.MeshBasicMaterial({ color: 0x111111 }));
  spot.rotation.x = -Math.PI / 2; spot.position.y = 0.0026;
  disc.add(vinyl, grooves, label, spot); disc.visible = false; scene.add(disc);
}
const deck = { state: 'idle', t0: 0, spin: 0 };
function dropRecord(paper) {
  disc.getObjectByName('label').material.color.set(CAT_COLOR[paper.cats[0]] || '#e2c285');
  disc.visible = true; deck.state = 'flying'; deck.t0 = performance.now(); dirty = true;
}
function liftRecord() { if (deck.state !== 'idle') { deck.state = 'lifting'; deck.t0 = performance.now(); } }
function animateRecord(now) {
  if (deck.state === 'idle') return false;
  const t = Math.min(1, (now - deck.t0) / (reduceMotion ? 1 : 900)), k = ease(t);
  if (deck.state === 'flying') {
    disc.position.copy(CRATE).lerp(PLATTER, k); disc.position.y += Math.sin(Math.PI * k) * 0.35;
    disc.rotation.set((1 - k) * 1.2, 0, 0);
    if (t >= 1) deck.state = 'spinning';
  } else if (deck.state === 'spinning') {
    disc.position.copy(PLATTER); disc.rotation.set(0, (deck.spin -= 0.058), 0);
  } else if (deck.state === 'lifting') {
    disc.position.copy(PLATTER).lerp(CRATE, k); disc.position.y += Math.sin(Math.PI * k) * 0.35;
    disc.rotation.set(k * 1.2, deck.spin, 0);
    if (t >= 1) { deck.state = 'idle'; disc.visible = false; }
  }
  return room === 'great' || mode === 'overview';
}

// ------------------------------------------------------------------ piano keys, harp strings and the studio screen answer the music
function pressKey3D(midi, secs = 0.25, color = '#ffcf8a') {
  const k = keyMeshes.get(midi);
  if (!k) return;
  k.until = performance.now() + secs * 1000; k.tint = new THREE.Color(color); dirty = true;
}
function animateKeys(now) {
  let busy = false;
  keyMeshes.forEach((k) => {
    const down = now < k.until;
    const target = down ? -0.0065 : 0;
    const y = k.mesh.position.y - k.base.y;
    if (Math.abs(y - target) > 0.0002 || (k.tint && !down)) {
      k.mesh.position.y = k.base.y + y + (target - y) * 0.5;
      k.mesh.material.color.copy(k.color).lerp(k.tint || k.color, down ? 0.55 : 0);
      if (!down && Math.abs(y) < 0.0003) { k.mesh.position.y = k.base.y; k.tint = null; k.mesh.material.color.copy(k.color); }
      busy = true;
    }
  });
  return busy;
}
const scope = document.createElement('canvas'); scope.width = 512; scope.height = 288;
const scopeTex = new THREE.CanvasTexture(scope); scopeTex.colorSpace = THREE.SRGBColorSpace;
const fft = new Uint8Array(512), wave = new Uint8Array(512);
function animateSound() {
  const an = A.getAnalyser();
  if (!an || !now.kind) {
    if (live.screen && live.screen.m.map !== live.screen.still) { live.screen.m.map = live.screen.still; live.screen.m.needsUpdate = true; }
    live.strings.forEach((s) => s.m.color.copy(s.base));
    return false;
  }
  an.getByteFrequencyData(fft); an.getByteTimeDomainData(wave);
  let level = 0; for (let i = 0; i < 64; i++) level += fft[i]; level /= 64 * 255;
  if (now.kind === 'harp') live.strings.forEach((s) => s.m.color.copy(s.base).lerp(new THREE.Color(3.2, 2.5, 1.6), Math.min(1, level * 2.2)));
  if (live.screen && (room === 'control' || mode === 'overview')) {
    const g = scope.getContext('2d'), W = scope.width, H = scope.height;
    g.fillStyle = '#0b1210'; g.fillRect(0, 0, W, H);
    const bars = 64;
    for (let i = 0; i < bars; i++) {
      const v = fft[Math.floor(Math.pow(i / bars, 1.6) * 200) + 2] / 255;
      g.fillStyle = `hsl(${40 - v * 30}, 70%, ${30 + v * 40}%)`; g.fillRect(i * (W / bars) + 1, H - v * H * 0.8, W / bars - 2, v * H * 0.8);
    }
    g.strokeStyle = 'rgba(147,207,189,.8)'; g.lineWidth = 2; g.beginPath();
    for (let i = 0; i < 512; i++) { const x = (i / 511) * W, y = H * 0.3 + ((wave[i] - 128) / 128) * H * 0.2; i ? g.lineTo(x, y) : g.moveTo(x, y); }
    g.stroke();
    scopeTex.needsUpdate = true;
    if (live.screen.m.map !== scopeTex) { live.screen.m.map = scopeTex; live.screen.m.needsUpdate = true; }
  }
  return true;
}

// ------------------------------------------------------------------ the frame
const tmpA = new THREE.Vector3(), tmpB = new THREE.Vector3(), UP = new THREE.Vector3(0, 1, 0);
// in 3D the whole house turns slowly to and fro on its own, a quarter-turn's breadth, like a model on a turntable;
// it rests while you touch it or read a room's name, and picks up where it stopped
const sway = { phase: 0, last: 0, quiet: 0 };
function swayOn() { return mode === 'overview' && !flight && !reduceMotion && (view === '3d' || camera.aspect < 0.8) && readEl.hidden && !calloutsEl.querySelector('.co.open'); }
const touched = () => { sway.quiet = performance.now(); };
function frame(t) {
  requestAnimationFrame(frame);
  if (swayOn() && t - sway.quiet > 2500) {
    const dt = Math.min(0.1, (t - (sway.last || t)) / 1000);
    if (t - (frame.lastSway || 0) > (small ? 40 : 33)) { frame.lastSway = t; sway.phase += dt * (2 * Math.PI / 38); dirty = true; sway.last = t; }
  } else sway.last = t;
  if (flight) {
    const u = Math.min(1, (t - flight.t0) / (flight.secs * 1000)), k = ease(u);
    const { from, to, mid } = flight;
    tmpA.copy(from.pos).multiplyScalar((1 - k) * (1 - k)).addScaledVector(mid, 2 * (1 - k) * k).addScaledVector(to.pos, k * k);
    cam.pos.copy(tmpA); cam.look.copy(from.look).lerp(to.look, k); cam.fov = from.fov + (to.fov - from.fov) * k;
    if (u >= 1) { flight = null; setCeilings(mode !== 'overview'); }
    dirty = true;
  } else {
    const p = mode === 'overview' ? overviewPose() : (focus ? poseFor(focus) : VIEWS[room]);
    cam.pos.copy(p.pos); cam.look.copy(p.look); cam.fov = p.fov;
  }
  if (flickers.length && (mode === 'overview' || room === 'great') && t - (frame.lastFlicker || 0) > 90) {
    frame.lastFlicker = t;
    for (const f of flickers) { const k = 0.82 + 0.18 * Math.sin(t / 170 + f.phase) * Math.sin(t / 63 + f.phase * 2); f.m.color.copy(f.base).multiplyScalar(k); }
    dirty = true;
  }
  // the haze gathers once inside a room and clears over the dollhouse; the motes drift where there are any
  const hz = mode === 'overview' ? 0 : (day ? 0.006 : 0.017);
  if (Math.abs(haze.density - hz) > 1e-4) { haze.density += (hz - haze.density) * 0.08; dirty = true; }
  motes.pts.visible = mode !== 'overview' && MOTE_ROOMS.has(room) && !reduceMotion;
  if (motes.pts.visible && t - (frame.lastMote || 0) > 66) { frame.lastMote = t; motes.m.uniforms.time.value = t / 1000; dirty = true; }
  if (city.group.visible && !reduceMotion && (CITY_ROOMS.has(room) || focus === 'window') && t - (frame.lastSnow || 0) > (small ? 50 : 33)) { frame.lastSnow = t; city.tick(t / 1000); dirty = true; }
  if (pets) {
    const seen = pets.visible(), gap = seen ? (small ? 40 : 30) : 120;
    if (t - (frame.lastPet || 0) > gap) { const dt = Math.min(0.15, (t - (frame.lastPet || t)) / 1000); frame.lastPet = t; pets.update(dt); if (seen) dirty = true; }
  }
  if (animateRecord(t)) dirty = true;
  if (animateKeys(t)) dirty = true;
  if (animateSound()) dirty = true;
  const dy = drag.tyaw - drag.yaw, dp = drag.tpitch - drag.pitch, dz = drag.tzoom - drag.zoom;
  if (Math.abs(dy) + Math.abs(dp) + Math.abs(dz) > 1e-4) { drag.yaw += dy * 0.14; drag.pitch += dp * 0.14; drag.zoom += dz * 0.14; dirty = true; }
  // keep the thing in view beside the card (or above the sheet on a phone)
  const open = !card.hidden && card.classList.contains('open');
  const sx = open && !small ? Math.min(card.offsetWidth + 24, stageEl.clientWidth * 0.4) * 0.5 : 0;
  let sy = open && small ? card.offsetHeight * 0.5 : 0;
  if (small && mode === 'overview' && !flight) {
    const top = $('.id')?.getBoundingClientRect().bottom || 0, foot = roomBar.getBoundingClientRect().top || stageEl.clientHeight;
    sy = stageEl.clientHeight / 2 - (top + foot) / 2;
  }
  if (Math.abs(sx - shift) + Math.abs(sy - shiftY) > 0.5) { shift += (sx - shift) * 0.12; shiftY += (sy - shiftY) * 0.12; dirty = true; }
  if (!dirty) return;
  dirty = false;
  if (mode === 'overview' && !flight) {
    tmpB.copy(cam.pos).sub(cam.look).multiplyScalar(drag.zoom).applyAxisAngle(UP, drag.yaw + Math.sin(sway.phase) * 0.34);
    tmpB.applyAxisAngle(new THREE.Vector3().crossVectors(tmpB, UP).normalize(), -drag.pitch * 0.8);
    camera.position.copy(cam.look).add(tmpB); camera.lookAt(cam.look);
  } else {
    tmpB.copy(cam.look).sub(cam.pos).applyAxisAngle(UP, drag.yaw);
    tmpB.applyAxisAngle(new THREE.Vector3().crossVectors(tmpB, UP).normalize(), drag.pitch);
    camera.position.copy(cam.pos); camera.lookAt(tmpB.add(cam.pos));
  }
  if (Math.abs(camera.fov - cam.fov) > 0.01) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
  const w = stageEl.clientWidth, h = stageEl.clientHeight;
  if (Math.abs(shift) + Math.abs(shiftY) > 0.5) camera.setViewOffset(w, h, shift, shiftY, w, h); else if (camera.view) camera.clearViewOffset();
  city.sync(camera, h);
  if (composer) composer.render();
  else { renderer.autoClear = false; renderer.clear(); renderer.render(city.scene, city.camera); renderer.clearDepth(); renderer.render(scene, camera); renderer.autoClear = true; }
  placeMarks();
  if (hoverEgg) {
    proj.copy(hoverEgg.position).project(camera);
    glowEl.style.transform = `translate(${((proj.x + 1) / 2) * w}px, ${((1 - proj.y) / 2) * h}px)`; glowEl.classList.add('on');
  } else glowEl.classList.remove('on');
}
resize();
requestAnimationFrame(frame);

// ------------------------------------------------------------------ cards
const C = defs.content;
const CV_URL = C.mastLinks.find((l) => l.label === 'CV').href;
const papers = C.papers;
const order = [...papers].reverse();                 // the crate holds the newest record at the front
const years = [...new Set(papers.map((p) => p.year))].sort();
const roleText = { first: 'First author', cofirst: 'Co-first author', corresponding: 'Corresponding author', coauthor: 'Co-author' };
const linkPills = (l, demoFirst = false) => (demoFirst ? ['demo', 'paper', 'code', 'data'] : ['paper', 'demo', 'code', 'data']).filter((k) => l[k])
  .map((k) => `<a class="pill${demoFirst && k === 'demo' ? ' strong' : ''}" href="${esc(l[k])}">${k === 'demo' && demoFirst ? 'Listen to the demo' : k[0].toUpperCase() + k.slice(1)}</a>`).join('');
function paperRows(list, { play = false, demoFirst = false } = {}) {
  return `${authorLegend(list)}<ol class="recs">${list.map((p) => {
    const i = order.findIndex((q) => q.id === p.id);
    const cats = p.cats.map((c) => `<span class="cat" data-cat="${c}">${CATS[c]}</span>`).join('');
    return `<li class="rec" data-id="${esc(p.id)}">
      ${play ? `<button type="button" class="rec-play" data-play="${i}" aria-label="Put ${esc(p.short || p.title)} on the turntable"><span aria-hidden="true"></span></button>` : ''}
      <div class="rec-body"><p class="rec-title">${esc(p.short || p.title)}${p.isNew ? ' <span class="new">New</span>' : ''}</p>
      ${p.short ? `<p class="rec-full">${esc(p.title)}</p>` : ''}
      ${authorLine(p)}
      <p class="rec-meta">${esc(p.where)} · ${roleText[p.role] || ''}</p>
      ${p.blurb || p.summary ? `<p class="rec-blurb">${esc(p.blurb || p.summary.split(/(?<=\.)\s/)[0])}</p>` : ''}
      <p class="rec-cats">${cats}</p><p class="rec-links">${linkPills(p.links, demoFirst)}</p></div></li>`;
  }).join('')}</ol>`;
}
const otherPlaces = (ids) => `<p class="also">Also in the house: ${ids.map((id) => `<button type="button" class="link" data-open="${id}">${esc(PLACE[id].name)}</button>`).join(', ')}</p>`;
const CARDS = {
  hello: () => `<p class="lead">${esc(C.lead)}</p>
    <p class="row">${C.mastLinks.map((l) => `<a class="pill" href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</p>
    <p>Each room holds one part of this homepage: the papers are records in the great room, the demos play in the control room and the booth, and more about me waits upstairs in the library.</p>
    <p class="row"><button type="button" class="pill strong" data-open="papers">Start with the papers</button><a class="pill" href="#read">Read the full page</a></p>`,
  news: (archive = false) => `<ol class="news"${archive ? ' tabindex="0" aria-label="News archive"' : ''}>${C.news.map((n) => `<li><time datetime="${esc(n.iso)}">${esc(n.date)}</time><div>${n.html}</div></li>`).join('')}</ol>`,
  contact: () => `<p>${esc(C.contact.lead)}</p><p class="big">${esc(C.contact.mail.replace('mailto:', ''))}</p>
    <p class="row"><a class="pill" href="${esc(C.contact.mail)}">Email</a>${C.contact.links.map((l) => `<a class="pill" href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</p>
    <p class="row"><button type="button" class="pill" data-copy="${esc(C.contact.wechat)}">Copy WeChat ID</button><span class="muted">${esc(C.contact.wechat)}</span></p>`,
  papers: () => `<p>Every paper is a record in the crate. Put one on the turntable and it plays its own piece: ragtime${festive ? ', with a carol on every third record at Christmas' : ''}.</p>
    <div class="chips" role="group" aria-label="Show papers by area"><button type="button" class="chip" data-cat="all" aria-pressed="true">All</button>${Object.entries(CATS).map(([k, v]) => `<button type="button" class="chip" data-cat="${k}" aria-pressed="false">${v}</button>`).join('')}</div>
    ${paperRows(order, { play: true })}<p class="credit">Scores typeset by the Mutopia Project; piano sound from the Salamander Grand Piano by Alexander Holm (CC BY 3.0).</p>`,
  piano: () => `<p>George Gershwin's 1924 song, as the pianist Adam Carroll recorded it for an Ampico player-piano roll in the late 1920s. The roll's holes were scanned note for note, so the touch, pedalling and rubato are all his. Watch the keys.</p>
    <p class="row"><button type="button" class="pill play" data-piece="manilove" aria-pressed="false">Play The Man I Love</button>${festive ? '' : '<button type="button" class="pill play" data-piece="papers" aria-pressed="false">Play my papers</button>'}</p>
    ${festive ? '' : '<p class="muted">Play my papers: each paper plays one note, oldest first.</p>'}
    <div class="keys" aria-label="Piano keys">${keyboardHTML()}</div><p class="muted kbd-hint">Or play with the keys A to ; and W E T Y U O P. Z and X move an octave.</p>`,
  harp: () => `<p>Claude Debussy's <i>Clair de lune</i> (1905), from the <i>Suite bergamasque</i>, played on the concert harp by the window. The strings shine as they sound.</p>
    <p class="row"><button type="button" class="pill play" data-piece="harp" aria-pressed="false">Play Clair de lune</button></p>
    <p class="credit">Score typeset by the Mutopia Project (public domain). The harp is synthesised in your browser, string by string.</p>`,
  stage: () => `${C.stage.text.map((t) => `<p>${t}</p>`).join('')}<ol class="program">${C.stage.program.map((p) => `<li><a href="${esc(p.href)}"><span class="piece">${esc(p.piece)}</span><span class="where">${esc(p.where)}</span></a></li>`).join('')}</ol>`,
  motion: () => `<p>Gestures, faces and hands that move with speech and music.</p>${paperRows(papers.filter((p) => p.cats.includes('human') || p.id === 'jointpianist').reverse(), { demoFirst: true })}${otherPlaces(['papers'])}`,
  voice: () => `<p>Expressive, controllable and emotional speech synthesis. Each demo page plays the voices.</p>${paperRows(papers.filter((p) => (p.cats.includes('speech') || p.cats.includes('affective')) && !SINGING.includes(p.id) && !AUDIO.includes(p.id)).reverse(), { demoFirst: true })}${otherPlaces(['singing', 'audio'])}`,
  honours: () => `<ul class="plain">${C.honours.map((h) => `<li>${h}</li>`).join('')}</ul>`,
  singing: () => `<p>Singing voice synthesis, with control over technique, melody and timbre.</p>${paperRows(papers.filter((p) => SINGING.includes(p.id)).reverse(), { demoFirst: true })}${otherPlaces(['voice', 'stage'])}`,
  code: () => `<p>Open code and datasets that come with the papers.</p>${paperRows(papers.filter((p) => p.links.code || p.links.data).reverse())}`,
  about: () => `<img class="portrait" src="${asset('img/portrait.webp')}" alt="Portrait of Junchuan Zhao" width="96" height="96">${C.about}<dl class="facts">${Object.entries(C.facts).map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`).join('')}</dl>
    <p class="row"><a class="pill strong" href="${CV_URL}">Open the CV</a></p>${otherPlaces(['teaching', 'service', 'career'])}`,
  teaching: () => `<ul class="plain">${C.teaching.map((h) => `<li>${h}</li>`).join('')}</ul>`,
  service: () => `<ul class="plain">${C.service.map((h) => `<li>${h}</li>`).join('')}</ul>`,
  audio: () => `<p>Neural audio codecs and bandwidth extension: bringing telephone-quality sound back up to 48 kHz, as an archive restores an old tape.</p>${paperRows(papers.filter((p) => AUDIO.includes(p.id)).reverse(), { demoFirst: true })}`,
  blog: () => `<article class="post"><p class="muted">A sample post, until the first real one is written.</p><h3>Notes from the music house</h3><p class="muted">December 2026</p>
    <p>On teaching a model to sing with a smile in its voice, and why the end of a phrase matters more than its first note.</p></article>`,
  career: () => `<dl class="facts">${['Internships', 'Education'].filter((k) => C.facts[k]).map((k) => `<div><dt>${k}</dt><dd>${C.facts[k]}</dd></div>`).join('')}</dl>`,
};
const TITLE = { hello: C.name };
const LOOKS = { window: 'Snow over the city. Drag to look around.' };

function openPlace(id, { fromHash = false } = {}) {
  const p = PLACE[id];
  if (!p) return;
  const was = mode === 'overview' ? null : room;
  if (room !== p.room || mode === 'overview') { mode = 'room'; room = p.room; focus = id; markRoom(); flyTo(poseFor(id), { lift: liftBetween(was, p.room), secs: was === null ? 1.5 : 1.35 }); }
  else { focus = id; flyTo(poseFor(id), { secs: 0.8 }); buildGuide(); }
  if (!CARDS[id]) {                       // the window has no card: just the view
    if (!card.hidden) { card.classList.remove('open'); card.hidden = true; }
    caption(LOOKS[id] || '', 5000); if (!fromHash) setHash(id); dirty = true; return;
  }
  cardWhere.textContent = `${ROOM[p.room].name}, ${p.thing}`;
  cardTitle.textContent = TITLE[id] || p.name;
  cardBody.innerHTML = CARDS[id] ? CARDS[id]() : '';
  card.hidden = false; card.dataset.id = id;
  card.classList.remove('fresh'); void card.offsetWidth; if (!reduceMotion) card.classList.add('fresh');
  requestAnimationFrame(() => { card.classList.add('open'); $('#card-close').focus({ preventScroll: true, focusVisible: false }); });
  cardBody.scrollTop = 0;
  syncPlayButtons();
  if (!fromHash) setHash(id);
  dirty = true;
}
function closeCard(back = true) {
  if (card.hidden) return;
  card.classList.remove('open'); setTimeout(() => { if (!card.classList.contains('open')) card.hidden = true; }, 260);
  const was = focus; focus = null; buildGuide();
  if (back && room) { flyTo(VIEWS[room], { secs: 0.8 }); setHash(room); }
  if (was) dotsEl.querySelector(`[data-id="${was}"]`)?.focus({ preventScroll: true });
}
$('#card-close').addEventListener('click', () => closeCard());
{ // on a phone the card is a sheet: pull it down by its head to put it away
  let y0 = null;
  card.querySelector('header').addEventListener('touchstart', (e) => { y0 = small ? e.touches[0].clientY : null; }, { passive: true });
  card.querySelector('header').addEventListener('touchmove', (e) => { if (y0 === null) return; const dy = Math.max(0, e.touches[0].clientY - y0); card.style.transition = 'none'; card.style.transform = `translateY(${dy}px)`; }, { passive: true });
  card.querySelector('header').addEventListener('touchend', (e) => { if (y0 === null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; card.style.transition = ''; card.style.transform = ''; if (dy > 70) closeCard(); });
}
// a place without a card (the window): step back to the room's own view
function leaveFocus() { focus = null; caption(''); buildGuide(); if (room) { flyTo(VIEWS[room], { secs: 0.8 }); setHash(room); } }
roomBar.addEventListener('click', (e) => { const b = e.target.closest('[data-room]'); if (b) goRoom(b.dataset.room); });
$('#home').addEventListener('click', (e) => { e.preventDefault(); goRoom('overview'); });
addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { if (document.body.classList.contains('sheet')) sheet(false); else if (!card.hidden) closeCard(); else if (focus) leaveFocus(); else if (mode !== 'overview') goRoom('overview'); }
});
cardBody.addEventListener('click', (e) => {
  const pa = e.target.closest('a[href^="#"]');
  if (pa) { const id = pa.getAttribute('href').slice(1); if (papers.some((p) => p.id === id)) { e.preventDefault(); showPaper(id); return; } }
  const open = e.target.closest('[data-open]'); if (open) { openPlace(open.dataset.open); return; }
  const copy = e.target.closest('[data-copy]');
  if (copy) { navigator.clipboard?.writeText(copy.dataset.copy).then(() => toast('WeChat ID copied')).catch(() => toast(copy.dataset.copy)); return; }
  const chip = e.target.closest('.chip');
  if (chip) {
    cardBody.querySelectorAll('.chip').forEach((c) => c.setAttribute('aria-pressed', String(c === chip)));
    cardBody.querySelectorAll('.rec').forEach((li) => { const p = papers.find((x) => x.id === li.dataset.id); li.hidden = chip.dataset.cat !== 'all' && !p.cats.includes(chip.dataset.cat); });
    return;
  }
  const rec = e.target.closest('[data-play]'); if (rec) { playRecord(Number(rec.dataset.play)); return; }
  const piece = e.target.closest('[data-piece]'); if (piece) { if (piece.dataset.piece === 'harp') playHarp(); else playPiano(piece.dataset.piece); return; }
  const key = e.target.closest('[data-midi]'); if (key) pressKey(Number(key.dataset.midi));
});

// ------------------------------------------------------------------ music: the background, the records, the piano, the harp
const music = createMusic({ getContext: () => A.audio(), onChange: () => syncPill() });
let musicStarted = false;
function startMusicOnce() {
  if (musicStarted) return; musicStarted = true;
  if (!remembersOff()) music.play({ fadeSecs: 4 });
}
addEventListener('keydown', () => { A.audio(); startMusicOnce(); }, { once: true });
// browsers let a page make sound only after the visitor's first touch or click; the first one anywhere (except on
// the music button, which decides for itself) brings the music in, softly, over four seconds
const firstTouch = (e) => {
  if (e.target.closest?.('#pill')) return;
  removeEventListener('pointerup', firstTouch, true); removeEventListener('touchend', firstTouch, true);
  A.audio(); startMusicOnce();
};
addEventListener('pointerup', firstTouch, true); addEventListener('touchend', firstTouch, true);

const scores = new Map();
function loadScore(file) {
  if (!scores.has(file)) {
    // each MIDI file is kept as base64 text, which every host serves
    scores.set(file, fetch(asset(`music/${file}.txt`)).then((r) => { if (!r.ok) throw new Error(r.status); return r.text(); })
      .then((b) => Uint8Array.from(atob(b.trim()), (c) => c.charCodeAt(0)).buffer).then(parseMidi));
    scores.get(file).catch(() => scores.delete(file));
  }
  return scores.get(file);
}
async function takeOf(name) {
  const piece = MUS.PIECES[name];
  if (piece.recorded) return recording(await loadScore(piece.file));
  const take = perform(await loadScore(piece.file), { bpm: piece.bpm, seed: [...name].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) });
  if ((piece.verses || 1) > 1) {
    const gap = take.duration - 0.2;
    const second = take.events.map((e) => ({ ...e, t: e.t + gap, velocity: e.velocity * (e.part === 'melody' ? 1.02 : 0.95) }));
    return { events: [...take.events.map((e) => (e.length > gap - e.t ? { ...e, length: Math.max(0.1, gap - e.t - 0.05) } : e)), ...second], duration: take.duration + gap };
  }
  return take;
}
// one thing plays at a time: a record, the piano or the harp
const now = { kind: null, bus: null, timer: 0, token: 0, title: '', id: null, timers: [] };
function stopPlaying() {
  clearTimeout(now.timer); now.timers.forEach(clearTimeout); now.token++;
  if (now.bus) now.bus.stop();
  if (now.kind) music.quiet(now.kind, false);
  if (now.kind === 'record') liftRecord();
  Object.assign(now, { kind: null, bus: null, title: '', id: null, timers: [] });
  caption(''); syncPlayButtons(); syncPill();
}
// schedule each note's key (or string) to light as it sounds
function follow(events, t0, color) {
  const token = now.token;
  const start = performance.now() + (t0 - A.now()) * 1000;
  let i = 0;
  const sorted = [...events].sort((a, b) => a.t - b.t);
  const pump = () => {
    if (token !== now.token) return;
    const horizon = performance.now() - start + 400;
    while (i < sorted.length && sorted[i].t * 1000 < horizon) {
      const ev = sorted[i++], at = start + ev.t * 1000 - performance.now();
      now.timers.push(setTimeout(() => { if (token === now.token) pressKey3D(ev.midi, Math.min(ev.length || 0.3, 0.6) * 0.85, typeof color === 'function' ? color(ev) : color); }, Math.max(0, at)));
    }
    if (now.timers.length > 600) now.timers.splice(0, 300);
    if (i < sorted.length) now.timers.push(setTimeout(pump, 250));
  };
  pump();
}
async function playRecord(index) {
  const paper = order[index];
  if (now.kind === 'record' && now.id === index) { stopPlaying(); return; }
  stopPlaying(); A.audio(); startMusicOnce();
  const token = now.token;
  Object.assign(now, { kind: 'record', id: index, title: paper.short || paper.title });
  music.quiet('record', true); syncPlayButtons(); syncPill();
  dropRecord(paper);
  caption(`${paper.short || paper.title}: on the turntable`);
  const pick = MUS.recordPick(index, festive);
  let take = null;
  try { [, take] = await Promise.all([A.ready(2.5), takeOf(pick.name), new Promise((ok) => setTimeout(ok, reduceMotion ? 0 : 900))]); } catch (e) { take = null; }
  if (token !== now.token) return;
  now.bus = A.bus({ vinyl: true });
  const t0 = A.now() + 0.1;
  let secs = 7.6;
  if (take) { A.playEvents(take.events, t0, now.bus, { voice: pick.voice }); secs = take.duration; now.title = pick.piece.title; caption(`${MUS.credit(pick.piece)}, ${MUS.VOICES[pick.voice]}`); }
  else A.recordPhrase(paper, years).forEach((ev) => A.note(ev.midi, t0 + ev.t, { velocity: ev.velocity, length: ev.length, out: now.bus }));
  syncPill();
  now.timer = setTimeout(stopPlaying, secs * 1000 + 400);
}
async function playPiano(which) {
  if (now.kind === 'piano' && now.id === which) { stopPlaying(); return; }
  stopPlaying(); A.audio(); startMusicOnce();
  const token = now.token;
  Object.assign(now, { kind: 'piano', id: which });
  music.quiet('piano', true); syncPlayButtons();
  if (which === 'papers') {
    now.title = 'My papers, as a tune'; syncPill();
    now.bus = A.bus();
    const score = A.scorePapers(papers), beat = 0.36, t0 = A.now() + 0.12;
    score.forEach((s) => {
      const when = t0 + s.beat * beat, color = CAT_COLOR[s.paper.cats[0]];
      s.pitches.forEach((m) => A.note(m, when, { velocity: 0.72, length: 1.5, out: now.bus }));
      if (s.bass !== null) A.note(s.bass, when, { velocity: 0.5, length: 2.4, out: now.bus });
      now.timers.push(setTimeout(() => {
        if (token !== now.token) return;
        s.pitches.forEach((m) => pressKey3D(m, beat * 0.8, color)); if (s.bass !== null) pressKey3D(s.bass, beat * 2, color);
        caption(`${s.paper.short || s.paper.title}, ${s.beat + 1} of ${score.length}`);
      }, (when - A.now()) * 1000));
    });
    const end = t0 + score.length * beat + 0.1;
    A.RESOLVE.forEach((m) => A.note(m, end, { velocity: 0.6, length: 3.2, out: now.bus }));
    now.timers.push(setTimeout(() => A.RESOLVE.forEach((m) => pressKey3D(m, 1.2)), (end - A.now()) * 1000));
    now.timer = setTimeout(stopPlaying, (end - A.now() + 3.2) * 1000);
    return;
  }
  const piece = MUS.PIECES[which];
  now.title = piece.title; syncPill(); caption(MUS.credit(piece));
  let take;
  try { [, take] = await Promise.all([A.ready(3), takeOf(which)]); } catch (e) { caption('That piece could not be loaded.'); stopPlaying(); return; }
  if (token !== now.token) return;
  now.bus = A.bus({ level: piece.level || 1 });
  const t0 = A.now() + 0.15;
  A.playEvents(take.events, t0, now.bus, {});
  follow(take.events, t0, (ev) => (ev.part === 'melody' ? '#ffcf8a' : '#c98f4a'));
  now.timer = setTimeout(stopPlaying, (take.duration + 0.6) * 1000);
}
const HARP_PIECE = { title: 'Clair de lune', composer: 'Claude Debussy', year: 1905, file: 'clair-de-lune.mid' };
async function playHarp() {
  if (now.kind === 'harp') { stopPlaying(); return; }
  stopPlaying(); A.audio(); startMusicOnce();
  const token = now.token;
  Object.assign(now, { kind: 'harp', id: 'harp', title: 'Clair de lune' }); music.quiet('harp', true); syncPlayButtons(); syncPill();
  now.bus = A.bus({ level: 0.95 });
  const t0 = A.now() + 0.05;
  // first a glissando up the strings, as a harpist settles in
  const scale = [0, 2, 4, 5, 7, 9, 11];
  for (let i = 0; i < 22; i++) A.note(43 + 12 * Math.floor(i / 7) + scale[i % 7], t0 + i * 0.045, { velocity: 0.45 + i / 60, out: now.bus, voice: 'harp' });
  caption(`${HARP_PIECE.title}, ${HARP_PIECE.composer} (${HARP_PIECE.year}), on the harp`);
  let take = null;
  try { take = perform(await loadScore(HARP_PIECE.file), { seed: 11 }); } catch (e) { take = null; }
  if (token !== now.token) return;
  if (!take) {
    const chords = [[49, 56, 61, 65, 68, 73], [46, 53, 58, 61, 65, 70], [42, 49, 54, 58, 61, 66], [44, 51, 56, 60, 63, 68], [49, 56, 61, 65, 68, 73, 77]];
    chords.forEach((c, j) => c.forEach((m, i) => A.note(m, t0 + 1.4 + j * 1.9 + i * 0.07, { velocity: 0.5, out: now.bus, voice: 'harp' })));
    now.timer = setTimeout(stopPlaying, 12000); return;
  }
  // warm the strings the piece needs before it starts, so nothing stutters
  [...new Set(take.events.map((e) => e.midi))].forEach((m) => A.note(m, 0, { velocity: 0, out: { node: A.audio().createGain() }, voice: 'harp' }));
  const start = A.now() + 1.4;
  A.playEvents(take.events, start, now.bus, { voice: 'harp' });
  now.timer = setTimeout(stopPlaying, (start - A.now() + take.duration + 2) * 1000);
}
function keyboardHTML() {
  const whites = [], blacks = [];
  for (let m = 60; m < 84; m++) ([1, 3, 6, 8, 10].includes(m % 12) ? blacks : whites).push(m);
  const wIndex = (m) => whites.indexOf(m);
  return whites.map((m) => `<button type="button" class="key" data-midi="${m}" aria-label="Note ${m}"></button>`).join('')
    + blacks.map((m) => `<button type="button" class="key black" data-midi="${m}" style="--x:${wIndex(m - 1) + 1}" aria-label="Note ${m}"></button>`).join('');
}
let keyBus = null, octave = 0;
function pressKey(midi) {
  A.audio(); startMusicOnce();
  if (!keyBus) keyBus = A.bus();
  music.quiet('keys', true); clearTimeout(pressKey.t); pressKey.t = setTimeout(() => music.quiet('keys', false), 2500);
  A.note(midi, A.now(), { velocity: 0.75, length: 1.4, out: keyBus });
  pressKey3D(midi, 0.22);
  const k = cardBody.querySelector(`[data-midi="${midi}"]`);
  if (k) { k.classList.add('down'); setTimeout(() => k.classList.remove('down'), 180); }
}
const KEYMAP = { a: 0, w: 1, s: 2, e: 3, d: 4, f: 5, t: 6, g: 7, y: 8, h: 9, u: 10, j: 11, k: 12, o: 13, l: 14, p: 15, ';': 16 };
addEventListener('keydown', (e) => {
  if (card.dataset.id !== 'piano' || card.hidden || e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
  if (e.target.closest('input, textarea')) return;
  const k = e.key.toLowerCase();
  if (k === 'z') { octave = Math.max(-2, octave - 1); return; }
  if (k === 'x') { octave = Math.min(2, octave + 1); return; }
  if (k in KEYMAP) pressKey(60 + KEYMAP[k] + octave * 12);
});

// the surprises: the fire crackles, the tree changes the record, the gingerbread house says hello
function egg(id) {
  A.audio(); startMusicOnce();
  if (id === 'fire') {
    const bus = A.bus({ level: 0.5 }); const ctx = A.audio();
    const len = Math.floor(ctx.sampleRate * 4), buf = ctx.createBuffer(1, len, ctx.sampleRate), d = buf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * 0.02 * (1 - i / len);
    for (let k = 0; k < 60; k++) { const at = Math.floor(Math.random() * (len - 400)), amp = 0.2 + Math.random() * 0.5; for (let j = 0; j < 300; j++) d[at + j] += (Math.random() * 2 - 1) * amp * Math.exp(-j / 40); }
    const src = ctx.createBufferSource(); src.buffer = buf; src.connect(bus.node); src.start();
    setTimeout(() => bus.stop(), 4200);
    const e0 = renderer.toneMappingExposure; renderer.toneMappingExposure = e0 * 0.78; dirty = true;
    setTimeout(() => { renderer.toneMappingExposure = e0; dirty = true; }, 4000);
    caption('The fire crackles');
  } else if (id === 'tree') {
    const carols = order.map((_, i) => i).filter((i) => MUS.recordPick(i, true).piece.festive);
    playRecord(carols[Math.floor(Math.random() * carols.length)] ?? 0);
  } else if (id === 'ginger') {
    toast('Happy holidays from the music house');
  }
}

function syncPlayButtons() {
  cardBody.querySelectorAll('[data-play]').forEach((b) => { const on = now.kind === 'record' && now.id === Number(b.dataset.play); b.classList.toggle('on', on); b.setAttribute('aria-pressed', String(on)); });
  cardBody.querySelectorAll('[data-piece]').forEach((b) => {
    const p = b.dataset.piece, on = (p === 'harp' && now.kind === 'harp') || (now.kind === 'piano' && now.id === p);
    b.setAttribute('aria-pressed', String(on));
    b.textContent = on ? 'Stop' : ({ papers: 'Play my papers', harp: 'Play Clair de lune', manilove: 'Play The Man I Love' })[p];
  });
}
// the piece's name shows under the controls when it begins, and again while you rest on the music button
let titleTimer = 0, lastTitle = '';
function showTitle(ms = 5000) {
  if (!pillTitle.textContent) return;
  pillTitle.classList.add('on'); clearTimeout(titleTimer);
  if (ms) titleTimer = setTimeout(() => { if (!pill.matches(':hover')) pillTitle.classList.remove('on'); }, ms);
}
function syncPill() {
  pill.hidden = false;
  const st = music.state;
  let title, by = '', act;
  if (now.kind) { title = now.title || 'Playing'; act = 'stop'; }
  else if (st === 'playing' || st === 'starting') { title = music.track.title; by = 'Background music'; act = 'pause'; }
  else if (st === 'paused' || st === 'quiet') { title = music.track.title; by = 'Paused'; act = 'play'; }
  else { title = ''; act = 'play'; }
  pillTitle.innerHTML = title ? `${esc(title)}${by ? `<small>${by}</small>` : ''}` : '';
  pill.dataset.act = act;
  pill.dataset.tip = act === 'stop' ? 'Stop' : act === 'pause' ? 'Pause music' : 'Play music';
  pill.setAttribute('aria-label', act === 'stop' ? `Stop ${title}` : act === 'pause' ? `Pause the music: ${title}` : `Play the music${title ? `: ${title}` : ''}`);
  if (title && title !== lastTitle && act !== 'play') showTitle(now.kind ? 0 : 5000);
  if (!title || act === 'play') { if (!pill.matches(':hover')) pillTitle.classList.remove('on'); }
  lastTitle = act === 'play' ? '' : title;
}
pill.addEventListener('click', () => {
  A.audio(); musicStarted = true;
  if (now.kind) { stopPlaying(); return; }
  music.toggle(); syncPill();
});
pill.addEventListener('pointerenter', () => showTitle(0));
pill.addEventListener('pointerleave', () => { if (!now.kind) { clearTimeout(titleTimer); titleTimer = setTimeout(() => pillTitle.classList.remove('on'), 600); } });
setInterval(() => {
  const p = now.kind ? 0 : (music.state === 'playing' ? music.progress : null);
  if (p !== null) pillBar.setAttribute('stroke-dashoffset', (100 - p * 100).toFixed(1));
}, 500);
syncPill();

// ------------------------------------------------------------------ the ways in: 3D or face on, the full page to read
const segEl = $('.v-seg'), segInd = segEl.querySelector('i');
function syncSeg() {
  segEl.querySelectorAll('button').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.view === view)));
  const on = segEl.querySelector(`[data-view="${view}"]`);
  if (on) { segInd.style.width = `${on.offsetWidth}px`; segInd.style.transform = `translateX(${on.offsetLeft}px)`; }
}
segEl.addEventListener('click', (e) => {
  const b = e.target.closest('[data-view]'); if (!b || b.dataset.view === view) return;
  view = b.dataset.view; try { localStorage.setItem('mh-view', view); } catch (err) { /* no storage */ }
  syncSeg();
  if (mode !== 'overview') goRoom('overview');
  else { drag.tyaw = drag.tpitch = 0; drag.tzoom = 1; sway.phase = 0; flyTo(overviewPose(), { secs: 1.2 }); }
});
requestAnimationFrame(syncSeg); document.fonts?.ready.then(syncSeg);

const readEl = $('#read');
function renderRead() {
  const sec = (id, title, html) => `<section id="read-${id}"><h2>${title}</h2>${html}</section>`;
  readEl.innerHTML = `<div class="read-top"><span></span><button type="button" data-close>Back to the house</button></div>
    <div class="read-in">
      <h1>${esc(C.name)}</h1>
      <p class="read-lead">${esc(C.lead)}</p>
      <div class="read-links">${C.mastLinks.map((l) => `<a class="pill" href="${esc(l.href)}">${esc(l.label)}</a>`).join('')}</div>
      ${sec('about', 'About', CARDS.about())}
      ${sec('news', 'News', CARDS.news(true))}
      ${sec('papers', 'Publications', paperRows(order))}
      ${sec('music', 'Music', CARDS.stage())}
      ${sec('teaching', 'Teaching', CARDS.teaching())}
      ${sec('service', 'Service', CARDS.service())}
      ${sec('honours', 'Honours', CARDS.honours())}
      ${sec('contact', 'Contact', CARDS.contact())}
    </div>`;
  readEl.querySelectorAll('.also').forEach((e) => e.remove());   // pointers to rooms belong to the house, not the page
}
function setupNewsScroll(list) {
  const nav = document.createElement('div');
  nav.className = 'news-nav';
  for (const [label, direction] of [['Newer news', -1], ['Older news', 1]]) {
    const button = document.createElement('button');
    button.type = 'button';
    button.setAttribute('aria-label', label);
    button.innerHTML = `<svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${direction < 0 ? 'M3 10l5-5 5 5' : 'M3 6l5 5 5-5'}"/></svg>`;
    button.addEventListener('click', () => {
      // Align the next page with a story, even when a long title wraps on a phone.
      const target = list.scrollTop + direction * list.clientHeight;
      const rows = [...list.children];
      const next = direction > 0
        ? rows.findLast((row) => row.offsetTop <= target + 1 && row.offsetTop > list.scrollTop + 1)
        : rows.find((row) => row.offsetTop >= target - 1 && row.offsetTop < list.scrollTop - 1);
      list.scrollTo({ top: next?.offsetTop ?? target, behavior: reduceMotion ? 'auto' : 'smooth' });
    });
    nav.append(button);
  }
  list.before(nav);
  const update = () => {
    nav.firstElementChild.disabled = list.scrollTop <= 1;
    nav.lastElementChild.disabled = list.scrollTop + list.clientHeight >= list.scrollHeight - 1;
  };
  list.addEventListener('scroll', update, { passive: true });
  new ResizeObserver(update).observe(list);
  update();
}
function openRead(on) {
  if (on) {
    if (!readEl.firstChild) renderRead();
    readEl.hidden = false; requestAnimationFrame(() => readEl.classList.add('on'));
    const news = $('#read-news .news', readEl);
    if (!$('#read-news .news-nav', readEl)) setupNewsScroll(news);
    news.scrollTop = 0;
    readEl.scrollTop = 0; readEl.querySelector('[data-close]')?.focus({ preventScroll: true });
  } else {
    readEl.classList.remove('on'); setTimeout(() => { if (!readEl.classList.contains('on')) readEl.hidden = true; }, 450);
  }
}
readEl.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) { setHash(''); openRead(false); return; }
  const a = e.target.closest('a[href^="#"]');
  if (a) { const id = a.getAttribute('href').slice(1); const t = readEl.querySelector(`.rec[data-id="${CSS.escape(id)}"]`); if (t) { e.preventDefault(); t.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' }); } }
});
addEventListener('keydown', (e) => { if (e.key === 'Escape' && !readEl.hidden) { setHash(''); openRead(false); } });

// ------------------------------------------------------------------ day and night
// The house carries two bakes of the same light: the winter night with every lamp lit, and a cold clear afternoon
// with the sun low behind the glass and the lamps turned down. Day swaps the light maps and the corner colours,
// turns the glow of the shades down, and brings up the city by day.
const dayBtn = $('#v-day');
let day = false, dayData = null, dayLoading = null;
function loadDay() {
  if (dayLoading) return dayLoading;
  const lmDay = (small && defs.lightmapsSmallDay) ? defs.lightmapsSmallDay : defs.lightmapsDay;
  if (!lmDay || !defs.dayColors || !defs.dayColorsHead) return Promise.reject(new Error('no day bake'));
  dayLoading = Promise.all([
    ...zones.map((z) => fetch(asset(lmDay[z])).then((r) => r.blob()).then((b) => createImageBitmap(b, { imageOrientation: 'none' })).then((bm) => {
      const t = new THREE.Texture(bm), n = lightmaps[z];
      t.colorSpace = THREE.SRGBColorSpace; t.flipY = false; t.channel = 1; t.generateMipmaps = n.generateMipmaps;
      t.minFilter = n.minFilter; t.magFilter = n.magFilter; t.anisotropy = n.anisotropy; t.needsUpdate = true; return [z, t];
    })),
    // the corner colours travel as a lossless PNG, three bytes a vertex, mesh after mesh in the order the head lists
    fetch(asset(defs.dayColors)).then((r) => r.blob()).then((b) => createImageBitmap(b, { colorSpaceConversion: 'none', premultiplyAlpha: 'none' })).then((bm) => {
      const cv = document.createElement('canvas'); cv.width = bm.width; cv.height = bm.height;
      const cx = cv.getContext('2d', { willReadFrequently: true }); cx.drawImage(bm, 0, 0);
      return cx.getImageData(0, 0, bm.width, bm.height).data;
    }),
  ]).then((parts) => {
    const px = parts.pop(), maps = Object.fromEntries(parts);
    let v = 0; const cols = {};
    for (const [name, count] of defs.dayColorsHead) {
      const a = new Uint8Array(count * 3);
      for (let i = 0; i < count; i++, v++) { a[i * 3] = px[v * 4]; a[i * 3 + 1] = px[v * 4 + 1]; a[i * 3 + 2] = px[v * 4 + 2]; }
      cols[name] = a;
    }
    dayData = { maps, cols }; return dayData;
  });
  return dayLoading;
}
let daySky = null;   // the foyer's painted night windows, by day: a pale winter sky
function skyTexture() {
  const c = document.createElement('canvas'); c.width = 64; c.height = 256;
  const g = c.getContext('2d'), gr = g.createLinearGradient(0, 0, 0, 256);
  gr.addColorStop(0, '#9fb6d4'); gr.addColorStop(0.65, '#d5dde6'); gr.addColorStop(1, '#e9e6df');
  g.fillStyle = gr; g.fillRect(0, 0, 64, 256);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
}
function applyDay(on) {
  const t = on ? 1 : 0;
  gltf.scene.traverse((o) => {
    if (!o.isMesh) return;
    for (const m of [].concat(o.material)) {
      if (/_view$/.test(m.name) && m.map) {
        m.userData.nightView = m.userData.nightView || m.map;
        m.map = on ? (daySky = daySky || skyTexture()) : m.userData.nightView; m.needsUpdate = true;
      }
      if (m.lightMap && dayData) {
        m.userData.nightMap = m.userData.nightMap || m.lightMap;
        const z = Object.keys(lightmaps).find((k) => lightmaps[k] === m.userData.nightMap);
        m.lightMap = on && z ? dayData.maps[z] : m.userData.nightMap;
      }
      if (m.isShaderMaterial && m.uniforms?.uCore) {
        m.userData.core = m.userData.core || m.uniforms.uCore.value.clone(); m.userData.edge = m.userData.edge || m.uniforms.uEdge.value.clone();
        m.uniforms.uCore.value.copy(m.userData.core).multiplyScalar(on ? 0.45 : 1); m.uniforms.uEdge.value.copy(m.userData.edge).multiplyScalar(on ? 0.45 : 1);
      } else if (m.isMeshBasicMaterial && !m.lightMap && !m.vertexColors && GLOW_NAMES.has(m.name)) {
        m.userData.glow = m.userData.glow || m.color.clone(); m.color.copy(m.userData.glow).multiplyScalar(on ? 0.5 : 1);
      }
    }
    const as = gltf.parser.associations.get(o), g = o.geometry;
    const col = dayData && as && as.meshes !== undefined ? dayData.cols[`${as.meshes}:${as.primitives ?? 0}`] : null;
    if (g.attributes.color && col && col.length === g.attributes.color.count * 3) {
      g.userData.nightColor = g.userData.nightColor || g.attributes.color;
      if (on) {
        if (!g.userData.dayColor) g.userData.dayColor = new THREE.BufferAttribute(col, 3, true);
        g.setAttribute('color', g.userData.dayColor);
      } else g.setAttribute('color', g.userData.nightColor);
    }
  });
  city.setDay(t);
  pets?.setDay(on);
  haze.color.copy(on ? new THREE.Color().setRGB(0.62, 0.62, 0.6) : HAZE_NIGHT);
  document.body.dataset.theme = on ? 'day' : 'night';
  dayBtn.setAttribute('aria-pressed', String(on)); dayBtn.setAttribute('aria-label', on ? 'Night' : 'Daytime'); dayBtn.dataset.tip = on ? 'Night' : 'Daytime';
  dirty = true;
}
const veil = $('#veil');
function veiled(fn) {
  if (reduceMotion || !gltf) { fn(); return; }
  veil.style.setProperty('--veil', getComputedStyle(document.body).getPropertyValue('--bg'));
  veil.classList.add('on');
  setTimeout(() => { fn(); setTimeout(() => veil.classList.remove('on'), 160); }, 430);
}
function setDay(on) {
  day = on; try { localStorage.setItem('mh-day', on ? '1' : '0'); } catch (e) { /* no storage */ }
  if (!on) { veiled(() => applyDay(false)); return; }
  dayBtn.classList.add('wait');
  loadDay().then(() => { if (day) veiled(() => applyDay(true)); }).catch((e) => { console.warn('day', e); day = false; toast('Daytime is not ready yet'); }).finally(() => dayBtn.classList.remove('wait'));
}
dayBtn.addEventListener('click', () => setDay(!day));
try { if (localStorage.getItem('mh-day') === '1') setDay(true); } catch (e) { /* no storage */ }

// ------------------------------------------------------------------ start where the address says
const ALIAS = { publications: 'papers', 'all-publications': 'papers', record: 'honours', top: '', window: 'great', fullpage: 'read', music: 'stage', cv: 'about' };
function fromHash() {
  const h = decodeURIComponent(location.hash.slice(1));
  const id = h in ALIAS ? ALIAS[h] : h;
  if (id === 'read' || id === 'text' || id === 'page') { openRead(true); return; }
  if (!readEl.hidden) openRead(false);
  if (!id) { if (mode !== 'overview') goRoom('overview', { fromHash: true }); return; }
  if (ROOM[id]) goRoom(id, { fromHash: true });
  else if (PLACE[id]) openPlace(id, { fromHash: true });
  else if (papers.some((p) => p.id === id)) showPaper(id);
}
// a paper named in the news: open the crate and bring that record forward
function showPaper(id) {
  if (card.dataset.id !== 'papers' || card.hidden) openPlace('papers');
  setTimeout(() => {
    const li = cardBody.querySelector(`.rec[data-id="${CSS.escape(id)}"]`); if (!li) return;
    cardBody.querySelector('.chip[data-cat=all]')?.click();
    li.scrollIntoView({ block: 'center', behavior: reduceMotion ? 'auto' : 'smooth' });
    li.classList.remove('hl'); void li.offsetWidth; li.classList.add('hl');
  }, card.classList.contains('open') ? 60 : 520);
}
addEventListener('hashchange', fromHash);
window.__pose = (pos, look, fov = 50) => { closeCard(false); mode = 'room'; room = 'great'; markRoom(); VIEWS.__dbg = { pos: V3(pos), look: V3(look), fov }; focus = '____dbg'; flyTo(VIEWS.__dbg, { secs: 0.01 }); };
window.__look = (name) => { closeCard(false); mode = 'room'; room = 'great'; markRoom(); focus = '__' + name; flyTo(VIEWS[name], { secs: 0.01 }); };
markRoom();
{ const o = overviewPose(); camera.position.copy(o.pos); camera.lookAt(o.look); }
if (location.hash) fromHash();
