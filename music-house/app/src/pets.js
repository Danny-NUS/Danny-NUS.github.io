// The three pets who live downstairs: a golden retriever, a border collie and a white ragdoll. Each is a rigged
// body from Blender with three clips (walk, idle, call); the fur is grown here, as shells: the same skinned body
// drawn again a little further out along its normals each time, with strands cut out of every layer, so the fur
// moves with the walk. They wander between favourite spots, look round at you when you come close, and answer
// twice when tapped.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js';
import * as A from './audio.js';

const KINDS = ['golden', 'collie', 'cat'];
// where each one likes to be (page coordinates, x and z on the ground floor), and where it starts
const LIKES = {
  golden: { start: [5.35, -6.9], spots: [[5.35, -6.9], [5.4, -5.6], [6.6, -8.3], [10.9, -8.4], [9.4, -4.4], [6.4, -3.4], [12.6, -6.4]], box: [4.6, 14.2, -11.2, -0.5] },
  collie: { start: [9.0, -0.9], spots: [[9.0, -0.9], [13.4, -0.9], [9.2, -3.6], [2.0, -6.5], [2.1, -9.6], [1.9, -2.2], [12.8, -5.0]], box: [0.4, 14.2, -11.6, -0.3] },
  cat: { start: [11.4, -8.2], spots: [[11.4, -8.2], [5.5, -9.8], [5.4, -5.0], [15.6, -5.6], [20.9, -1.0], [13.6, -7.6], [9.6, -7.0]], box: [4.6, 21.7, -11.6, -0.3] },
};
const RADIUS = { golden: 0.32, collie: 0.3, cat: 0.2 };
// real recordings (public domain, from the ESC-50 set's CC0 clips): two calls each, played on the head's two beats
const VOICE = { golden: { files: ['golden_1.mp3', 'golden_2.mp3'], level: 0.8 }, collie: { files: ['collie_1.mp3', 'collie_2.mp3'], level: 0.72 }, cat: { files: ['cat_1.mp3', 'cat_2.mp3'], level: 0.62 } };
// how each one walks: how far ahead it looks along its way, how fast it can turn, how long it likes to rest
// pace slows the walk cycle and the ground covered together, so the paws never slide: an unhurried house stroll
const GAIT = {
  golden: { ahead: 0.55, turn: 1.3, rest: [12, 26], pace: 0.6 },
  collie: { ahead: 0.5, turn: 1.5, rest: [10, 22], pace: 0.62 },
  cat: { ahead: 0.35, turn: 1.2, rest: [18, 40], pace: 0.55 },
};

// ------------------------------------------------------------------ fur
const FUR_VERT = `
#include <common>
#include <skinning_pars_vertex>
#include <fog_pars_vertex>
attribute vec4 fur;
attribute vec3 rest;
uniform float uT, uLen, uDroop;
uniform vec3 uComb;
varying vec3 vRest; varying vec4 vFur; varying vec3 vN;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  float h = fur.a * uLen * uT;
  vec3 comb = uComb;
  #ifdef USE_SKINNING
    comb = (skinMatrix * vec4(uComb, 0.0)).xyz;
  #endif
  transformed += normalize(objectNormal) * h + comb * (h * 0.7 * uT) + vec3(0.0, -1.0, 0.0) * (uDroop * h * uT * uT);
  vRest = rest; vFur = fur;
  vN = normalize(mat3(modelMatrix) * objectNormal);
  vec4 mvPosition = modelViewMatrix * vec4(transformed, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const FUR_FRAG = `
