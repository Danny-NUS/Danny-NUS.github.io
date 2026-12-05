import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import * as P from './props.js';
import * as A from './audio.js';
import * as T from './textures.js';
import { buildFestive } from './festive.js';
import { buildSnowscape } from './snowscape.js';
import * as MUS from './music.js';
import { parseMidi, performance as perform, recording } from './midi.js';
import { Panels, KEYMAP } from './panels.js';
import { createMusic, remembersOff as musicOff, COMPOSER } from './bgm.js';
import { createRoomOrbit, ORBIT_SWEEP } from './orbit.js';

const ease = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const damp = (a, b, k, dt) => a + (b - a) * (1 - Math.exp(-k * dt));

// Camera views: where the camera sits and what it looks at, in world units.
const VIEWS = {
  home: { target: [3.3, 1.2, -0.3], pos: [14.3, 14.8, 27.3] },   // fairly square-on: the room is wide and shallow
  // phones look along the room's length instead, so it is not squeezed into a thin strip
  homeNarrow: { target: [3.3, 1.2, -0.3], pos: [25.3, 17.7, 13.7] },
  papers: { target: [-3.2, 1.25, -3.6], pos: [-0.2, 5.4, 2.6] },
  turntable: { target: [0.75, 1.55, -4.2], pos: [2.6, 4.6, 0.6] },
  piano: { target: [1.6, 1.45, -0.4], pos: [-3.3, 4.2, -0.1] },
  stage: { target: [-2.4, 2.2, 2.3], pos: [3.6, 4.2, 8.6] },
  news: { target: [4.7, 3.3, -4.8], pos: [3.4, 3.8, 1.6] },
  about: { target: [-5.2, 2.5, -1.2], pos: [0.6, 4.6, 2.0] },
  teaching: { target: [-5.05, 1.85, 1.65], pos: [0.3, 3.9, 5.2] },
  service: { target: [0, 1.1, 4.18], pos: [3.5, 4.6, 9.6] },
  // up at the window, looking out
  window: { target: [0.9, 3.3, -5.3], pos: [0.9, 3.4, -1.55], fov: 44 },
};

// Hotspots: a brass dot on each object that opens something. The name shows on hover or focus.
const LABELS = [
  { go: 'papers', title: 'Publications', sub: 'The record crate', at: [-3.3, 1.95, -3.2] },
  { go: 'piano', title: 'Piano', sub: 'Play it', at: [3.3, 2.75, -0.2] },
  { go: 'stage', title: 'On stage', sub: 'The microphone', at: [-2.4, 3.95, 2.3] },
  { go: 'news', title: 'News', sub: 'The corkboard', at: [4.7, 4.4, -4.8] },
  { go: 'about', title: 'About', sub: 'The desk', at: [-5.4, 3.05, -1.25] },
  { go: 'teaching', title: 'Teaching', sub: 'The chalkboard', at: [-5.05, 2.98, 1.65] },
  { go: 'service', title: 'Service', sub: 'The review table', at: [0, 1.55, 4.18] },
  { go: 'radio', title: 'Radio', sub: 'Play or pause the music', at: [4.25, 2.62, -4.5] },
  { go: 'window', title: 'Window', sub: 'Look outside', at: [2.62, 4.62, -5.0] },
];

