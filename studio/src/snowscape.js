// The view from the studio window in the holidays: a snowy village under a winter sky, seen
// from an upstairs room. Cottages with lit windows and smoking chimneys, a church, a lit tree in
// the square, street lamps, firs, hills and mountains, the moon, and snow falling at every depth.
//
// It is a small 3D world behind the back wall, so it shifts with the camera like a real view.
// A stencil mask the size of the window opening means it is only ever drawn through the glass:
// from above or the side, nothing of it shows over the walls. Everything out here is unlit; the
// moonlight and the snow's glow are worked into the colours, for night and for day.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as W from './wintertex.js';
import { rng } from './textures.js';

const GROUND = -5.2;                 // the street, well below the studio's floor
const MASK = { ref: 1 };

// Draw only where the window mask has marked the stencil.
function masked(mat, order = 12) {
  Object.assign(mat, {
    stencilWrite: true, stencilRef: MASK.ref, stencilFunc: THREE.EqualStencilFunc,
    stencilFail: THREE.KeepStencilOp, stencilZFail: THREE.KeepStencilOp, stencilZPass: THREE.KeepStencilOp,
  });
  mat.userData.order = order;
  return mat;
}
const place = (mesh, order) => { mesh.renderOrder = order ?? mesh.material.userData.order ?? 12; mesh.castShadow = false; mesh.receiveShadow = false; mesh.frustumCulled = false; return mesh; };

const hex = (c) => new THREE.Color(c);
// colours in display space: the light of the moon at night, of a grey winter sky by day
const MOON = new THREE.Vector3(-0.45, 0.62, 0.64).normalize();
const SUN = new THREE.Vector3(0.3, 0.9, 0.3).normalize();
function lit(albedo, n, night) {
  const a = hex(albedo);
  if (night) {
    // a cool moonlit key over a deep blue ambient
    const k = Math.max(0, n.dot(MOON)), up = Math.max(0, n.y);
    return new THREE.Color(
      a.r * (0.13 + 0.05 * up + 0.4 * k),
      a.g * (0.16 + 0.06 * up + 0.45 * k),
      a.b * (0.21 + 0.06 * up + 0.43 * k));
  }
  const k = 0.55 + 0.45 * Math.max(0, n.dot(SUN));
  return new THREE.Color(Math.min(1, a.r * k * 1.02), Math.min(1, a.g * k * 1.03), Math.min(1, a.b * k * 1.06));
}

// The solid parts of the scene: every face gets a night colour and a day colour from its own
// albedo and facing; the shader mixes them and fades distant things into the haze.
function scenery() {
  const parts = [];
  const add = (geo, albedo, matrix) => {
    let g = geo.index ? geo.toNonIndexed() : geo.clone();
    if (matrix) g.applyMatrix4(matrix);
    g.computeVertexNormals();
    const pos = g.attributes.position, nor = g.attributes.normal;
    const cn = new Float32Array(pos.count * 3), cd = new Float32Array(pos.count * 3);
    const n = new THREE.Vector3();
    for (let i = 0; i < pos.count; i++) {
      n.fromBufferAttribute(nor, i);
      const an = lit(albedo, n, true), ad = lit(albedo, n, false);
      cn.set([an.r, an.g, an.b], i * 3); cd.set([ad.r, ad.g, ad.b], i * 3);
    }
    const out = new THREE.BufferGeometry();
    out.setAttribute('position', pos);
    out.setAttribute('colorNight', new THREE.BufferAttribute(cn, 3));
    out.setAttribute('colorDay', new THREE.BufferAttribute(cd, 3));
    parts.push(out);
  };
  return { add, parts };
}

const shared = { day: { value: 0 }, time: { value: 0 }, scale: { value: 600 } };

function solidMaterial() {
  return masked(new THREE.ShaderMaterial({
    uniforms: { day: shared.day, hazeNight: { value: hex('#2a3556') }, hazeDay: { value: hex('#dde3ea') } },
    vertexShader: `attribute vec3 colorNight; attribute vec3 colorDay; uniform float day; varying vec3 vColor; varying float vDist;
      void main(){ vColor = mix(colorNight, colorDay, day); vec4 mv = modelViewMatrix * vec4(position,1.0); vDist = -mv.z; gl_Position = projectionMatrix * mv; }`,
    fragmentShader: `uniform float day; uniform vec3 hazeNight; uniform vec3 hazeDay; varying vec3 vColor; varying float vDist;
      void main(){ float h = smoothstep(30.0, 260.0, vDist) * 0.78; gl_FragColor = vec4(mix(vColor, mix(hazeNight, hazeDay, day), h), 1.0); }`,
    side: THREE.DoubleSide,
  }), 12);
}

// A textured backdrop (sky, a ridge of hills) that cross-fades between a night and a day picture.
function backdropMaterial(night, day, { transparent = false, haze = 0 } = {}) {
  return masked(new THREE.ShaderMaterial({
    transparent, depthWrite: !transparent,
    uniforms: { day: shared.day, mapN: { value: night }, mapD: { value: day }, haze: { value: haze }, hazeNight: { value: hex('#2a3556') }, hazeDay: { value: hex('#dde3ea') } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }',
    fragmentShader: `uniform float day; uniform sampler2D mapN; uniform sampler2D mapD; uniform float haze; uniform vec3 hazeNight; uniform vec3 hazeDay; varying vec2 vUv;
      void main(){ vec4 n = texture2D(mapN, vUv), d = texture2D(mapD, vUv); vec4 c = mix(n, d, day);
        c.rgb = mix(c.rgb, mix(hazeNight, hazeDay, day), haze);
        if (c.a < 0.02) discard; gl_FragColor = c; }`,
  }), transparent ? 13 : 11);
}