#include <common>
#include <fog_pars_fragment>
uniform float uT, uScale, uOcc, uLight;
varying vec3 vRest; varying vec4 vFur; varying vec3 vN;
float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
void main() {
  vec3 q = vRest * uScale;
  vec3 cell = floor(q);
  float rnd = h3(cell);
  vec3 f = fract(q) - 0.5 + (vec3(h3(cell + 1.3), h3(cell + 2.7), h3(cell + 4.1)) - 0.5) * 0.35;
  float d = length(f);
  float r = 0.06 + 0.44 * pow(1.0 - uT, 0.7);
  if (uT > 0.0 && (d > r || uT > 0.5 + 0.5 * rnd || vFur.a < 0.02)) discard;
  float occ = uOcc + (1.0 - uOcc) * uT;
  vec3 col = vFur.rgb * occ * (0.88 + 0.24 * rnd);
  vec3 n = normalize(vN);
  float key = clamp(dot(n, normalize(vec3(0.35, 1.0, 0.45))), 0.0, 1.0);
  float rim = pow(1.0 - abs(n.y), 2.0) * 0.12;
  col *= (0.58 + 0.5 * key + rim) * uLight;
  col = max(mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))), col, 1.18), 0.0);   // a touch richer than the paint, as the coat looks under warm lamps
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;

// ------------------------------------------------------------------ the cartoon look: two tones of light, colour blocks from soft shape masks, an ink outline
const TOON_VERT = `
#include <common>
#include <skinning_pars_vertex>
#include <fog_pars_vertex>
uniform float uOutline, uT, uLen;
attribute vec3 rest;
varying vec3 vRest; varying vec3 vN; varying vec3 vW;
void main() {
  #include <beginnormal_vertex>
  #include <skinbase_vertex>
  #include <skinnormal_vertex>
  #include <begin_vertex>
  #include <skinning_vertex>
  vec4 w = modelMatrix * vec4(transformed, 1.0);
  vec3 nw = normalize(mat3(modelMatrix) * objectNormal);
  if (uOutline > 0.0) w.xyz += nw * clamp(length(cameraPosition - w.xyz) * uOutline, 0.003, 0.009);
  w.xyz += nw * uLen * uT - vec3(0.0, 1.0, 0.0) * uLen * 0.35 * uT * uT;   // a short coat, a few shells deep
  vRest = rest; vN = nw; vW = w.xyz;
  vec4 mvPosition = viewMatrix * w;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`;