export function startStudio({ host, hud, papers, reduceMotion, onMode, initialMode, festive = false }) {
  const coarse = matchMedia('(pointer: coarse)').matches;
  let music = null;   // the background music (bgm.js), made once the piano and records exist
  // a phone on its side: short and wide. The page's CSS lays the studio out for it with the same query.
  const sidewaysMQ = matchMedia('(max-height: 520px) and (orientation: landscape)');
  const sideways = () => sidewaysMQ.matches;
  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, stencil: true, powerPreference: 'high-performance' });
  renderer.setPixelRatio(Math.min(devicePixelRatio, coarse ? 1.5 : 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  host.append(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environmentIntensity = 0.32;

  const LENS = 30;                                   // overview and close-ups
  const FAR = 1500;                                  // deep enough for the hills outside the window
  const camera = new THREE.PerspectiveCamera(LENS, 1, 0.5, FAR);
  const controls = new OrbitControls(camera, renderer.domElement);
  controls.enableDamping = true;
  controls.dampingFactor = 0.08;
  controls.enablePan = false;
  controls.enableZoom = false;
  controls.rotateSpeed = 0.5;
  const roomOrbit = createRoomOrbit(controls, { reducedMotion: reduceMotion });
  controls.addEventListener('start', () => roomOrbit.interact(true, performance.now() / 1000));
  controls.addEventListener('end', () => roomOrbit.interact(false, performance.now() / 1000));
  if (coarse) {
    // two fingers turn the room; what one finger does depends on the view (syncTouch, below)
    controls.touches.ONE = null;
    controls.touches.TWO = THREE.TOUCH.DOLLY_ROTATE;
  }

  // ---------------------------------------------------------------- build the room
  const M = P.makeMaterials();
  const years = [...new Set(papers.map((p) => p.year))].sort();
  const score = A.scorePapers(papers);
  const room = P.buildRoom(M);
  // the music desk holds a real engraved folio: Gruber's Silent Night in the holidays, Joplin's Solace otherwise
  const deskScore = new URL(`score/${festive ? 'silent-night' : 'solace'}.webp`, import.meta.url).href;
  const piano = P.buildPiano(M, score.map((s) => ({ midi: Math.max(...s.pitches) })), { desk: deskScore, onLoad: () => wake(1) });
  const listening = P.buildListening(M);
  const crate = P.buildCrate(M, papers);
  const mic = P.buildMic(M);
  const desk = P.buildDesk(M);
  const cork = P.buildCorkboard(M, readNotes());
  const lamp = P.buildLamp(M);
  const plants = P.buildPlants(M);
  const pendants = P.buildPendants(M);
  const lounge = P.buildLounge(M);
  const bookcase = P.buildBookcase(M);
  const wallClock = P.buildClock(M);
  const pictureLight = P.buildPictureLight(M);
  const academic = P.buildAcademicCorners(M);
  const fireside = P.buildFireside(M);
  const season = festive ? buildFestive(M) : null;
  season?.dress(fireside);
  scene.add(season ? season.group : P.buildCornerPlant(M));
  // In the holidays the window looks out on a snowy village instead of the city.
  const outside = festive ? buildSnowscape({ window: room.window }) : null;
  if (outside) { scene.add(outside.group); room.window.night.visible = false; room.window.day.visible = false; }
  // an invisible pane over the opening, so the window can be clicked
  const windowPick = new THREE.Mesh(new THREE.PlaneGeometry(room.window.rect.x1 - room.window.rect.x0, room.window.rect.y1 - room.window.rect.y0), new THREE.MeshBasicMaterial({ visible: false }));
  windowPick.position.set((room.window.rect.x0 + room.window.rect.x1) / 2, (room.window.rect.y0 + room.window.rect.y1) / 2, -5.1);
  scene.add(windowPick);
  const loadImage = (src) => new Promise((resolve, reject) => { const i = new Image(); i.onload = () => resolve(i); i.onerror = reject; i.src = src; });
  const picks = papers.filter((p) => p.selected && p.image).slice(-3).reverse();
  const frames = P.buildFrames(M, picks, loadImage);
  scene.add(room.group, piano.group, listening.group, crate.group, mic.group, desk.group, cork.group, lamp.group, plants, frames.group,
    pendants.group, lounge.group, bookcase, wallClock.group, pictureLight, academic.teaching, academic.service, fireside.group);

  // ---------------------------------------------------------------- light
  const hemi = new THREE.HemisphereLight('#9cc3d8', '#4a3424', 0.85);
  const key = new THREE.DirectionalLight('#ffe2bf', 1.5);
  const midX = (P.ROOM.x0 + P.ROOM.x1) / 2 - 0.1;
  key.position.set(midX + 9, 16, 9); key.target.position.set(midX, 0, -1);
  key.castShadow = true;
  key.shadow.mapSize.set(coarse ? 1024 : 2048, coarse ? 1024 : 2048);
  Object.assign(key.shadow.camera, { left: -13.5, right: 13.5, top: 11, bottom: -11, near: 1, far: 50 });
  key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03; key.shadow.radius = 3;
  const fill = new THREE.DirectionalLight('#8fb7ff', 0.35); fill.position.set(-8, 7, 12);
  const windowGlow = new THREE.PointLight('#8fb0ff', 7, 9, 1.8); windowGlow.position.set(0.9, 3.4, -4.2);
  const spot = new THREE.SpotLight('#ffe7c2', 70, 13, 0.3, 0.55, 1.3);
  spot.position.set(-2.4, 7.2, 2.3); spot.target.position.set(-2.4, 0, 2.3);
  spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0006;
  scene.add(hemi, key, key.target, fill, windowGlow, spot, spot.target);
  // visible beam and pool of light under the microphone
  const beamMat = new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    uniforms: { opacity: { value: 0.07 }, color: { value: new THREE.Color('#ffe2b0') } },
    vertexShader: 'varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ vUv = uv; vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform float opacity; uniform vec3 color; varying vec2 vUv; varying vec3 vN; varying vec3 vV; void main(){ float edge = pow(abs(dot(vN, vV)), 1.6); float fade = smoothstep(1.0, 0.25, vUv.y) * smoothstep(0.0, 0.08, vUv.y); gl_FragColor = vec4(color, opacity * edge * fade * 1.8); }',
  });
  beamMat.opacity = 0.07;
  Object.defineProperty(beamMat, 'opacity', { get: () => beamMat.uniforms.opacity.value, set: (v) => { if (beamMat.uniforms) beamMat.uniforms.opacity.value = v; } });
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.16, 1.2, 5.6, 48, 1, true), beamMat);
  beam.position.set(-2.4, 2.85, 2.3); scene.add(beam);
  const poolTex = (() => { const c = T.makeCanvas(256, 256), g = c.getContext('2d'); const r = g.createRadialGradient(128, 128, 0, 128, 128, 128); r.addColorStop(0, 'rgba(255,226,176,.55)'); r.addColorStop(0.6, 'rgba(255,226,176,.18)'); r.addColorStop(1, 'rgba(255,226,176,0)'); g.fillStyle = r; g.fillRect(0, 0, 256, 256); return T.toTexture(c); })();
  const poolMat = new THREE.MeshBasicMaterial({ map: poolTex, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false });
  const pool = new THREE.Mesh(new THREE.PlaneGeometry(3, 3), poolMat); pool.rotation.x = -Math.PI / 2; pool.position.set(-2.4, 0.06, 2.3); scene.add(pool);

  // dust drifting through the spotlight
  const dustCount = 140;
  const dustPos = new Float32Array(dustCount * 3);
  const dustSeed = [];
  for (let i = 0; i < dustCount; i++) {
    const a = Math.random() * Math.PI * 2, r = Math.sqrt(Math.random());
    dustSeed.push({ a, r, y: Math.random() * 5.4, s: 0.05 + Math.random() * 0.12, w: Math.random() * 6 });
  }
  const dustGeo = new THREE.BufferGeometry(); dustGeo.setAttribute('position', new THREE.BufferAttribute(dustPos, 3));
  const dustMat = new THREE.PointsMaterial({ color: '#ffe9c2', size: 0.045, map: M.fx.glowMap, transparent: true, opacity: 0.7, depthWrite: false, blending: THREE.AdditiveBlending });
  const dust = new THREE.Points(dustGeo, dustMat); scene.add(dust);
  function updateDust(dt, t) {
    dustSeed.forEach((d, i) => {
      d.y += d.s * dt; if (d.y > 5.5) d.y = 0.1;
      const spread = 0.16 + (1 - d.y / 5.6) * 1.0;
      dustPos[i * 3] = -2.4 + Math.cos(d.a + Math.sin(t * 0.3 + d.w) * 0.4) * d.r * spread;
      dustPos[i * 3 + 1] = d.y;
      dustPos[i * 3 + 2] = 2.3 + Math.sin(d.a + Math.cos(t * 0.25 + d.w) * 0.4) * d.r * spread;
    });
    dustGeo.attributes.position.needsUpdate = true;
  }

  // little notes that float up from whatever is playing
  // three kinds: a quaver, two beamed quavers and a crotchet
  const noteTexs = [0, 1, 2].map((kind) => {
    const c = T.makeCanvas(128, 128), g = c.getContext('2d');
    g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.lineWidth = 7; g.lineCap = 'round';
    if (kind === 1) {
      [[30, 100], [86, 88]].forEach(([x, y]) => { g.beginPath(); g.ellipse(x, y, 17, 12, -0.45, 0, 7); g.fill(); });
      g.beginPath(); g.moveTo(45, 96); g.lineTo(45, 30); g.moveTo(101, 84); g.lineTo(101, 18); g.stroke();
      g.lineWidth = 11; g.beginPath(); g.moveTo(45, 32); g.lineTo(101, 20); g.stroke();
    } else {
      g.beginPath(); g.ellipse(44, 96, 20, 15, -0.45, 0, 7); g.fill();
      g.beginPath(); g.moveTo(62, 92); g.lineTo(62, 22); if (!kind) g.quadraticCurveTo(76, 40, 98, 46); g.stroke();
    }
    return T.toTexture(c);
  });
  const floaters = [];
  function emitNote(origin, color, scale = 0.32) {
    let n = floaters.find((f) => !f.alive);
    if (!n) {
      if (floaters.length > 70) return;
      const sprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: noteTexs[0], transparent: true, depthWrite: false }));
      scene.add(sprite);
      n = { sprite }; floaters.push(n);
    }
    n.alive = true; n.age = 0; n.life = 2.2 + Math.random() * 0.8;
    n.sprite.visible = true;
    n.sprite.material.map = noteTexs[Math.floor(Math.random() * 3)];
    n.sprite.scale.setScalar(scale);
    n.sprite.material.color.set(color);
    n.sprite.position.copy(origin).add(new THREE.Vector3((Math.random() - 0.5) * 0.5, 0, (Math.random() - 0.5) * 0.5));
    n.drift = new THREE.Vector3((Math.random() - 0.5) * 0.4, 0.85 + Math.random() * 0.4, (Math.random() - 0.5) * 0.4);
    n.phase = Math.random() * 6;
  }
  function updateNotes(dt) {
    floaters.forEach((n) => {
      if (!n.alive) return;
      n.age += dt;
      const k = n.age / n.life;
      if (k >= 1) { n.alive = false; n.sprite.visible = false; return; }
      n.sprite.position.addScaledVector(n.drift, dt);
      n.sprite.position.x += Math.sin(n.age * 3 + n.phase) * 0.004;
      n.sprite.material.opacity = Math.min(1, k * 6) * (1 - k);
      n.sprite.material.rotation = Math.sin(n.age * 2 + n.phase) * 0.25;
    });
  }
  const pianoTop = new THREE.Vector3(2.4, 2.5, 0.7);
  let noteClock = 0;

  const MODES = {
    night: { hemi: 0.72, hemiSky: '#a9c4d2', hemiGround: '#4a3424', key: 1.35, keyColor: '#ffdfb8', fill: 0.3, windowGlow: 7, windowColor: '#8fb0ff', lamp: 22, bulb: 3, spot: 70, beam: 0.09, pool: 1, dust: 0.7, glow: 1, pendant: 13, side: 7, fire: 13, day: 0, exposure: 1.08, env: 0.3 },
    light: { hemi: 1.7, hemiSky: '#e6f2ff', hemiGround: '#8c6d4c', key: 2.6, keyColor: '#fff4e2', fill: 0.6, windowGlow: 14, windowColor: '#f3f6ff', lamp: 0, bulb: 0.15, spot: 0, beam: 0, pool: 0, dust: 0, glow: 0, pendant: 0, side: 0, fire: 4, day: 1, exposure: 1.0, env: 0.55 },
  };
  let mode = initialMode === 'light' ? 'light' : 'night';
  const live = { ...MODES[mode] };
  const colorTmp = new THREE.Color();
  function applyLight(dt) {
    const goal = MODES[mode];
    for (const k of Object.keys(goal)) if (typeof goal[k] === 'number') live[k] = dt === null ? goal[k] : damp(live[k], goal[k], 5, dt);
    hemi.intensity = live.hemi; key.intensity = live.key; fill.intensity = live.fill;
    windowGlow.intensity = live.windowGlow; lamp.light.intensity = live.lamp; lamp.bulbMat.emissiveIntensity = live.bulb;
    spot.intensity = live.spot; beamMat.opacity = live.beam; poolMat.opacity = live.pool; if (typeof dustMat !== 'undefined') dustMat.opacity = live.dust;
    pendants.light.intensity = live.pendant; lounge.light.intensity = live.side;
    M.fx.lamps.forEach((l) => { l.mat.emissiveIntensity = l.off + (l.on - l.off) * live.glow; });
    M.fx.glows.forEach((h) => { h.mat.opacity = h.strength * live.glow; });
    room.window.day.material.opacity = live.day;
    renderer.toneMappingExposure = live.exposure; scene.environmentIntensity = live.env;
    const k2 = dt === null ? 1 : 1 - Math.exp(-5 * dt);
    hemi.color.lerp(colorTmp.set(goal.hemiSky), k2); hemi.groundColor.lerp(colorTmp.set(goal.hemiGround), k2);
    key.color.lerp(colorTmp.set(goal.keyColor), k2); windowGlow.color.lerp(colorTmp.set(goal.windowColor), k2);
  }
  applyLight(null);
  function setMode(next, fromPage = false) {
    mode = next === 'light' ? 'light' : 'night';
    if (!fromPage) onMode(mode);
    renderer.shadowMap.needsUpdate = true;
    wake(2);
  }

  // ---------------------------------------------------------------- picking
  const pickables = [];
  const glowMats = new Map();
  function tag(group, kind, extra = {}) {
    const mats = [];
    group.traverse((o) => {
      if (!o.isMesh) return;
      o.userData.kind = o.userData.kind || kind;
      Object.assign(o.userData, extra, o.userData);
      pickables.push(o);
      // each interactive object gets its own material copies, so it can glow on its own
      const swap = (m) => {
        if (!m || !('emissive' in m) || m.emissiveIntensity > 1 || m.userData.keep) return m;
        const c = m.clone(); mats.push(c); return c;
      };
      o.material = Array.isArray(o.material) ? o.material.map(swap) : swap(o.material);
    });
    glowMats.set(kind, mats);
  }
  tag(crate.group, 'papers');
  tag(listening.tt, 'turntable');
  tag(piano.group, 'piano');
  tag(mic.group, 'stage');
  tag(cork.group, 'news');
  tag(desk.group, 'about');
  tag(academic.teaching, 'teaching');
  tag(academic.service, 'service');
  tag(frames.group, 'frame');
  lamp.hit.forEach((m) => { m.userData.kind = 'lamp'; pickables.push(m); });
  windowPick.userData.kind = 'window'; pickables.push(windowPick);
  // the record sleeves swapped materials above, so point the records at the new ones
  crate.records.forEach((r) => { r.front = r.sleeve.material[4]; });
  piano.keys.forEach((k) => { k.mat = k.mesh.material; });

  const raycaster = new THREE.Raycaster();
  const pointer = new THREE.Vector2();
  let hover = null;
  let hoverRecord = -1;
  function pick(e) {
    const r = renderer.domElement.getBoundingClientRect();
    pointer.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    raycaster.setFromCamera(pointer, camera);
    const hit = raycaster.intersectObjects(pickables, false)[0];
    return hit ? hit.object : null;
  }
  const glowColor = new THREE.Color('#ffcf8a');
  function setGlow(kind, amount) {
    (glowMats.get(kind) || []).forEach((m) => { m.emissive.copy(glowColor); m.emissiveIntensity = amount; });
  }

  // ---------------------------------------------------------------- records
  const order = crate.records.map((r) => r.paper);
  const state = { filter: 'all', current: -1, pulled: false, playingId: null };
  const matches = (p) => state.filter === 'all' || p.cats.includes(state.filter);
  function layoutRecords() {
    crate.records.forEach((rec, i) => {
      const visible = matches(rec.paper);
      if (!visible) { rec.targetTilt = -0.1; rec.targetY = -0.95; return; }
      if (state.current < 0) { rec.targetTilt = -0.12; rec.targetY = 0; }
      else if (i < state.current) { rec.targetTilt = 0.78; rec.targetY = 0; }
      else if (i === state.current) { rec.targetTilt = -0.06; rec.targetY = state.pulled ? 0.95 : 0.3; }
      else { rec.targetTilt = -0.16 - Math.min(0.1, (i - state.current) * 0.01); rec.targetY = 0; }
    });
    wake(1.5);
  }
  function visibleIndices() { return order.map((p, i) => (matches(p) ? i : -1)).filter((i) => i >= 0); }
  function step(dir) {
    const vis = visibleIndices();
    if (!vis.length) return;
    let pos = vis.indexOf(state.current);
    pos = pos < 0 ? (dir > 0 ? 0 : vis.length - 1) : (pos + dir + vis.length) % vis.length;
    pickRecord(vis[pos]);
  }
  function pickRecord(i) {
    if (view === 'papers' && tween?.limits !== 'papers' && camera.position.distanceTo(viewPos('papers').pos) > 0.5) moveCamera('papers');
    state.current = i; state.pulled = true;
    layoutRecords();
    panels.renderPapers();
    // keep the picked record in sight inside the list, without scrolling the whole panel
    const list = panels.body.querySelector('.record-list');
    const btn = list?.querySelector(`[data-index="${i}"]`);
    if (btn && list.scrollHeight > list.clientHeight + 2) {
      const top = btn.offsetTop - list.offsetTop, bottom = top + btn.offsetHeight;
      if (top < list.scrollTop) list.scrollTop = top - 8;
      else if (bottom > list.scrollTop + list.clientHeight) list.scrollTop = bottom - list.clientHeight + 8;
    }
    A.note(score.find((s) => s.paper.id === order[i].id).pitches[0], 0, { velocity: 0.35, length: 1 });
  }
  function setFilter(f) {
    state.filter = f;
    if (state.current >= 0 && !matches(order[state.current])) state.current = -1;
    layoutRecords();
    panels.renderPapers();
  }

  // ---------------------------------------------------------------- turntable
  const labelCache = new Map();
  const fly = new THREE.Mesh(listening.vinyl.geometry, listening.vinyl.material);
  fly.visible = false; fly.castShadow = true; scene.add(fly);
  const deck = { spin: 0, speed: 0, arm: 0.05, armTarget: 0.05, flight: null, playBus: null, timer: null };
  if (bookcase.userData.radio) tag(bookcase.userData.radio, 'radio');
  function playRecord() {
    if (state.current < 0) return;
    const paper = order[state.current];
    if (state.playingId === paper.id) { stopRecord(); return; }
    A.audio();
    stopRecord(true);
    stopTune();
    music?.quiet('record', true);
    state.playingId = paper.id;
    deck.title = paper.short || paper.title;
    panels.renderPapers();
    const start = crate.records[state.current].sleeve.getWorldPosition(new THREE.Vector3());
    deck.flight = { t: 0, start: performance.now(), from: start, to: listening.platterWorld(), paper };
    fly.visible = true;
    if (view === 'papers') setTimeout(() => {
      if (state.playingId === paper.id && view === 'papers') moveCamera('turntable');
    }, reduceMotion ? 0 : 350);
    caption(paper, 'On the turntable');
    wake(12);
  }
  function landRecord(paper) {
    if (!labelCache.has(paper.id)) labelCache.set(paper.id, T.labelTexture(paper));
    listening.label.material.map = labelCache.get(paper.id); listening.label.material.needsUpdate = true;
    listening.vinyl.visible = true; listening.label.visible = true;
    fly.visible = false;
    deck.armTarget = -0.5;
    listening.led.material.color.set('#7dffb0');
    clearTimeout(deck.timer);
    const token = deck.token = (deck.token || 0) + 1;
    deck.timer = setTimeout(async () => {
      // Each record has its own piece (a Joplin rag, or in the holidays now and then a carol) in
      // its own sound, or failing that a short phrase drawn from the paper itself. The grand and
      // the score may still be loading the first time; wait a moment for them.
      const pick = MUS.recordPick(order.findIndex((p) => p.id === paper.id), festive);
      deck.title = pick ? pick.piece.title : (paper.short || paper.title);
      let take = null;
      if (pick) {
        try { [, take] = await Promise.all([A.ready(2.5), pick.piece.file.endsWith('.mp3') ? null : takeOf(pick.name)]); } catch (e) { take = null; }
      }
      if (token !== deck.token) return;
      const playBus = deck.playBus = A.bus({ vinyl: true });
      const t0 = A.now() + 0.1;
      let seconds = 7.6;
      if (pick && pick.piece.file.endsWith('.mp3')) {
        seconds = await A.playFile(new URL(`music/${pick.piece.file}`, import.meta.url), t0, playBus).catch(() => 7.6);
        if (token !== deck.token) { playBus.source?.stop(); return; }
        caption(paper, MUS.credit(pick.piece));
      } else if (take) {
        A.playEvents(take.events, t0, deck.playBus, { voice: pick.voice });
        seconds = take.duration;
        caption(paper, `${MUS.credit(pick.piece)}, ${MUS.VOICES[pick.voice]}`);
      } else {
        A.recordPhrase(paper, years).forEach((ev) => A.note(ev.midi, t0 + ev.t, { velocity: ev.velocity, length: ev.length, out: deck.playBus }));
      }
      deck.timer = setTimeout(() => stopRecord(), seconds * 1000 + 400);
    }, reduceMotion ? 0 : 700);
  }
  function stopRecord(silent = false) {
    clearTimeout(deck.timer);
    deck.token = (deck.token || 0) + 1;
    deck.flight = null;
    fly.visible = false;
    if (deck.playBus) { deck.playBus.stop(); deck.playBus = null; }
    deck.armTarget = 0.05;
    listening.led.material.color.set('#ff6b4a');
    const was = state.playingId;
    state.playingId = null;
    if (!silent && was) { panels.renderPapers(); caption(null); }
    if (was) music?.quiet('record', false);
    wake(3);
  }

  // ---------------------------------------------------------------- piano
  const keyState = new Map();
  function press(midi, hold = 0.22, color = null) {
    const k = piano.keys.get(midi);
    if (!k) return;
    keyState.set(midi, performance.now() + hold * 1000);
    if (color) { k.mat.emissive.set(color); k.mat.emissiveIntensity = k.black ? 1.1 : 0.85; }
    wake(hold + 0.6);
  }
  let keysQuiet = 0;
  function playKey(midi) {
    if (midi < P.KEY_LOW || midi > P.KEY_HIGH) return;
    music?.quiet('keys', true);
    clearTimeout(keysQuiet); keysQuiet = setTimeout(() => music?.quiet('keys', false), 5000);
    A.note(midi, 0, { velocity: 0.75 });
    press(midi, 0.25, '#ffcf8a');
    emitNote(pianoTop, '#ffcf8a');
  }
  let octave = 0;
  const tune = { playing: false, timers: [], bus: null };
  function stopTune() {
    tune.token = (tune.token || 0) + 1;
    tune.timers.forEach(clearTimeout); tune.timers = [];
    if (tune.bus) { tune.bus.stop(); tune.bus = null; }
    if (tune.playing) { tune.playing = false; panels.syncTune(false); hud.tune.forEach((b) => { b.setAttribute('aria-pressed', 'false'); b.querySelector('span').textContent = tuneLabel; }); caption(null); }
    music?.quiet('piano', false);
  }
  const tuneLabel = 'Play my papers';

  // Pieces come as MIDI files in assets/music (see music.js), read once and kept.
  const scores = new Map();
  function loadScore(name) {
    if (!scores.has(name)) {
      const url = new URL(`music/${MUS.PIECES[name].file}`, import.meta.url);
      // a .txt holding the MIDI file in base64 works too, for hosts that will not serve .mid
      const bytes = (r) => (url.pathname.endsWith('.txt') ? r.text().then((b) => Uint8Array.from(atob(b.trim()), (c) => c.charCodeAt(0)).buffer) : r.arrayBuffer());
      scores.set(name, fetch(url).then((r) => { if (!r.ok) throw new Error(`${r.status} ${url}`); return bytes(r); }).then(parseMidi));
      scores.get(name).catch(() => scores.delete(name));
    }
    return scores.get(name);
  }
  async function takeOf(name) {
    const piece = MUS.PIECES[name];
    if (piece.recorded) return recording(await loadScore(name));
    const take = perform(await loadScore(name), { bpm: piece.bpm, seed: [...name].reduce((h, c) => h * 31 + c.charCodeAt(0), 7) });
    if ((piece.verses || 1) > 1) {
      const gap = take.duration - 0.2;
      const second = take.events.map((e) => ({ ...e, t: e.t + gap, velocity: e.velocity * (e.part === 'melody' ? 1.02 : 0.95) }));
      return { events: [...take.events.map((e) => (e.length > gap - e.t ? { ...e, length: Math.max(0.1, gap - e.t - 0.05) } : e)), ...second], duration: take.duration + gap };
    }
    return take;
  }

  // The piano plays real pieces from the list in its panel, with the keys going down as it plays.
  async function playPiece(index) {
    const name = MUS.pianoSet(festive)[index] || MUS.pianoSet(festive)[0];
    const piece = MUS.PIECES[name];
    tune.piece = index;
    const token = tune.token = (tune.token || 0) + 1;
    caption(null, MUS.credit(piece));
    let take;
    try { [, take] = await Promise.all([A.ready(3), takeOf(name)]); } catch (e) { caption(null, 'That piece could not be loaded.'); stopTune(); return; }
    if (token !== tune.token || !tune.playing) return;
    tune.bus = A.bus({ level: piece.level || 1 });
    const t0 = A.now() + 0.15;
    A.playEvents(take.events, t0, tune.bus, {
      onNote: (ev, when) => {
        tune.timers.push(setTimeout(() => {
          const melody = ev.part === 'melody';
          press(ev.midi, Math.min(ev.length, 0.5) * 0.85, melody ? '#ffcf8a' : '#c98f4a');
          if (melody && Math.random() < 0.35) emitNote(pianoTop, ['#ffcf8a', '#e4574c', '#7fd6a0'][Math.floor(Math.random() * 3)]);
          wake(1);
        }, Math.max(0, (when - A.now()) * 1000)));
        if (tune.timers.length > 400) tune.timers.splice(0, 200);
      },
    });
    const end = t0 + take.duration;
    tune.timers.push(setTimeout(() => { tune.bus = null; stopTune(); }, (end + 0.5 - A.now()) * 1000));
  }
  // ---------------------------------------------------------------- the music, and its pill
  // Background music (bgm.js) plays softly in turn, from the visitor's first click, tap or key
  // press anywhere on the page, fading in. A small glass pill by the day/night button shows what
  // is playing and does the one obvious thing: play or pause the background music (with a thin
  // line for how far the piece has got), or stop the piano or a record while one of those plays.
  // The wooden radio on the bookcase is its switch in the room, with notes rising from it.
  music = createMusic({ getContext: () => A.audio(), onChange: () => wake(1) });
  const pill = document.createElement('button');
  pill.type = 'button'; pill.className = 'now-playing'; pill.hidden = true;
  pill.innerHTML = '<span class="np-eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="np-title"></span>'
    + '<span class="np-btn" aria-hidden="true"><svg class="np-i-play" viewBox="0 0 16 16"><path d="M5.5 3.8v8.4l7-4.2z"/></svg><svg class="np-i-pause" viewBox="0 0 16 16"><rect x="4.2" y="4" width="2.6" height="8" rx="0.8"/><rect x="9.2" y="4" width="2.6" height="8" rx="0.8"/></svg><svg class="np-i-stop" viewBox="0 0 16 16"><rect x="4.5" y="4.5" width="7" height="7" rx="1.4"/></svg></span>'
    + '<span class="np-progress" aria-hidden="true"><i></i></span>';
  hud.root.querySelector('.studio-tools')?.prepend(pill);
  const npTitle = pill.querySelector('.np-title'), npBar = pill.querySelector('.np-progress i');
  let musicArmed = !musicOff();
  function nowPlaying() {
    if (tune.playing) {
      if (tune.piece === 'papers') return { src: 'piano', act: 'stop', title: 'My papers, as a tune' };
      const name = MUS.pianoSet(festive)[tune.piece] || MUS.pianoSet(festive)[0];
      return { src: 'piano', act: 'stop', title: MUS.PIECES[name]?.title || 'The piano' };
    }
    if (state.playingId) return { src: 'record', act: 'stop', title: deck.title || 'A record' };
    const st = music.state;
    if (st === 'playing' || st === 'starting') return { src: 'music', act: 'pause', title: music.track.title };
    if (st === 'paused' || st === 'quiet') return { src: 'music', act: 'play', title: music.track.title, paused: true };
    return { src: 'music', act: 'play', title: 'Play music' };
  }
  let npKey = '', npShown = -1, credited = '';
  function syncPill() {
    const np = nowPlaying();
    const key = `${np.src}|${np.act}|${np.title}|${musicArmed}`;
    if (key !== npKey) {
      npKey = key;
      pill.hidden = false;
      pill.dataset.src = np.src; pill.dataset.act = np.act;
      pill.toggleAttribute('data-armed', np.src === 'music' && np.act === 'play' && musicArmed && !np.paused);
      pill.classList.toggle('is-on', np.act !== 'play');
      pill.toggleAttribute('data-track', np.src === 'music' && np.title !== 'Play music');
      hud.root.classList.toggle('is-playing', np.act !== 'play');
      npTitle.textContent = np.title;
      const by = np.src === 'music' && np.title !== 'Play music' ? ` by ${COMPOSER} (ende.app)` : '';
      const label = np.act === 'stop' ? `Stop the music: ${np.title}`
        : np.act === 'pause' ? `Pause the music: ${np.title}${by}`
        : np.paused ? `Play the music: ${np.title}${by}` : (musicArmed ? 'Play music (it also starts at your first click)' : 'Play music');
      pill.setAttribute('aria-label', label); pill.title = label;
      // a few seconds of credit when a background piece begins, if nothing else is captioned
      if (np.src === 'music' && np.act === 'pause' && credited !== np.title) {
        credited = np.title;
        if (!hud.caption.classList.contains('is-on')) {
          const text = `${np.title}, by ${COMPOSER} (ende.app)`;
          caption(null, text);
          setTimeout(() => { if (hud.caption.textContent === text) caption(null); }, 6000);
        }
      }
    }
    // how far the piece has got: a thin line along the pill's foot
    const p = np.src === 'music' && np.title !== 'Play music' ? music.progress : 0;
    if (Math.abs(p - npShown) > 0.002) { npShown = p; npBar.style.transform = `scaleX(${p.toFixed(4)})`; }
  }
  function toggleMusic() {
    musicArmed = false;
    if (music.state === 'playing' || music.state === 'starting') { music.pause(); return; }
    if (tune.playing) stopTune();
    if (state.playingId) stopRecord();
    music.play({ fadeSecs: 2.5, byVisitor: true });
  }
  pill.addEventListener('click', () => {
    if (pill.dataset.act === 'stop') { if (tune.playing) stopTune(); if (state.playingId) stopRecord(); }
    else toggleMusic();
    syncPill();
    wake(1);
  });
  // The first click, tap or key press anywhere on the page starts the music, unless this visitor
  // paused it on an earlier visit. A touch counts once the finger lifts (a swipe that scrolls does
  // not count, so the next tap does); Tab and Escape, and a click on a link, are left alone.
  const firstGesture = (e) => {
    if (!musicArmed) return;
    if (e.type === 'pointerdown' && e.pointerType !== 'mouse') return;
    if (e.type === 'pointerup' && e.pointerType === 'mouse') return;
    if (e.type === 'keydown' && (e.metaKey || e.ctrlKey || e.altKey || ['Tab', 'Escape', 'Shift', 'Control', 'Alt', 'Meta', 'CapsLock'].includes(e.key))) return;
    if (e.target?.closest?.('a, .now-playing, [data-go="radio"]')) return;
    if (e.target === renderer.domElement && e.type !== 'keydown' && pick(e)?.userData.kind === 'radio') return;
    if (tune.playing || state.playingId) { musicArmed = false; return; }
    musicArmed = false;
    music.play({ fadeSecs: 4 }).then((ok) => { if (!ok && music.state === 'idle' && !musicOff()) musicArmed = true; });
  };
  ['pointerdown', 'pointerup', 'keydown'].forEach((t) => window.addEventListener(t, firstGesture, { capture: true }));
  const radioTop = new THREE.Vector3(4.25, 2.45, -4.4);
  let radioClock = 0;

  // index: a piece in the panel's list, or 'papers' for the tune made of the papers
  function playTune(index = 0) {
    const same = tune.playing && tune.piece === index;
    if (tune.playing) stopTune();
    if (same) return;
    if (!A.audio()) return;
    music?.quiet('piano', true);
    stopRecord(true);
    if (view === 'home') go('piano');
    if (index !== 'papers') {
      tune.playing = true; panels.syncTune(true, index);
      hud.tune.forEach((b) => { b.setAttribute('aria-pressed', 'true'); b.querySelector('span').textContent = 'Stop'; });
      playPiece(index);
      return;
    }
    tune.playing = true; tune.piece = 'papers'; panels.syncTune(true, 'papers');
    hud.tune.forEach((b) => { b.setAttribute('aria-pressed', 'true'); b.querySelector('span').textContent = 'Stop'; });
    tune.bus = A.bus();
    const beat = 0.36, t0 = A.now() + 0.12;
    score.forEach((s) => {
      const when = t0 + s.beat * beat;
      s.pitches.forEach((m) => A.note(m, when, { velocity: 0.72, length: 1.5, out: tune.bus }));
      if (s.bass !== null) A.note(s.bass, when, { velocity: 0.5, length: 2.4, out: tune.bus });
      tune.timers.push(setTimeout(() => {
        const color = T.CAT[s.paper.cats[0]].color;
        s.pitches.forEach((m) => press(m, beat * 0.8, color));
        emitNote(pianoTop, color);
        if (s.bass !== null) press(s.bass, beat * 2, color);
        caption(s.paper, `${s.beat + 1} of ${score.length}`);
        const i = order.findIndex((p) => p.id === s.paper.id);
        if (i >= 0) { crate.records[i].bob = 1; }
        wake(1);
      }, (when - A.now()) * 1000));
    });
    const end = t0 + score.length * beat + 0.1;
    A.RESOLVE.forEach((m) => A.note(m, end, { velocity: 0.6, length: 3.2, out: tune.bus }));
    tune.timers.push(setTimeout(() => {
      A.RESOLVE.forEach((m) => press(m, 1.2, '#ffcf8a'));
      caption(null, `That was all ${score.length} papers.`);
    }, (end - A.now()) * 1000));
    tune.timers.push(setTimeout(() => { tune.bus = null; stopTune(); }, (end - A.now() + 3.2) * 1000));
  }

  // ---------------------------------------------------------------- monitor
  const screen = desk.screenCanvas.getContext('2d');
  const SW = desk.screenCanvas.width, SH = desk.screenCanvas.height, plot = { x: 18, y: 44, w: SW - 36, h: SH - 62 };
  const ramp = ['#0b1517', '#12343a', '#1f5f63', '#3f9a8c', '#8fd0a5', '#f1dc8a', '#fff4cf'];
  const rampRGB = ramp.map((c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)));
  const colorAt = (v) => { const x = Math.max(0, Math.min(0.999, v)) * (rampRGB.length - 1); const i = Math.floor(x), f = x - i; const a = rampRGB[i], b = rampRGB[i + 1]; return `rgb(${a.map((c, j) => Math.round(c + (b[j] - c) * f)).join(',')})`; };
  function drawScreenChrome() {
    screen.fillStyle = '#0a1214'; screen.fillRect(0, 0, SW, SH);
    screen.fillStyle = '#16262a'; screen.fillRect(0, 0, SW, 30);
    ['#ff6b5a', '#f5c14d', '#59c879'].forEach((c, i) => { screen.fillStyle = c; screen.beginPath(); screen.arc(18 + i * 18, 15, 5, 0, 7); screen.fill(); });
    screen.fillStyle = '#9fb7b2'; screen.font = `500 14px ${T.SANS}`; screen.fillText('Live spectrogram', 84, 20);
    screen.fillStyle = colorAt(0); screen.fillRect(plot.x, plot.y, plot.w, plot.h);
  }
  drawScreenChrome();
  const freqData = new Uint8Array(512);
  const timeData = new Uint8Array(1024);
  let synthT = 0, lastScreen = 0, level = 0;
  const colW = 3;
  function updateScreen(t, dt) {
    if (t - lastScreen < 1 / 30) return;
    lastScreen = t;
    drawColumn(Math.max(dt, 1 / 30));
    desk.screenTex.needsUpdate = true;
  }
  function drawColumn(dt) {
    screen.drawImage(desk.screenCanvas, plot.x + colW, plot.y, plot.w - colW, plot.h, plot.x, plot.y, plot.w - colW, plot.h);
    const an = A.getAnalyser();
    let live = false;
    if (an) {
      an.getByteFrequencyData(freqData);
      an.getByteTimeDomainData(timeData);
      let sum = 0; for (let i = 0; i < timeData.length; i++) { const v = (timeData[i] - 128) / 128; sum += v * v; }
      level = Math.sqrt(sum / timeData.length);
      live = level > 0.004;
    }
    synthT += dt * 2;
    const syll = Math.max(0, Math.sin(synthT * 2.1) * Math.sin(synthT * 0.73 + 1));
    for (let y = 0; y < plot.h; y += 2) {
      const f = 1 - y / plot.h;
      let v;
      if (live) {
        const bin = Math.floor(Math.pow(f, 2.2) * 200);
        v = freqData[bin] / 255;
      } else {
        const fz = f * 8000;
        const formants = [520 + Math.sin(synthT) * 180, 1500 + Math.sin(synthT * 0.7) * 400, 2600];
        v = formants.reduce((acc, F, j) => acc + Math.exp(-((fz - F) ** 2) / (2 * (120 + j * 60) ** 2)) * (0.8 - j * 0.18), 0);
        v *= 0.35 + 0.65 * (0.5 + 0.5 * Math.cos((fz / (140 + syll * 60)) * Math.PI * 2));
        v = v * (0.15 + syll * 1.05) + 0.07 * Math.random();
      }
      screen.fillStyle = colorAt(v);
      screen.fillRect(plot.x + plot.w - colW, plot.y + y, colW, 2);
    }
  }
  for (let i = 0; i < plot.w / colW; i++) drawColumn(1 / 30);
  desk.screenTex.needsUpdate = true;

  // ---------------------------------------------------------------- captions, labels, panels
  function caption(paper, note = '') {
    const el = hud.caption;
    if (!paper && !note) { el.classList.remove('is-on'); return; }
    el.innerHTML = paper
      ? `<span class="cap-dot" style="--c:${T.CAT[paper.cats[0]].color}"></span><b>${escapeHtml(paper.short || paper.title)}</b><span>${escapeHtml(paper.venue)} ${paper.year}</span>${note ? `<em>${escapeHtml(note)}</em>` : ''}`
      : `<b>${escapeHtml(note)}</b>`;
    el.classList.add('is-on');
  }

  const labelEls = LABELS.map((l) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'studio-label'; b.dataset.go = l.go;
    b.innerHTML = `<i class="label-dot" aria-hidden="true"></i><span class="label-tip"><b>${l.title}</b><span>${l.sub}</span></span>`;
    b.addEventListener('click', () => go(l.go));
    b.addEventListener('pointerenter', () => { hover = l.go; });
    b.addEventListener('pointerleave', () => { hover = null; });
    hud.labels.append(b);
    return { el: b, at: new THREE.Vector3(...l.at), go: l.go };
  });

  const panels = new Panels(hud.panel, {
    records: () => ({ papers: order, order, state }),
    matches,
    onFilter: setFilter,
    onStep: step,
    onPick: pickRecord,
    onPlay: playRecord,
    onTune: (i) => playTune(i),
    pianoSet: () => MUS.pianoSet(festive).map((name) => MUS.PIECES[name]),
    playingPiece: () => (tune.playing ? tune.piece : -1),
    tunePlaying: () => tune.playing,
    festive: () => festive,
    onClose: () => go('home'),
    hasPaper: (id) => order.some((p) => p.id === id),
    onOpenPaper: (id) => openPaper(id),
    onCopy: (b) => hud.copy(b),
  });

  function openPaper(id) {
    const i = order.findIndex((p) => p.id === id);
    if (i < 0) return;
    if (!matches(order[i])) state.filter = 'all';
    go('papers', { keepPanel: false });
    pickRecord(i);
  }

  // ---------------------------------------------------------------- camera moves
  let view = 'home';
  let tween = null;
  let windowNote = false;
  const offset = { x: 0, y: 0, tx: 0, ty: 0 };
  const homeFrame = { distance: 1.05, offsetX: 0, offsetY: 0 };
  const homeName = () => (size.w < 900 && !sideways() ? 'homeNarrow' : 'home');
  // Every vertex of the walls and floor, seen from one home view: x right, y down, and depth
  // toward the camera, all relative to the view's target. Worked out once per view.
  const profiles = {};
  room.group.updateWorldMatrix(true, true);
  function profileFor(name) {
    if (profiles[name]) return profiles[name];
    const target = new THREE.Vector3(...VIEWS[name].target);
    const dir = new THREE.Vector3(...VIEWS[name].pos).sub(target);
    const dist = dir.length(); dir.normalize();
    // Fit the full automatic sweep so the walls stay inside a narrow phone screen as it turns.
    const angles = [-1, -0.5, 0, 0.5, 1].map((step) => {
      const facing = dir.clone().applyAxisAngle(camera.up, step * ORBIT_SWEEP);
      const right = new THREE.Vector3().crossVectors(camera.up, facing).normalize();
      return { facing, right, up: new THREE.Vector3().crossVectors(facing, right) };
    });
    const pts = []; let nearest = 0;
    room.group.traverse((object) => {
      const positions = object.isMesh && object.geometry?.getAttribute('position');
      if (!positions) return;
      const point = new THREE.Vector3();
      for (let i = 0; i < positions.count; i++) {
        point.fromBufferAttribute(positions, i).applyMatrix4(object.matrixWorld).sub(target);
        for (const { facing, right, up } of angles) {
          const depth = point.dot(facing);
          pts.push([point.dot(right), -point.dot(up), depth]);
          nearest = Math.max(nearest, depth);
        }
      }
    });
    return (profiles[name] = { dist, pts, nearest });
  }
  const homeDistance = profileFor('home').dist;
  const nearestRoomDepth = profileFor('home').nearest;
  function roomOnScreen(distance, name = 'home') {
    const focal = size.h / (2 * Math.tan(THREE.MathUtils.degToRad(LENS / 2)));
    let left = Infinity, right = -Infinity, top = Infinity, bottom = -Infinity;
    for (const [x, y, depth] of profileFor(name).pts) {
      const scale = focal / (distance - depth);
      left = Math.min(left, x * scale); right = Math.max(right, x * scale);
      top = Math.min(top, y * scale); bottom = Math.max(bottom, y * scale);
    }
    return { left, right, top, bottom, width: right - left, height: bottom - top };
  }
  function frameHomeRoom() {
    if (size.w >= 900 || sideways()) {
      const hostRect = host.getBoundingClientRect();
      const entrance = hud.root.querySelector('.studio-enter')?.getBoundingClientRect();
      const top = 24;
      const bottom = Math.max(top + 180, Math.min(size.h - 24, (entrance?.top ?? hostRect.bottom - 76) - hostRect.top - 14));
      const width = Math.max(240, size.w - 48), height = bottom - top;
      // Fit the actual walls and floor, not the empty upper-front corners of their bounding box.
      const aspect = Math.max(0.45, size.w / size.h);
      const originalScale = Math.pow(Math.max(1, 1.2 / aspect), 0.8) * 1.05;
      const wanted = homeDistance * originalScale / 1.18;
      let near = nearestRoomDepth + 1, far = homeDistance * 8;
      for (let i = 0; i < 22; i++) {
        const distance = (near + far) / 2;
        const bounds = roomOnScreen(distance);
        if (bounds.width > width || bounds.height > height) near = distance;
        else far = distance;
      }
      const distance = Math.max(wanted, far * 1.01), bounds = roomOnScreen(distance);
      homeFrame.distance = distance / homeDistance;
      homeFrame.offsetX = (bounds.left + bounds.right) / 2;
      homeFrame.offsetY = size.h / 2 + (bounds.top + bounds.bottom) / 2 - (top + bottom) / 2;
      camera.far = FAR;
      return;
    }
    // Phones: fit the outline between the name and the buttons at the foot of the room.
    const hostRect = host.getBoundingClientRect();
    const identity = hud.root.querySelector('.studio-id')?.getBoundingClientRect();
    const dock = hud.root.querySelector('.studio-dock')?.getBoundingClientRect();
    const top = Math.max(24, (identity?.bottom ?? hostRect.top + 120) - hostRect.top + 14);
    const bottom = Math.min(size.h - 24, (dock?.top ?? hostRect.bottom - 180) - hostRect.top - 14);
    const frameHeight = Math.max(120, bottom - top), frameWidth = Math.max(120, size.w - 24);
    const prof = profileFor('homeNarrow');
    let near = prof.nearest + 1, far = prof.dist * 10;
    for (let i = 0; i < 24; i++) {
      const distance = (near + far) / 2, bounds = roomOnScreen(distance, 'homeNarrow');
      if (bounds.width > frameWidth || bounds.height > frameHeight) near = distance; else far = distance;
    }
    const distance = far * 1.02, bounds = roomOnScreen(distance, 'homeNarrow');
    homeFrame.distance = distance / prof.dist;
    homeFrame.offsetX = (bounds.left + bounds.right) / 2;
    homeFrame.offsetY = size.h / 2 + (bounds.top + bounds.bottom) / 2 - (top + bottom) / 2;
    // The intro starts farther back than the overview; keep the whole room inside the far plane.
    camera.far = Math.max(FAR, distance * 1.6 + 30);
  }
  // The front view fills the screen: the camera stands in the room facing the window, as far
  // back as it can while every edge of the picture still lands on a wall or the floor.
  const FRONT = { x: 0.9, eye: 5.2, look: 1.2, fov: 36 };   // centred on the window, looking down over the piano
  // A phone held upright cannot show the whole front view, so it opens on the 3D view of the
  // whole room instead; on its side (or anywhere wider) it opens facing the window. Until the
  // visitor picks one with the button, turning the phone switches between the two.
  const uprightPhoneMQ = matchMedia('(orientation: portrait) and (max-width: 600px)');
  const homeFor = () => (uprightPhoneMQ.matches ? 'overview' : 'front');
  let homeMode = homeFor();
  let homeChosen = false;
  const shell = []; room.group.traverse((o) => { if (o.isMesh) shell.push(o); });
  const probeRay = new THREE.Raycaster(), probeCam = new THREE.PerspectiveCamera(FRONT.fov, 1, 0.1, 200);
  let frontCache = null;
  // Sideways in the front view: the camera slides along the room (drag, arrow keys, a sideways
  // swipe, or two fingers on a phone), as far each way as the picture still lands on the room.
  const frontPan = { goal: 0, now: 0, min: 0, max: 0 };
  function frontFit() {
    const key = `${size.w}x${size.h}`;
    if (frontCache?.key !== key) {
      probeCam.aspect = size.w / size.h; probeCam.updateProjectionMatrix();
      const edges = [[-1, -1], [1, -1], [-1, 1], [1, 1], [0, 1], [-1, 0], [1, 0], [0, -1], [-0.5, 1], [0.5, 1], [-1, 0.5], [1, 0.5], [-0.5, -1], [0.5, -1]];
      const covered = (x, z, ty) => {
        probeCam.position.set(x, FRONT.eye, z); probeCam.lookAt(x, ty, -5); probeCam.updateMatrixWorld();
        return edges.every(([ex, ey]) => { probeRay.setFromCamera({ x: ex * 0.99, y: ey * 0.99 }, probeCam); return probeRay.intersectObjects(shell, false).length > 0; });
      };
      let near = -2.5, far = 30;
      for (let i = 0; i < 22; i++) { const z = (near + far) / 2; if (covered(FRONT.x, z, FRONT.look)) near = z; else far = z; }
      const z0 = near - 0.2;
      // Sliding right, the far end of the back wall comes into the corner of the picture, so the
      // camera steps closer as it goes: like walking toward the fireplace. For each place along the
      // room, the farthest-back spot that still shows only room.
      // closer in, the eye drops a little, toward the fire and the stockings rather than the mirror
      const zMin = 1.0, path = [];
      const lookY = (z) => FRONT.look + Math.max(0, (z0 - z) / (z0 - zMin)) * 1.05;
      for (let off = 0; off <= P.ROOM.x1 - 0.8 - FRONT.x + 1e-6; off += 0.35) {
        const x = FRONT.x + off;
        let z = z0;
        if (!covered(x, z0, lookY(z0))) {
          if (!covered(x, zMin, lookY(zMin))) break;
          let lo = zMin, hi = z0;
          for (let i = 0; i < 14; i++) { const m = (lo + hi) / 2; if (covered(x, m, lookY(m))) lo = m; else hi = m; }
          z = lo - 0.1;
        }
        // On a tall, narrow screen the last stretch would lunge forward into the tree; the walk
        // ends where stepping right would mean a big step in.
        if (path.length && path[path.length - 1].z - z > 1.4) break;
        path.push({ off, z: Math.min(z0, z) });
      }
      // never step back out again further along, so the walk is smooth
      for (let i = 1; i < path.length; i++) path[i].z = Math.min(path[i].z, path[i - 1].z);
      // to the left the side wall closes the room, so the camera slides at its full distance
      const reachLeft = () => {
        const limit = FRONT.x - (P.ROOM.x0 + 1.4);
        let lo = 0, hi = Math.max(0, limit);
        if (covered(FRONT.x - hi, z0, FRONT.look)) return hi;
        for (let i = 0; i < 18; i++) { const m = (lo + hi) / 2; if (covered(FRONT.x - m, z0, FRONT.look)) lo = m; else hi = m; }
        return lo;
      };
      frontCache = { key, z0, path, lookY, min: -reachLeft(), max: path.length ? path[path.length - 1].off : 0 };
      frontPan.min = frontCache.min; frontPan.max = frontCache.max;
      frontPan.goal = THREE.MathUtils.clamp(frontPan.goal, frontPan.min, frontPan.max);
      frontPan.now = THREE.MathUtils.clamp(frontPan.now, frontPan.min, frontPan.max);
    }
    const { z0, path, lookY } = frontCache, off = frontPan.now;
    let z = z0;
    if (off > 0 && path.length > 1) {
      const i = Math.min(path.length - 2, Math.floor(off / 0.35)), t = Math.min(1, (off - path[i].off) / 0.35);
      z = path[i].z + (path[i + 1].z - path[i].z) * t;
    }
    const x = FRONT.x + off;
    return { pos: new THREE.Vector3(x, FRONT.eye, z), target: new THREE.Vector3(x, lookY(z), -5) };
  }
  const inFront = () => view === 'home' && homeMode === 'front';
  function panFront(dx) {
    frontPan.goal = THREE.MathUtils.clamp(frontPan.goal + dx, frontPan.min, frontPan.max);
    wake(1);
  }
  // world units per screen pixel at the back wall, so a drag moves the room with the pointer
  const panScale = () => { const d = Math.max(2, camera.position.z + 5); return (2 * d * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2))) / size.h; };
  // Below 900px wide (and not on its side) a panel opens as a sheet from the bottom, and on an
  // upright screen the room shows in the strip above it. Close-ups there keep the camera where it
  // stands on a computer and widen the lens until the strip is about as wide a view as the room
  // beside a panel on a computer, rather than stepping the camera back out through the walls.
  const upright = () => size.w < 900 && !sideways() && size.w < size.h;
  const stripLens = () => THREE.MathUtils.clamp(THREE.MathUtils.radToDeg(2 * Math.atan(Math.tan(THREE.MathUtils.degToRad(16)) / (size.w / size.h))), LENS, 66);
  const lensFor = (name) => {
    if (name === 'home' && homeMode === 'front') return FRONT.fov;
    // phones see a tall slice of the window from the same spot, rather than stepping back past the piano
    if (name === 'window' && size.w < 700) return 64;
    if (name !== 'home' && name !== 'window' && upright()) return stripLens();
    return VIEWS[name]?.fov || LENS;
  };
  function setHome(next) {
    homeMode = next === 'overview' ? 'overview' : 'front';
    homeLabels();
    go('home');
  }
  function homeLabels() {
    hud.root.dataset.home = homeMode;
    // the hint says what a drag does here: slide along the room in front, turn it in 3D
    const front = homeMode === 'front';
    const hm = hud.root.querySelector('.hint-mouse'), ht = hud.root.querySelector('.hint-touch');
    if (hm) hm.textContent = front ? 'Drag sideways to move. The brass dots open things.' : 'Drag to look around. The brass dots open things.';
    if (ht) ht.textContent = front ? 'Swipe sideways to walk along the room. Tap a place to step closer.' : 'Swipe sideways to turn the room. Tap a place to step closer.';
    const b = hud.root.querySelector('[data-view-toggle]');
    if (b) {
      b.setAttribute('aria-pressed', String(homeMode === 'overview'));
      b.querySelector('.vt-label').textContent = homeMode === 'overview' ? 'Front view' : 'Explore in 3D';
      b.title = homeMode === 'overview' ? 'Face the window again' : 'See the whole room and turn it around';
    }
    syncOrbitButton();
  }

  function syncOrbitButton() {
    orbitButton.hidden = view !== 'home' || homeMode !== 'overview';
    orbitButton.setAttribute('aria-pressed', String(roomOrbit.enabled));
    orbitButton.setAttribute('aria-label', roomOrbit.enabled ? 'Pause automatic rotation' : 'Resume automatic rotation');
    orbitButton.querySelector('span').textContent = roomOrbit.enabled ? 'Pause rotation' : 'Auto-rotate';
  }

  function setLimits(name) {
    const v = viewPos(name);
    const sph = new THREE.Spherical().setFromVector3(v.pos.clone().sub(v.target));
    // In the front view a drag slides the camera along the room instead of turning it, and the
    // camera's height and tilt change as it goes, so nothing here should hold them.
    const front = name === 'home' && homeMode === 'front';
    controls.enableRotate = !front;
    if (front) {
      controls.minAzimuthAngle = -Infinity; controls.maxAzimuthAngle = Infinity;
      controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;
      return;
    }
    const span = name === 'home' ? 0.55 : 0.4;
    controls.minAzimuthAngle = sph.theta - span;
    controls.maxAzimuthAngle = sph.theta + span;
    controls.minPolarAngle = Math.max(0.35, sph.phi - 0.35);
    controls.maxPolarAngle = Math.min(1.42, sph.phi + 0.25);
  }
  function fitDistance(v) {
    if (v === 'home') return homeFrame.distance;
    if (v === 'window' || upright()) return 1;
    // Close-ups retain their original framing and space for the side panel.
    const aspect = Math.max(0.45, size.w / size.h);
    return Math.pow(Math.max(1, 1.05 / aspect), 0.85);
  }
  function viewPos(name) {
    if (name === 'home' && homeMode === 'front') return frontFit();
    const v = VIEWS[name === 'home' ? homeName() : name];
    const target = new THREE.Vector3(...v.target);
    const pos = new THREE.Vector3(...v.pos).sub(target).multiplyScalar(fitDistance(name)).add(target);
    return { pos, target };
  }
  function go(name, opts = {}) {
    if (name === 'radio') { toggleMusic(); return; }
    if (name === 'lamp') { setMode(mode === 'night' ? 'light' : 'night'); return; }
    if (name === 'piano' || name === 'papers' || name === 'turntable') A.prefetchPiano();
    if (name === 'turntable') {
      if (state.current >= 0) { playRecord(); return; }
      name = 'papers';
    }
    if (name === 'frame') name = 'papers';
    if (name === 'home') frameHomeRoom();
    const dest = viewPos(name);
    view = name;
    const dur = reduceMotion ? 0 : (name === 'home' ? 1.1 : 1.25);
    tween = { t: 0, start: performance.now(), dur, fromPos: camera.position.clone(), fromTarget: controls.target.clone(), fromFov: camera.fov, fov: lensFor(name), limits: name, ...dest };
    controls.enabled = false;
    controls.minAzimuthAngle = -Infinity; controls.maxAzimuthAngle = Infinity;
    controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;
    if (name === 'home' || name === 'window') {
      panels.close();
      state.pulled = false;
      layoutRecords();
    } else if (name in { papers: 1, piano: 1, stage: 1, news: 1, about: 1, teaching: 1, service: 1 }) {
      panels.open(name);
      if (name === 'papers' && state.current < 0) step(1);
      else if (name === 'papers') { state.pulled = true; layoutRecords(); panels.renderPapers(); }
      else { state.pulled = false; layoutRecords(); }
    }
    hud.root.dataset.view = name;
    syncOrbitButton();
    syncTouch();
    // a line under the view at the window, unless music is playing and its credit is showing
    const quiet = !tune.playing && !state.playingId;
    if (name === 'window' && quiet) { caption(null, festive ? 'Snow on the village. Click the window again to step back.' : 'The city from the studio. Click the window again to step back.'); windowNote = true; }
    else if (windowNote && name !== 'window') { windowNote = false; if (quiet) caption(null); }
    hud.root.dataset.home = homeMode;
    updateOffsetTarget();
    wake(dur + 0.5);
  }
  function moveCamera(name) {
    const dest = viewPos(name);
    const dur = reduceMotion ? 0 : 1.1;
    tween = { t: 0, start: performance.now(), dur, fromPos: camera.position.clone(), fromTarget: controls.target.clone(), fromFov: camera.fov, fov: lensFor(name), limits: name, ...dest };
    controls.enabled = false;
    controls.minAzimuthAngle = -Infinity; controls.maxAzimuthAngle = Infinity;
    controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;
  }
  function updateOffsetTarget() {
    const open = view !== 'home' && view !== 'window';   // the window view has no panel to make room for
    const side = sideways(), wide = size.w >= 900 || side;
    const overview = view === 'home' && homeMode === 'overview';
    // a panel on the right takes this much of the width: the room moves left by half of it
    const panelW = side ? Math.min(380, size.w * 0.48) + 10 : Math.min(460, size.w * 0.36);
    offset.tx = open && wide ? panelW / 2 : (overview ? homeFrame.offsetX : 0);
    offset.ty = open && !wide ? size.h * 0.29 : (overview ? homeFrame.offsetY : 0);
  }

  // ---------------------------------------------------------------- input
  let down = null;
  const touches = new Map();
  renderer.domElement.addEventListener('pointerdown', (e) => {
    down = { x: e.clientX, y: e.clientY, t: performance.now(), lastX: e.clientX };
    if (e.pointerType === 'touch') touches.set(e.pointerId, e.clientX);
    A.audio();
  });
  const dropTouch = (e) => {
    if (!touches.delete(e.pointerId)) return;
    if (e.type === 'pointerup' && !touches.size && inFront() && performance.now() - fling.t < 90) panFront(THREE.MathUtils.clamp(fling.v * 240, -3, 3));
    fling.v = 0; fling.t = 0;
  };
  renderer.domElement.addEventListener('pointercancel', dropTouch);
  window.addEventListener('pointerup', dropTouch);
  // a quick sideways swipe keeps the room gliding a little after the finger lifts
  const fling = { v: 0, t: 0 };
  renderer.domElement.addEventListener('pointermove', (e) => {
    // sliding along the room in the front view: a mouse drag, or a sideways swipe on a touch
    // screen (one finger or two; an upward or downward swipe scrolls the page as usual)
    if (inFront() && !tween && !intro) {
      if (e.pointerType === 'touch') {
        if (touches.has(e.pointerId)) {
          const dx = -(e.clientX - touches.get(e.pointerId)) / touches.size * panScale();
          const now = performance.now(), dt = Math.max(8, now - fling.t);
          fling.v = fling.t && now - fling.t < 120 ? fling.v * 0.6 + (dx / dt) * 0.4 : dx / dt; fling.t = now;
          panFront(dx);
          touches.set(e.pointerId, e.clientX);
        }
      } else if (down && e.buttons) {
        panFront(-(e.clientX - down.lastX) * panScale()); down.lastX = e.clientX;
      }
    }
    if (e.pointerType === 'touch') return;
    const o = pick(e);
    const kind = o ? o.userData.kind : null;
    hover = kind;
    hoverRecord = kind === 'papers' && o.userData.paperId ? order.findIndex((p) => p.id === o.userData.paperId) : -1;
    renderer.domElement.style.cursor = kind ? 'pointer' : 'grab';
    wake(0.4);
  });
  renderer.domElement.addEventListener('pointerleave', () => { hover = null; hoverRecord = -1; });
  renderer.domElement.addEventListener('pointerup', (e) => {
    if (!down) return;
    const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
    down = null;
    if (moved > 6) return;
    const o = pick(e);
    if (!o) { if (view !== 'home' && (size.w >= 900 || sideways())) go('home'); return; }
    const kind = o.userData.kind;
    if (kind === 'piano' && o.userData.midi) { playKey(o.userData.midi); if (view !== 'piano') go('piano'); return; }
    if (kind === 'papers' && o.userData.paperId) {
      const i = order.findIndex((p) => p.id === o.userData.paperId);
      if (view !== 'papers') go('papers');
      if (i === state.current && view === 'papers') playRecord(); else pickRecord(i);
      return;
    }
    if (kind === 'frame' && o.userData.paperId) { openPaper(o.userData.paperId); return; }
    // at the window, a second click steps back into the room
    if (kind === 'window' && view === 'window') { go('home'); return; }
    go(kind);
  });

  // a sideways swipe on a trackpad slides the front view too; vertical scrolling stays the page's
  renderer.domElement.addEventListener('wheel', (e) => {
    if (!inFront() || tween || intro || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
    e.preventDefault();
    panFront(e.deltaX * panScale() * 0.6);
  }, { passive: false });

  const typing = () => { const a = document.activeElement; return a && (a.tagName === 'INPUT' || a.tagName === 'TEXTAREA' || a.isContentEditable); };
  const held = new Set();
  window.addEventListener('keydown', (e) => {
    if (!inView || typing() || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.key === 'Escape' && view !== 'home') { go('home'); return; }
    if (view === 'papers' && (e.key === 'ArrowRight' || e.key === 'ArrowDown')) { e.preventDefault(); step(1); return; }
    if (view === 'papers' && (e.key === 'ArrowLeft' || e.key === 'ArrowUp')) { e.preventDefault(); step(-1); return; }
    if (view === 'papers' && e.key === 'Enter' && document.activeElement === document.body) { playRecord(); return; }
    if (inFront() && (e.key === 'ArrowLeft' || e.key === 'ArrowRight') && document.activeElement === document.body) { e.preventDefault(); panFront(e.key === 'ArrowRight' ? 1.4 : -1.4); return; }
    const k = e.key.toLowerCase();
    if (k === 'z') { octave = Math.max(-1, octave - 1); return; }
    if (k === 'x') { octave = Math.min(1, octave + 1); return; }
    const m = KEYMAP.find(([letter]) => letter === k);
    if (!m || e.repeat || held.has(k)) return;
    held.add(k);
    playKey(60 + m[1] + octave * 12);
    panels.flashKey(k);
  });
  window.addEventListener('keyup', (e) => held.delete(e.key.toLowerCase()));

  hud.go.forEach((b) => b.addEventListener('click', (e) => { e.preventDefault(); go(b.dataset.go); }));
  const viewToggle = hud.root.querySelector('[data-view-toggle]');
  const orbitButton = document.createElement('button');
  orbitButton.type = 'button'; orbitButton.className = 'orbit-toggle'; orbitButton.hidden = true;
  orbitButton.innerHTML = '<svg viewBox="0 0 16 16" aria-hidden="true"><g class="orbit-pause"><path d="M5 4v8M11 4v8"/></g><path class="orbit-play" d="m6 4 6 4-6 4z"/></svg><span>Pause rotation</span>';
  hud.root.querySelector('.studio-actions')?.append(orbitButton);
  orbitButton.addEventListener('click', () => { roomOrbit.toggle(); syncOrbitButton(); wake(1); });
  viewToggle?.addEventListener('click', () => { hideTip(true); homeChosen = true; setHome(homeMode === 'front' ? 'overview' : 'front'); });
  // The first time someone lands here, a note above the 3D button says what it does. It goes
  // away on its own, at the first click anywhere, or for good once the button has been used.
  const TIP_KEY = 'studio-3d-tip-v1';
  let tipTimer = 0;
  function hideTip(used) {
    clearTimeout(tipTimer);
    viewToggle?.classList.remove('is-tipping');
    if (used) { try { localStorage.setItem(TIP_KEY, '1'); } catch (e) { /* private mode */ } }
  }
  function showTip() {
    if (!viewToggle || viewToggle.hidden || homeMode !== 'front' || view !== 'home') return;
    try { if (localStorage.getItem(TIP_KEY)) return; } catch (e) { /* private mode */ }
    viewToggle.classList.add('is-tipping');
    tipTimer = setTimeout(() => hideTip(false), 8000);
    window.addEventListener('pointerdown', () => hideTip(false), { once: true });
  }
  hud.tune.forEach((b) => b.addEventListener('click', () => playTune(0)));


  // ---------------------------------------------------------------- walking the front view on a phone
  // On a touch screen a sideways swipe walks along the room and an upward one scrolls the page,
  // so the canvas lets the browser have vertical pans only. Elsewhere two fingers turn the room.
  // In the 3D view a sideways swipe turns the room the same way.
  function syncTouch() {
    if (!coarse) return;
    const home = view === 'home';
    renderer.domElement.style.touchAction = home ? 'pan-y' : 'none';
    controls.touches.ONE = home && homeMode === 'overview' ? THREE.TOUCH.ROTATE : null;
  }
  syncTouch();
  // Two glass arrows at the sides of the front view step along the room: always there on a touch
  // screen, on a computer while the pointer is over the room. Each goes pale at its end of the room.
  const steps = document.createElement('div');
  steps.className = 'front-steps'; steps.hidden = true;
  const arrow = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  steps.innerHTML = `<button type="button" class="front-step" data-step="-1" aria-label="Look further left">${arrow('M14.5 6l-6 6 6 6')}</button>`
    + `<button type="button" class="front-step" data-step="1" aria-label="Look further right">${arrow('M9.5 6l6 6-6 6')}</button>`;
  hud.root.querySelector('.studio-labels')?.after(steps);
  const [stepL, stepR] = steps.querySelectorAll('.front-step');
  steps.addEventListener('click', (e) => {
    const b = e.target.closest('.front-step');
    if (!b || !inFront()) return;
    // about half a screen at a time
    panFront(Number(b.dataset.step) * Math.max(1, panScale() * size.w * 0.5));
  });
  let stepsKey = '';
  function syncSteps() {
    const show = inFront() && !intro && !tween && frontPan.max - frontPan.min > 0.2;
    const atL = frontPan.goal <= frontPan.min + 0.03, atR = frontPan.goal >= frontPan.max - 0.03;
    const key = show ? `${atL}${atR}` : '';
    if (key === stepsKey) return;
    stepsKey = key;
    steps.hidden = !show;
    stepL.disabled = atL; stepR.disabled = atR;
  }

  // Turning the phone sideways shows the whole room facing the window. A web page cannot turn the
  // phone itself: where the browser allows it (Android: full screen, then landscape) a tap does it;
  // on an iPhone, where Safari has no orientation lock, a note says to turn the phone. A button by
  // the day/night switch offers this whenever the phone is upright, and the first time the note
  // also shows by itself for a few seconds (gone at the first touch, or once the phone turns).
  const TURN_KEY = 'studio-turn-tip-v1';
  const canTurn = !!(document.fullscreenEnabled && hud.root.requestFullscreen && window.screen.orientation?.lock);
  const uprightMQ = uprightPhoneMQ;
  const turnTip = document.createElement('button');
  turnTip.type = 'button'; turnTip.className = 'turn-tip'; turnTip.hidden = true;
  turnTip.innerHTML = '<svg viewBox="0 0 32 32" aria-hidden="true"><rect class="tt-phone" x="11" y="5" width="10" height="18" rx="2.2"/><path class="tt-arc" d="M7 22.5a10.5 10.5 0 0 0 14.8 3.9M23.6 24.1l-1.8 2.3 2.8.6"/></svg>'
    + (canTurn ? '<span><b>See the whole room sideways</b><small>Tap to turn the screen</small></span>'
      : '<span><b>Turn your phone sideways</b><small>to face the whole room. If the screen stays upright, switch off rotation lock.</small></span>');
  steps.after(turnTip);
  let turnTimer = 0, afterTurn = null;
  const seenTurn = () => { try { return !!localStorage.getItem(TURN_KEY); } catch (e) { return false; } };
  function hideTurn(seen) {
    clearTimeout(turnTimer);
    if (seen) { try { localStorage.setItem(TURN_KEY, '1'); } catch (e) { /* private mode */ } }
    if (turnTip.hidden) return;
    turnTip.classList.remove('is-on');
    setTimeout(() => { turnTip.hidden = true; }, 350);
    const next = afterTurn; afterTurn = null; next?.();
  }
  function showTurn(next, force = false) {
    if (!coarse || !uprightMQ.matches || view !== 'home' || (!force && seenTurn())) return false;
    afterTurn = next;
    turnTip.hidden = false;
    requestAnimationFrame(() => turnTip.classList.add('is-on'));
    clearTimeout(turnTimer);
    turnTimer = setTimeout(() => hideTurn(true), force ? 6000 : 7000);
    // the touch that opened it is still under way: wait for the next one before closing
    setTimeout(() => window.addEventListener('pointerdown', (e) => { if (!turnTip.contains(e.target)) hideTurn(true); }, { once: true, capture: true }), 50);
    return true;
  }
  function goSideways() {
    hud.root.requestFullscreen({ navigationUI: 'hide' })
      .then(() => window.screen.orientation.lock('landscape'))
      .catch(() => { if (document.fullscreenElement) document.exitFullscreen().catch(() => {}); });
  }
  turnTip.addEventListener('click', () => { hideTurn(true); if (canTurn) goSideways(); });
  const turnBtn = document.createElement('button');
  turnBtn.type = 'button'; turnBtn.className = 'turn-btn';
  turnBtn.setAttribute('aria-label', 'See the whole room sideways'); turnBtn.title = 'See the whole room sideways';
  turnBtn.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="8.5" y="3.5" width="7" height="12" rx="1.6"/><path d="M4 17.5a8 8 0 0 0 11.5 3M16.6 19.2l-1.1 1.5 1.9.3"/></svg>';
  hud.root.querySelector('.studio-tools .mode-toggle')?.before(turnBtn);
  turnBtn.addEventListener('click', () => { if (canTurn) goSideways(); else if (turnTip.hidden) showTurn(null, true); else hideTurn(true); });
  uprightMQ.addEventListener('change', () => {
    if (!uprightMQ.matches) hideTurn(true);
    // until the visitor has picked a view, upright opens the whole room and sideways faces the window
    setTimeout(() => {
      if (homeChosen) return;
      const want = homeFor();
      if (want === homeMode) return;
      if (view === 'home') { intro = null; setHome(want); }
      else { homeMode = want; homeLabels(); }
    }, 150);
  });
  // In full screen a button by the others leads back out (as does the phone's back gesture).
  const fsExit = document.createElement('button');
  fsExit.type = 'button'; fsExit.className = 'fs-exit'; fsExit.hidden = true;
  fsExit.setAttribute('aria-label', 'Leave full screen'); fsExit.title = 'Leave full screen';
  fsExit.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 4v5H4M15 4v5h5M9 20v-5H4M15 20v-5h5"/></svg>';
  hud.root.querySelector('.studio-tools .mode-toggle')?.before(fsExit);
  fsExit.addEventListener('click', () => document.exitFullscreen?.().catch(() => {}));
  document.addEventListener('fullscreenchange', () => { fsExit.hidden = document.fullscreenElement !== hud.root; });

  // ---------------------------------------------------------------- frame loop
  const size = { w: 1, h: 1 };
  // On an upright phone the music pill hangs under the day/night button, low enough to clear the
  // name card beside it.
  const idCard = hud.root.querySelector('.id-card'), toolsRow = hud.root.querySelector('.studio-tools');
  function placePill() {
    if (!idCard || !toolsRow) return;
    const card = idCard.getBoundingClientRect(), row = toolsRow.getBoundingClientRect();
    // right under the button when it fits beside the card; otherwise below the card
    const fits = card.right + 10 <= row.right - (pill.offsetWidth || 84);
    const drop = fits ? 8 : card.bottom - row.bottom + 10;
    hud.root.style.setProperty('--np-drop', `${Math.max(8, Math.round(drop))}px`);
  }
  document.fonts?.ready.then(placePill);
  function resize() {
    placePill();
    const r = host.getBoundingClientRect();
    size.w = Math.max(1, r.width); size.h = Math.max(1, r.height);
    renderer.setSize(size.w, size.h, false);
    camera.aspect = size.w / size.h;
    frameHomeRoom();
    updateOffsetTarget();
    if (tween) {
      // Rotation or a resize mid-flight must not land at the previous viewport's distance.
      const now = performance.now();
      const remaining = Math.max(0, tween.dur - (now - tween.start) / 1000);
      Object.assign(tween, viewPos(tween.limits || view), {
        start: now, dur: remaining, fromPos: camera.position.clone(), fromTarget: controls.target.clone(),
      });
    } else { const d = viewPos(view); camera.position.copy(d.pos); controls.target.copy(d.target); camera.fov = lensFor(view); }
    camera.updateProjectionMatrix();
    wake(0.5);
  }
  new ResizeObserver(resize).observe(host);
  const chromeObserver = new ResizeObserver(() => { if (view === 'home') resize(); });
  for (const element of hud.root.querySelectorAll('.studio-id, .studio-dock')) chromeObserver.observe(element);

  let inView = true;
  new IntersectionObserver(([entry]) => { inView = entry.isIntersecting; if (inView) wake(1); }, { threshold: 0.02 }).observe(host);

  let running = false;
  const clock = new THREE.Clock();
  function wake() {
    if (!running && inView && !document.hidden) { running = true; clock.getDelta(); requestAnimationFrame(frame); }
  }
  controls.addEventListener('change', () => wake(0.6));
  document.addEventListener('visibilitychange', () => { if (!document.hidden) wake(1); });

  // the fire never burns the same way twice
  function updateFire(t, dt = 0.016) {
    fireside.update?.(dt);
    const flicker = (phase) => 0.5 * Math.sin(t * 9.1 + phase) + 0.3 * Math.sin(t * 14.7 + phase * 1.3) + 0.2 * Math.sin(t * 23.3 + phase * 0.7);
    fireside.flames.forEach((f) => {
      const n = flicker(f.phase);
      f.sprite.scale.set(f.w * (1 + 0.1 * Math.sin(t * 6 + f.phase)), f.h * (0.9 + 0.22 * n), 1);
      f.sprite.material.opacity = 0.78 + 0.2 * n;
      f.sprite.material.rotation = 0.06 * Math.sin(t * 5 + f.phase);
    });
    fireside.candles.forEach((c, i) => { c.scale.set(0.09, 0.17 * (1 + 0.1 * flicker(i * 2.1)), 1); });
    fireside.light.intensity = live.fire * (0.88 + 0.14 * flicker(0.4));
    fireside.glowMat.opacity = (0.22 + 0.3 * live.glow) * (0.9 + 0.1 * flicker(2.2));
    if (fireside.emberMat) fireside.emberMat.emissiveIntensity = 2.1 + 0.5 * flicker(5.3);
  }

  let clockStamp = -1;
  function updateClock() {
    const d = new Date(), stamp = d.getHours() * 60 + d.getMinutes();
    if (stamp === clockStamp) return;
    clockStamp = stamp;
    wallClock.minute.rotation.z = -(d.getMinutes() / 60) * Math.PI * 2;
    wallClock.hour.rotation.z = -(((d.getHours() % 12) + d.getMinutes() / 60) / 12) * Math.PI * 2;
  }
  updateClock();

  const v3 = new THREE.Vector3();
  homeLabels();
  camera.fov = lensFor('home');
  const startPos = viewPos('home');
  camera.position.copy(startPos.pos); controls.target.copy(startPos.target);
  setLimits('home');
  let intro = reduceMotion ? null : { start: performance.now(), dur: 2400 };
  if (!intro) setTimeout(showTip, 1200);
  let glowLevel = {};

  function frame() {
    const dt = Math.min(0.05, clock.getDelta());
    const t = performance.now() / 1000;

    // camera
    if (intro) {
      intro.t = (performance.now() - intro.start) / intro.dur;
      const k = ease(Math.min(1, intro.t));
      const d = viewPos('home');
      // front view: rush in toward the window; 3D view: swing round and settle, as before
      const from = homeMode === 'front'
        ? d.pos.clone().add(new THREE.Vector3(0, 1.4, 11))
        : d.pos.clone().sub(d.target).multiplyScalar(1.35).applyAxisAngle(new THREE.Vector3(0, 1, 0), 0.35).add(d.target).add(new THREE.Vector3(0, 3, 0));
      camera.position.lerpVectors(from, d.pos, k);
      controls.target.copy(d.target);
      if (intro.t >= 1) { intro = null; placePill(); setTimeout(() => { if (!showTurn(() => setTimeout(showTip, 400))) showTip(); }, 600); }
    } else if (tween) {
      tween.t = tween.dur ? (performance.now() - tween.start) / (tween.dur * 1000) : 1;
      const k = ease(Math.min(1, tween.t));
      camera.position.lerpVectors(tween.fromPos, tween.pos, k);
      controls.target.lerpVectors(tween.fromTarget, tween.target, k);
      if (tween.fov && camera.fov !== tween.fov) { camera.fov = tween.fromFov + (tween.fov - tween.fromFov) * k; camera.updateProjectionMatrix(); }
      if (tween.t >= 1) { const lim = tween.limits || view; tween = null; controls.enabled = true; setLimits(lim); }
    }
    if (inFront() && !tween && !intro && Math.abs(frontPan.goal - frontPan.now) > 1e-4) {
      frontPan.now = damp(frontPan.now, frontPan.goal, 9, dt);
      if (Math.abs(frontPan.goal - frontPan.now) < 1e-3) frontPan.now = frontPan.goal;
      const d = viewPos('home');
      camera.position.copy(d.pos); controls.target.copy(d.target);
      renderer.shadowMap.needsUpdate = true;
    }
    const homeView = VIEWS[homeName()];
    const center = Math.atan2(homeView.pos[0] - homeView.target[0], homeView.pos[2] - homeView.target[2]);
    roomOrbit.update({ dt, now: t, center, active: view === 'home' && homeMode === 'overview' && !intro && !tween && inView && !document.hidden });
    controls.update(dt);
    offset.x = damp(offset.x, offset.tx, 6, dt); offset.y = damp(offset.y, offset.ty, 6, dt);
    if (Math.abs(offset.x) > 0.5 || Math.abs(offset.y) > 0.5) camera.setViewOffset(size.w, size.h, offset.x, offset.y, size.w, size.h);
    else camera.clearViewOffset();

    applyLight(dt);

    // hover glow
    for (const kind of ['papers', 'turntable', 'piano', 'stage', 'news', 'about', 'teaching', 'service', 'frame', 'radio']) {
      const goal = hover === kind && view === 'home' ? 0.16 : 0;
      glowLevel[kind] = damp(glowLevel[kind] || 0, goal, 10, dt);
      if (glowLevel[kind] > 0.002 || goal) setGlow(kind, glowLevel[kind]);
    }

    // records
    let shadowsDirty = false;
    crate.records.forEach((rec, i) => {
      const lift = rec.targetY + (view === 'papers' && i === hoverRecord && i !== state.current ? 0.12 : 0) + (rec.bob || 0) * 0.35;
      if (rec.bob) rec.bob = Math.max(0, rec.bob - dt * 2.2);
      const nt = damp(rec.pivot.rotation.x, rec.targetTilt, 9, dt);
      const ny = damp(rec.lift.position.y, lift, 9, dt);
      if (Math.abs(nt - rec.pivot.rotation.x) > 1e-4 || Math.abs(ny - rec.lift.position.y) > 1e-4) shadowsDirty = true;
      rec.pivot.rotation.x = nt; rec.lift.position.y = ny;
    });

    // vinyl flight and the turntable
    if (deck.flight) {
      const f = deck.flight;
      f.t = reduceMotion ? 1 : (performance.now() - f.start) / 1000;
      const k = ease(Math.min(1, f.t));
      fly.position.lerpVectors(f.from, f.to, k);
      fly.position.y += Math.sin(k * Math.PI) * 1.6;
      fly.rotation.set((1 - k) * Math.PI / 2, k * 3, 0);
      if (f.t >= 1) { deck.flight = null; landRecord(f.paper); }
      shadowsDirty = true;
    }
    deck.speed = damp(deck.speed, state.playingId ? 3.5 : 0, 2.5, dt);
    listening.spin.rotation.y -= deck.speed * dt;
    deck.arm = damp(deck.arm, deck.armTarget, 3, dt);
    listening.armSwing.rotation.y = deck.arm;
    if (state.playingId && deck.playBus) {
      noteClock -= dt;
      if (noteClock <= 0) {
        noteClock = 0.35 + Math.random() * 0.3;
        const w = listening.speakers[Math.random() < 0.5 ? 0 : 1].getWorldPosition(new THREE.Vector3());
        emitNote(w.add(new THREE.Vector3(0, 0.9, 0.3)), T.CAT[order.find((p) => p.id === state.playingId).cats[0]].color);
      }
    }
    // the background music: notes rise from the radio (now and then one pops up elsewhere in the
    // room) and its dial glows with the beat
    if (music.state === 'playing') {
      radioClock -= dt;
      if (radioClock <= 0) {
        radioClock = 0.5 + Math.random() * 0.55;
        const colors = festive ? ['#ffcf8a', '#e4574c', '#7fd6a0', '#fff1d0'] : ['#ffcf8a', '#93cfbd', '#eaa5b3', '#fff1d0'];
        const c = colors[Math.floor(Math.random() * colors.length)];
        if (Math.random() < 0.75) emitNote(radioTop, c, 0.28);
        else emitNote(new THREE.Vector3(-4.6 + Math.random() * 16.4, 0.5 + Math.random() * 2.2, -3.9 + Math.random() * 7.6), c, 0.24 + Math.random() * 0.12);
      }
    }
    if (bookcase.userData.dial) bookcase.userData.dial.emissiveIntensity = damp(bookcase.userData.dial.emissiveIntensity, music.state === 'playing' ? 1.9 + 0.6 * Math.abs(Math.sin(t * 3.1)) : 1.2, 6, dt);
    updateNotes(dt);
    updateDust(dt, t);
    const pulse = 1 + Math.min(0.12, level * 1.4);
    listening.speakers.forEach((w) => { w.scale.setScalar(pulse); });

    // piano keys
    const nowMs = performance.now();
    piano.keys.forEach((k, midi) => {
      const downUntil = keyState.get(midi) || 0;
      const goal = nowMs < downUntil ? 0.075 : 0;
      k.pivot.rotation.z = damp(k.pivot.rotation.z, goal, 30, dt);
      if (k.mat.emissiveIntensity > 0 && nowMs > downUntil) k.mat.emissiveIntensity = damp(k.mat.emissiveIntensity, 0, 6, dt);
      if (k.mat.emissiveIntensity < 0.01) k.mat.emissiveIntensity = 0;
    });

    updateScreen(t, dt);
    updateClock();
    updateFire(t, dt);
    if (season) season.update(dt, t, live.glow);
    if (outside) outside.update(dt, t, live.day, size.h * renderer.getPixelRatio());

    syncPill();
    syncSteps();

    // labels
    const showLabels = view === 'home' && !intro && (size.w >= 700 || sideways());
    const top = sideways() ? 50 : 70;
    const placed = [];
    labelEls.forEach((l) => {
      v3.copy(l.at).project(camera);
      const x = (v3.x * 0.5 + 0.5) * size.w, y = (-v3.y * 0.5 + 0.5) * size.h;
      const visible = showLabels && v3.z < 1 && x > 40 && x < size.w - 40 && y > top && y < size.h - 60;
      // on a short screen two places can land almost on top of each other: the later one keeps its
      // dot and shows its name only when pointed at
      const tucked = visible && placed.some((p) => Math.abs(p.x - x) < 84 && Math.abs(p.y - y) < 46);
      if (visible) placed.push({ x, y });
      l.el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px)`;
      l.el.classList.toggle('is-shown', visible);
      l.el.classList.toggle('is-tucked', tucked);
      l.el.classList.toggle('is-hover', hover === l.go);
      l.el.tabIndex = visible ? 0 : -1;
    });

    if (shadowsDirty || tween) renderer.shadowMap.needsUpdate = true;
    renderer.render(scene, camera);

    // The monitor and the turntable keep the room alive, so render every frame while it is on screen.
    if (inView && !document.hidden) requestAnimationFrame(frame);
    else running = false;
  }

  resize();
  renderer.shadowMap.needsUpdate = true;
  wake(3);

  const api = {
    setMode: (m) => setMode(m, true),
    setHome,
    go,
    renderer,
  };
  // ?debug in the address adds studio.look([x,y,z], [x,y,z], fov) for checking corners up close.
  if (new URLSearchParams(location.search).has('debug')) {
    api.scene = scene; api.camera = camera; api.pan = frontPan; api.music = music; api.frontPath = () => frontCache && { z0: frontCache.z0, path: frontCache.path.map((q) => [+q.off.toFixed(2), +q.z.toFixed(2)]) }; api.notes = () => floaters.filter((f) => f.alive).map((f) => f.sprite.position.toArray().map((v) => +v.toFixed(1)));
    api.look = (pos, target, fov = LENS) => {
      intro = null; tween = null; controls.enabled = true;
      controls.minAzimuthAngle = -Infinity; controls.maxAzimuthAngle = Infinity; controls.minPolarAngle = 0; controls.maxPolarAngle = Math.PI;
      camera.position.set(...pos); controls.target.set(...target); camera.fov = fov; camera.updateProjectionMatrix();
      renderer.shadowMap.needsUpdate = true; wake(2);
    };
  }
  return api;
}

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

// Short notes for the corkboard, read from the News list on the page.
function readNotes() {
  const items = [...document.querySelectorAll('#news .news li')].slice(0, 6);
  return items.map((li) => {
    const date = li.querySelector('time')?.textContent.trim() || '';
    const text = (li.dataset.note || li.querySelector('p')?.textContent || '').trim();
    return { date, text };
  });
}