// Round soft points: lamp glows, lit-window glows, smoke and snow. size is in world units.
function pointsMaterial({ map, blending = THREE.AdditiveBlending, fallSpeed = 0, opacityDay = 0.2, drift = 0, rise = 0, order = 14, alpha = 1, twinkle = 0 } = {}) {
  return masked(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending,
    uniforms: { map: { value: map }, day: shared.day, time: shared.time, scale: shared.scale, fall: { value: fallSpeed }, drift: { value: drift }, rise: { value: rise }, opacityDay: { value: opacityDay }, alpha: { value: alpha }, twinkle: { value: twinkle } },
    vertexShader: `attribute float size; attribute vec3 color; attribute float phase; attribute vec2 span;
      uniform float time; uniform float scale; uniform float fall; uniform float drift; uniform float rise; uniform float twinkle;
      varying vec3 vColor; varying float vFade;
      void main(){
        vec3 p = position; vFade = 1.0;
        // string lights and stars: each one breathes at its own pace
        vFade *= mix(1.0, 0.5 + 0.5 * sin(time * (0.8 + phase * 2.4) + phase * 60.0) * 0.9 + 0.05, twinkle);
        if (fall > 0.0) {
          // snow: fall through a column [span.x, span.y] and wrap round, swaying as it goes
          float h = span.y - span.x;
          p.y = span.x + mod(p.y - span.x - time * fall * (0.6 + phase * 0.8), h);
          p.x += sin(time * (0.4 + phase) + phase * 40.0) * drift + time * 0.25 * fall * 0.0;
          p.z += cos(time * (0.3 + phase * 0.5) + phase * 20.0) * drift * 0.6;
          vFade = smoothstep(0.0, 0.08, (p.y - span.x) / h);
        }
        if (rise > 0.0) {
          // smoke: drift up a few metres and thin out
          float k = mod(time * rise * (0.7 + phase * 0.5) + phase * 8.0, 1.0);
          p.y += k * 7.0; p.x += k * k * 3.0 + sin(time + phase * 9.0) * 0.3;
          vFade = sin(k * 3.14159) * (1.0 - k);
        }
        vColor = color;
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_PointSize = size * (1.0 + (rise > 0.0 ? mod(time * rise * (0.7 + phase * 0.5) + phase * 8.0, 1.0) * 2.5 : 0.0)) * scale / max(0.1, -mv.z);
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `uniform sampler2D map; uniform float day; uniform float opacityDay; uniform float alpha; varying vec3 vColor; varying float vFade;
      void main(){ vec4 t = texture2D(map, gl_PointCoord); float a = t.a * vFade * mix(1.0, opacityDay, day) * alpha; if (a < 0.01) discard; gl_FragColor = vec4(vColor * t.rgb, a); }`,
  }), order);
}

function pointCloud(list, material) {
  const n = list.length, pos = new Float32Array(n * 3), col = new Float32Array(n * 3), size = new Float32Array(n), phase = new Float32Array(n), span = new Float32Array(n * 2);
  list.forEach((p, i) => {
    pos.set([p.x, p.y, p.z], i * 3);
    const c = hex(p.color || '#ffffff'); col.set([c.r, c.g, c.b], i * 3);
    size[i] = p.size; phase[i] = p.phase ?? 0; span.set(p.span || [0, 0], i * 2);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  g.setAttribute('color', new THREE.BufferAttribute(col, 3));
  g.setAttribute('size', new THREE.BufferAttribute(size, 1));
  g.setAttribute('phase', new THREE.BufferAttribute(phase, 1));
  g.setAttribute('span', new THREE.BufferAttribute(span, 2));
  return place(new THREE.Points(g, material));
}

// A gabled roof: a prism along x, with its ridge at height h over a w x d footprint.
function roofGeo(w, d, h, over = 0.35) {
  const s = new THREE.Shape();
  s.moveTo(-d / 2 - over, 0); s.lineTo(0, h); s.lineTo(d / 2 + over, 0); s.lineTo(d / 2 + over, -0.18); s.lineTo(0, h - 0.24); s.lineTo(-d / 2 - over, -0.18); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w + over * 2, bevelEnabled: false });
  g.translate(0, 0, -(w + over * 2) / 2); g.rotateY(Math.PI / 2);
  return g;
}
// the wall filling the gable under a roof
function gableGeo(w, d, h) {
  const s = new THREE.Shape();
  s.moveTo(-d / 2, 0); s.lineTo(0, h - 0.06); s.lineTo(d / 2, 0); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w, bevelEnabled: false });
  g.translate(0, 0, -w / 2); g.rotateY(Math.PI / 2);
  return g;
}
// the snow on a roof: a softer, slightly lifted copy of its top
function roofSnowGeo(w, d, h, over = 0.35) {
  const s = new THREE.Shape();
  s.moveTo(-d / 2 - over - 0.05, 0.02); s.lineTo(0, h + 0.2); s.lineTo(d / 2 + over + 0.05, 0.02); s.lineTo(d / 2 + over - 0.1, 0.12); s.lineTo(0, h + 0.05); s.lineTo(-d / 2 - over + 0.1, 0.12); s.closePath();
  const g = new THREE.ExtrudeGeometry(s, { depth: w + over * 2 + 0.1, bevelEnabled: true, bevelSize: 0.08, bevelThickness: 0.08, bevelSegments: 2 });
  g.translate(0, 0, -(w + over * 2 + 0.1) / 2); g.rotateY(Math.PI / 2);
  return g;
}

export function buildSnowscape({ window: win }) {
  const g = new THREE.Group();
  const r = rng(2412);
  const S = scenery();
  const m4 = new THREE.Matrix4();
  const at = (x, y, z, ry = 0, sx = 1, sy = 1, sz = 1) => m4.clone().compose(new THREE.Vector3(x, y, z), new THREE.Quaternion().setFromEuler(new THREE.Euler(0, ry, 0)), new THREE.Vector3(sx, sy, sz));
  const glows = [], smoke = [], windows = [], bulbs = [], spills = [];
  const WARMS = ['#ffd9a0', '#ffe6b8', '#ffcf85', '#fff0d0'], MERRY = ['#ff5a4e', '#5fd38b', '#ffc244', '#6e9bff', '#ffd9a0', '#ff8ac0'];
  // a string of bulbs along points; sag drops each span between them a little
  const strand = (pts, colors, size = 0.42, each = 0.42, sag = 0) => {
    for (let i = 0; i < pts.length - 1; i++) {
      const a = pts[i], b = pts[i + 1], n = Math.max(1, Math.round(a.distanceTo(b) / each));
      for (let k = 0; k < n; k++) { const t = k / n; const p = a.clone().lerp(b, t); p.y -= Math.sin(t * Math.PI) * sag; bulbs.push({ x: p.x, y: p.y, z: p.z, size, color: colors[Math.floor(r() * colors.length)], phase: r() }); }
    }
  };
  const windowGeos = [];

  // ---------------------------------------------------------------- the mask
  const { x0, x1, y0, y1 } = win.rect;
  const maskMat = new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false, stencilWrite: true, stencilRef: MASK.ref, stencilFunc: THREE.AlwaysStencilFunc, stencilZPass: THREE.ReplaceStencilOp });
  const mask = new THREE.Mesh(new THREE.PlaneGeometry(x1 - x0, y1 - y0), maskMat);
  mask.position.set((x0 + x1) / 2, (y0 + y1) / 2, -5.29); mask.renderOrder = 10;
  g.add(mask);

  // ---------------------------------------------------------------- sky, moon, mountains
  const sky = place(new THREE.Mesh(new THREE.PlaneGeometry(2400, 1000), backdropMaterial(W.winterSkyTexture(false), W.winterSkyTexture(true))));
  sky.position.set(0, 330, -560); g.add(sky);
  const moonMat = masked(new THREE.MeshBasicMaterial({ map: W.moonTexture(), transparent: true, depthWrite: false, toneMapped: false, blending: THREE.AdditiveBlending }), 13);
  const moon = place(new THREE.Mesh(new THREE.PlaneGeometry(120, 120), moonMat)); moon.position.set(-80, 118, -540); g.add(moon);
  const ridges = [
    { seed: 3, z: -470, w: 1800, h: 180, y: -45, peaks: 7, snowline: 0.3, forest: false, haze: 0.45 },
    { seed: 8, z: -300, w: 1100, h: 110, y: -40, peaks: 6, snowline: 0.45, forest: true, haze: 0.28 },
    { seed: 13, z: -170, w: 640, h: 40, y: -10, peaks: 5, snowline: 0.6, forest: true, haze: 0.12 },
  ];
  ridges.forEach((d) => {
    const mesh = place(new THREE.Mesh(new THREE.PlaneGeometry(d.w, d.h), backdropMaterial(
      W.ridgeTexture(d.seed, { peaks: d.peaks, snowline: d.snowline, forest: d.forest, night: true }),
      W.ridgeTexture(d.seed, { peaks: d.peaks, snowline: d.snowline, forest: d.forest, night: false }), { transparent: true, haze: d.haze })));
    mesh.position.set(0, d.y + d.h / 2, d.z); g.add(mesh);
  });

  // ---------------------------------------------------------------- the ground
  // a wide snowfield, rolling gently up into the hills
  const groundGeo = new THREE.PlaneGeometry(900, 420, 90, 60); groundGeo.rotateX(-Math.PI / 2);
  {
    const p = groundGeo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      const x = p.getX(i), z = p.getZ(i) - 215;            // z from about -5 to -425
      const far = Math.max(0, -z - 70) / 120;
      p.setY(i, GROUND + Math.sin(x * 0.05 + z * 0.03) * 0.5 * far + Math.max(0, -z - 90) * 0.06 + Math.sin(x * 0.013) * 2 * far);
      p.setZ(i, z);
    }
    groundGeo.computeVertexNormals();
  }
  const snowMat = masked(new THREE.ShaderMaterial({
    uniforms: { day: shared.day, map: { value: W.snowGroundTexture() }, pools: { value: [] }, square: { value: new THREE.Vector2() } },
    vertexShader: 'varying vec2 vUv; varying float vDist; varying vec3 vW; void main(){ vUv = position.xz * 0.06; vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 mv = viewMatrix * w; vDist = -mv.z; gl_Position = projectionMatrix * mv; }',
    fragmentShader: `uniform float day; uniform sampler2D map; uniform vec2 pools[7]; uniform vec2 square; varying vec2 vUv; varying float vDist; varying vec3 vW;
      void main(){ vec3 t = texture2D(map, vUv).rgb;
        vec3 night = vec3(0.32, 0.37, 0.49) * t; vec3 dayc = vec3(0.93, 0.95, 0.98) * t;
        // warm pools of light round the square and along the lane
        float pool = 0.0;
        pool += 0.55 * exp(-pow(length(vW.xz - square) / 7.0, 2.0));
        for (int i = 0; i < 7; i++) pool += 0.5 * exp(-pow(length(vW.xz - pools[i]) / 3.4, 2.0));
        night += vec3(1.0, 0.68, 0.34) * pool * 0.5;
        vec3 c = mix(night, dayc, day);
        float h = smoothstep(40.0, 300.0, vDist) * 0.7; c = mix(c, mix(vec3(0.17,0.21,0.34), vec3(0.87,0.89,0.92), day), h);
        gl_FragColor = vec4(c, 1.0); }`,
  }), 11);
  const ground = place(new THREE.Mesh(groundGeo, snowMat)); g.add(ground);

  // a lane leading away from under the window, trodden darker, with lamps on alternate sides
  const laneX = (z) => 1.5 + 3.5 * Math.sin((-z - 8) * 0.045);
  const lane = [];
  for (let z = -6; z > -200; z -= 2.5) lane.push([laneX(z), z]);
  const laneGeo = new THREE.BufferGeometry();
  {
    const v = [];
    for (let i = 0; i < lane.length - 1; i++) {
      const [ax, az] = lane[i], [bx, bz] = lane[i + 1], w = 1.6;
      v.push(ax - w, 0, az, bx - w, 0, bz, bx + w, 0, bz, ax - w, 0, az, bx + w, 0, bz, ax + w, 0, az);
    }
    laneGeo.setAttribute('position', new THREE.Float32BufferAttribute(v, 3));
    laneGeo.translate(0, GROUND + 0.04, 0);
  }
  S.add(laneGeo, '#b7c0d2');
  const lamps = [-17, -29, -41, -53, -65, -79, -94].map((z, i) => ({ x: laneX(z) + (i % 2 ? -2.4 : 2.4), z }));
  const square = { x: -7.5, z: -52 };

  // ---------------------------------------------------------------- cottages
  const walls = ['#e9dcc3', '#d9b9a0', '#c8d2c0', '#e7d6b7', '#b9787a', '#d8c9a9', '#a9b8c4', '#e3cfae'];
  const doorGeo = new THREE.BoxGeometry(0.9, 1.7, 0.1);
  // houses along both sides of the lane, gable ends toward the window, and more beyond
  const houses = [];
  [-60, -72, -85, -98, -112, -127, -143].forEach((z, k) => {
    [-1, 1].forEach((side) => {
      const x = laneX(z) + side * (6.5 + r() * 3.5), zz = z + (r() - 0.5) * 4;
      if (Math.hypot(x - square.x, zz - square.z) < 9) return;
      houses.push([x, zz, side < 0 ? Math.PI / 2 : -Math.PI / 2, 5.5 + r() * 1.5, 3.9 + r() * 0.9, 4.3 + r() * 0.8]);
    });
  });
  for (let k = 0; k < 14; k++) {
    const z = -48 - r() * 105, side = r() < 0.5 ? -1 : 1, x = laneX(z) + side * (17 + r() * 22);
    houses.push([x, z, (r() - 0.5) * 0.8, 5.5 + r() * 1.5, 3.9 + r() * 0.9, 4.3 + r() * 0.8]);
  }
  houses.forEach(([x, z, ry, w, h, d], i) => {
    const y = GROUND, wall = walls[i % walls.length];
    const rh = d * 0.55;
    S.add(new THREE.BoxGeometry(w, h, d), wall, at(x, y + h / 2, z, ry));
    S.add(gableGeo(w, d, rh), wall, at(x, y + h, z, ry));
    S.add(roofGeo(w, d, rh), '#5a3e33', at(x, y + h, z, ry));
    S.add(roofSnowGeo(w, d, rh), '#f4f7ff', at(x, y + h, z, ry));
    // chimney with a cap of snow, and smoke
    const cx = (r() - 0.5) * w * 0.5, cz = d * 0.18;
    const ch = new THREE.Vector3(cx, h + rh * 0.75, cz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry).add(new THREE.Vector3(x, y, z));
    S.add(new THREE.BoxGeometry(0.7, 1.8, 0.7), '#7d5a4a', at(ch.x, ch.y + 0.5, ch.z, ry));
    S.add(new THREE.BoxGeometry(0.9, 0.22, 0.9), '#f4f7ff', at(ch.x, ch.y + 1.48, ch.z, ry));
    if (i % 3 !== 2) for (let k = 0; k < 10; k++) smoke.push({ x: ch.x, y: ch.y + 1.6, z: ch.z, size: 1.1 + r() * 0.6, color: '#8e98b4', phase: r() });
    // lit windows on the front, which faces the lane
    const face = new THREE.Vector3(0, 0, 1).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    const side = new THREE.Vector3(1, 0, 0).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry);
    const put = (along, up, out, normal, ww = 0.95, hh = 1.15) => {
      const p = new THREE.Vector3(x, y, z).addScaledVector(side, along).addScaledVector(normal, out); p.y += up;
      const q = new THREE.PlaneGeometry(ww, hh);
      q.lookAt(normal); q.translate(p.x, p.y, p.z);
      windowGeos.push(q);
      glows.push({ x: p.x + normal.x * 0.4, y: p.y, z: p.z + normal.z * 0.4, size: 2.4, color: '#ffb760' });
      if (up < h * 0.5) spills.push({ x: p.x + normal.x * 1.3, z: p.z + normal.z * 1.3, a: Math.atan2(normal.x, normal.z) });
    };
    const lights = 2 + (i % 3);
    for (let k = 0; k < lights; k++) {
      const along = (k - (lights - 1) / 2) * (w / (lights + 0.6));
      if (lights > 2 && k === Math.floor(lights / 2)) continue;
      put(along, h * (k % 2 ? 0.62 : 0.4), d / 2 + 0.02, face);
    }
    // the end wall that looks toward the window gets a window too, and some one up in the gable
    if (Math.abs(side.z) > 0.5) {
      const endN = side.clone().multiplyScalar(side.z > 0 ? 1 : -1);
      const pEnd = new THREE.Vector3(x, y, z).addScaledVector(endN, w / 2 + 0.02);
      [[h * 0.42, 1.0, 1.15], [h + rh * 0.36, 0.7, 0.8]].forEach(([up, ww, hh], k2) => {
        if (k2 === 1 && i % 2) return;
        const q = new THREE.PlaneGeometry(ww, hh); q.lookAt(endN); q.translate(pEnd.x, pEnd.y + up, pEnd.z);
        windowGeos.push(q);
        glows.push({ x: pEnd.x + endN.x * 0.4, y: pEnd.y + up, z: pEnd.z + endN.z * 0.4, size: 2.6, color: '#ffb760' });
        if (!k2) spills.push({ x: pEnd.x + endN.x * 1.3, z: pEnd.z + endN.z * 1.3, a: Math.atan2(endN.x, endN.z) });
      });
    }
    // Christmas lights under the eaves, and up and over the gable that faces the window
    const L = (lx, ly, lz) => new THREE.Vector3(lx, ly, lz).applyAxisAngle(new THREE.Vector3(0, 1, 0), ry).add(new THREE.Vector3(x, y, z));
    const colors = i % 2 ? MERRY : WARMS, over = 0.35;
    const eave = [];
    for (let k = 0; k <= 4; k++) eave.push(L(-(w / 2 + over) + (k / 4) * (w + 2 * over), h - 0.14, d / 2 + over - 0.06));
    strand(eave, colors, 0.56, 0.4, 0.16);
    if (Math.abs(side.z) > 0.5) {
      const ex = (side.z > 0 ? 1 : -1) * (w / 2 + over + 0.04);
      strand([L(ex, h - 0.1, -(d / 2 + over)), L(ex, h + rh - 0.05, 0), L(ex, h - 0.1, d / 2 + over)], colors, 0.56, 0.36);
    }
    // a door with a wreath
    const door = new THREE.Vector3(x, y + 0.85, z).addScaledVector(face, d / 2 + 0.05).addScaledVector(side, lights > 2 ? 0 : w * 0.3);
    S.add(doorGeo, ['#6b2a2a', '#2f4a3c', '#3b3a52'][i % 3], at(door.x, door.y, door.z, ry));
    S.add(new THREE.TorusGeometry(0.22, 0.08, 6, 12), '#2f5a3c', at(door.x + face.x * 0.08, door.y + 0.35, door.z + face.z * 0.08, ry));
    // snow piled against the front wall
    S.add(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#f4f7ff', at(x + face.x * (d / 2), y - 0.05, z + face.z * (d / 2), ry, w * 0.55, 0.35, 0.6));
  });

  // ---------------------------------------------------------------- the church
  {
    const x = -21, z = -88, y = GROUND;
    S.add(new THREE.BoxGeometry(8, 7, 14), '#d8cfbf', at(x, y + 3.5, z, 0.1));
    S.add(roofGeo(14, 8, 4.5, 0.4), '#4b3a36', at(x, y + 7, z, 0.1 + Math.PI / 2));
    S.add(roofSnowGeo(14, 8, 4.5, 0.4), '#f4f7ff', at(x, y + 7, z, 0.1 + Math.PI / 2));
    S.add(new THREE.BoxGeometry(4, 15, 4), '#d8cfbf', at(x + 0.5, y + 7.5, z + 8, 0.1));
    S.add(new THREE.ConeGeometry(3.1, 9, 4), '#4b3a36', at(x + 0.5, y + 19.5, z + 8, 0.1 + Math.PI / 4));
    S.add(new THREE.ConeGeometry(3.2, 3, 4), '#f4f7ff', at(x + 0.5, y + 16.3, z + 8, 0.1 + Math.PI / 4));
    [[-2.2, 3.2], [0, 3.2], [2.2, 3.2]].forEach(([dx, dy]) => {
      const p = new THREE.Vector3(x + dx, y + dy, z + 7.05);
      const q = new THREE.PlaneGeometry(0.9, 2.2); q.translate(p.x, p.y, p.z); windowGeos.push(q);
      glows.push({ x: p.x, y: p.y, z: p.z + 0.6, size: 3, color: '#ffc77a' });
    });
    const q = new THREE.CircleGeometry(0.8, 16); q.translate(x + 0.5, y + 12, z + 10.05); windowGeos.push(q);
    glows.push({ x: x + 0.5, y: y + 12, z: z + 10.6, size: 3.5, color: '#ffd28a' });
  }

  // ---------------------------------------------------------------- firs, dusted with snow
  // a few cone shapes with ragged hems, so the tiers read as boughs
  const firShapes = [0, 1, 2, 3].map((v) => {
    const geo = new THREE.ConeGeometry(1, 1, 14, 1, true), p = geo.attributes.position;
    for (let i = 0; i < p.count; i++) {
      if (p.getY(i) > -0.49) continue;
      const a = Math.atan2(p.getZ(i), p.getX(i)), k = 0.8 + 0.18 * Math.sin(a * 7 + v * 2) + 0.08 * Math.sin(a * 13 + v);
      p.setX(i, p.getX(i) * k); p.setZ(i, p.getZ(i) * k); p.setY(i, -0.5 - 0.06 * Math.sin(a * 7 + v * 2));
    }
    geo.computeVertexNormals();
    return geo;
  });
  const firGeo = firShapes[0];
  const firSpots = [];
  const fir = (x, z, h, snow = 0.5) => {
    const y = GROUND + (z < -90 ? Math.max(0, -z - 90) * 0.06 : 0);
    S.add(new THREE.CylinderGeometry(0.15 * h * 0.1, 0.2 * h * 0.1, h * 0.15, 5), '#3a2a20', at(x, y + h * 0.07, z));
    for (let k = 0; k < 4; k++) {
      const rr = h * (0.3 - k * 0.062), hh = h * (0.38 - k * 0.045), yy = y + h * (0.1 + k * 0.2) + hh / 2;
      const shape = firShapes[Math.floor(r() * 4)];
      S.add(shape, '#24443a', at(x, yy, z, r() * 3, rr, hh, rr));
      if (k === 3 || r() < 0.5 + snow * 0.3) S.add(firShapes[Math.floor(r() * 4)], '#cdd6e8', at(x, yy + hh * 0.26, z, r() * 3, rr * (0.55 + snow * 0.2), hh * 0.55, rr * (0.55 + snow * 0.2)));
    }
    firSpots.push({ x, z, h, y });
  };
  for (let i = 0; i < 190; i++) {
    const z = -14 - Math.pow(r(), 0.8) * 150, x = (r() - 0.5) * (60 + -z * 1.4);
    // keep the lane, the square and the near snow open
    if (Math.abs(x - laneX(z)) < (z > -30 ? 16 : z > -64 ? 10.5 : 5.5)) continue;
    if (Math.hypot(x - square.x, z - square.z) < 8) continue;
    if (houses.some(([hx, hz, , w, , d]) => Math.abs(hx - x) < w * 0.8 && Math.abs(hz - z) < d * 0.9)) continue;
    fir(x, z, 4 + r() * 6 + (-z > 80 ? 3 : 0), r());
  }

  // ---------------------------------------------------------------- the square and its tree
  const tree = { x: square.x, z: square.z, h: 11 };
  {
    const y = GROUND;
    S.add(new THREE.CylinderGeometry(2.4, 2.6, 0.5, 16), '#8b8f9c', at(tree.x, y + 0.25, tree.z));
    S.add(new THREE.CylinderGeometry(2.5, 2.5, 0.12, 16), '#f4f7ff', at(tree.x, y + 0.56, tree.z));
    for (let k = 0; k < 5; k++) {
      const rr = 3.4 - k * 0.62, hh = 3.4 - k * 0.25, yy = y + 1.2 + k * 1.8 + hh / 2;
      S.add(firShapes[k % 4], '#1c3628', at(tree.x, yy, tree.z, k, rr, hh, rr));
      S.add(firShapes[(k + 1) % 4], '#eef3ff', at(tree.x, yy + hh * 0.24, tree.z, k + 0.3, rr * 0.66, hh * 0.55, rr * 0.66));
    }
    // a spiral of bulbs and a star
    const bulbs = ['#ffd28a', '#ff7b6a', '#ffe9c2', '#8fe0b0', '#ffc15a'];
    for (let k = 0; k < 120; k++) {
      const t = k / 120, yy = y + 1.4 + t * 9, rr = (3.3 - t * 3.1) + 0.15, a = t * Math.PI * 2 * 6;
      glows.push({ x: tree.x + Math.cos(a) * rr, y: yy, z: tree.z + Math.sin(a) * rr, size: 1.05, color: bulbs[k % bulbs.length], phase: r() });
    }
    // the tree's own warm haze on the falling snow
    [[3, 10, '#6a3c16'], [6, 7, '#4a2a10'], [9, 6, '#3a2008']].forEach(([yy, size, color]) => glows.push({ x: tree.x, y: y + yy, z: tree.z + 1.5, size, color }));
    glows.push({ x: tree.x, y: y + 11.6, z: tree.z, size: 5, color: '#ffe2a0' });
    glows.push({ x: tree.x, y: y + 11.6, z: tree.z, size: 1.4, color: '#fff6dc' });
  }

  // ---------------------------------------------------------------- street lamps along the lane
  lamps.forEach(({ x, z }) => {
    const y = GROUND;
    S.add(new THREE.CylinderGeometry(0.07, 0.1, 3.6, 6), '#20242c', at(x, y + 1.8, z));
    S.add(new THREE.BoxGeometry(0.5, 0.55, 0.5), '#20242c', at(x, y + 3.75, z));
    S.add(new THREE.BoxGeometry(0.62, 0.12, 0.62), '#f4f7ff', at(x, y + 4.08, z));
    glows.push({ x, y: y + 3.72, z, size: 3.6, color: '#ffb85c' });
    glows.push({ x, y: y + 3.72, z, size: 0.8, color: '#fff3d6' });
    S.add(new THREE.TorusGeometry(0.32, 0.11, 6, 14), '#2f5a3c', at(x, y + 2.75, z + 0.12));
    S.add(new THREE.BoxGeometry(0.22, 0.16, 0.05), '#a32228', at(x, y + 2.45, z + 0.2));
  });
  // festoons of bulbs zigzagging across the lane from lamp to lamp
  for (let i = 0; i < lamps.length - 1; i++) {
    const a = lamps[i], b = lamps[i + 1];
    strand([new THREE.Vector3(a.x, GROUND + 3.95, a.z), new THREE.Vector3(b.x, GROUND + 3.95, b.z)], i % 2 ? MERRY : WARMS, 0.62, 0.7, 0.9);
  }

  snowMat.uniforms.pools.value = lamps.map(({ x, z }) => new THREE.Vector2(x, z));
  snowMat.uniforms.square.value.set(square.x, square.z);

  // ---------------------------------------------------------------- dressed for Christmas
  // a handful of firs along the lane wear lights and a star
  firSpots.filter((f) => f.z < -28 && f.z > -118 && Math.abs(f.x - laneX(f.z)) < 17).slice(0, 10).forEach((f, n) => {
    const turns = 3.5, count = Math.round(f.h * 5), colors = n % 3 ? MERRY : WARMS;
    for (let k = 0; k < count; k++) {
      const t = k / count, yy = f.y + f.h * (0.14 + t * 0.78), rr = f.h * 0.3 * (1 - t * 0.85) + 0.1, a = t * Math.PI * 2 * turns + n;
      bulbs.push({ x: f.x + Math.cos(a) * rr, y: yy, z: f.z + Math.sin(a) * rr, size: 0.4, color: colors[k % colors.length], phase: r() });
    }
    glows.push({ x: f.x, y: f.y + f.h * 0.95, z: f.z, size: 1.6, color: '#ffe2a0' });
  });

  // two lit firs in the near snow, either side of the lane
  [[-6.8, -24, 6.5], [10.2, -21, 6]].forEach(([x, z, h], n) => {
    fir(x, z, h, 0.8);
    const f = firSpots[firSpots.length - 1], count = 46;
    for (let k = 0; k < count; k++) {
      const t = k / count, yy = f.y + h * (0.14 + t * 0.78), rr = h * 0.3 * (1 - t * 0.85) + 0.1, a = t * Math.PI * 2 * 4 + n;
      bulbs.push({ x: x + Math.cos(a) * rr, y: yy, z: z + Math.sin(a) * rr, size: 0.45, color: (n ? MERRY : WARMS)[k % 4], phase: r() });
    }
    glows.push({ x, y: f.y + h * 0.95, z, size: 1.8, color: '#ffe2a0' });
  });

  // a snowman by the square, in a red scarf and a black hat
  {
    const x = square.x + 4.4, z = square.z + 3.2, y = GROUND;
    [[0.78, 0.7], [0.56, 1.85], [0.4, 2.7]].forEach(([rad, yy]) => S.add(new THREE.SphereGeometry(rad, 28, 20), '#f4f7ff', at(x, y + yy, z)));
    S.add(new THREE.ConeGeometry(0.08, 0.42, 8).rotateX(Math.PI / 2), '#e07a2c', at(x, y + 2.7, z + 0.55));
    [[-0.14, 2.82], [0.14, 2.82], [0, 2.05], [0, 1.82], [0, 1.6]].forEach(([dx, yy]) => S.add(new THREE.SphereGeometry(0.05, 8, 6), '#1b1c22', at(x + dx, y + yy, z + (yy > 2.5 ? 0.36 : 0.54))));
    S.add(new THREE.TorusGeometry(0.42, 0.1, 8, 18).rotateX(Math.PI / 2), '#b3262e', at(x, y + 2.32, z));
    S.add(new THREE.BoxGeometry(0.2, 0.6, 0.08), '#b3262e', at(x + 0.25, y + 2.05, z + 0.42));
    S.add(new THREE.CylinderGeometry(0.42, 0.42, 0.05, 16), '#1b1c22', at(x, y + 3.05, z));
    S.add(new THREE.CylinderGeometry(0.28, 0.3, 0.45, 16), '#1b1c22', at(x, y + 3.3, z));
    [-1, 1].forEach((sd) => S.add(new THREE.CylinderGeometry(0.03, 0.04, 1.1, 5).rotateZ(sd * 1.0), '#4a3326', at(x + sd * 0.95, y + 2.15, z)));
  }

  // a snowy fence along the near part of the lane
  for (const sd of [-1, 1]) {
    let prev = null;
    for (let z = -11; z > -50; z -= 2.4) {
      const p = new THREE.Vector3(laneX(z) + sd * 3.2, GROUND, z);
      S.add(new THREE.BoxGeometry(0.14, 1.1, 0.14), '#4e3a2e', at(p.x, p.y + 0.55, p.z));
      S.add(new THREE.BoxGeometry(0.2, 0.12, 0.2), '#eef3ff', at(p.x, p.y + 1.15, p.z));
      if (prev) {
        const len = prev.distanceTo(p), mid = prev.clone().add(p).multiplyScalar(0.5), ang = Math.atan2(p.x - prev.x, p.z - prev.z);
        [0.45, 0.85].forEach((h2) => {
          S.add(new THREE.BoxGeometry(0.06, 0.1, len), '#5a4434', at(mid.x, mid.y + h2, mid.z, ang));
          S.add(new THREE.BoxGeometry(0.1, 0.05, len), '#eef3ff', at(mid.x, mid.y + h2 + 0.07, mid.z, ang));
        });
      }
      prev = p;
    }
  }

  // the church door, with a wreath and a lamp over it
  {
    const x = -21 + 0.5, z = -88 + 10.04, y = GROUND;
    S.add(new THREE.BoxGeometry(1.4, 2.4, 0.1), '#5a2a24', at(x, y + 1.2, z));
    S.add(new THREE.TorusGeometry(0.42, 0.13, 8, 16), '#2f5a3c', at(x, y + 1.75, z + 0.1));
    glows.push({ x, y: y + 2.9, z: z + 0.6, size: 2.4, color: '#ffc77a' });
    spills.push({ x, z: z + 1.6, a: 0 });
  }

  // ---------------------------------------------------------------- close by: the ledge outside
  // snow banked on the outer sill and a fir bough hanging into the top corner
  {
    for (let k = 0; k < 14; k++) {
      const x = x0 + 0.05 + (k / 13) * (x1 - x0 - 0.1), lump = 0.16 + r() * 0.1;
      S.add(new THREE.SphereGeometry(1, 10, 6, 0, Math.PI * 2, 0, Math.PI / 2), '#e8eefb', at(x, y0 - 0.16, -5.6 - r() * 0.06, r() * 3, 0.28 + r() * 0.12, lump, 0.3));
    }
    S.add(new THREE.BoxGeometry(x1 - x0 + 0.6, 0.18, 0.7), '#8a8478', at((x0 + x1) / 2, y0 - 0.25, -5.62));
  }

  // ---------------------------------------------------------------- build the solid scene
  const solid = place(new THREE.Mesh(mergeGeometries(S.parts, false), solidMaterial()));
  g.add(solid);
  const winMat = masked(new THREE.MeshBasicMaterial({ map: W.litWindowTexture(), toneMapped: false, transparent: true }), 12);
  const winMesh = place(new THREE.Mesh(mergeGeometries(windowGeos.map((q) => { const n = q.index ? q.toNonIndexed() : q; const o = new THREE.BufferGeometry(); o.setAttribute('position', n.attributes.position); o.setAttribute('uv', n.attributes.uv); return o; }), false), winMat));
  g.add(winMesh);

  const glowMat = pointsMaterial({ map: W.puffTexture(), opacityDay: 0.12, order: 14, alpha: 0.85 });
  g.add(pointCloud(glows, glowMat));
  const smokeMat = pointsMaterial({ map: W.puffTexture(), blending: THREE.NormalBlending, rise: 0.08, opacityDay: 0.6, order: 13, alpha: 0.32 });
  g.add(pointCloud(smoke, smokeMat));
  // the string lights, each with a bright core and a soft halo, twinkling
  g.add(pointCloud(bulbs, pointsMaterial({ map: W.puffTexture(), opacityDay: 0.35, order: 14, alpha: 1, twinkle: 1 })));
  g.add(pointCloud(bulbs.map((b) => ({ ...b, size: b.size * 3.2 })), pointsMaterial({ map: W.puffTexture(), opacityDay: 0.05, order: 14, alpha: 0.28, twinkle: 1 })));
  // warm light from the windows lying on the snow
  const spillMat = masked(new THREE.MeshBasicMaterial({ map: W.puffTexture(), color: '#ffb25a', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false }), 12);
  const spillGeo = mergeGeometries(spills.map(({ x, z, a }) => { const q = new THREE.PlaneGeometry(2.6, 2.0); q.rotateX(-Math.PI / 2); q.rotateY(a); q.translate(x, GROUND + 0.07, z); return q; }), false);
  g.add(place(new THREE.Mesh(spillGeo, spillMat)));
  // stars that twinkle, over the painted sky
  const stars = [];
  for (let i = 0; i < 420; i++) {
    const az = (r() - 0.5) * 2.2, el = 0.05 + Math.pow(r(), 1.5) * 0.9, R = 500;
    stars.push({ x: Math.sin(az) * Math.cos(el) * R, y: Math.sin(el) * R, z: -Math.cos(az) * Math.cos(el) * R, size: 1.2 + Math.pow(r(), 3) * 3.5, color: r() < 0.2 ? '#cfe0ff' : r() < 0.3 ? '#fff0d0' : '#ffffff', phase: r() });
  }
  const starMat = pointsMaterial({ map: W.puffTexture(), opacityDay: 0, order: 12, alpha: 0.9, twinkle: 1 });
  g.add(pointCloud(stars, starMat));
  // now and then a sleigh and reindeer cross in front of the moon
  const sleighMat = masked(new THREE.MeshBasicMaterial({ map: W.sleighTexture(), transparent: true, depthWrite: false, toneMapped: false }), 13);
  const sleigh = place(new THREE.Mesh(new THREE.PlaneGeometry(60, 15), sleighMat));
  sleigh.visible = false; g.add(sleigh);
  // its trail of golden sparkles, and the leader's red nose
  const TRAIL = 70, trail = [...Array(TRAIL)].map(() => ({ x: 0, y: -999, z: -419, size: 0.9 + r() * 1.4, color: '#000000', phase: r(), age: 9, life: 1 }));
  const trailCloud = pointCloud(trail, pointsMaterial({ map: W.puffTexture(), opacityDay: 0, order: 14, alpha: 1, twinkle: 0.6 }));
  g.add(trailCloud);
  const nose = pointCloud([{ x: 0, y: -999, z: -419, size: 1.2, color: '#ff4a3a' }, { x: 0, y: -999, z: -419, size: 4.5, color: '#a01810' }], pointsMaterial({ map: W.puffTexture(), opacityDay: 0, order: 14 }));
  g.add(nose);
  const gold = new THREE.Color('#ffd27a');
  let emit = 0;

  // ---------------------------------------------------------------- snow, near and far
  const flakes = [];
  // near the glass: big soft flakes
  for (let i = 0; i < 200; i++) flakes.push({ x: x0 - 3 + r() * (x1 - x0 + 6), y: 0, z: -5.7 - r() * 6, size: 0.05 + r() * 0.05, color: '#ffffff', phase: r(), span: [y0 - 3, y1 + 2.5] });
  // the middle distance and the village
  for (let i = 0; i < 2600; i++) {
    const z = -10 - Math.pow(r(), 1.3) * 90, wide = 12 + -z * 0.9;
    flakes.push({ x: 1 + (r() - 0.5) * wide * 2, y: 0, z, size: 0.13 + r() * 0.1, color: '#f2f6ff', phase: r(), span: [GROUND, 9 + -z * 0.25] });
  }
  flakes.forEach((f) => { f.y = f.span[0] + r() * (f.span[1] - f.span[0]); });
  const snowFall = pointCloud(flakes, pointsMaterial({ map: W.puffTexture(), blending: THREE.NormalBlending, fallSpeed: 0.9, drift: 0.35, opacityDay: 0.85, order: 15, alpha: 0.9 }));
  g.add(snowFall);

  // twinkling on the square's tree
  const treeGlows = glows.length;
  let twinkleT = 0;

  function update(dt, t, day, viewport) {
    shared.day.value = day;
    shared.time.value = t;
    if (viewport) shared.scale.value = viewport * 0.5;
    winMat.opacity = 1 - day * 0.75;
    moonMat.opacity = 1 - day;
    spillMat.opacity = 0.5 * (1 - day);
    // the sleigh crosses every 50 seconds, taking about fifteen
    const k = (t % 50) / 15;
    sleigh.visible = k < 1 && day < 0.9;
    const tp = trailCloud.geometry.attributes.position, tc = trailCloud.geometry.attributes.color;
    const np = nose.geometry.attributes.position;
    if (sleigh.visible) {
      sleigh.position.set(220 - k * 560, 86 + k * 12 + Math.sin(k * 9) * 1.2, -420);
      sleighMat.opacity = Math.min(1, k * 8, (1 - k) * 8) * (1 - day);
      // sparkles shed from the back of the sleigh
      emit += dt * 26;
      while (emit >= 1) {
        emit -= 1;
        const s = trail.reduce((a, b) => (b.age / b.life > a.age / a.life ? b : a));
        s.x = sleigh.position.x + 18 + r() * 10; s.y = sleigh.position.y - 4 + r() * 4; s.age = 0; s.life = 1.6 + r() * 1.6;
      }
      const nx = sleigh.position.x - 29.1, ny = sleigh.position.y + 2;
      np.setXYZ(0, nx, ny, -419.5); np.setXYZ(1, nx, ny, -419.6);
    } else { np.setXYZ(0, 0, -999, -419); np.setXYZ(1, 0, -999, -419); }
    np.needsUpdate = true;
    trail.forEach((s, i) => {
      s.age += dt; s.y -= dt * 0.8;
      const f = s.age < s.life ? (1 - s.age / s.life) * (1 - day) : 0;
      tp.setXYZ(i, s.x, f > 0 ? s.y : -999, -419);
      tc.setXYZ(i, gold.r * f, gold.g * f, gold.b * f);
    });
    tp.needsUpdate = true; tc.needsUpdate = true;
    twinkleT += dt;
  }

  return { group: g, mask, update, treeGlows };
}