const TOON_FRAG = `
#include <common>
#include <fog_pars_fragment>
#define MASKS 12
uniform vec3 uBase, uInk; uniform float uLight, uOutline, uT, uScale; uniform int uN;
float h3(vec3 p) { return fract(sin(dot(p, vec3(127.1, 311.7, 74.7))) * 43758.5453); }
uniform vec3 uMC[MASKS], uMR[MASKS], uMCol[MASKS]; uniform float uMS[MASKS];
varying vec3 vRest; varying vec3 vN; varying vec3 vW;
void main() {
  // strands: each shell keeps only the cells whose strand still reaches it, thinning to the tip
  vec3 q = vRest * uScale, cell = floor(q); float rnd = h3(cell);
  if (uT > 0.0) {
    vec3 f = fract(q) - 0.5 + (vec3(h3(cell + 1.3), h3(cell + 2.7), h3(cell + 4.1)) - 0.5) * 0.4;
    if (length(f) > 0.1 + 0.42 * pow(1.0 - uT, 0.8) || uT > 0.45 + 0.55 * rnd) discard;
  }
  if (uOutline > 0.0) { gl_FragColor = vec4(uInk, 1.0); } else {
    vec3 col = uBase;
    for (int i = 0; i < MASKS; i++) {
      if (i >= uN) break;
      float d = length((vRest - uMC[i]) / uMR[i]);
      float fw = fwidth(d);
      col = mix(col, uMCol[i], 1.0 - smoothstep(1.0 - uMS[i] - fw, 1.0 + fw, d));
    }
    vec3 n = normalize(vN), v = normalize(cameraPosition - vW);
    float ndl = dot(n, normalize(vec3(0.35, 1.0, 0.55)));
    float shade = mix(0.7, 1.0, smoothstep(-0.45, 0.55, ndl));      // soft light, like the room's
    shade *= mix(0.8, 1.0, uT) * (0.92 + 0.16 * rnd);                 // darker at the roots, strand by strand variation
    float rim = pow(1.0 - max(dot(n, v), 0.0), 3.0);
    col = col * (shade + rim * 0.14) * uLight;
    col = max(mix(vec3(dot(col, vec3(0.3, 0.59, 0.11))), col, 1.22), 0.0);   // a little richer, against the tone curve and the haze
    gl_FragColor = vec4(col, 1.0);
  }
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
const INK = { golden: '#6b4630', collie: '#2f2628', cat: '#6e564a' };
function toonMaterial(I, kind, light, outline, t = 0, len = 0, scale = 520) {
  const lin = (h) => new THREE.Color(h);
  const M = I.masks.slice(0, 12), pad = (a, f) => { const out = a.slice(); while (out.length < 12) out.push(f()); return out; };
  return new THREE.ShaderMaterial({
    uniforms: {
      uBase: { value: lin(I.base) }, uInk: { value: lin(INK[kind] || '#3a2a20') }, uLight: light, uOutline: { value: outline ? 0.0028 : 0 }, uT: { value: t }, uLen: { value: len }, uScale: { value: scale },
      uN: { value: M.length },
      uMC: { value: pad(M.map((m) => new THREE.Vector3(...m.c)), () => new THREE.Vector3()) },
      uMR: { value: pad(M.map((m) => new THREE.Vector3(...m.r)), () => new THREE.Vector3(1, 1, 1)) },
      uMCol: { value: pad(M.map((m) => lin(m.col)), () => new THREE.Color()) },
      uMS: { value: pad(M.map((m) => m.soft), () => 0) },
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    },
    vertexShader: TOON_VERT, fragmentShader: TOON_FRAG, fog: true, side: outline ? THREE.BackSide : THREE.FrontSide,
  });
}

function furMaterial(p, t, shared) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uT: { value: t }, uLen: { value: p.length * 0.6 }, uComb: { value: new THREE.Vector3(...p.comb) }, uDroop: { value: p.droop },
      uScale: { value: shared.scale }, uOcc: { value: p.occ }, uLight: shared.light,
      ...THREE.UniformsUtils.clone(THREE.UniformsLib.fog),
    },
    vertexShader: FUR_VERT, fragmentShader: FUR_FRAG, fog: true,
  });
}

// ------------------------------------------------------------------ the floor: where a pet can stand, and the way between two places
function makeFloor(f) {
  const raw = Uint8Array.from(atob(f.data), (c) => c.charCodeAt(0));
  const { nx, nz, cell } = f;
  // distance in cells to the nearest blocked cell, so each pet can keep its own clearance
  const dist = new Float32Array(nx * nz).fill(1e9);
  const q = [];
  for (let i = 0; i < raw.length; i++) if (!raw[i]) { dist[i] = 0; q.push(i); }
  for (let h = 0; h < q.length; h++) {
    const i = q[h], x = i % nx, z = (i / nx) | 0;
    for (const [dx, dz, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]]) {
      const X = x + dx, Z = z + dz; if (X < 0 || Z < 0 || X >= nx || Z >= nz) continue;
      const j = Z * nx + X, d = dist[i] + w; if (d < dist[j]) { dist[j] = d; q.push(j); }
    }
  }
  const toCell = (x, z) => [Math.round(x / cell - 0.5), Math.round(-z / cell - 0.5)];
  const toWorld = (cx, cz) => [(cx + 0.5) * cell, -(cz + 0.5) * cell];
  const free = (cx, cz, r) => cx >= 0 && cz >= 0 && cx < nx && cz < nz && dist[cz * nx + cx] * cell >= r;
  function nearestFree(x, z, r) {
    const [cx, cz] = toCell(x, z);
    for (let k = 0; k < 30; k++) for (let dz = -k; dz <= k; dz++) for (let dx = -k; dx <= k; dx++) {
      if (Math.max(Math.abs(dx), Math.abs(dz)) !== k) continue;
      if (free(cx + dx, cz + dz, r)) return toWorld(cx + dx, cz + dz);
    }
    return null;
  }
  function sight(a, b, r) {
    const [ax, az] = toCell(a[0], a[1]), [bx, bz] = toCell(b[0], b[1]);
    const n = Math.max(Math.abs(bx - ax), Math.abs(bz - az), 1);
    for (let k = 0; k <= n; k++) if (!free(Math.round(ax + ((bx - ax) * k) / n), Math.round(az + ((bz - az) * k) / n), r)) return false;
    return true;
  }
  function path(a, b, r) {
    const [sx, sz] = toCell(a[0], a[1]), [tx, tz] = toCell(b[0], b[1]);
    if (!free(tx, tz, r)) return null;
    const start = sz * nx + sx, goal = tz * nx + tx;
    const g = new Float32Array(nx * nz).fill(Infinity), from = new Int32Array(nx * nz).fill(-1), done = new Uint8Array(nx * nz);
    const open = [start]; g[start] = 0;
    const hfn = (i) => Math.hypot((i % nx) - tx, ((i / nx) | 0) - tz);
    let found = false, guard = 0;
    while (open.length && guard++ < 60000) {
      let bi = 0, bf = Infinity;
      for (let k = 0; k < open.length; k++) { const f_ = g[open[k]] + hfn(open[k]); if (f_ < bf) { bf = f_; bi = k; } }
      const i = open[bi]; open[bi] = open[open.length - 1]; open.pop();
      if (i === goal) { found = true; break; }
      if (done[i]) continue; done[i] = 1;
      const x = i % nx, z = (i / nx) | 0;
      for (const [dx, dz, w] of [[1, 0, 1], [-1, 0, 1], [0, 1, 1], [0, -1, 1], [1, 1, 1.414], [-1, 1, 1.414], [1, -1, 1.414], [-1, -1, 1.414]]) {
        const X = x + dx, Z = z + dz;
        if (!free(X, Z, i === start ? 0 : r)) continue;
        const j = Z * nx + X, ng = g[i] + w;
        if (ng < g[j]) { g[j] = ng; from[j] = i; open.push(j); }
      }
    }
    if (!found) return null;
    const cells = [];
    for (let i = goal; i !== -1; i = from[i]) cells.push(toWorld(i % nx, (i / nx) | 0));
    cells.reverse(); cells[0] = a; cells[cells.length - 1] = b;
    // pull the string: keep only the turns a straight walk cannot skip
    const out = [cells[0]];
    let k = 0;
    while (k < cells.length - 1) {
      let m = cells.length - 1;
      while (m > k + 1 && !sight(cells[k], cells[m], r * 0.9)) m--;
      out.push(cells[m]); k = m;
    }
    return out;
  }
  return { free, nearestFree, path };
}

// ------------------------------------------------------------------ the pets
export async function makePets({ scene, camera, small, files, info, reduceMotion, soundUrl }) {
  const loader = new GLTFLoader(); loader.setMeshoptDecoder(MeshoptDecoder);
  const floor = makeFloor(info.floor);
  const shared = { scale: small ? 520 : 660 };
  const SHELLS = small ? 7 : 12;
  const pets = [];
  const shadowTex = (() => {
    const c = document.createElement('canvas'); c.width = c.height = 64; const g = c.getContext('2d');
    const r = g.createRadialGradient(32, 32, 2, 32, 32, 32); r.addColorStop(0, 'rgba(0,0,0,0.55)'); r.addColorStop(0.55, 'rgba(0,0,0,0.25)'); r.addColorStop(1, 'rgba(0,0,0,0)');
    g.fillStyle = r; g.fillRect(0, 0, 64, 64); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; return t;
  })();
  const gltfs = await Promise.all(KINDS.map((k) => loader.loadAsync(files[k])));
  KINDS.forEach((kind, n) => {
    const gltf = gltfs[n], I = info[kind];
    const root = new THREE.Group(); root.name = kind; root.add(gltf.scene); scene.add(root);
    let body = null;
    gltf.scene.traverse((o) => {
      if (o.isSkinnedMesh) body = o;
      else if (o.isMesh) {
        const m = o.material;
        o.material = new THREE.MeshBasicMaterial({ map: m.map || null, color: m.map ? 0xffffff : m.color, vertexColors: !!o.geometry.attributes.color, fog: true });
        if (m.name === 'toon_glint') { o.material.color.setScalar(2.4); o.material.fog = false; }
        if (m.map) {
          // a glint on the wet eye, high on the side the room's light comes from
          const glint = new THREE.Mesh(new THREE.SphereGeometry(0.17, 10, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.2, 2.1, 2.0), fog: false }));
          glint.position.set(0.9, 0.36, 0.28); o.add(glint);
        }
      }
      o.frustumCulled = false;
    });
    // the file stores positions quantized; the masks and the fur pattern need them in metres, as posed at rest
    gltf.scene.updateMatrixWorld(true);              // the nodes' own transforms are the rest pose (pose() would hide the dequantization)
    {
      const pos = body.geometry.attributes.position, rest = new Float32Array(pos.count * 3), v = new THREE.Vector3();
      for (let i = 0; i < pos.count; i++) { v.fromBufferAttribute(pos, i); body.applyBoneTransform(i, v); rest[i * 3] = v.x; rest[i * 3 + 1] = v.y; rest[i * 3 + 2] = v.z; }
      body.geometry.setAttribute('rest', new THREE.BufferAttribute(rest, 3));
    }
    body.geometry.setAttribute('fur', body.geometry.attributes.color);
    body.geometry.deleteAttribute('color');
    const light = { value: I.style === 'toon' ? 0.8 : 0.66 };
    if (I.style === 'toon') {
      body.material = toonMaterial(I, kind, light, false);
      const ink = new THREE.SkinnedMesh(body.geometry, toonMaterial(I, kind, light, true));
      ink.position.copy(body.position); ink.quaternion.copy(body.quaternion); ink.scale.copy(body.scale);
      body.parent.add(ink); ink.bind(body.skeleton, body.bindMatrix); ink.frustumCulled = false;
      // a short coat over the cartoon body, so it has the same soft texture as the room
      const N = small ? 3 : 5, len = 0.0042;
      for (let i = 1; i <= N; i++) {
        const sh = new THREE.SkinnedMesh(body.geometry, toonMaterial(I, kind, light, false, i / N, len, small ? 420 : 520));
        sh.position.copy(body.position); sh.quaternion.copy(body.quaternion); sh.scale.copy(body.scale);
        body.parent.add(sh); sh.bind(body.skeleton, body.bindMatrix); sh.frustumCulled = false;
      }
    }
    for (let i = 0; i <= (I.style === 'toon' ? -1 : SHELLS); i++) {
      const t = i / SHELLS;
      const mesh = i === 0 ? body : new THREE.SkinnedMesh(body.geometry, null);
      mesh.material = furMaterial(I.fur, t, { scale: shared.scale, light });
      if (i > 0) {
        mesh.position.copy(body.position); mesh.quaternion.copy(body.quaternion); mesh.scale.copy(body.scale);
        body.parent.add(mesh); mesh.bind(body.skeleton, body.bindMatrix); mesh.frustumCulled = false;
      }
    }
    const shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false, color: 0x000000, opacity: 0.9, fog: false }));
    shadow.scale.set(I.size[0] * 0.85, 1, I.size[2] * 2.6); shadow.position.set(I.centre[0], 0.004, 0); shadow.renderOrder = 1; root.add(shadow);
    // something to aim a tap at
    const target = new THREE.Mesh(new THREE.BoxGeometry(I.size[0] * 0.8, I.size[1] * 0.95, Math.max(0.3, I.size[2] * 1.3)), new THREE.MeshBasicMaterial({ visible: false }));
    target.position.set(I.centre[0], I.size[1] * 0.5, 0); target.userData.pet = kind; root.add(target);
    const mixer = new THREE.AnimationMixer(gltf.scene);
    const clip = (name) => mixer.clipAction(gltf.animations.find((a) => a.name.endsWith('_' + name)));
    const act = { walk: clip('walk'), idle: clip('idle'), call: clip('call') };
    act.call.setLoop(THREE.LoopOnce, 1); act.call.clampWhenFinished = false;
    const bones = {}; gltf.scene.traverse((o) => { if (o.isBone) bones[o.name] = o; });
    const L = LIKES[kind];
    const start = floor.nearestFree(L.start[0], L.start[1], RADIUS[kind]) || L.start;
    root.position.set(start[0], 0, start[1]);
    const pet = { kind, root, mixer, act, bones, I, target, light, v: 0, walkLook: 0, heading: Math.random() * Math.PI * 2, state: 'idle', until: 2 + Math.random() * 4, path: null, cur: act.idle, look: 0 };
    root.rotation.y = pet.heading;
    act.idle.play(); act.idle.time = Math.random() * act.idle.getClip().duration;
    pets.push(pet);
  });

  function fadeTo(p, a, secs = 0.3) {
    if (p.cur === a) return;
    a.reset(); a.enabled = true; a.setEffectiveWeight(1); a.play();
    p.cur.crossFadeTo(a, secs, false); p.cur = a;
  }
  function pickSpot(p) {
    const L = LIKES[p.kind];
    for (let k = 0; k < 8; k++) {
      let x, z;
      if (Math.random() < 0.7) [x, z] = L.spots[(Math.random() * L.spots.length) | 0];
      else { x = L.box[0] + Math.random() * (L.box[1] - L.box[0]); z = L.box[2] + Math.random() * (L.box[3] - L.box[2]); }
      const s = floor.nearestFree(x, z, RADIUS[p.kind]); if (!s) continue;
      if (Math.hypot(s[0] - p.root.position.x, s[1] - p.root.position.z) < 1.2) continue;
      if (pets.some((o) => o !== p && Math.hypot(o.root.position.x - s[0], o.root.position.z - s[1]) < 1.1)) continue;
      const route = floor.path([p.root.position.x, p.root.position.z], s, RADIUS[p.kind]);
      if (route && route.length > 1) return route;
    }
    return null;
  }

  // the recordings: fetched once the house is up, decoded the first time someone taps
  const raw = {}, decoded = {};
  for (const k of KINDS) raw[k] = Promise.all(VOICE[k].files.map((f) => fetch(soundUrl(f)).then((r) => r.arrayBuffer()))).catch(() => null);
  function voiceOf(kind) {
    const ctx = A.audio(); if (!ctx) return Promise.resolve(null);
    if (!decoded[kind]) decoded[kind] = raw[kind].then((bufs) => bufs && Promise.all(bufs.map((b) => ctx.decodeAudioData(b.slice(0)))));
    return decoded[kind];
  }
  const ctxState = { bus: null };
  function speak(p, beats, pan) {
    const ctx = A.audio(); if (!ctx) return;
    const t0 = ctx.currentTime;                         // the call clip starts now
    voiceOf(p.kind).then((bufs) => {
      if (!bufs) return;
      if (!ctxState.bus) ctxState.bus = A.bus({ level: 1 });
      const out = ctx.createStereoPanner ? ctx.createStereoPanner() : ctx.createGain();
      if (out.pan) out.pan.value = THREE.MathUtils.clamp(pan * 0.7, -0.7, 0.7);
      const g = ctx.createGain(); g.gain.value = VOICE[p.kind].level; out.connect(g).connect(ctxState.bus.node);
      const order = Math.random() < 0.5 ? [0, 1] : [1, 0];
      let end = 0;
      beats.forEach((b, i) => {
        const src = ctx.createBufferSource(); src.buffer = bufs[order[i]];
        src.playbackRate.value = 1 + (Math.random() - 0.5) * 0.06;
        const at = Math.max(ctx.currentTime, t0 + b - 0.06);   // the bark's loudest moment lands on the head's beat
        src.connect(out); src.start(at); end = Math.max(end, at + src.buffer.duration);
      });
      setTimeout(() => { try { g.disconnect(); } catch (e) { /* gone */ } }, (end - ctx.currentTime + 0.5) * 1000);
    });
  }

  const tmpV = new THREE.Vector3(), tmpQ = new THREE.Quaternion(), pq = new THREE.Quaternion(), UP = new THREE.Vector3(0, 1, 0);
  function call(kind) {
    const p = pets.find((x) => x.kind === kind); if (!p || p.state === 'turn' || p.state === 'call') return;
    voiceOf(kind);
    p.state = 'turn'; p.path = null; p.callAt = performance.now();
    tmpV.copy(camera.position).sub(p.root.position);
    p.face = Math.atan2(tmpV.x, tmpV.z) - Math.PI / 2;     // the body's forward is its +x
  }

  // a point a little way ahead along the pet's way: the nearest point on the path, then `dist` further on
  function ahead(p, dist) {
    const P = p.path, pos = p.root.position;
    let best = Infinity, bi = 0, bt = 0;
    for (let i = Math.max(0, p.along - 1); i < P.length - 1; i++) {
      const ax = P[i][0], az = P[i][1], dx = P[i + 1][0] - ax, dz = P[i + 1][1] - az, L2 = dx * dx + dz * dz || 1e-9;
      const t = THREE.MathUtils.clamp(((pos.x - ax) * dx + (pos.z - az) * dz) / L2, 0, 1);
      const d = Math.hypot(ax + dx * t - pos.x, az + dz * t - pos.z);
      if (d < best) { best = d; bi = i; bt = t; }
    }
    p.along = bi;
    let i = bi, t = bt, need = dist, left = 0;
    // how much way is left from here to the end
    for (let k = bi; k < P.length - 1; k++) { const L = Math.hypot(P[k + 1][0] - P[k][0], P[k + 1][1] - P[k][1]); left += k === bi ? L * (1 - bt) : L; }
    while (i < P.length - 1) {
      const L = Math.hypot(P[i + 1][0] - P[i][0], P[i + 1][1] - P[i][1]), rest = L * (1 - t);
      if (rest >= need) { const u = t + need / (L || 1e-9); return { x: P[i][0] + (P[i + 1][0] - P[i][0]) * u, z: P[i][1] + (P[i + 1][1] - P[i][1]) * u, left: left + best * 0 }; }
      need -= rest; i++; t = 0;
    }
    const e = P[P.length - 1];
    return { x: e[0], z: e[1], left: Math.hypot(e[0] - pos.x, e[1] - pos.z) };
  }
  function turnToward(p, want, rate, dt) {
    let d = want - p.heading; d = Math.atan2(Math.sin(d), Math.cos(d));
    const step = THREE.MathUtils.clamp(d, -rate * dt, rate * dt); p.heading += step; return Math.abs(d);
  }

  // forward for a pet's body is +x in its own space: heading h faces (cos h, -sin h) in x, z
  function update(dt) {
    const any = { moving: false };
    for (const p of pets) {
      const pos = p.root.position;
      if (p.state === 'idle') {
        p.until -= dt;
        if (p.until <= 0 && !reduceMotion) {
          const route = pickSpot(p);
          if (route) { p.path = route; p.along = 0; p.state = 'walk'; p.v = 0; fadeTo(p, p.act.walk, 0.6); }
          else p.until = 2 + Math.random() * 3;
        }
      } else if (p.state === 'walk') {
        const G = GAIT[p.kind];
        const aim = ahead(p, G.ahead);
        const want = Math.atan2(-(aim.z - pos.z), aim.x - pos.x);
        const off = turnToward(p, want, G.turn * (0.5 + 0.5 * p.v), dt);
        // ease in from a standstill, ease out over the last half metre, and slow right down for a sharp turn
        const left = aim.left;
        const goalV = Math.min(1, left / 0.6) * (off > 1.2 ? 0.15 : off > 0.6 ? 0.55 : 1);
        p.v += THREE.MathUtils.clamp(goalV - p.v, -dt / 0.7, dt / 1.1);
        p.act.walk.timeScale = Math.max(0.1, p.v * G.pace);
        const step = p.I.speed * G.pace * p.v * dt;
        pos.x += Math.cos(p.heading) * step; pos.z -= Math.sin(p.heading) * step;
        p.walkLook = THREE.MathUtils.clamp(Math.atan2(Math.sin(want - p.heading), Math.cos(want - p.heading)) * 0.7, -0.5, 0.5);
        if (left < 0.06 || (left < 0.25 && p.v < 0.08)) {
          p.state = 'idle'; p.v = 0; p.walkLook = 0;
          p.until = G.rest[0] + Math.random() * (G.rest[1] - G.rest[0]);
          fadeTo(p, p.act.idle, 0.6);
        }
        any.moving = true;
      } else if (p.state === 'turn') {
        if (p.cur === p.act.walk) { fadeTo(p, p.act.idle, 0.3); p.v = 0; }
        const off = turnToward(p, p.face, 2.4, dt);
        if (off < 0.08 || performance.now() - p.callAt > 900) {
          p.state = 'call'; fadeTo(p, p.act.call, 0.15);
          tmpV.copy(pos).project(camera);
          speak(p, p.I.beats, tmpV.x);

        }
      } else if (p.state === 'call') {
        const c = p.act.call;
        if (c.time > c.getClip().duration - 0.15 || !c.isRunning()) { p.state = 'idle'; p.until = 3 + Math.random() * 4; fadeTo(p, p.act.idle, 0.3); }
      }
      p.root.rotation.y = p.heading;
      // a little dimmer in the kitchen and the foyer than by the fire
      const want = (pos.x > 14.6 ? 0.8 : pos.x < 3.7 ? 0.9 : 1.0) * (p.I.style === 'toon' ? 0.8 : 0.66);
      p.light.value += (want - p.light.value) * Math.min(1, dt * 2);
      p.mixer.update(dt);
      // look round at the visitor when they are near and the pet is standing
      tmpV.copy(camera.position).sub(pos);
      const near = tmpV.length() < 4.5 && p.state !== 'walk';
      let yaw = Math.atan2(tmpV.x, tmpV.z) - Math.PI / 2 - p.heading; yaw = Math.atan2(Math.sin(yaw), Math.cos(yaw));
      const goal = p.state === 'walk' ? (p.walkLook || 0) : near && Math.abs(yaw) < 1.9 ? THREE.MathUtils.clamp(yaw, -0.9, 0.9) : 0;
      p.look += (goal - p.look) * Math.min(1, dt * 3);
      if (Math.abs(p.look) > 0.01) {
        p.root.updateMatrixWorld(true);
        for (const [name, share] of [['neck', 0.4], ['head', 0.6]]) {
          const b = p.bones[name]; if (!b) continue;
          b.parent.getWorldQuaternion(pq);
          tmpQ.setFromAxisAngle(UP, p.look * share);
          b.quaternion.premultiply(pq.clone().invert().multiply(tmpQ).multiply(pq));
          b.updateMatrixWorld(true);
        }
      }
    }
    return any.moving;
  }

  // which pet a ray meets, if any
  const ray = new THREE.Raycaster();
  function hit(ndc) {
    ray.setFromCamera(ndc, camera);
    const h = ray.intersectObjects(pets.map((p) => p.target), false)[0];
    return h ? h.object.userData.pet : null;
  }
  function visible() {
    for (const p of pets) { tmpV.copy(p.root.position).setY(0.4).project(camera); if (tmpV.z < 1 && Math.abs(tmpV.x) < 1.2 && Math.abs(tmpV.y) < 1.2) return true; }
    return false;
  }
  return { pets, update, call, hit, visible };
}
