// Christmas in the studio: a fir tree hung with glass baubles, gold beads and warm lights; a
// garland along the mantel with knitted stockings under it; a wreath round the mirror; a swag
// of fir over the window, frost on its panes; old-fashioned bulbs along the cornice; wrapped
// gifts; and a tartan throw on the daybed. Built only when the season is on (see index.js), so
// the rest of the year the room carries none of it. The snowy view outside is snowscape.js.
//
// The greenery is made of cards: small quads each showing a fir sprig (wintertex.js), set at
// many angles so a branch, a garland or a wreath reads as soft needles rather than facets.
import * as THREE from 'three';
import { HEARTH, ROOM, shade, at, lampMat, halo, ballG, rbox } from './props.js';
import * as T from './textures.js';
import * as W from './wintertex.js';

const WARM = ['#ffe2a8', '#ffe2a8', '#ffd894', '#fff0cf', '#ffcf7e'];
const VINTAGE = ['#ffe2a8', '#ffe2a8', '#ffb347', '#ff6b5a', '#6fd39a', '#79a4ff', '#ffe2a8', '#ffcf6a'];

// ---------------------------------------------------------------- greenery
function cards() {
  const pos = [], uv = [], nor = [], col = [];
  const n = new THREE.Vector3();
  function quad(base, dir, side, len, w, cell, shadeK = 1) {
    const tip = base.clone().addScaledVector(dir, len);
    const a = base.clone().addScaledVector(side, -w / 2), b = base.clone().addScaledVector(side, w / 2);
    const c = tip.clone().addScaledVector(side, w / 2), d = tip.clone().addScaledVector(side, -w / 2);
    n.crossVectors(side, dir).normalize();
    const u0 = (cell % 2) * 0.5, v0 = cell < 2 ? 0.5 : 0;
    [[a, u0, v0], [b, u0 + 0.5, v0], [c, u0 + 0.5, v0 + 0.5], [a, u0, v0], [c, u0 + 0.5, v0 + 0.5], [d, u0, v0 + 0.5]].forEach(([p, u, v]) => {
      pos.push(p.x, p.y, p.z); uv.push(u, v); nor.push(n.x, n.y, n.z); col.push(shadeK, shadeK, shadeK);
    });
  }
  function mesh(mat) {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(nor, 3));
    g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
    g.setAttribute('color', new THREE.Float32BufferAttribute(col, 3));
    const m = new THREE.Mesh(g, mat); m.castShadow = false; m.receiveShadow = true;
    return m;
  }
  return { quad, mesh };
}
function firMaterial(tint = '#ffffff') {
  return new THREE.MeshStandardMaterial({ map: W.firTexture(), color: tint, alphaTest: 0.5, side: THREE.DoubleSide, roughness: 0.82, vertexColors: true });
}
// a perpendicular to v, turned by angle a about v
function across(v, a) {
  const ref = Math.abs(v.y) < 0.9 ? new THREE.Vector3(0, 1, 0) : new THREE.Vector3(1, 0, 0);
  const s = new THREE.Vector3().crossVectors(v, ref).normalize();
  return s.applyAxisAngle(v, a);
}

