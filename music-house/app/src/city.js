// The city outside the windows: a snowy night over a gridded city, drawn here rather than baked.
// The loft sits about thirty floors up. Near blocks have their roofs below the window, with water
// towers on them; farther off the towers rise into a cluster, one stepped tower crowned in red and
// green for the season. Every window is worked out in the shader, so the city costs a few draw calls.
// It is drawn first, with its own near and far planes, and the house is drawn over it.
import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';

const G = 110;                         // the street is this far below the loft's floor
const PX = 78, PZ = 42, BX = 60, BZ = 24;   // the street grid: block period and block size along x and z
const X0 = -1000, Z0 = -1400;
// the night: a deep blue overhead, the city's own sodium glow low down, all of it softened by snow
// (the tone curve lifts the dark end a great deal, so the night is set very low here)
const ZENITH = [0.0011, 0.002, 0.006], HORIZON = [0.015, 0.012, 0.016], GLOW = [0.028, 0.014, 0.0075];

const GLSL_COMMON = `
float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
uniform vec3 uHorizon, uGlow; uniform float uHaze, uDay;
const vec3 SUN = vec3(-0.45, 0.52, -0.72);   // toward the low winter sun, behind the city as seen from the glass
vec3 haze(vec3 col, vec3 wp, float above) {
  float d = length(wp - cameraPosition);
  float f = 1.0 - exp(-pow(d * uHaze, 1.15));
  vec3 h = uHorizon + uGlow * (0.7 + 0.6 * exp(-above / 70.0));
  float low = exp(-above / 55.0) * (1.0 - exp(-d / 350.0)) * 0.4;   // snow and street light gather low down
  return mix(col, h, clamp(f + low, 0.0, 1.0));
}`;

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }

export function makeCity({ small = false, pixelRatio = 1 } = {}) {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color().setRGB(0.012, 0.016, 0.03);
  const group = new THREE.Group(); group.visible = false; scene.add(group);
  const camera = new THREE.PerspectiveCamera(50, 1, 2, 6000);
  const common = { uHorizon: { value: new THREE.Color().setRGB(...HORIZON) }, uGlow: { value: new THREE.Color().setRGB(...GLOW) }, uHaze: { value: small ? 0.0008 : 0.0007 }, uTime: { value: 0 }, uDay: { value: 0 } };
  const R = rng(20261208);

  // ---- the sky: a dome that moves with the eye
  const sky = new THREE.Mesh(new THREE.SphereGeometry(4500, 32, 16), new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false, depthTest: false,
    uniforms: { ...common, uZenith: { value: new THREE.Color().setRGB(...ZENITH) } },
    vertexShader: `varying vec3 vDir; void main() { vDir = normalize(position); vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }`,
    fragmentShader: `${GLSL_COMMON}
      uniform vec3 uZenith; uniform float uTime; varying vec3 vDir;
      float noise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), f.x), f.y); }
      float fbm(vec2 p) { float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++) { s += a * noise(p); p *= 2.03; a *= 0.5; } return s; }
      void main() {
        float h = vDir.y;
        vec3 c = mix(uHorizon, uZenith, smoothstep(-0.02, 0.5, h));
        c += uGlow * exp(-max(h, 0.0) * 9.0);
        // low snow clouds, lit from underneath by the city
        vec2 q = vDir.xz / max(h + 0.15, 0.06);
        float n = fbm(q * 0.9 + vec2(uTime * 0.003, uTime * 0.001));
        c += (uGlow * 0.9 + uHorizon * 0.4) * smoothstep(0.42, 0.85, n) * smoothstep(-0.02, 0.2, h) * (1.0 - smoothstep(0.35, 0.8, h)) * 0.8;
        if (uDay > 0.0) {   // a clear cold afternoon: pale at the horizon, a soft brightness round the sun, thin white cloud
          vec3 d = mix(vec3(0.78, 0.8, 0.82), vec3(0.32, 0.47, 0.74), smoothstep(-0.02, 0.6, h));
          float s = max(dot(vDir, normalize(SUN)), 0.0);
          d += vec3(1.0, 0.86, 0.66) * (pow(s, 8.0) * 0.5 + pow(s, 400.0) * 6.0);
          d = mix(d, vec3(0.92, 0.92, 0.94), smoothstep(0.5, 0.9, n) * smoothstep(0.0, 0.25, h) * 0.6);
          c = mix(c, d, uDay);
        }
        gl_FragColor = vec4(c, 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  sky.renderOrder = -10; sky.frustumCulled = false; group.add(sky);

  // ---- the street grid, far below: glowing streets, white roofs of snow on the sidewalks, a few moving lights
  const ground = new THREE.Mesh(new THREE.PlaneGeometry(5200, 5200).rotateX(-Math.PI / 2), new THREE.ShaderMaterial({
    uniforms: { ...common },
    vertexShader: `varying vec3 vW; void main() { vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${GLSL_COMMON}
      uniform float uTime; varying vec3 vW;
      void main() {
        vec2 g = vec2(mod(vW.x - ${X0.toFixed(1)}, ${PX.toFixed(1)}), mod(vW.z - ${Z0.toFixed(1)}, ${PZ.toFixed(1)}));
        float ax = smoothstep(${BX.toFixed(1)}, ${(BX + 3).toFixed(1)}, g.x) * (1.0 - smoothstep(${(PX - 3).toFixed(1)}, ${PX.toFixed(1)}, g.x));
        float az = smoothstep(${BZ.toFixed(1)}, ${(BZ + 3).toFixed(1)}, g.y) * (1.0 - smoothstep(${(PZ - 3).toFixed(1)}, ${PZ.toFixed(1)}, g.y));
        float street = max(ax, az);
        vec3 col = vec3(0.0022, 0.002, 0.0022);
        col = mix(col, vec3(0.42, 0.24, 0.11) * 0.14, street);
        // headlights and tail lights drifting along the avenues
        float lane = floor(vW.z / 6.0);
        float car = step(0.985, hash(vec2(floor((vW.z + uTime * (hash(vec2(lane, 3.0)) > 0.5 ? 9.0 : -9.0)) / 7.0), floor(vW.x / ${PX.toFixed(1)}))));
        col += ax * car * (hash(vec2(lane, 9.0)) > 0.5 ? vec3(0.7, 0.65, 0.55) : vec3(0.8, 0.07, 0.04));
        col = mix(col, mix(vec3(0.62, 0.62, 0.64), vec3(0.2, 0.2, 0.21), street), uDay);   // by day: snowy blocks, grey asphalt
        gl_FragColor = vec4(haze(col, vW, 0.0), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }));
  ground.position.y = -G; group.add(ground);

  // ---- the buildings: one box per tier, every window drawn by the shader
  const boxes = [];      // [x, y0, z, w, h, d, seed, style, lit, tone]
  const towers = [];     // tops for the red aviation lights
  const roofs = [];      // near roofs that may carry water towers
  const near = (x, z) => Math.hypot(x - 11, z + 6);
  const keepOut = (x, z, w, d) => x + w / 2 > -12 && x - w / 2 < 34 && z + d / 2 > -24 && z - d / 2 < 12;
  const cluster = (x, z) => 270 * Math.exp(-((x + 60) ** 2 + (z + 760) ** 2) / (230 ** 2)) + 170 * Math.exp(-((x - 560) ** 2 + (z + 1180) ** 2) / (200 ** 2)) + 120 * Math.exp(-((x + 640) ** 2 + (z + 420) ** 2) / (160 ** 2));
  const reach = small ? 1100 : 1500;
  function addBuilding(x, z, w, d) {
    const r = near(x, z);
    if (r > reach || keepOut(x, z, w, d)) return;
    const u = R();
    let h = r < 260 ? 42 + 70 * R() ** 1.3 : 24 + 95 * u ** 1.6;
    h += cluster(x, z) * (0.35 + 0.85 * R());
    if (r < 260 && R() < 0.12) h += 50 + 60 * R();       // a few neighbours stand above the window
    if (z < -20 && z > -230 && x > -45 && x < 65) h = Math.min(h, 62 + 40 * R());   // keep the view from the great room's glass open
    h = Math.min(h, 420);
    const glassy = h > 150 ? R() < 0.7 : R() < 0.22;
    const style = glassy ? 0.5 + 0.49 * R() : 0.49 * R();
    const lit = glassy ? 0.07 + 0.16 * R() : 0.14 + 0.26 * R();
    const seed = R() * 1000, tone = R();
    let y = 0, cw = w, cd = d, left = h;
    const tiers = h > 230 ? 3 : h > 120 ? 2 : 1;
    for (let t = 0; t < tiers; t++) {
      const part = t === tiers - 1 ? left : left * (t === 0 ? 0.62 + 0.15 * R() : 0.6);
      boxes.push([x, y, z, cw, part, cd, seed, style, lit, tone]);
      y += part; left -= part; cw *= 0.66 + 0.12 * R(); cd *= 0.66 + 0.12 * R();
    }
    if (h > 190 && R() < 0.35) { boxes.push([x, y, z, 2.2, 22 + 45 * R(), 2.2, seed, 3.5, 0, tone]); }
    if (h > 170) towers.push([x, y + 2, z, R() * 6.28]);
    if (r < 330 && y > 60 && y < 120 && !glassy) roofs.push([x, y, z, cw / 0.7, cd / 0.7]);
  }
  for (let i = 0; i * PX + X0 < 1000; i++) {
    for (let j = 0; j * PZ + Z0 < 320; j++) {
      const bx = X0 + i * PX, bz = Z0 + j * PZ;
      const cx = bx + BX / 2, cz = bz + BZ / 2;
      if (near(cx, cz) > reach + 60) continue;
      const whole = R() < 0.18 + Math.min(0.5, cluster(cx, cz) / 400);
      if (whole) { addBuilding(cx, cz, BX - 2, BZ - 2); continue; }
      let x = bx; const n = 2 + Math.floor(R() * 3);
      for (let k = 0; k < n; k++) {
        const lw = k === n - 1 ? bx + BX - x : (BX / n) * (0.7 + 0.6 * R());
        if (R() < 0.35) { addBuilding(x + lw / 2, bz + BZ * 0.25, lw - 1.5, BZ / 2 - 1); addBuilding(x + lw / 2, bz + BZ * 0.75, lw - 1.5, BZ / 2 - 1); }
        else addBuilding(x + lw / 2, cz, lw - 1.5, BZ - 2);
        x += lw;
      }
    }
  }
  // the stepped tower, crowned in red and green this month
  {
    const x = -70, z = -930, seed = 77.7;
    const tiers = [[58, 170, 42], [44, 120, 32], [30, 58, 24], [20, 22, 18]];
    let y = 0;
    for (const [w, h, d] of tiers) { boxes.push([x, y, z, w, h, d, seed, 0.3, 0.4, 0.55]); y += h; }
    boxes.push([x, y, z, 12, 26, 12, seed, 2.5, 1, 0]); y += 26;
    boxes.push([x, y, z, 2.4, 60, 2.4, seed, 3.5, 1, 0]);
    towers.push([x, y + 62, z, 0]);
  }
  const N = boxes.length;
  const boxGeo = new THREE.BoxGeometry(1, 1, 1).translate(0, 0.5, 0);
  const info = new Float32Array(N * 4);
  const bmesh = new THREE.InstancedMesh(boxGeo, new THREE.ShaderMaterial({
    uniforms: { ...common },
    vertexShader: `attribute vec4 aInfo; varying vec3 vW; varying vec3 vN; varying vec4 vInfo;
      void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; vInfo = aInfo; gl_Position = projectionMatrix * viewMatrix * w; }`,
    fragmentShader: `${GLSL_COMMON}
      uniform float uTime; varying vec3 vW; varying vec3 vN; varying vec4 vInfo;
      void main() {
        float seed = vInfo.x, style = vInfo.y, litFrac = vInfo.z, tone = vInfo.w;
        float above = vW.y + ${G.toFixed(1)};
        vec3 col;
        if (style > 3.0) {                     // a mast: dark, with a lamp at the top
          col = vec3(0.003);
        } else if (style > 2.0) {              // the crown: red and green bands of light
          float band = step(0.5, fract(above / 5.0));
          col = mix(vec3(1.7, 0.1, 0.07), vec3(0.1, 1.4, 0.3), band) * (abs(vN.y) > 0.5 ? 0.3 : 1.0);
        } else if (vN.y > 0.5) {               // roofs, white with snow, lit faintly by the city
          col = vec3(0.013, 0.0125, 0.014) * (0.7 + 0.6 * hash(vec2(seed, 1.0)));
        } else {
          bool glassy = style >= 0.5;
          float u = abs(vN.x) > 0.5 ? vW.z : vW.x;
          float fh = glassy ? 3.9 : 3.3 + 0.5 * step(0.6, fract(seed * 3.1));
          float cw = glassy ? 1.6 + 0.6 * fract(seed * 1.7) : 2.0 + 1.1 * fract(seed * 7.13);
          vec2 g = vec2(u / cw, above / fh);
          vec2 cell = floor(g), f = fract(g), fw = fwidth(g);
          float x0 = glassy ? 0.05 : 0.2, y0 = glassy ? 0.14 : 0.3, y1 = glassy ? 0.94 : 0.86;
          float win = smoothstep(x0 - fw.x, x0 + fw.x, f.x) * (1.0 - smoothstep(1.0 - x0 - fw.x, 1.0 - x0 + fw.x, f.x))
                    * smoothstep(y0 - fw.y, y0 + fw.y, f.y) * (1.0 - smoothstep(y1 - fw.y, y1 + fw.y, f.y));
          win *= step(1.0, cell.y);              // no windows on the ground floor's shopfronts
          vec2 grp = glassy ? vec2(floor(cell.x / 4.0), cell.y) : cell;      // offices light up in runs, homes window by window
          float h1 = hash(grp + seed * 13.1);
          float floorLit = step(0.97, hash(vec2(cell.y, seed)));
          float lit = max(step(h1, litFrac), floorLit * step(0.2, h1));
          lit = abs(lit - step(0.997, hash(cell + floor(uTime * 0.04 + h1 * 9.0))));   // now and then a light goes on or off
          float h2 = hash(cell.yx + seed * 3.7);
          vec3 warm = vec3(1.0, 0.6, 0.28), cool = vec3(0.6, 0.7, 0.88);
          vec3 wc = glassy ? mix(cool, warm, step(0.6, h2)) : mix(warm, cool, step(0.88, h2));
          wc = h2 > 0.988 ? vec3(1.0, 0.1, 0.07) : (h2 > 0.976 ? vec3(0.12, 0.9, 0.25) : wc);   // a few windows dressed for Christmas
          float k = glassy ? mix(0.35, 0.6, hash(grp * 1.7 + seed)) : mix(0.25, 0.95, hash(cell * 1.7 + seed));
          vec3 brick = vec3(0.0055, 0.0035, 0.0026), stone = vec3(0.008, 0.007, 0.0062), steel = vec3(0.0022, 0.003, 0.0048);
          vec3 wall = glassy ? steel : mix(brick, stone, step(0.5, tone));
          vec3 pane = vec3(0.0018, 0.0022, 0.0035) + wc * k * lit;
          col = mix(wall, pane, win);
          // far away the windows are smaller than a pixel: show their average instead of shimmering
          float area = (1.0 - 2.0 * x0) * (y1 - y0);
          vec3 mean = mix(wall, vec3(0.0018, 0.0022, 0.0035) + (glassy ? cool : warm) * 0.6 * litFrac, area);
          col = mix(col, mean, smoothstep(0.3, 0.85, max(fw.x, fw.y)));
          col += vec3(0.5, 0.26, 0.11) * 0.035 * exp(-above / 18.0);     // the street light on the lowest floors
          if (uDay > 0.0) {   // by day: brick, stone and blue-grey glass in the low sun; the panes dark, a little sky in them
            float lamb = 0.5 + 0.5 * max(dot(normalize(vN), normalize(SUN)), 0.0);
            vec3 dwall = glassy ? vec3(0.3, 0.36, 0.44) : mix(vec3(0.36, 0.2, 0.14), vec3(0.56, 0.5, 0.43), step(0.5, tone));
            dwall *= 0.85 + 0.3 * hash(vec2(seed, 5.0));
            vec3 dpane = glassy ? vec3(0.22, 0.3, 0.42) : vec3(0.08, 0.09, 0.11) + vec3(0.12, 0.15, 0.2) * hash(cell + 2.0);
            vec3 dc = mix(dwall, dpane, win), dmean = mix(dwall, dpane, area);
            dc = mix(dc, dmean, smoothstep(0.3, 0.85, max(fw.x, fw.y))) * lamb;
            col = mix(col, dc, uDay);
          }
        }
        if (uDay > 0.0 && style <= 2.0 && vN.y > 0.5) col = mix(col, vec3(0.82, 0.83, 0.86), uDay);   // snow on the roofs
        gl_FragColor = vec4(haze(col, vW, above), 1.0);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  }), N);
  const mtx = new THREE.Matrix4(), q = new THREE.Quaternion(), pos = new THREE.Vector3(), scl = new THREE.Vector3();
  boxes.forEach((b, i) => {
    pos.set(b[0], b[1] - G, b[2]); scl.set(b[3], b[4], b[5]);
    bmesh.setMatrixAt(i, mtx.compose(pos, q, scl)); info.set([b[6], b[7], b[8], b[9]], i * 4);
  });
  boxGeo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(info, 4));
  bmesh.frustumCulled = false; group.add(bmesh);

  // ---- water towers on the near roofs, dark against the glow, a cap of snow
  {
    const parts = [new THREE.CylinderGeometry(2.3, 2.3, 4.6, 14).translate(0, 5.3, 0), new THREE.ConeGeometry(2.6, 1.8, 14).translate(0, 8.5, 0)];
    for (const [lx, lz] of [[-1.5, -1.5], [1.5, -1.5], [-1.5, 1.5], [1.5, 1.5]]) parts.push(new THREE.CylinderGeometry(0.14, 0.14, 3.0, 5).translate(lx, 1.5, lz));
    const wt = mergeGeometries(parts.map((g) => g.toNonIndexed()));
    const spots = [];
    for (const [x, y, z, w, d] of roofs) {
      if (R() > 0.55) continue;
      const n = R() < 0.3 ? 2 : 1;
      for (let k = 0; k < n; k++) spots.push([x + (R() - 0.5) * w * 0.5, y, z + (R() - 0.5) * d * 0.5, 0.85 + 0.35 * R()]);
    }
    const tm = new THREE.InstancedMesh(wt, new THREE.ShaderMaterial({
      uniforms: { ...common },
      vertexShader: `varying vec3 vW; varying vec3 vN; varying float vY; void main() { vec4 w = modelMatrix * instanceMatrix * vec4(position, 1.0); vW = w.xyz; vN = normal; vY = position.y; gl_Position = projectionMatrix * viewMatrix * w; }`,
      fragmentShader: `${GLSL_COMMON} varying vec3 vW; varying vec3 vN; varying float vY;
        void main() {
          vec3 col = mix(vec3(0.007, 0.0048, 0.0034), vec3(0.003, 0.0024, 0.002), smoothstep(3.0, 7.5, vY));
          if (vY > 7.6 && vN.y > 0.2) col = vec3(0.016, 0.0155, 0.017);
          col = mix(col, vY > 7.6 && vN.y > 0.2 ? vec3(0.8) : vec3(0.22, 0.14, 0.09) * (0.6 + 0.4 * max(dot(normalize(vN), normalize(SUN)), 0.0)), uDay);
          gl_FragColor = vec4(haze(col, vW, vW.y + ${G.toFixed(1)}), 1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    }), spots.length);
    spots.forEach(([x, y, z, s], i) => tm.setMatrixAt(i, mtx.compose(pos.set(x, y - G, z), q, scl.set(s, s, s))));
    tm.frustumCulled = false; group.add(tm);
  }

  // ---- red lamps on the tall roofs, slowly blinking
  const lampGeo = new THREE.BufferGeometry();
  lampGeo.setAttribute('position', new THREE.Float32BufferAttribute(towers.flatMap(([x, y, z]) => [x, y - G, z]), 3));
  lampGeo.setAttribute('phase', new THREE.Float32BufferAttribute(towers.map((t) => t[3]), 1));
  const lamps = new THREE.Points(lampGeo, new THREE.ShaderMaterial({
    uniforms: { ...common, uPx: { value: 7 * pixelRatio } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float phase; uniform float uTime, uPx; varying float vA;
      void main() { vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        vA = smoothstep(0.2, 1.0, 0.5 + 0.5 * sin(uTime * 2.2 + phase)); gl_PointSize = uPx; }`,
    fragmentShader: `varying float vA; void main() { float a = smoothstep(0.5, 0.0, length(gl_PointCoord - 0.5)) * vA; gl_FragColor = vec4(vec3(4.0, 0.35, 0.25) * a, a); }`,
  }));
  lamps.frustumCulled = false; group.add(lamps);

  // ---- snow, falling past the glass
  const SN = small ? 900 : 2200, sp = new Float32Array(SN * 3), ss = new Float32Array(SN);
  for (let i = 0; i < SN; i++) { sp[i * 3] = -8 + Math.random() * 40; sp[i * 3 + 1] = Math.random() * 30; sp[i * 3 + 2] = -12.6 - Math.random() * Math.random() * 34; ss[i] = Math.random(); }
  const snowGeo = new THREE.BufferGeometry();
  snowGeo.setAttribute('position', new THREE.BufferAttribute(sp, 3)); snowGeo.setAttribute('seed', new THREE.BufferAttribute(ss, 1));
  const snow = new THREE.Points(snowGeo, new THREE.ShaderMaterial({
    uniforms: { uTime: common.uTime, uFocal: { value: 900 }, uTone: { value: 1 } }, transparent: true, depthWrite: false,
    vertexShader: `attribute float seed; uniform float uTime, uFocal; varying float vA;
      void main() {
        vec3 p = position; float t = uTime;
        p.y = mod(p.y - t * (0.55 + 0.6 * seed), 30.0) - 15.0;
        p.x += sin(t * 0.4 + seed * 31.0) * 0.8 + t * 0.25; p.x = mod(p.x + 8.0, 40.0) - 8.0;
        p.z += cos(t * 0.3 + seed * 17.0) * 0.5;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z;
        gl_PointSize = clamp(uFocal * (0.025 + 0.03 * fract(seed * 7.0)) / d, 1.0, 18.0);
        vA = smoothstep(0.8, 2.6, d) * (1.0 - smoothstep(22.0, 40.0, d)) * (0.5 + 0.5 * fract(seed * 13.0));
      }`,
    fragmentShader: `uniform float uTone; varying float vA; void main() { float a = smoothstep(0.5, 0.15, length(gl_PointCoord - 0.5)) * vA;
      gl_FragColor = vec4(vec3(0.55, 0.55, 0.6) * uTone * a, a); }`,
  }));
  snow.frustumCulled = false; group.add(snow);

  // ---- follow the house's camera: same eye and lens, a far plane that reaches the horizon
  function sync(houseCam, height) {
    camera.position.copy(houseCam.position); camera.quaternion.copy(houseCam.quaternion);
    if (camera.fov !== houseCam.fov || camera.aspect !== houseCam.aspect) { camera.fov = houseCam.fov; camera.aspect = houseCam.aspect; camera.updateProjectionMatrix(); }
    const v = houseCam.view;
    if (v && v.enabled) camera.setViewOffset(v.fullWidth, v.fullHeight, v.offsetX, v.offsetY, v.width, v.height);
    else if (camera.view) camera.clearViewOffset();
    sky.position.copy(camera.position);
    snow.material.uniforms.uFocal.value = (height * pixelRatio) / (2 * Math.tan(THREE.MathUtils.degToRad(camera.fov) / 2));
  }
  function tick(seconds) { common.uTime.value = seconds; }
  // day and night: the haze, the sky and the snow change colour; the lamps on the masts rest by day
  const NIGHT_BG = scene.background.clone(), DAY_BG = new THREE.Color().setRGB(0.6, 0.66, 0.74);
  function setDay(t) {
    common.uDay.value = t;
    common.uHorizon.value.setRGB(...HORIZON).lerp(new THREE.Color().setRGB(0.6, 0.64, 0.7), t);
    common.uGlow.value.setRGB(...GLOW).lerp(new THREE.Color().setRGB(0.05, 0.04, 0.03), t);
    scene.background.copy(NIGHT_BG).lerp(DAY_BG, t);
    lamps.visible = t < 0.5;
    snow.material.uniforms.uTone.value = 1 + t * 0.8;
  }
  return { scene, group, camera, sync, tick, setDay, stats: { boxes: N, towers: towers.length, roofs: roofs.length } };
}