// A ribbon: a strip along a curve, its width (which may vary along it) lying across `hint`.
function ribbonGeo(points, width, hint, segments = 28) {
  const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
  const pos = [], idx = [];
  for (let i = 0; i <= segments; i++) {
    const t = i / segments, p = curve.getPoint(t), tan = curve.getTangent(t);
    const wdir = hint.clone().sub(tan.clone().multiplyScalar(hint.dot(tan))).normalize();
    const w = (typeof width === 'function' ? width(t) : width) / 2;
    pos.push(p.x - wdir.x * w, p.y - wdir.y * w, p.z - wdir.z * w, p.x + wdir.x * w, p.y + wdir.y * w, p.z + wdir.z * w);
    if (i < segments) { const k = i * 2; idx.push(k, k + 1, k + 3, k, k + 3, k + 2); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx); g.computeVertexNormals();
  g.setAttribute('uv', new THREE.Float32BufferAttribute(new Array((segments + 1) * 4).fill(0), 2));
  return g.toNonIndexed();
}
// A bow seen from the front: two looped wings pinched at a knot, and two tails.
function bowGeo(size = 1, width = 0.07, tails = 0.3) {
  const parts = [];
  const wing = (s) => ribbonGeo([
    [0, 0, 0.01], [s * 0.07, 0.035, 0.035], [s * 0.15, 0.06, 0.02], [s * 0.17, 0.035, -0.02], [s * 0.1, 0.005, -0.03], [s * 0.02, -0.005, -0.01],
  ].map(([x, y, z]) => new THREE.Vector3(x * size, y * size, z * size)), (t) => width * size * (0.35 + 0.65 * Math.sin(Math.PI * Math.min(1, t * 1.15))), new THREE.Vector3(0, 1, 0), 30);
  const tail = (s) => ribbonGeo([
    [0, 0, 0.012], [s * 0.025, -0.06, 0.02], [s * 0.05, -0.15, 0.01], [s * 0.08, -tails * 0.85, 0.018], [s * 0.1, -tails, 0.01],
  ].map(([x, y, z]) => new THREE.Vector3(x * size, y * size, z * size)), width * size * 0.85, new THREE.Vector3(1, 0, 0), 20);
  parts.push(wing(-1), wing(1), tail(-1), tail(1));
  const knot = new THREE.SphereGeometry(width * size * 0.42, 12, 8).scale(1, 1.2, 0.8).translate(0, 0, 0.015 * size);
  parts.push(knot.toNonIndexed());
  parts.forEach((p) => { p.deleteAttribute('uv'); });
  return parts;
}
const velvetRed = () => new THREE.MeshPhysicalMaterial({ color: '#8f1820', roughness: 0.62, sheen: 1, sheenRoughness: 0.45, sheenColor: new THREE.Color('#ff8a8a'), side: THREE.DoubleSide });

function merge(parts) {
  const clean = parts.map((p) => { const g = p.index ? p.toNonIndexed() : p; ['uv', 'color', 'uv1', 'uv2'].forEach((a) => g.deleteAttribute(a)); if (!g.attributes.normal) g.computeVertexNormals(); return g; });
  return clean.length ? mergeAll(clean) : null;
}
function mergeAll(list) {
  let count = 0; list.forEach((g) => { count += g.attributes.position.count; });
  const pos = new Float32Array(count * 3), nor = new Float32Array(count * 3);
  let o = 0;
  list.forEach((g) => { pos.set(g.attributes.position.array, o * 3); nor.set(g.attributes.normal.array, o * 3); o += g.attributes.position.count; });
  const out = new THREE.BufferGeometry();
  out.setAttribute('position', new THREE.BufferAttribute(pos, 3)); out.setAttribute('normal', new THREE.BufferAttribute(nor, 3));
  return out;
}
const solid = (parts, mat, cast = true) => { const m = new THREE.Mesh(merge(parts), mat); m.castShadow = cast; m.receiveShadow = true; return m; };

// A small pine cone: rings of scales getting smaller toward the tip.
function pineconeGeo(len = 0.09) {
  const parts = [];
  for (let k = 0; k < 6; k++) {
    const t = k / 6, r = len * 0.32 * Math.sin(Math.PI * (0.25 + t * 0.7)), h = len * 0.2;
    parts.push(new THREE.ConeGeometry(r, h, 8, 1).rotateY(k * 0.4).translate(0, -len / 2 + t * len * 0.9, 0));
  }
  return parts;
}
function berryCluster(parts, c, rnd, size = 0.017) {
  for (let k = 0; k < 3; k++) parts.push(ballG(size * (0.8 + rnd() * 0.4), c.x + (rnd() - 0.5) * 0.045, c.y + (rnd() - 0.5) * 0.04, c.z + rnd() * 0.02, 10));
}

// Small lights: a bulb mesh per light (instanced) plus a soft glow point, both tinted per light.
function lightString(points, { colors = WARM, bulb = 'mini', glowSize = 0.14, seed = 1 }) {
  const r = T.rng(seed);
  const geo = bulb === 'c7'
    ? new THREE.LatheGeometry([[0, -0.07], [0.012, -0.065], [0.024, -0.045], [0.026, -0.025], [0.018, -0.005], [0.01, 0]].map(([x, y]) => new THREE.Vector2(x, y)), 12)
    : new THREE.SphereGeometry(0.016, 6, 5).scale(1, 1.4, 1);
  const mat = new THREE.MeshBasicMaterial({ color: '#ffffff', toneMapped: false });
  const mesh = new THREE.InstancedMesh(geo, mat, points.length);
  const m = new THREE.Matrix4(), base = [];
  const gpos = new Float32Array(points.length * 3), gcol = new Float32Array(points.length * 3);
  points.forEach((p, i) => {
    m.makeTranslation(p.x, p.y, p.z); mesh.setMatrixAt(i, m);
    const c = new THREE.Color(colors[Math.floor(r() * colors.length)]);
    base.push({ c, phase: r() * 6.28, speed: 0.35 + r() * 0.9 });
    mesh.setColorAt(i, c);
    const glowY = bulb === 'c7' ? p.y - 0.04 : p.y;
    gpos.set([p.x, glowY, p.z], i * 3); gcol.set([c.r, c.g, c.b], i * 3);
  });
  mesh.castShadow = false; mesh.receiveShadow = false;
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.BufferAttribute(gpos, 3)); gg.setAttribute('color', new THREE.BufferAttribute(gcol, 3));
  const glow = new THREE.Points(gg, new THREE.PointsMaterial({ size: glowSize, map: W.puffTexture(), vertexColors: true, transparent: true, opacity: 0.85, depthWrite: false, blending: THREE.AdditiveBlending, sizeAttenuation: true }));
  glow.frustumCulled = false;
  return { mesh, glow, base, gcol };
}
// a wire that sags between hooks
function swag(path, sag, perSpan = 10) {
  const out = [];
  for (let i = 0; i < path.length - 1; i++) {
    const a = path[i], b = path[i + 1];
    for (let k = 0; k < perSpan; k++) {
      const t = k / perSpan;
      out.push(new THREE.Vector3().lerpVectors(a, b, t).add(new THREE.Vector3(0, -Math.sin(t * Math.PI) * sag, 0)));
    }
  }
  out.push(path[path.length - 1].clone());
  return out;
}

// A garland of fir along a curve: cards bristling out of it, cones, berries and gold, lights.
function garland(curve, { thick = 0.09, perMetre = 70, seed = 1, cones = 8, berries = 12, baubles = 6, lights = 30, outward = new THREE.Vector3(0, 0, 1) }) {
  const r = T.rng(seed), C = cards();
  const len = curve.getLength(), n = Math.round(len * perMetre);
  for (let i = 0; i < n; i++) {
    const t = i / n, p = curve.getPointAt(t), tan = curve.getTangentAt(t);
    const dir = tan.clone().multiplyScalar(r() < 0.5 ? 1 : -1).add(across(tan, r() * 6.28).multiplyScalar(0.9 + r() * 0.5)).add(outward.clone().multiplyScalar(0.3 * r())).normalize();
    const base = p.clone().add(across(tan, r() * 6.28).multiplyScalar(r() * thick * 0.5));
    const l = thick * (1.6 + r() * 1.0);
    C.quad(base, dir, across(dir, r() * 3), l, l * 0.78, Math.floor(r() * 4), 0.7 + r() * 0.3);
  }
  const g = new THREE.Group();
  g.add(C.mesh(firMaterial()));
  const pick = (k, total) => curve.getPointAt(Math.min(0.999, (k + 0.5) / total + (r() - 0.5) * 0.03)).add(outward.clone().multiplyScalar(thick * 0.6));
  const coneParts = [], berryParts = [], goldParts = [];
  for (let k = 0; k < cones; k++) { const p = pick(k, cones); pineconeGeo(0.08 + r() * 0.03).forEach((c) => coneParts.push(c.rotateX(1.2 + r() * 0.6).rotateZ((r() - 0.5) * 1.4).translate(p.x, p.y, p.z))); }
  for (let k = 0; k < berries; k++) berryCluster(berryParts, pick(k, berries), r);
  for (let k = 0; k < baubles; k++) { const p = pick(k + 0.3, baubles); goldParts.push(ballG(0.028, p.x, p.y - 0.02, p.z, 14)); }
  if (coneParts.length) g.add(solid(coneParts, new THREE.MeshStandardMaterial({ color: '#6b4329', roughness: 0.9 })));
  if (berryParts.length) g.add(solid(berryParts, new THREE.MeshPhysicalMaterial({ color: '#a3141c', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 }), false));
  if (goldParts.length) g.add(solid(goldParts, new THREE.MeshStandardMaterial({ color: '#d8b060', roughness: 0.25, metalness: 0.9 }), false));
  let string = null;
  if (lights) {
    const pts = [];
    for (let k = 0; k < lights; k++) pts.push(curve.getPointAt((k + 0.5) / lights).add(outward.clone().multiplyScalar(thick * 0.9)).add(new THREE.Vector3(0, (r() - 0.5) * thick * 0.6, 0)));
    string = lightString(pts, { colors: WARM, seed: seed + 5, glowSize: 0.12 });
    g.add(string.mesh, string.glow);
  }
  return { group: g, string };
}

// ---------------------------------------------------------------- the season
export function buildFestive(M) {
  const g = new THREE.Group();
  const twinkle = [];
  const r = T.rng(1225);
  const { x: hx, d: hd } = HEARTH, face = -5 + hd;

  // ---------------------------------------------------------------- the tree
  const tree = new THREE.Group(); tree.position.set(11.5, 0, -3.65);
  const pot = new THREE.LatheGeometry([[0, 0], [0.42, 0], [0.5, 0.52], [0.54, 0.56], [0.46, 0.56], [0, 0.56]].map(([a, b]) => new THREE.Vector2(a, b)), 40);
  tree.add(shade(new THREE.Mesh(pot, M.brass)));
  tree.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.535, 0.03, 8, 48), velvetRed()).rotateX(Math.PI / 2), 0, 0.42, 0));
  tree.add(at(shade(new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.11, 0.5, 10), M.walnutDark)), 0, 0.7, 0));
  const T0 = 0.72, T1 = 4.32, R = (y) => 1.2 * Math.pow(Math.max(0, 1 - (y - T0) / (T1 - T0 + 0.22)), 0.92) + 0.05;
  // a dark core, so no light shows through between the boughs
  const core = new THREE.Mesh(new THREE.ConeGeometry(R(T0) * 0.72, T1 - T0 + 0.1, 18, 1, true), new THREE.MeshStandardMaterial({ color: '#0c1d13', roughness: 1, side: THREE.DoubleSide }));
  core.position.y = T0 + (T1 - T0) / 2; tree.add(core);
  const C = cards(), tips = [];
  for (let y = T0; y < T1; y += y > 3.6 ? 0.09 : 0.12) {
    const rad = R(y), n = Math.max(5, Math.round(rad * 15)), off = r() * 6.28, rise = (y - T0) / (T1 - T0);
    for (let k = 0; k < n; k++) {
      const a = off + (k / n) * Math.PI * 2 + (r() - 0.5) * 0.3;
      const out = new THREE.Vector3(Math.cos(a), 0, Math.sin(a));
      const dir = out.clone().setY(-0.28 + rise * 0.22 + (r() - 0.5) * 0.12).normalize();
      const base = new THREE.Vector3(out.x * rad * 0.12, y + (r() - 0.5) * 0.05, out.z * rad * 0.12);
      const len = rad * (0.98 + r() * 0.22);
      const flat = new THREE.Vector3(-Math.sin(a), 0, Math.cos(a)).applyAxisAngle(dir, (r() - 0.5) * 0.5);
      C.quad(base, dir, flat, len, len * 0.82, Math.floor(r() * 4), 0.72 + rise * 0.15);
      C.quad(base, dir, new THREE.Vector3().crossVectors(dir, flat).normalize(), len * 0.92, len * 0.5, Math.floor(r() * 4), 0.55);
      // a shorter sprig near the end of each bough, turned up, to thicken the outside
      const mid = base.clone().addScaledVector(dir, len * 0.55);
      const up = dir.clone().setY(dir.y + 0.35).normalize();
      C.quad(mid, up, across(up, r() * 3), len * 0.5, len * 0.42, Math.floor(r() * 4), 0.95);
      tips.push({ p: base.clone().addScaledVector(dir, len * (0.78 + r() * 0.12)), y, rad, a });
    }
  }
  tree.add(C.mesh(firMaterial()));
  // baubles: glass in deep red, midnight blue and champagne, and gold, each with a cap
  const glassRed = new THREE.MeshPhysicalMaterial({ color: '#8e121c', roughness: 0.12, metalness: 0.25, clearcoat: 1, clearcoatRoughness: 0.08 });
  const glassBlue = new THREE.MeshPhysicalMaterial({ color: '#16305a', roughness: 0.12, metalness: 0.3, clearcoat: 1, clearcoatRoughness: 0.08 });
  const champagne = new THREE.MeshPhysicalMaterial({ color: '#e9d7b0', roughness: 0.18, metalness: 0.65, clearcoat: 0.6 });
  const gold = new THREE.MeshStandardMaterial({ color: '#d4ad5e', roughness: 0.22, metalness: 0.95 });
  const baubleSets = [[glassRed, []], [glassBlue, []], [champagne, []], [gold, []]], caps = [];
  const shuffled = tips.map((t) => [r(), t]).sort((a, b) => a[0] - b[0]).map(([, t]) => t);
  const used = new Set();
  shuffled.slice(0, 64).forEach((t, i) => {
    if ([...used].some((u) => u.distanceTo(t.p) < 0.24)) return;
    used.add(t.p);
    const rad = 0.05 + r() * 0.035 + (t.y < 2 ? 0.015 : 0);
    const c = t.p.clone().add(new THREE.Vector3(0, -rad - 0.03, 0));
    baubleSets[i % 4][1].push(new THREE.SphereGeometry(rad, 16, 12).translate(c.x, c.y, c.z));
    caps.push(new THREE.CylinderGeometry(rad * 0.28, rad * 0.32, rad * 0.3, 10).translate(c.x, c.y + rad * 0.98, c.z));
  });
  baubleSets.forEach(([mat, parts]) => { if (parts.length) tree.add(solid(parts, mat, false)); });
  tree.add(solid(caps, gold, false));
  // gold beads looped round the tree in scallops
  const beadPts = [];
  [[1.35, 9], [2.25, 8], [3.1, 6], [3.75, 4]].forEach(([y, scallops], ring) => {
    const rr = R(y) * 0.92 + 0.04, steps = Math.round(rr * Math.PI * 2 / 0.028);
    for (let k = 0; k < steps; k++) {
      const t = k / steps, a = t * Math.PI * 2 + ring;
      const dip = Math.sin(((t * scallops) % 1) * Math.PI) * 0.13;
      const yy = y - dip - t * 0.12;
      const rad = R(yy) * 0.9 + 0.05;
      beadPts.push(new THREE.Vector3(Math.cos(a) * rad, yy, Math.sin(a) * rad));
    }
  });
  const beads = new THREE.InstancedMesh(new THREE.SphereGeometry(0.012, 6, 4), gold, beadPts.length);
  beadPts.forEach((p, i) => beads.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y, p.z)));
  tree.add(beads);
  // warm white lights among the boughs
  const treeLightPts = shuffled.slice(64, 64 + 190).map((t) => t.p.clone().add(new THREE.Vector3(0, 0.02, 0)));
  const treeLights = lightString(treeLightPts, { colors: WARM, seed: 7, glowSize: 0.16 });
  tree.add(treeLights.mesh, treeLights.glow); twinkle.push(treeLights);
  // a gold star on top, lit from within
  const starShape = new THREE.Shape();
  for (let k = 0; k < 10; k++) {
    const a = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? 0.1 : 0.24;
    k ? starShape.lineTo(Math.cos(a) * rr, Math.sin(a) * rr) : starShape.moveTo(Math.cos(a) * rr, Math.sin(a) * rr);
  }
  const starGeo = new THREE.ExtrudeGeometry(starShape, { depth: 0.04, bevelEnabled: true, bevelSize: 0.025, bevelThickness: 0.03, bevelSegments: 3 });
  starGeo.center();
  const star = new THREE.Mesh(starGeo, lampMat(M, '#f2cf7a', '#ffc45a', 1.1, 0.25, { metalness: 0.85, roughness: 0.22 }));
  star.position.set(0, 4.58, 0); star.rotation.y = 0.8; tree.add(star);
  halo(M, tree, 0, 4.58, 0, 1.5, '#ffd38a', 0.65);
  const treeGlow = new THREE.PointLight('#ffc57a', 5, 6, 1.8); treeGlow.position.set(-0.5, 2.2, 0.9); tree.add(treeGlow);
  g.add(tree);

  // ---------------------------------------------------------------- gifts under the tree
  const ribbonColors = { stripes: '#c9a25d', dots: '#9e1b24', stars: '#e8d6a8', tartan: '#e2c06e', kraft: '#8f1820' };
  [[10.5, -2.72, 0.62, 0.42, 0.5, 0.3, 'tartan'], [11.25, -2.42, 0.5, 0.5, 0.5, -0.2, 'stars'], [11.98, -2.68, 0.7, 0.32, 0.48, 0.15, 'stripes'], [10.74, -2.06, 0.38, 0.3, 0.38, 0.6, 'kraft'],
    [12.16, -2.18, 0.36, 0.56, 0.36, -0.4, 'dots'], [10.34, -3.45, 0.42, 0.34, 0.42, 0.2, 'stripes'], [11.6, -1.96, 0.3, 0.22, 0.42, 0.9, 'tartan']].forEach(([x, z, w, h, d, turn, kind], i) => {
    const gift = new THREE.Group(); gift.position.set(x, 0, z); gift.rotation.y = turn;
    const map = W.wrapTexture(kind).clone(); map.needsUpdate = true; map.repeat.set(Math.max(1, w * 2.4), Math.max(1, h * 2.4));
    gift.add(at(rbox(w, h, d, 0.012, new THREE.MeshStandardMaterial({ map, roughness: kind === 'kraft' ? 0.9 : 0.55 })), 0, h / 2, 0));
    const satin = new THREE.MeshPhysicalMaterial({ color: ribbonColors[kind], roughness: 0.3, sheen: 0.6, sheenColor: new THREE.Color('#ffffff'), metalness: kind === 'stripes' || kind === 'tartan' ? 0.5 : 0.05 });
    gift.add(at(shade(new THREE.Mesh(new THREE.BoxGeometry(w + 0.008, h + 0.008, 0.055), satin)), 0, h / 2, 0), at(shade(new THREE.Mesh(new THREE.BoxGeometry(0.055, h + 0.008, d + 0.008), satin)), 0, h / 2, 0));
    const bow = solid(bowGeo(0.6 + w * 0.5, 0.06, 0.12), satin.clone(), false);
    bow.material.side = THREE.DoubleSide;
    bow.rotation.set(-1.05, 0, 0); bow.position.set(0, h + 0.03, 0.02); gift.add(bow);
    if (i % 2 === 0) { const tag = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.05), new THREE.MeshStandardMaterial({ color: '#f2ead6', roughness: 0.8, side: THREE.DoubleSide })); tag.rotation.set(-Math.PI / 2 + 0.25, 0, 0.5); tag.position.set(w * 0.22, h + 0.012, d * 0.2); gift.add(tag); }
    g.add(gift);
  });

  // ---------------------------------------------------------------- mantel: garland and stockings
  const shelfFront = face + 0.54, shelfTop = 2.355;
  const hangs = [-0.8, 0, 0.8];
  const mantelCurve = new THREE.CatmullRomCurve3([
    [-1.62, 1.66, 0.02], [-1.58, 2.06, 0.04], [-1.5, 2.34, 0.06], [-1.15, 2.2, 0.1], [-0.8, 2.33, 0.08], [-0.4, 2.2, 0.11], [0, 2.33, 0.09], [0.4, 2.2, 0.11], [0.8, 2.33, 0.08], [1.15, 2.2, 0.1], [1.5, 2.34, 0.06], [1.58, 2.06, 0.04], [1.62, 1.66, 0.02],
  ].map(([x, y, z]) => new THREE.Vector3(hx + x, y, shelfFront + z)), false, 'centripetal');
  const mantel = garland(mantelCurve, { thick: 0.085, perMetre: 85, seed: 3, cones: 10, berries: 16, baubles: 10, lights: 44 });
  g.add(mantel.group); twinkle.push(mantel.string);

  // knitted stockings with fur cuffs, each on a brass holder that sits on the shelf
  const furMap = W.furTexture();
  const fur = new THREE.MeshStandardMaterial({ map: furMap, bumpMap: furMap, bumpScale: 2.5, roughness: 1, color: '#f4efe6' });
  const sock = new THREE.Shape();
  sock.moveTo(-0.135, 0); sock.lineTo(0.135, 0); sock.lineTo(0.14, -0.34);
  sock.bezierCurveTo(0.15, -0.4, 0.22, -0.42, 0.29, -0.45); sock.bezierCurveTo(0.36, -0.48, 0.36, -0.6, 0.28, -0.62);
  sock.lineTo(0.0, -0.64); sock.bezierCurveTo(-0.13, -0.645, -0.17, -0.57, -0.16, -0.48); sock.lineTo(-0.135, 0);
  const sockGeo = new THREE.ExtrudeGeometry(sock, { depth: 0.05, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.035, bevelSegments: 5, curveSegments: 18 });
  sockGeo.translate(0, 0, -0.025);
  const cuffShape = new THREE.Shape(); { const w = 0.18, h = 0.08, rr = 0.05; cuffShape.moveTo(-w + rr, -h); cuffShape.lineTo(w - rr, -h); cuffShape.quadraticCurveTo(w, -h, w, -h + rr); cuffShape.lineTo(w, h - rr); cuffShape.quadraticCurveTo(w, h, w - rr, h); cuffShape.lineTo(-w + rr, h); cuffShape.quadraticCurveTo(-w, h, -w, h - rr); cuffShape.lineTo(-w, -h + rr); cuffShape.quadraticCurveTo(-w, -h, -w + rr, -h); }
  const cuffGeo = new THREE.ExtrudeGeometry(cuffShape, { depth: 0.07, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.04, bevelSegments: 5 });
  cuffGeo.translate(0, 0, -0.035);
  [['#9a1f26', '#efe4cf', 2], ['#20503a', '#efe4cf', 5], ['#ece3cf', '#9a1f26', 9]].forEach(([a, b, seed], i) => {
    const s = new THREE.Group(); s.position.set(hx + hangs[i], shelfTop - 0.13, shelfFront + 0.03); s.rotation.z = (i - 1) * 0.04;
    const knit = W.knitTexture(a, b, seed).clone(); knit.needsUpdate = true; knit.repeat.set(2.4, 1.15);
    const sk = shade(new THREE.Mesh(sockGeo, new THREE.MeshStandardMaterial({ map: knit, bumpMap: knit, bumpScale: 1.2, roughness: 0.95 })));
    sk.position.y = -0.08; s.add(sk);
    const cuff = shade(new THREE.Mesh(cuffGeo, fur)); cuff.position.set(0, -0.07, 0.012); s.add(cuff);
    const loop = new THREE.Mesh(new THREE.TorusGeometry(0.03, 0.008, 6, 14), new THREE.MeshStandardMaterial({ color: a, roughness: 0.9 })); loop.position.set(-0.12, 0.03, 0.0); s.add(loop);
    g.add(s);
    // holder: a brass block on the shelf with a hook over the edge, and a star on top
    const holder = new THREE.Group(); holder.position.set(hx + hangs[i] - 0.12, shelfTop, shelfFront - 0.1);
    holder.add(at(rbox(0.09, 0.07, 0.14, 0.015, M.brass), 0, 0.035, 0));
    holder.add(at(shade(new THREE.Mesh(new THREE.TorusGeometry(0.035, 0.007, 6, 14, Math.PI), M.brass)).rotateY(Math.PI / 2).rotateX(Math.PI), 0, -0.01, 0.11));
    holder.add(at(shade(new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.05, 6), M.brass)), 0, -0.035, 0.145));
    const st = new THREE.Shape(); for (let k = 0; k < 10; k++) { const ang = (k / 10) * Math.PI * 2 + Math.PI / 2, rr = k % 2 ? 0.02 : 0.045; k ? st.lineTo(Math.cos(ang) * rr, Math.sin(ang) * rr) : st.moveTo(Math.cos(ang) * rr, Math.sin(ang) * rr); }
    holder.add(at(shade(new THREE.Mesh(new THREE.ExtrudeGeometry(st, { depth: 0.012, bevelEnabled: false }), M.brass)), 0, 0.12, 0.0));
    g.add(holder);
  });

  // ---------------------------------------------------------------- a wreath round the mirror
  const wreath = new THREE.Group(); wreath.position.set(hx, 4.02, face + 0.09);
  {
    const WC = cards(), RR = 0.97, coneParts = [], berryParts = [], goldParts = [];
    for (let k = 0; k < 340; k++) {
      const a = r() * Math.PI * 2, rr = RR + (r() - 0.5) * 0.12;
      const tan = new THREE.Vector3(-Math.sin(a), Math.cos(a), 0).multiplyScalar(r() < 0.5 ? 1 : -1);
      const radial = new THREE.Vector3(Math.cos(a), Math.sin(a), 0);
      const dir = tan.clone().add(radial.clone().multiplyScalar((r() - 0.5) * 1.1)).add(new THREE.Vector3(0, 0, (r() - 0.2) * 0.7)).normalize();
      const base = radial.clone().multiplyScalar(rr).add(new THREE.Vector3(0, 0, r() * 0.07));
      const l = 0.2 + r() * 0.12;
      WC.quad(base, dir, across(dir, r() * 3), l, l * 0.8, Math.floor(r() * 4), 0.65 + r() * 0.35);
    }
    wreath.add(WC.mesh(firMaterial()));
    for (let k = 0; k < 14; k++) {
      const a = (k / 14) * Math.PI * 2 + 0.2 + r() * 0.2, p = new THREE.Vector3(Math.cos(a) * RR, Math.sin(a) * RR, 0.1);
      if (k % 2) pineconeGeo(0.1).forEach((c) => coneParts.push(c.rotateZ(a + Math.PI / 2 + (r() - 0.5)).rotateX(0.5).translate(p.x, p.y, p.z)));
      else berryCluster(berryParts, p.clone().add(new THREE.Vector3(0, 0, 0.02)), r, 0.022);
      if (k % 3 === 0) { const q = new THREE.Vector3(Math.cos(a + 0.2) * (RR + 0.06), Math.sin(a + 0.2) * (RR + 0.06), 0.11); goldParts.push(ballG(0.034, q.x, q.y, q.z, 14)); }
    }
    wreath.add(solid(coneParts, new THREE.MeshStandardMaterial({ color: '#6b4329', roughness: 0.9 })));
    wreath.add(solid(berryParts, new THREE.MeshPhysicalMaterial({ color: '#a3141c', roughness: 0.25, clearcoat: 1, clearcoatRoughness: 0.15 }), false));
    wreath.add(solid(goldParts, gold, false));
    // a velvet bow at the top, and its ribbon running up to the picture rail
    const bow = solid(bowGeo(2.0, 0.075, 0.24), velvetRed(), false); bow.position.set(0, RR + 0.04, 0.16); wreath.add(bow);
    const hang = ribbonGeo([new THREE.Vector3(0, RR + 0.05, 0.12), new THREE.Vector3(0, RR + 0.4, 0.06), new THREE.Vector3(0, 1.7, -0.03)], 0.06, new THREE.Vector3(1, 0, 0), 8);
    const hangMesh = new THREE.Mesh(hang, velvetRed()); wreath.add(hangMesh);
  }
  g.add(wreath);

  // ---------------------------------------------------------------- over the window: a swag of fir
  const WIN = { x0: -0.9, x1: 2.7, y0: 2.0, y1: 4.7 }, wcx = (WIN.x0 + WIN.x1) / 2;
  const winCurve = new THREE.CatmullRomCurve3([
    [WIN.x0 - 0.42, 4.05], [WIN.x0 - 0.36, 4.55], [WIN.x0 - 0.22, 4.92], [WIN.x0 + 0.7, 4.72], [wcx, 4.93], [WIN.x1 - 0.7, 4.72], [WIN.x1 + 0.22, 4.92], [WIN.x1 + 0.36, 4.55], [WIN.x1 + 0.42, 4.05],
  ].map(([x, y]) => new THREE.Vector3(x, y, -4.74)), false, 'centripetal');
  const winGarland = garland(winCurve, { thick: 0.08, perMetre: 70, seed: 11, cones: 6, berries: 10, baubles: 8, lights: 46 });
  g.add(winGarland.group); twinkle.push(winGarland.string);
  [WIN.x0 - 0.2, WIN.x1 + 0.2].forEach((x) => { const b = solid(bowGeo(1.3, 0.07, 0.22), velvetRed(), false); b.position.set(x, 4.9, -4.62); g.add(b); });
  // frost on each pane, from the edges in
  const frost = new THREE.MeshBasicMaterial({ map: W.frostTexture(), transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false });
  const fw = WIN.x1 - WIN.x0, fh = WIN.y1 - WIN.y0;
  for (let col = 0; col < 2; col++) for (let row = 0; row < 3; row++) {
    const pane = new THREE.Mesh(new THREE.PlaneGeometry(fw / 2, fh / 3), frost);
    pane.position.set(WIN.x0 + fw / 4 + col * fw / 2, WIN.y0 + fh / 6 + row * fh / 3, -5.15); pane.renderOrder = 20;
    if (col) pane.scale.x = -1;
    g.add(pane);
  }

  // ---------------------------------------------------------------- old-fashioned bulbs along the cornice
  const backZ = (x) => (x > HEARTH.x - HEARTH.w / 2 - 0.1 && x < HEARTH.x + HEARTH.w / 2 + 0.1 ? face + 0.1 : -4.82);
  const hooks = [];
  for (let x = ROOM.x0 + 0.25; x <= ROOM.x1 - 0.2; x += 1.55) hooks.push(new THREE.Vector3(x, 5.62, backZ(x)));
  const backRun = swag(hooks, 0.26, 14);
  const sideHooks = [];
  for (let z = -4.6; z <= ROOM.z1 - 0.3; z += 1.55) sideHooks.push(new THREE.Vector3(-5.84, 5.62, z));
  const sideRun = swag(sideHooks, 0.26, 14);
  const wireMat = new THREE.MeshStandardMaterial({ color: '#16241b', roughness: 0.6 });
  [backRun, sideRun].forEach((run) => {
    const wire = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(run), run.length * 2, 0.007, 4), wireMat);
    wire.castShadow = false; g.add(wire);
  });
  const bulbPts = [...backRun, ...sideRun].filter((_, i) => i % 2 === 0).map((p) => p.clone().add(new THREE.Vector3(0, -0.02, 0)));
  const cornice = lightString(bulbPts, { colors: VINTAGE, bulb: 'c7', glowSize: 0.3, seed: 33 });
  g.add(cornice.mesh, cornice.glow); twinkle.push(cornice);
  const sockets = new THREE.InstancedMesh(new THREE.CylinderGeometry(0.014, 0.012, 0.035, 8), wireMat, bulbPts.length);
  bulbPts.forEach((p, i) => sockets.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, p.y + 0.012, p.z)));
  g.add(sockets);

  // ---------------------------------------------------------------- update
  const c = new THREE.Color();
  function update(dt, t, glow) {
    const level = 0.6 + 0.4 * glow;
    twinkle.forEach((s) => {
      if (!s) return;
      s.base.forEach((b, i) => {
        const k = 0.78 + 0.22 * Math.sin(t * b.speed + b.phase);
        c.copy(b.c).multiplyScalar(k * level * 1.25);
        s.mesh.setColorAt(i, c);
        s.gcol[i * 3] = b.c.r * k * level; s.gcol[i * 3 + 1] = b.c.g * k * level; s.gcol[i * 3 + 2] = b.c.b * k * level;
      });
      s.mesh.instanceColor.needsUpdate = true;
      s.glow.geometry.attributes.color.needsUpdate = true;
    });
    treeGlow.intensity = 1 + 4.5 * glow;
    frost.opacity = 0.5 + 0.15 * (1 - glow);
  }

  // dress the fireside for the season: a tartan throw on the daybed
  function dress(fireside) {
    if (fireside?.throwRug) {
      const map = W.plaidTexture().clone(); map.needsUpdate = true; map.repeat.set(1.4, 1.4);
      fireside.throwRug.material = new THREE.MeshStandardMaterial({ map, roughness: 1 });
    }
  }

  return { group: g, update, dress };
}
