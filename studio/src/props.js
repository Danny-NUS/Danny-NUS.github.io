// The furniture of the studio. Units: 1 = half a metre. The room's back wall is at z = -5,
// its left wall at x = -6, and the camera looks in from the front right.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import * as T from './textures.js';
import * as WT from './wintertex.js';

// ------------------------------------------------------------------ helpers

export function shade(mesh, cast = true, receive = true) {
  mesh.castShadow = cast;
  mesh.receiveShadow = receive;
  return mesh;
}
export const rbox = (w, h, d, r, mat, seg = 3) => shade(new THREE.Mesh(new RoundedBoxGeometry(w, h, d, seg, Math.min(r, w / 2, h / 2, d / 2) * 0.999), mat));
export const box = (w, h, d, mat) => shade(new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat));
export const cyl = (rt, rb, h, mat, seg = 32) => shade(new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, seg), mat));
export const ball = (r, mat, seg = 20) => shade(new THREE.Mesh(new THREE.SphereGeometry(r, seg, Math.max(8, Math.round(seg * 0.7))), mat));
export const at = (obj, x, y, z) => { obj.position.set(x, y, z); return obj; };

// Geometry-only pieces. Static trim (mouldings, books, curtain rings) is baked into one mesh per
// material, so the extra detail costs a handful of draw calls instead of hundreds.
export const boxG = (w, h, d, x, y, z) => new THREE.BoxGeometry(w, h, d).translate(x, y, z);
export const cylG = (rt, rb, h, x, y, z, seg = 12, euler = null) => {
  const g = new THREE.CylinderGeometry(rt, rb, h, seg);
  if (euler) g.applyMatrix4(new THREE.Matrix4().makeRotationFromEuler(new THREE.Euler(...euler)));
  return g.translate(x, y, z);
};
export const ballG = (r, x, y, z, seg = 14) => new THREE.SphereGeometry(r, seg, 10).translate(x, y, z);
export const bake = (parts, mat, cast = true, receive = true) => shade(new THREE.Mesh(mergeGeometries(parts, false), mat), cast, receive);

// A board with rounded corners standing in the x-y plane, its thickness along z. A larger bevel
// turns it into a cushion.
function slab(w, h, t, r, mat, bevel = 0.012) {
  const s = new THREE.Shape(), x = -w / 2, y = -h / 2;
  s.moveTo(x + r, y); s.lineTo(x + w - r, y); s.quadraticCurveTo(x + w, y, x + w, y + r);
  s.lineTo(x + w, y + h - r); s.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
  s.lineTo(x + r, y + h); s.quadraticCurveTo(x, y + h, x, y + h - r);
  s.lineTo(x, y + r); s.quadraticCurveTo(x, y, x + r, y);
  const geo = new THREE.ExtrudeGeometry(s, { depth: t - 2 * bevel, bevelEnabled: true, bevelThickness: bevel, bevelSize: bevel, bevelSegments: bevel > 0.03 ? 4 : 2, curveSegments: 10 });
  geo.translate(0, 0, -(t - 2 * bevel) / 2);
  return shade(new THREE.Mesh(geo, mat));
}
const flatSlab = (w, d, t, r, mat, bevel) => { const m = slab(w, d, t, r, mat, bevel); m.rotation.x = -Math.PI / 2; return m; };

// A rectangular moulding on the back wall (x-y plane) or on the left wall (z-y plane).
const frameXY = (out, x0, x1, y0, y1, z, t = 0.07, d = 0.04) => {
  const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2;
  out.push(boxG(x1 - x0, t, d, cx, y1 - t / 2, z), boxG(x1 - x0, t, d, cx, y0 + t / 2, z),
    boxG(t, y1 - y0 - 2 * t, d, x0 + t / 2, cy, z), boxG(t, y1 - y0 - 2 * t, d, x1 - t / 2, cy, z));
};
const frameZY = (out, z0, z1, y0, y1, x, t = 0.07, d = 0.04) => {
  const cz = (z0 + z1) / 2, cy = (y0 + y1) / 2;
  out.push(boxG(d, t, z1 - z0, x, y1 - t / 2, cz), boxG(d, t, z1 - z0, x, y0 + t / 2, cz),
    boxG(d, y1 - y0 - 2 * t, t, x, cy, z0 + t / 2), boxG(d, y1 - y0 - 2 * t, t, x, cy, z1 - t / 2));
};

// A lit surface (a globe, a valve, a lamp shade) whose brightness follows day and night.
// main.js fades everything registered in M.fx when the mode changes.
export function lampMat(M, color, emissive, on, off = 0.1, extra = {}) {
  const mat = new THREE.MeshStandardMaterial({ color, emissive, emissiveIntensity: on, roughness: 0.4, ...extra });
  mat.userData.keep = true;
  M.fx.lamps.push({ mat, on, off });
  return mat;
}
export function halo(M, parent, x, y, z, size, color = '#ffcf8f', strength = 0.5) {
  const mat = new THREE.SpriteMaterial({ map: M.fx.glowMap, color, transparent: true, opacity: strength, depthWrite: false, blending: THREE.AdditiveBlending });
  const sprite = new THREE.Sprite(mat);
  sprite.scale.setScalar(size);
  sprite.position.set(x, y, z);
  parent.add(sprite);
  M.fx.glows.push({ mat, strength });
  return sprite;
}

export function makeMaterials() {
  const std = (color, roughness = 0.7, metalness = 0, extra = {}) =>
    new THREE.MeshStandardMaterial({ color, roughness, metalness, ...extra });
  return {
    fx: { lamps: [], glows: [], glowMap: T.glowTexture() },
    wall: std('#42594f', 0.92),
    wallSide: std('#3b5147', 0.92),
    moulding: std('#4c665a', 0.82),
    wainscot: std('#2c4038', 0.7),
    dadoMould: std('#38504a', 0.7),
    trim: std('#ebe4d5', 0.6),
    floor: (() => { const map = T.herringboneTexture(); return std('#ffffff', 0.48, 0, { map, bumpMap: map, bumpScale: 1.6 }); })(),
    slab: std('#17211e', 0.9),
    lacquer: new THREE.MeshPhysicalMaterial({ color: '#0d0e10', roughness: 0.28, metalness: 0.1, clearcoat: 1, clearcoatRoughness: 0.12 }),
    lacquerInner: std('#16181b', 0.5),
    ivory: std('#f3eee3', 0.42),
    ebony: std('#151517', 0.35),
    gold: std('#c49a4a', 0.35, 0.85),
    brass: std('#c9a25d', 0.3, 0.92),
    chrome: std('#d7dbe0', 0.18, 1),
    steel: std('#8a9096', 0.35, 0.9),
    // wood shows its grain as a faint relief as well as colour
    walnut: (() => { const map = T.woodTexture(3); return std('#664027', 0.5, 0, { map, bumpMap: map, bumpScale: 1.1 }); })(),
    walnutLight: (() => { const map = T.woodTexture(11); return std('#895836', 0.46, 0, { map, bumpMap: map, bumpScale: 1.1 }); })(),
    walnutDark: (() => { const map = T.woodTexture(19); return std('#472c1d', 0.55, 0, { map, bumpMap: map, bumpScale: 1.1 }); })(),
    oak: (() => { const map = T.woodTexture(23, { contrast: 0.22 }); return std('#c9996a', 0.55, 0, { map, bumpMap: map, bumpScale: 1.0 }); })(),
    leather: new THREE.MeshPhysicalMaterial({ color: '#8b4b27', roughness: 0.55, clearcoat: 0.3, clearcoatRoughness: 0.55, bumpMap: WT.leatherGrainTexture(), bumpScale: 0.9 }),
    leatherSeam: std('#5e3018', 0.6),
    leatherDark: new THREE.MeshPhysicalMaterial({ color: '#1d1b1a', roughness: 0.5, clearcoat: 0.35, clearcoatRoughness: 0.5, bumpMap: WT.leatherGrainTexture(), bumpScale: 0.9 }),
    stone: (() => { const map = WT.limestoneTexture(); return std('#ffffff', 0.62, 0, { map, bumpMap: map, bumpScale: 0.8 }); })(),
    velvet: new THREE.MeshPhysicalMaterial({ color: '#9a7434', roughness: 0.95, sheen: 1, sheenRoughness: 0.5, sheenColor: new THREE.Color('#ecd29a'), side: THREE.DoubleSide }),
    marble: std('#ffffff', 0.22, 0, { map: T.marbleTexture() }),
    cane: std('#ffffff', 0.8, 0, { map: T.caneTexture() }),
    fabric: std('#2a2f36', 0.95),
    cream: std('#efe8da', 0.7),
    ceramic: std('#ebe5d8', 0.35),
    glaze: std('#7a3a2c', 0.3),
    leaf: std('#3d6b4a', 0.75, 0, { flatShading: true }),
    leafDark: std('#2d5239', 0.75, 0, { flatShading: true }),
    leafLight: std('#5b8a5e', 0.75, 0, { flatShading: true }),
    soil: std('#3a2a1e', 1),
    black: std('#1b1c1f', 0.6),
    rubber: std('#101113', 0.9),
    grille: std('#ffffff', 0.95, 0, { map: T.grilleClothTexture() }),
    cone: std('#3a3c40', 0.7),
    paper: std('#f5f0e4', 0.9),
    rugEdge: std('#54231f', 0.96),
    strings: new THREE.LineBasicMaterial({ color: '#e5dfd2', transparent: true, opacity: 0.55 }),
  };
}

// ------------------------------------------------------------------ the room

// The floor plan. The studio proper runs from the left wall to x = 6.2; beyond that, as far as
// ROOM.x1, is the fireside. Widen or narrow the house by changing x1 alone.
export const ROOM = { x0: -6, x1: 12.6, z0: -5, z1: 5.2, studioX1: 6.2, wallH: 6.2 };
// The chimney breast on the back wall of the fireside.
export const HEARTH = { x: 8.9, w: 3.4, d: 0.4 };

export function buildRoom(M) {
  const room = new THREE.Group();
  const { x0, x1 } = ROOM;
  const span = (a, b) => [b - a, (a + b) / 2];           // length and centre of a run along x
  const [slabW, slabX] = span(x0 - 0.3, x1 + 0.1);
  const slab = rbox(slabW, 0.6, 10.6, 0.12, M.slab); at(slab, slabX, -0.32, 0);
  // Parquet: the uv follows the floor in world units, turned 45 degrees so the zigzag runs with the room.
  const [floorW, floorX] = span(x0, x1);
  const floorGeo = new THREE.BoxGeometry(floorW, 0.06, 10.2);
  {
    const pos = floorGeo.attributes.position, uv = floorGeo.attributes.uv, P = 5.12, k = Math.SQRT1_2;
    for (let i = 0; i < pos.count; i++) { const x = pos.getX(i) + floorX - 0.1, z = pos.getZ(i); uv.setXY(i, ((x + z) * k) / P, ((z - x) * k) / P); }
  }
  const floor = shade(new THREE.Mesh(floorGeo, M.floor), false, true); at(floor, floorX, -0.03, 0.1);
  // a brass line let into the two open faces of the slab
  const inlay = bake([boxG(slabW - 0.1, 0.035, 0.02, slabX, -0.2, 5.3), boxG(0.02, 0.035, 10.5, x1 + 0.1, -0.2, 0)], M.brass, false, false);
  room.add(slab, floor, inlay);

  // back wall with a window opening
  const W = { x0: -0.9, x1: 2.7, y0: 2.0, y1: 4.7 };
  const shape = new THREE.Shape();
  shape.moveTo(x0 - 0.3, 0); shape.lineTo(x1 + 0.1, 0); shape.lineTo(x1 + 0.1, 6.2); shape.lineTo(x0 - 0.3, 6.2); shape.closePath();
  const hole = new THREE.Path();
  hole.moveTo(W.x0, W.y0); hole.lineTo(W.x1, W.y0); hole.lineTo(W.x1, W.y1); hole.lineTo(W.x0, W.y1); hole.closePath();
  shape.holes.push(hole);
  const back = shade(new THREE.Mesh(new THREE.ExtrudeGeometry(shape, { depth: 0.3, bevelEnabled: false }), M.wall));
  at(back, 0, 0, -5.3);
  const left = box(0.3, 6.2, 10.6, M.wallSide); at(left, -6.15, 3.1, 0);
  room.add(back, left);

  // panelled dado: boards, skirting and a chair rail, all in one colour
  const [runW, runX] = span(x0, x1 + 0.1);
  room.add(bake([
    boxG(runW, 1.7, 0.05, runX, 0.85, -4.98), boxG(0.05, 1.7, 10.3, -5.98, 0.85, 0.15),
    boxG(runW, 0.3, 0.09, runX, 0.15, -4.955), boxG(0.09, 0.3, 10.3, -5.955, 0.15, 0.15),
  ], M.wainscot));
  // wall panels on the back wall: three in the studio, and one either side of the chimney breast
  const breast0 = HEARTH.x - HEARTH.w / 2, breast1 = HEARTH.x + HEARTH.w / 2;
  const backPanels = [[-5.6, -3.8], [-3.6, -1.8], [3.45, 5.95], [6.4, breast0 - 0.2], [breast1 + 0.2, x1 - 0.3]];
  const dado = [boxG(runW, 0.09, 0.1, runX, 1.73, -4.955), boxG(0.1, 0.09, 10.3, -5.955, 1.73, 0.15)];
  backPanels.forEach(([a, b]) => frameXY(dado, a, b, 0.44, 1.52, -4.945, 0.06, 0.03));
  [[-4.7, -3.55], [-3.3, -1.33], [-1.13, 0.85], [1.1, 2.9], [3.1, 4.9]].forEach(([a, b]) => frameZY(dado, a, b, 0.44, 1.52, -5.945, 0.06, 0.03));
  room.add(bake(dado, M.dadoMould));

  // wall panels above the rail, and a stepped cornice
  const upper = [];
  frameXY(upper, -5.6, -1.8, 2.08, 5.42, -4.98);
  backPanels.slice(2).forEach(([a, b]) => frameXY(upper, a, b, 2.08, 5.42, -4.98));
  frameZY(upper, -4.7, -3.55, 2.08, 5.42, -5.98);
  frameZY(upper, -3.3, 0.85, 2.08, 5.42, -5.98);
  frameZY(upper, 1.1, 4.9, 2.08, 5.42, -5.98);
  upper.push(boxG(runW, 0.2, 0.14, runX, 6.1, -4.93), boxG(runW, 0.12, 0.08, runX, 5.94, -4.96),
    boxG(0.14, 0.2, 10.3, -5.93, 6.1, 0.15), boxG(0.08, 0.12, 10.3, -5.96, 5.94, 0.15));
  room.add(bake(upper, M.moulding));
  // a brass picture rail under the cornice
  room.add(bake([boxG(runW, 0.035, 0.05, runX, 5.72, -4.975), boxG(0.05, 0.035, 10.3, -5.975, 5.72, 0.15)], M.brass, false, true));
  // caps along the cut top edge of both walls
  const [capW, capX] = span(x0 - 0.35, x1 + 0.15);
  room.add(bake([boxG(capW, 0.08, 0.36, capX, 6.24, -5.15), boxG(0.36, 0.08, 10.7, -6.15, 6.24, 0)], M.trim));

  // window frame and glazing bars
  const fw = W.x1 - W.x0, fh = W.y1 - W.y0, cx = (W.x0 + W.x1) / 2, cy = (W.y0 + W.y1) / 2;
  const sash = [
    boxG(fw + 0.24, 0.14, 0.42, cx, W.y1 + 0.05, -5.12), boxG(fw + 0.24, 0.14, 0.42, cx, W.y0 - 0.05, -5.12),
    boxG(0.14, fh + 0.2, 0.42, W.x0 - 0.05, cy, -5.12), boxG(0.14, fh + 0.2, 0.42, W.x1 + 0.05, cy, -5.12),
    boxG(0.05, fh, 0.1, cx, cy, -5.12), boxG(fw, 0.05, 0.1, cx, W.y0 + fh / 3, -5.12), boxG(fw, 0.05, 0.1, cx, W.y0 + (2 * fh) / 3, -5.12),
  ];
  room.add(bake(sash, M.trim));
  const sill = rbox(fw + 0.16, 0.1, 0.36, 0.03, M.trim); at(sill, cx, W.y0 - 0.14, -4.92); room.add(sill);

  // the view: two planes so day and night can cross-fade
  const viewGeo = new THREE.PlaneGeometry(fw + 0.6, fh + 0.6);
  const night = new THREE.Mesh(viewGeo, new THREE.MeshBasicMaterial({ map: T.skylineTexture('night'), toneMapped: false }));
  const day = new THREE.Mesh(viewGeo, new THREE.MeshBasicMaterial({ map: T.skylineTexture('day'), toneMapped: false, transparent: true, opacity: 0 }));
  at(night, cx, cy, -5.45); at(day, cx, cy, -5.44);
  room.add(night, day);

  // velvet drapes, floor length, on a brass pole with rings
  // Velvet drapes, floor length, gathered at sill height by a tasselled tie-back pulled toward the
  // wall, so they hang in deep folds and fall open below.
  const TIE = 2.75;
  const drape = (xc, width, seed, side) => {
    const H = 5.18, geo = new THREE.PlaneGeometry(width, H, 64, 40);
    const pos = geo.attributes.position;
    for (let i = 0; i < pos.count; i++) {
      const x = pos.getX(i), y = pos.getY(i) + H / 2 + 0.05;        // height above the floor
      const v = (y - 0.05) / H;                                        // 0 at the hem, 1 at the pole
      const gather = Math.exp(-Math.pow((y - TIE) / (y > TIE ? 1.9 : 0.9), 2));
      const squeeze = 1 - 0.58 * gather;
      const lean = side * gather * width * 0.18;                       // pulled toward the wall
      const depth = (0.06 + 0.06 * gather) * (1 + (1 - v) * 0.3);
      pos.setX(i, x * squeeze * (1 + (1 - v) * 0.12) + lean);
      pos.setZ(i, Math.sin(x * 26 + seed) * depth + Math.sin(x * 9 + seed * 2) * 0.02 + gather * 0.05);
    }
    geo.computeVertexNormals();
    return at(shade(new THREE.Mesh(geo, M.velvet)), xc, 0.05 + H / 2, -4.81);
  };
  const drapes = [[W.x0 - 0.46, 0.86, 0.4, -1], [W.x1 + 0.46, 0.86, 2.1, 1]];
  drapes.forEach(([xc, w, seed, side]) => room.add(drape(xc, w, seed, side)));
  const ties = [];
  drapes.forEach(([xc, w, , side]) => {
    const x = xc + side * w * 0.18;
    ties.push(new THREE.TorusGeometry(0.2, 0.028, 8, 24, Math.PI).rotateX(Math.PI / 2).scale(1, 1, 0.55).translate(x, TIE, -4.74));
    ties.push(cylG(0.03, 0.012, 0.32, x + side * 0.2, TIE - 0.2, -4.7, 10));
    ties.push(ballG(0.045, x + side * 0.2, TIE - 0.02, -4.7, 12));
  });
  room.add(bake(ties, M.brass, true, false));
  const pole = [cylG(0.03, 0.03, fw + 2.3, cx, 5.3, -4.81, 12, [0, 0, Math.PI / 2]), ballG(0.075, cx - fw / 2 - 1.2, 5.3, -4.81), ballG(0.075, cx + fw / 2 + 1.2, 5.3, -4.81)];
  drapes.forEach(([xc]) => { for (let k = -2; k <= 2; k++) pole.push(new THREE.TorusGeometry(0.05, 0.012, 6, 14).rotateY(Math.PI / 2).translate(xc + k * 0.16, 5.27, -4.81)); });
  [-1, 1].forEach((s) => pole.push(cylG(0.016, 0.016, 0.2, cx + s * (fw / 2 + 0.95), 5.3, -4.9, 8, [Math.PI / 2, 0, 0])));
  room.add(bake(pole, M.brass, true, false));

  // rugs
  const rugTop = new THREE.Mesh(new THREE.PlaneGeometry(6.5, 5.2), (() => { const map = T.persianRugTexture(); return new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 1.5, roughness: 0.96, alphaTest: 0.5 }); })());
  rugTop.rotation.x = -Math.PI / 2; at(rugTop, 2.7, 0.034, -0.3); rugTop.receiveShadow = true;
  const rugBody = box(6.18, 0.03, 5.18, M.rugEdge); at(rugBody, 2.7, 0.017, -0.3); rugBody.castShadow = false;
  const stageTop = new THREE.MeshStandardMaterial({ map: T.stageRugTexture(), roughness: 0.96 });
  const stage = shade(new THREE.Mesh(new THREE.CylinderGeometry(1.35, 1.35, 0.04, 56), [M.rugEdge, stageTop, M.rugEdge]), false, true);
  at(stage, -2.4, 0.02, 2.3);
  room.add(rugBody, rugTop, stage);

  // The chimney breast is part of the walls, so the home view frames it with the rest of the room.
  const { x: hx, w: hw, d: hd } = HEARTH, face = -5 + hd;
  room.add(at(box(hw, 6.2, hd, M.wall), hx, 3.1, -5 + hd / 2));
  room.add(bake([boxG(hw + 0.02, 1.72, hd + 0.02, hx, 0.86, -5 + hd / 2), boxG(hw + 0.1, 0.3, hd + 0.06, hx, 0.15, -5 + hd / 2)], M.wainscot));
  const breastTrim = [boxG(hw + 0.12, 0.09, hd + 0.1, hx, 1.73, -5 + hd / 2)];
  [[breast0 + 0.22, breast0 + 0.62], [breast1 - 0.62, breast1 - 0.22]].forEach(([a, b]) => frameXY(breastTrim, a, b, 0.44, 1.52, face + 0.02, 0.06, 0.03));
  room.add(bake(breastTrim, M.dadoMould));
  const breastTop = [boxG(hw + 0.28, 0.2, hd + 0.2, hx, 6.1, -5 + hd / 2), boxG(hw + 0.16, 0.12, hd + 0.12, hx, 5.94, -5 + hd / 2)];
  frameXY(breastTop, breast0 + 0.22, breast1 - 0.22, 2.6, 5.42, face + 0.02);
  room.add(bake(breastTop, M.moulding));
  room.add(bake([boxG(hw + 0.1, 0.035, hd + 0.08, hx, 5.72, -5 + hd / 2)], M.brass, false, true));
  room.add(bake([boxG(hw + 0.36, 0.08, hd + 0.3, hx, 6.24, -5 + hd / 2 + 0.02)], M.trim));

  return { group: room, window: { night, day, rect: W }, windowCenter: new THREE.Vector3(cx, cy, -5.2) };
}

// ------------------------------------------------------------------ grand piano

export const KEY_LOW = 21;   // A0: a full 88-key keyboard
export const KEY_HIGH = 108; // C8
const isBlack = (midi) => [1, 3, 6, 8, 10].includes(midi % 12);

export function buildPiano(M, papersScore, opts = {}) {
  const piano = new THREE.Group();
  const caseY = 1.25, caseH = 0.75, top = caseY + caseH;

  // outline seen from above: straight bass side along z = 0, curved bentside toward +z
  const pts = (s) => {
    s.moveTo(0, 0);
    s.lineTo(3.5, 0);
    s.bezierCurveTo(3.85, 0, 4.05, -0.28, 3.98, -0.72);
    s.bezierCurveTo(3.4, -1.25, 2.3, -1.6, 1.6, -2.55);
    s.bezierCurveTo(1.35, -2.9, 1.15, -3.0, 0.85, -3.0);
    s.lineTo(0, -3.0);
    s.closePath();
    return s;
  };
  // Shape y is world -z, so rotating -90 degrees about x lays it flat with z growing toward the bentside.
  const flat = (geo) => { geo.rotateX(-Math.PI / 2); return geo; };
  const caseGeo = flat(new THREE.ExtrudeGeometry(pts(new THREE.Shape()), { depth: caseH, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.04, bevelSegments: 3, curveSegments: 48 }));
  const body = shade(new THREE.Mesh(caseGeo, M.lacquer)); body.position.y = caseY;
  piano.add(body);

  // inside: gold plate, then strings
  // The plate, soundboard and strings are one painted surface (see pianoInteriorTexture); the
  // plate mesh is scaled 0.9 x 0.86 and moved to (0.22, 0.2), so the texture is drawn in its frame.
  const plateShape = pts(new THREE.Shape());
  const plateGeo = flat(new THREE.ShapeGeometry(plateShape, 48));
  const interior = new THREE.MeshStandardMaterial({ map: T.pianoInteriorTexture((x, z) => [(x - 0.22) / 0.9, (z - 0.2) / 0.86]), color: '#dcd3c4', roughness: 0.62, metalness: 0.15 });
  const plate = shade(new THREE.Mesh(plateGeo, interior), false, true);
  plate.scale.set(0.9, 1, 0.86); plate.position.set(0.22, top + 0.045, 0.2);
  piano.add(plate);
  const damper = box(0.08, 0.06, 2.5, M.lacquerInner); at(damper, 0.62, top + 0.08, 1.5); piano.add(damper);

  // lid, hinged on the straight side, propped open toward the audience
  const lidPivot = new THREE.Group(); lidPivot.position.set(0.85, top + 0.04, 0);
  const lidGeo = flat(new THREE.ExtrudeGeometry(pts(new THREE.Shape()), { depth: 0.04, bevelEnabled: false, curveSegments: 48 }));
  lidGeo.translate(-0.85, 0, 0);
  const lid = shade(new THREE.Mesh(lidGeo, M.lacquer)); lid.scale.set(1, 1, 1);
  lidPivot.add(lid); lidPivot.rotation.x = -0.6;
  piano.add(lidPivot);
  piano.add(bake([1.35, 2.25, 3.1].map((x) => cylG(0.022, 0.022, 0.22, x, top + 0.045, -0.005, 10, [0, 0, Math.PI / 2])), M.brass, false, false));
  const propAt = new THREE.Vector3(2.4, 0, 1.9);
  const propTop = new THREE.Vector3(propAt.x, top + Math.sin(0.6) * propAt.z + 0.04, Math.cos(0.6) * propAt.z);
  const propBase = new THREE.Vector3(propAt.x, top + 0.05, propTop.z + 0.1);
  const prop = cyl(0.025, 0.025, propBase.distanceTo(propTop), M.lacquer, 8);
  prop.position.copy(propBase).lerp(propTop, 0.5);
  prop.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), propTop.clone().sub(propBase).normalize());
  piano.add(prop);

  // keyboard
  const kbZ0 = 0.18, kbZ1 = 2.82;
  const keybed = box(0.7, 0.14, 3.0, M.lacquer); at(keybed, -0.33, caseY + 0.06, 1.5); piano.add(keybed);
  const cheekL = rbox(0.68, 0.3, 0.16, 0.03, M.lacquer); at(cheekL, -0.32, caseY + 0.2, 0.08);
  const cheekR = rbox(0.68, 0.3, 0.16, 0.03, M.lacquer); at(cheekR, -0.32, caseY + 0.2, 2.92);
  const fall = rbox(0.18, 0.22, kbZ1 - kbZ0 + 0.02, 0.03, M.lacquer); at(fall, 0.02, caseY + 0.3, 1.5);
  piano.add(cheekL, cheekR, fall);
  const nameplate = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.097), (() => { const map = T.nameplateTexture('Chanson'); return new THREE.MeshStandardMaterial({ map, emissiveMap: map, emissive: '#ffffff', emissiveIntensity: 0.35, transparent: true, roughness: 0.3, metalness: 0.5, depthWrite: false }); })());
  nameplate.rotation.y = -Math.PI / 2; at(nameplate, -0.0715, caseY + 0.31, 1.5);
  piano.add(nameplate);
  const whites = [];
  for (let m = KEY_LOW; m <= KEY_HIGH; m++) if (!isBlack(m)) whites.push(m);
  const kw = (kbZ1 - kbZ0) / whites.length;
  const keys = new Map();
  const keyTop = caseY + 0.2;
  whites.forEach((midi, i) => {
    const pivot = new THREE.Group(); pivot.position.set(-0.08, keyTop, kbZ0 + kw * (i + 0.5));
    const key = rbox(0.56, 0.07, kw * 0.92, 0.012, M.ivory, 2); key.position.set(-0.28, 0, 0);
    key.castShadow = false;
    key.userData.midi = midi;
    pivot.add(key); piano.add(pivot);
    keys.set(midi, { pivot, mesh: key, black: false });
  });
  for (let m = KEY_LOW; m <= KEY_HIGH; m++) {
    if (!isBlack(m)) continue;
    const below = whites.indexOf(m - 1);
    const pivot = new THREE.Group(); pivot.position.set(-0.08, keyTop + 0.055, kbZ0 + kw * (below + 1));
    const key = rbox(0.34, 0.07, kw * 0.56, 0.012, M.ebony, 2); key.position.set(-0.17, 0, 0);
    key.userData.midi = m;
    pivot.add(key); piano.add(pivot);
    keys.set(m, { pivot, mesh: key, black: true });
  }

  // music desk with the score
  const desk = new THREE.Group(); desk.position.set(0.32, top + 0.06, 1.5); desk.rotation.z = -0.32;
  const deskBoard = rbox(0.05, 0.62, 1.9, 0.02, M.lacquer); deskBoard.position.y = 0.31;
  // an open folio of real engraved music (assets/score/), or the papers' tune drawn on a page
  const scoreMat = new THREE.MeshStandardMaterial({ color: '#f3eee2', roughness: 0.88 });
  scoreMat.userData.keep = true;                    // the texture arrives later, so the hover glow must not copy this material
  let score;
  if (opts.desk) {
    score = new THREE.Mesh(new THREE.PlaneGeometry(0.58 * (1800 / 1272), 0.58), scoreMat);
    score.position.set(-0.035, 0.33, 0.0);
    new THREE.TextureLoader().load(opts.desk, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8; scoreMat.map = t; scoreMat.color.set('#ffffff'); scoreMat.needsUpdate = true; opts.onLoad?.(); });
  } else {
    scoreMat.map = T.scoreTexture(papersScore); scoreMat.color.set('#ffffff');
    score = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.62), scoreMat);
    score.position.set(-0.03, 0.34, 0.0); score.scale.set(1.6, 1, 1);
  }
  score.rotation.y = -Math.PI / 2;
  const lip = box(0.1, 0.03, 1.9, M.lacquer); lip.position.set(-0.05, 0.02, 0);
  desk.add(deskBoard, score, lip); piano.add(desk);

  // legs on brass castors, lyre and pedals
  const leg = (x, z) => {
    const l = cyl(0.1, 0.075, caseY - 0.08, M.lacquer, 16); at(l, x, (caseY - 0.08) / 2 + 0.08, z);
    const collar = cyl(0.085, 0.085, 0.06, M.brass, 16); at(collar, x, 0.16, z);
    const wheel = cyl(0.07, 0.07, 0.06, M.brass, 16); wheel.rotation.x = Math.PI / 2; at(wheel, x, 0.07, z);
    piano.add(l, collar, wheel);
  };
  leg(0.2, 0.32); leg(0.2, 2.7); leg(3.45, 0.42);
  // the lyre: two bowed posts from the pedal box up to the case, with a brass collar at each end
  const lyreParts = [-1, 1].map((side) => new THREE.TubeGeometry(new THREE.QuadraticBezierCurve3(
    new THREE.Vector3(0.52, 0.3, 1.5 + side * 0.1), new THREE.Vector3(0.52, (caseY + 0.3) / 2, 1.5 + side * 0.24), new THREE.Vector3(0.52, caseY - 0.02, 1.5 + side * 0.12)), 16, 0.028, 8));
  lyreParts.push(boxG(0.05, 0.6, 0.02, 0.52, 0.75, 1.5));
  piano.add(bake(lyreParts, M.lacquer));
  const pedalBox = rbox(0.34, 0.12, 0.52, 0.04, M.lacquer); at(pedalBox, 0.5, 0.24, 1.5);
  piano.add(pedalBox);
  const pedalParts = [];
  [-0.12, 0, 0.12].forEach((dz) => {
    pedalParts.push(cylG(0.016, 0.022, 0.24, 0.24, 0.2, 1.5 + dz, 12, [0, 0, Math.PI / 2 - 0.12]));
    pedalParts.push(new THREE.SphereGeometry(0.036, 14, 8).scale(1.35, 0.42, 1).translate(0.11, 0.185, 1.5 + dz));
  });
  [-1, 1].forEach((side) => { pedalParts.push(cylG(0.04, 0.04, 0.03, 0.52, 0.31, 1.5 + side * 0.1, 12), cylG(0.04, 0.04, 0.03, 0.52, caseY - 0.03, 1.5 + side * 0.12, 12)); });
  piano.add(bake(pedalParts, M.brass));

  // bench with a buttoned leather seat
  const bench = new THREE.Group();
  const seat = rbox(0.7, 0.16, 1.5, 0.06, M.lacquer); seat.position.y = 1.0;
  const cushion = rbox(0.66, 0.12, 1.44, 0.06, M.leather); cushion.position.y = 1.12;
  bench.add(seat, cushion);
  const buttons = [];
  for (let i = -2; i <= 2; i++) [-0.15, 0.15].forEach((x) => buttons.push(ballG(0.022, x, 1.178, i * 0.27, 8)));
  bench.add(bake(buttons, M.leatherSeam, false, false));
  [[-0.27, -0.66], [0.27, -0.66], [-0.27, 0.66], [0.27, 0.66]].forEach(([x, z]) => { const l = box(0.08, 0.92, 0.08, M.lacquer); at(l, x, 0.46, z); bench.add(l); });
  at(bench, -1.15, 0, 1.5);
  piano.add(bench);

  piano.position.set(1.2, 0, -1.9);
  return { group: piano, keys, lidPivot };
}

// ------------------------------------------------------------------ the listening corner

export function buildListening(M) {
  const g = new THREE.Group();
  const cx = 0.9, cz = -4.18, legH = 0.42, bodyH = 0.9, topY = legH + bodyH;
  const cab = rbox(4.6, bodyH, 1.1, 0.05, M.walnut); at(cab, cx, legH + bodyH / 2, cz); g.add(cab);
  const top = rbox(4.7, 0.06, 1.16, 0.02, M.walnutLight); at(top, cx, topY + 0.03, cz); g.add(top);
  // two doors with cane panels
  const cane = M.cane.clone(); cane.map = M.cane.map.clone(); cane.map.repeat.set(9, 2.6); cane.map.needsUpdate = true;
  [-1.1, 1.1].forEach((dx) => {
    const door = rbox(2.12, 0.78, 0.05, 0.02, M.walnutLight); at(door, cx + dx, legH + bodyH / 2, cz + 0.555); g.add(door);
    const panel = shade(new THREE.Mesh(new THREE.PlaneGeometry(1.84, 0.52), cane), false, true); at(panel, cx + dx, legH + bodyH / 2, cz + 0.582); g.add(panel);
    const pull = cyl(0.04, 0.04, 0.03, M.brass, 16); pull.rotation.x = Math.PI / 2; at(pull, cx + dx - Math.sign(dx) * 0.99, legH + bodyH / 2, cz + 0.6); g.add(pull);
  });
  [[-2.05, -0.38], [2.05, -0.38], [-2.05, 0.38], [2.05, 0.38]].forEach(([dx, dz]) => {
    const l = cyl(0.045, 0.022, legH, M.brass, 12); at(l, cx + dx, legH / 2, cz + dz); l.rotation.z = Math.sign(dx) * 0.1; g.add(l);
  });

  // turntable
  const tt = new THREE.Group(); tt.position.set(cx, topY + 0.06, cz + 0.05);
  const plinth = rbox(1.6, 0.18, 1.12, 0.05, M.walnutLight); plinth.position.y = 0.09; tt.add(plinth);
  const deck = rbox(1.56, 0.02, 1.08, 0.01, M.black); deck.position.y = 0.185; tt.add(deck);
  const platter = cyl(0.5, 0.5, 0.06, M.steel, 64); platter.position.set(-0.18, 0.22, 0); tt.add(platter);
  const spin = new THREE.Group(); spin.position.set(-0.18, 0.256, 0); tt.add(spin);
  const vinylMat = new THREE.MeshStandardMaterial({ map: T.vinylTexture(), roughness: 0.32, metalness: 0.1 });
  const vinylGeo = new THREE.CylinderGeometry(0.47, 0.47, 0.012, 64);
  const vinyl = shade(new THREE.Mesh(vinylGeo, [new THREE.MeshStandardMaterial({ color: '#0b0b0c', roughness: 0.4 }), vinylMat, vinylMat]));
  const labelMat = new THREE.MeshStandardMaterial({ map: T.labelTexture(null), roughness: 0.6 });
  const label = new THREE.Mesh(new THREE.CircleGeometry(0.16, 48), labelMat); label.rotation.x = -Math.PI / 2; label.position.y = 0.0075;
  const spindle = cyl(0.012, 0.012, 0.06, M.chrome, 8); spindle.position.y = 0.02;
  spin.add(vinyl, label, spindle);
  vinyl.visible = false; label.visible = false;
  // tonearm
  const arm = new THREE.Group(); arm.position.set(0.48, 0.2, -0.36); tt.add(arm);
  const armBase = cyl(0.08, 0.09, 0.1, M.brass, 24); armBase.position.y = 0.05; arm.add(armBase);
  const armSwing = new THREE.Group(); armSwing.position.y = 0.14; arm.add(armSwing);
  const tube = cyl(0.014, 0.014, 0.86, M.chrome, 10); tube.rotation.x = Math.PI / 2; tube.position.set(0, 0, 0.36); armSwing.add(tube);
  const head = box(0.08, 0.03, 0.12, M.black); head.position.set(-0.02, -0.02, 0.8); armSwing.add(head);
  const weight = cyl(0.045, 0.045, 0.1, M.brass, 16); weight.rotation.x = Math.PI / 2; weight.position.set(0, 0, -0.12); armSwing.add(weight);
  const rest = cyl(0.015, 0.015, 0.12, M.chrome, 8); rest.position.set(0.12, 0.06, 0.45); arm.add(rest);
  armSwing.rotation.y = 0.05;
  const knob = cyl(0.05, 0.05, 0.04, M.brass, 16); knob.position.set(-0.62, 0.21, 0.38); tt.add(knob);
  const led = new THREE.Mesh(new THREE.SphereGeometry(0.018, 10, 10), new THREE.MeshBasicMaterial({ color: '#ff6b4a' }));
  led.position.set(-0.5, 0.2, 0.42); tt.add(led);
  g.add(tt);

  // speakers in walnut cabinets
  const speakers = [];
  [-1.85, 1.85].forEach((dx) => {
    const s = new THREE.Group(); s.position.set(cx + dx, topY + 0.06, cz + 0.02);
    const cabinet = rbox(0.82, 1.2, 0.78, 0.06, M.walnut); cabinet.position.y = 0.6; s.add(cabinet);
    const face = rbox(0.72, 1.1, 0.04, 0.03, M.grille); face.position.set(0, 0.6, 0.39); s.add(face);
    const woofer = new THREE.Group(); woofer.position.set(0, 0.42, 0.42); s.add(woofer);
    const wf = cyl(0.27, 0.27, 0.03, M.cone, 40); wf.rotation.x = Math.PI / 2; woofer.add(wf);
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.08, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), M.brass); dome.rotation.x = Math.PI / 2; dome.position.z = 0.015; woofer.add(dome);
    const ringW = new THREE.Mesh(new THREE.TorusGeometry(0.27, 0.02, 8, 40), M.brass); woofer.add(ringW);
    const tw = cyl(0.09, 0.09, 0.03, M.brass, 24); tw.rotation.x = Math.PI / 2; tw.position.set(0, 0.9, 0.42); s.add(tw);
    const badge = box(0.16, 0.035, 0.01, M.brass); badge.position.set(0, 0.1, 0.415); s.add(badge);
    g.add(s);
    speakers.push(woofer);
  });

  // a valve amplifier between the left speaker and the deck
  const amp = new THREE.Group(); amp.position.set(cx - 1.12, topY + 0.06, cz + 0.1);
  amp.add(at(rbox(0.5, 0.1, 0.56, 0.02, M.chrome), 0, 0.05, 0));
  [-0.13, 0.13].forEach((x) => amp.add(at(box(0.16, 0.18, 0.16, M.black), x, 0.19, -0.16)));
  const valve = lampMat(M, '#ffd9b0', '#ff8f45', 2.4, 0.3, { transparent: true, opacity: 0.92, roughness: 0.15 });
  [-0.15, 0, 0.15].forEach((x) => {
    const glass = cyl(0.04, 0.04, 0.17, valve, 12); glass.castShadow = false; amp.add(at(glass, x, 0.185, 0.1));
    const cap = new THREE.Mesh(new THREE.SphereGeometry(0.04, 12, 8, 0, Math.PI * 2, 0, Math.PI / 2), valve); amp.add(at(cap, x, 0.27, 0.1));
  });
  amp.add(at(cyl(0.03, 0.03, 0.03, M.black, 12), 0.17, 0.115, 0.22));
  halo(M, amp, 0, 0.2, 0.14, 0.8, '#ff9a52', 0.45);
  g.add(amp);

  // and a metronome on the other side
  const metro = new THREE.Group(); metro.position.set(cx + 1.12, topY + 0.06, cz + 0.1);
  const pyramid = shade(new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.17, 0.44, 4), M.walnutLight)); pyramid.rotation.y = Math.PI / 4; pyramid.position.y = 0.22;
  const scale = box(0.07, 0.3, 0.01, M.cream); scale.position.set(0, 0.22, 0.083); scale.rotation.x = -0.19;
  const rod = box(0.012, 0.32, 0.012, M.brass); rod.position.set(0.025, 0.25, 0.095); rod.rotation.set(-0.19, 0, -0.2);
  const bob = box(0.045, 0.04, 0.02, M.brass); bob.position.set(0.045, 0.33, 0.085); bob.rotation.set(-0.19, 0, -0.2);
  metro.add(pyramid, scale, rod, bob);
  g.add(metro);

  return {
    group: g, tt, spin, vinyl, label, labelMat, armSwing, speakers, led,
    platterWorld: () => spin.getWorldPosition(new THREE.Vector3()),
  };
}

// ------------------------------------------------------------------ the record crate

export function buildCrate(M, papers) {
  const g = new THREE.Group();
  g.position.set(-3.35, 0, -3.75);
  g.rotation.y = 0.18;
  const W = 1.95, D = 1.85, H = 0.95;
  const bottom = box(W, 0.06, D, M.walnutDark); bottom.position.y = 0.03; g.add(bottom);
  const slat = (w, d, x, y, z) => { const s = rbox(w, 0.34, d, 0.02, M.walnutLight); s.position.set(x, y, z); g.add(s); };
  [0.24, 0.72].forEach((y) => {
    slat(W, 0.06, 0, y, D / 2); slat(W, 0.06, 0, y, -D / 2);
    slat(0.06, D, W / 2, y, 0); slat(0.06, D, -W / 2, y, 0);
  });
  [[1, 1], [1, -1], [-1, 1], [-1, -1]].forEach(([sx, sz]) => {
    const post = box(0.1, H, 0.1, M.walnutDark); post.position.set(sx * (W / 2 - 0.02), H / 2, sz * (D / 2 - 0.02)); g.add(post);
    const cap = box(0.13, 0.05, 0.13, M.brass); cap.position.set(sx * (W / 2 - 0.02), H + 0.01, sz * (D / 2 - 0.02)); g.add(cap);
  });

  // newest at the front
  const order = [...papers].reverse();
  const S = 1.55, gap = (D - 0.3) / Math.max(order.length - 1, 1);
  const edge = new THREE.MeshStandardMaterial({ color: '#d9d2c3', roughness: 0.8 });
  const records = order.map((paper, i) => {
    const pivot = new THREE.Group();
    pivot.position.set(0, 0.08, D / 2 - 0.15 - i * gap);
    const front = new THREE.MeshStandardMaterial({ map: T.sleeveTexture(paper), roughness: 0.62 });
    const back = new THREE.MeshStandardMaterial({ map: T.sleeveBackTexture(paper), roughness: 0.7 });
    const sleeve = shade(new THREE.Mesh(new RoundedBoxGeometry(S, S, 0.035, 2, 0.012), [edge, edge, edge, edge, front, back]));
    sleeve.position.y = S / 2;
    sleeve.userData.paperId = paper.id;
    const lift = new THREE.Group(); lift.add(sleeve); pivot.add(lift);
    pivot.rotation.x = -0.12;
    g.add(pivot);
    return { paper, pivot, lift, sleeve, front, tilt: -0.12, y: 0, targetTilt: -0.12, targetY: 0, dim: 0, targetDim: 0 };
  });
  return { group: g, records, size: { W, D, H, S } };
}

// ------------------------------------------------------------------ the microphone

// A chrome ribbed microphone of the kind jazz singers stood behind in the fifties.
export function buildMic(M) {
  const g = new THREE.Group(); g.position.set(-2.4, 0, 2.3); g.scale.setScalar(1.2);
  const base = cyl(0.4, 0.45, 0.07, M.black, 40); base.position.y = 0.055; g.add(base);
  const foot = cyl(0.1, 0.17, 0.1, M.chrome, 24); foot.position.y = 0.13; g.add(foot);
  const pole = cyl(0.026, 0.026, 2.18, M.chrome, 12); pole.position.y = 1.22; g.add(pole);
  const clutch = cyl(0.048, 0.048, 0.16, M.black, 14); clutch.position.y = 1.42; g.add(clutch);

  const head = new THREE.Group(); head.position.set(0, 2.33, 0); head.rotation.set(-0.16, 0.78, 0); g.add(head);
  head.add(at(cyl(0.035, 0.03, 0.1, M.chrome, 12), 0, 0.04, 0));
  head.add(at(box(0.4, 0.035, 0.07, M.chrome), 0, 0.1, 0));
  [-0.2, 0.2].forEach((x) => {
    head.add(at(box(0.035, 0.24, 0.07, M.chrome), x, 0.2, 0));
    const screw = cyl(0.035, 0.035, 0.06, M.black, 12); screw.rotation.z = Math.PI / 2; head.add(at(screw, x * 1.12, 0.32, 0));
  });
  const body = rbox(0.33, 0.46, 0.25, 0.115, M.chrome, 5); at(body, 0, 0.36, 0); head.add(body);
  const slots = [];
  for (let i = -3; i <= 3; i++) slots.push(boxG(0.018, 0.3 - Math.abs(i) * 0.022, 0.256, i * 0.04, 0.37, 0));
  slots.push(boxG(0.335, 0.022, 0.256, 0, 0.2, 0));
  head.add(bake(slots, M.grille, false, false));
  head.add(at(box(0.336, 0.03, 0.258, M.chrome), 0, 0.235, 0));

  // cable falling to the floor
  const curve = new THREE.CatmullRomCurve3([
    new THREE.Vector3(0, 2.36, -0.04), new THREE.Vector3(0.04, 1.7, -0.06), new THREE.Vector3(0.1, 0.4, -0.1),
    new THREE.Vector3(0.5, 0.05, -0.4), new THREE.Vector3(1.0, 0.04, -0.2), new THREE.Vector3(1.4, 0.04, -0.7),
  ]);
  const cable = shade(new THREE.Mesh(new THREE.TubeGeometry(curve, 64, 0.018, 6), M.rubber), true, false); g.add(cable);
  return { group: g, grille: body };
}

// ------------------------------------------------------------------ desk corner

export function buildDesk(M) {
  const g = new THREE.Group();
  const dx = -5.17, dz = -1.25;
  // a walnut writing desk on tapered legs
  const top = rbox(1.55, 0.09, 3.1, 0.03, M.walnutLight); at(top, dx, 1.5, dz); g.add(top);
  const apron = box(1.36, 0.24, 2.76, M.walnut); at(apron, dx, 1.335, dz); g.add(apron);
  [-0.69, 0.69].forEach((z) => {
    const front = rbox(0.03, 0.17, 1.26, 0.01, M.walnutLight); at(front, dx + 0.69, 1.335, dz + z); g.add(front);
    const pull = cyl(0.014, 0.014, 0.3, M.brass, 8); pull.rotation.x = Math.PI / 2; at(pull, dx + 0.725, 1.335, dz + z); g.add(pull);
  });
  [[-0.6, -1.38], [0.6, -1.38], [-0.6, 1.38], [0.6, 1.38]].forEach(([x, z]) => {
    const l = cyl(0.05, 0.028, 1.22, M.walnut, 12); at(l, dx + x, 0.61, dz + z); l.rotation.set(Math.sign(z) * 0.05, 0, -Math.sign(x) * 0.05); g.add(l);
    const ferrule = cyl(0.031, 0.026, 0.14, M.brass, 12); at(ferrule, dx + x * 1.05, 0.07, dz + z * 1.022); g.add(ferrule);
  });

  // monitor
  const standBase = rbox(0.4, 0.03, 0.5, 0.015, M.steel); at(standBase, dx - 0.25, 1.565, dz); g.add(standBase);
  const standArm = box(0.05, 0.55, 0.08, M.steel); at(standArm, dx - 0.32, 1.84, dz); g.add(standArm);
  const bezel = rbox(0.08, 1.0, 1.7, 0.03, M.black); at(bezel, dx - 0.27, 2.35, dz); g.add(bezel);
  const screenCanvas = T.makeCanvas(640, 380);
  const screenTex = T.toTexture(screenCanvas);
  const screen = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.9), new THREE.MeshBasicMaterial({ map: screenTex, toneMapped: false }));
  screen.rotation.y = Math.PI / 2; at(screen, dx - 0.225, 2.36, dz); g.add(screen);
  const glow = new THREE.PointLight('#7fd3c0', 1.2, 3, 2); at(glow, dx + 0.4, 2.3, dz); g.add(glow);

  // a banker's lamp at the far end
  const lamp = new THREE.Group(); lamp.position.set(dx - 0.12, 1.545, dz - 1.2);
  lamp.add(at(rbox(0.26, 0.04, 0.4, 0.015, M.brass), 0, 0.02, 0));
  lamp.add(at(cyl(0.018, 0.022, 0.4, M.brass, 10), -0.04, 0.22, 0));
  const glass = lampMat(M, '#0f5a41', '#1f8a5f', 1.0, 0.08, { roughness: 0.2, side: THREE.DoubleSide });
  // half a tube, turned so its axis runs along the desk and the opening faces down
  const hoodGeo = new THREE.CylinderGeometry(0.13, 0.13, 0.56, 20, 1, true, 0, Math.PI)
    .applyMatrix4(new THREE.Matrix4().makeBasis(new THREE.Vector3(0, 1, 0), new THREE.Vector3(0, 0, 1), new THREE.Vector3(1, 0, 0)));
  const hood = shade(new THREE.Mesh(hoodGeo, glass), true, false); hood.position.set(0.02, 0.38, 0); lamp.add(hood);
  [-0.29, 0.29].forEach((z) => { const end = cyl(0.045, 0.045, 0.03, M.brass, 16); end.rotation.x = Math.PI / 2; lamp.add(at(end, 0.02, 0.4, z)); });
  lamp.add(at(box(0.05, 0.02, 0.6, M.brass), 0.02, 0.51, 0));
  halo(M, lamp, 0.05, 0.3, 0, 1.1, '#ffd08a', 0.32);
  g.add(lamp);

  // keyboard, mouse, mug, headphones, books
  const kb = rbox(0.32, 0.04, 1.0, 0.015, M.cream); at(kb, dx + 0.25, 1.57, dz + 0.05); g.add(kb);
  const mouse = rbox(0.18, 0.05, 0.11, 0.04, M.cream); at(mouse, dx + 0.28, 1.57, dz + 0.82); g.add(mouse);
  const mug = cyl(0.11, 0.1, 0.24, M.ceramic, 24); at(mug, dx + 0.42, 1.67, dz - 0.95); g.add(mug);
  const handle = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.018, 8, 16), M.ceramic); handle.rotation.y = Math.PI / 2; at(handle, dx + 0.42, 1.68, dz - 0.82); g.add(handle);
  const coffee = cyl(0.095, 0.095, 0.01, new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.2 }), 20); at(coffee, dx + 0.42, 1.77, dz - 0.95); g.add(coffee);
  const bookColors = ['#2f4a44', '#c19a56', '#7b3229', '#e7dcc4'];
  bookColors.forEach((c, i) => {
    const b = rbox(0.5 - i * 0.03, 0.09, 0.36 - i * 0.02, 0.01, new THREE.MeshStandardMaterial({ color: c, roughness: 0.8 }));
    at(b, dx - 0.1, 1.6 + i * 0.09, dz + 1.18); b.rotation.y = (i % 2 ? 1 : -1) * 0.12; g.add(b);
  });
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.025, 8, 24, Math.PI), M.black);
  band.rotation.set(0, Math.PI / 2, 0); at(band, dx - 0.2, 1.64, dz - 0.5); g.add(band);
  [-0.2, 0.2].forEach((o) => { const cup = cyl(0.09, 0.09, 0.07, M.leather, 20); cup.rotation.x = Math.PI / 2; at(cup, dx - 0.2, 1.62, dz - 0.5 + o); g.add(cup); });

  // a leather desk chair on a chrome base
  const chair = new THREE.Group(); chair.position.set(-3.98, 0, -1.1); chair.rotation.y = 1.4;
  const seat = rbox(0.94, 0.13, 0.88, 0.06, M.leather); seat.position.y = 1.02; chair.add(seat);
  const backrest = new THREE.Group(); backrest.position.set(0, 1.12, 0.42); backrest.rotation.x = -0.14; chair.add(backrest);
  backrest.add(at(rbox(0.9, 1.0, 0.11, 0.05, M.leather), 0, 0.52, 0));
  const ribs = [];
  for (let i = 0; i < 6; i++) ribs.push(boxG(0.88, 0.014, 0.118, 0, 0.14 + i * 0.15, 0));
  backrest.add(bake(ribs, M.leatherSeam, false, false));
  [-0.47, 0.47].forEach((x) => {
    chair.add(at(box(0.035, 0.035, 0.74, M.chrome), x, 1.3, 0.02));
    chair.add(at(box(0.035, 0.26, 0.035, M.chrome), x, 1.17, -0.3));
    backrest.add(at(box(0.03, 1.02, 0.05, M.chrome), x * 0.98, 0.52, 0.06));
  });
  const post = cyl(0.04, 0.04, 0.78, M.chrome, 12); post.position.y = 0.56; chair.add(post);
  for (let i = 0; i < 4; i++) {
    const a = (i / 4) * Math.PI * 2 + 0.4;
    const spoke = box(0.52, 0.045, 0.06, M.chrome); spoke.position.set(Math.cos(a) * 0.26, 0.15, Math.sin(a) * 0.26); spoke.rotation.y = -a; chair.add(spoke);
    const wheel = ball(0.055, M.black, 10); wheel.position.set(Math.cos(a) * 0.52, 0.06, Math.sin(a) * 0.52); chair.add(wheel);
  }
  g.add(chair);
  return { group: g, screenCanvas, screenTex };
}

// three framed figures above the desk
export function buildFrames(M, picks, loadImage) {
  const g = new THREE.Group();
  const frames = [];
  picks.forEach((paper, i) => {
    const f = new THREE.Group(); f.position.set(-5.9, 3.86, -2.525 + i * 1.3); f.rotation.y = Math.PI / 2;
    const outer = rbox(1.14, 0.92, 0.06, 0.012, M.brass); f.add(outer);
    const mat = new THREE.MeshStandardMaterial({ color: '#f6f4ee', roughness: 0.85 });
    const art = new THREE.Mesh(new THREE.PlaneGeometry(1.06, 0.84), mat); art.position.z = 0.035; f.add(art);
    // read art.material at load time: the glow setup may have swapped in a copy by then
    loadImage(paper.image).then((img) => { art.material.map = T.frameMatTexture(img, paper.short || paper.venue); art.material.color.set('#ffffff'); art.material.needsUpdate = true; }).catch(() => {});
    art.userData.paperId = paper.id;
    g.add(f);
    frames.push({ group: f, paper });
  });
  return { group: g, frames };
}

// a brass picture light over the frames, washing the wall at night
export function buildPictureLight(M) {
  const g = new THREE.Group();
  const z0 = -2.95, z1 = 0.5, zc = (z0 + z1) / 2, y = 4.62, x = -5.68;
  const metal = [cylG(0.034, 0.034, z1 - z0, x, y, zc, 12, [Math.PI / 2, 0, 0])];
  [-2.2, -0.25].forEach((z) => {
    metal.push(cylG(0.014, 0.014, 0.3, x - 0.15, y, z, 8, [0, 0, Math.PI / 2]), cylG(0.07, 0.07, 0.03, -5.965, y, z, 16, [0, 0, Math.PI / 2]));
  });
  g.add(bake(metal, M.brass, true, false));
  const strip = box(0.03, 0.012, z1 - z0 - 0.12, lampMat(M, '#fff1d6', '#ffd79a', 3, 0.1)); at(strip, x, y - 0.038, zc); strip.castShadow = false; g.add(strip);
  const washMat = new THREE.MeshBasicMaterial({ map: T.washTexture(), color: '#ffc27c', transparent: true, opacity: 0.36, depthWrite: false, blending: THREE.AdditiveBlending });
  const wash = new THREE.Mesh(new THREE.PlaneGeometry(z1 - z0 + 0.7, 2.0), washMat);
  wash.rotation.y = Math.PI / 2; at(wash, -5.953, y - 1.0, zc); g.add(wash);
  M.fx.glows.push({ mat: washMat, strength: 0.36 });
  return g;
}

// ------------------------------------------------------------------ corkboard

export function buildCorkboard(M, notes) {
  const g = new THREE.Group(); g.position.set(4.7, 3.5, -4.9);
  const w = 2.0, h = 1.41;
  const cork = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshStandardMaterial({ map: T.corkTexture(notes), roughness: 0.95 }));
  cork.position.z = 0.04; cork.receiveShadow = true; g.add(cork);
  const back = box(w + 0.1, h + 0.1, 0.06, M.walnutDark); g.add(back);
  const side = (ww, hh, x, y) => { const s = rbox(ww, hh, 0.1, 0.02, M.walnutLight); s.position.set(x, y, 0.05); g.add(s); };
  side(w + 0.2, 0.1, 0, h / 2 + 0.05); side(w + 0.2, 0.1, 0, -h / 2 - 0.05); side(0.1, h + 0.2, -w / 2 - 0.05, 0); side(0.1, h + 0.2, w / 2 + 0.05, 0);
  return { group: g, cork };
}

// ------------------------------------------------------------------ lamps

// An arc lamp on a block of marble: click it to switch day and night.
export function buildLamp(M) {
  const g = new THREE.Group();
  const marble = M.marble.clone(); marble.userData.keep = true;
  const base = rbox(0.44, 0.9, 0.56, 0.03, marble); at(base, -5.65, 0.45, 1.0); g.add(base);
  const curve = new THREE.CubicBezierCurve3(
    new THREE.Vector3(-5.65, 0.88, 1.0), new THREE.Vector3(-5.7, 4.9, 1.08),
    new THREE.Vector3(-4.6, 6.1, 0.6), new THREE.Vector3(-3.95, 4.95, -0.35),
  );
  const arc = shade(new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.035, 10), M.brass), true, false); g.add(arc);
  const end = curve.getPoint(1);
  const shadeGeo = new THREE.SphereGeometry(0.42, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2.1);
  const shadeMesh = shade(new THREE.Mesh(shadeGeo, new THREE.MeshStandardMaterial({ color: '#c8a05c', roughness: 0.3, metalness: 0.85, side: THREE.DoubleSide })), true, false);
  shadeMesh.position.copy(end).add(new THREE.Vector3(0, 0.05, 0)); g.add(shadeMesh);
  const bulbMat = new THREE.MeshStandardMaterial({ color: '#fff1d0', emissive: '#ffcf8a', emissiveIntensity: 3 });
  const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.13, 20, 14), bulbMat); bulb.position.copy(end).add(new THREE.Vector3(0, -0.06, 0)); g.add(bulb);
  const light = new THREE.PointLight('#ffbf78', 22, 11, 1.6); light.position.copy(bulb.position).add(new THREE.Vector3(0, -0.25, 0));
  g.add(light);
  halo(M, g, end.x, end.y - 0.12, end.z, 1.5, '#ffcf8f', 0.4);
  return { group: g, bulbMat, light, hit: [base, arc, shadeMesh, bulb] };
}

// Three opal globes hung from a brass bracket over the record crate.
export function buildPendants(M) {
  const g = new THREE.Group();
  const yBar = 5.52, z = -4.02;
  const metal = [
    cylG(0.028, 0.028, 0.98, -4.15, yBar, -4.51, 10, [Math.PI / 2, 0, 0]),
    cylG(0.11, 0.11, 0.04, -4.15, yBar, -4.975, 20, [Math.PI / 2, 0, 0]),
    cylG(0.028, 0.028, 1.75, -4.15, yBar, z, 10, [0, 0, Math.PI / 2]),
    ballG(0.045, -5.025, yBar, z), ballG(0.045, -3.275, yBar, z),
  ];
  const cords = [];
  const opal = lampMat(M, '#fff5e4', '#ffd7a0', 2.6, 0.22, { roughness: 0.35 });
  [[-4.85, 4.08, 0.3], [-4.15, 4.66, 0.23], [-3.45, 3.78, 0.27]].forEach(([x, y, r]) => {
    cords.push(cylG(0.008, 0.008, yBar - (y + r), x, (yBar + y + r) / 2, z, 6));
    metal.push(cylG(0.05, 0.085, 0.1, x, y + r + 0.02, z, 16));
    const globe = new THREE.Mesh(new THREE.SphereGeometry(r, 32, 22), opal); at(globe, x, y, z); g.add(globe);
    halo(M, g, x, y, z, r * 6.5, '#ffcf8f', 0.5);
  });
  g.add(bake(metal, M.brass, true, false), bake(cords, M.black, false, false));
  const light = new THREE.PointLight('#ffc78c', 12, 8, 1.7); light.position.set(-4.15, 3.9, -3.6); g.add(light);
  return { group: g, light };
}

// ------------------------------------------------------------------ the reading corner

// A moulded-plywood lounge chair with its ottoman, a marble side table and a small lamp.
export function buildLounge(M) {
  const g = new THREE.Group();
  const star = (group, n, reach, y) => {
    for (let i = 0; i < n; i++) {
      const a = (i / n) * Math.PI * 2 + 0.3;
      const spoke = box(reach, 0.035, 0.085, M.black); spoke.position.set(Math.cos(a) * reach / 2, y, Math.sin(a) * reach / 2); spoke.rotation.y = -a; group.add(spoke);
      const glide = cyl(0.04, 0.04, 0.05, M.chrome, 10); glide.position.set(Math.cos(a) * reach, y - 0.06, Math.sin(a) * reach); group.add(glide);
    }
    const post = cyl(0.055, 0.055, 0.34, M.black, 12); post.position.y = y + 0.17; group.add(post);
  };

  const chair = new THREE.Group();
  star(chair, 5, 0.6, 0.1);
  const seat = new THREE.Group(); seat.position.set(0, 0.56, 0.08); seat.rotation.x = -0.2; chair.add(seat);
  seat.add(at(flatSlab(1.46, 1.3, 0.07, 0.26, M.walnutLight), 0, 0, 0));
  seat.add(at(flatSlab(1.3, 1.14, 0.2, 0.24, M.leatherDark, 0.06), 0, 0.14, 0.02));
  const back = new THREE.Group(); back.position.set(0, 0.58, -0.58); back.rotation.x = -0.44; chair.add(back);
  back.add(at(slab(1.46, 0.72, 0.07, 0.22, M.walnutLight), 0, 0.42, 0));
  back.add(at(slab(1.3, 0.62, 0.19, 0.2, M.leatherDark, 0.06), 0, 0.42, 0.13));
  back.add(at(slab(1.32, 0.48, 0.07, 0.2, M.walnutLight), 0, 1.06, -0.03));
  back.add(at(slab(1.18, 0.4, 0.18, 0.18, M.leatherDark, 0.06), 0, 1.06, 0.1));
  back.add(at(box(0.07, 0.56, 0.035, M.black), -0.36, 0.76, -0.06), at(box(0.07, 0.56, 0.035, M.black), 0.36, 0.76, -0.06));
  [-1, 1].forEach((s) => {
    const armShell = slab(0.94, 0.3, 0.07, 0.13, M.walnutLight); armShell.rotation.set(0, Math.PI / 2, 0); armShell.position.set(s * 0.77, 0.8, -0.02);
    const tilt = new THREE.Group(); tilt.rotation.x = -0.16; tilt.add(armShell); chair.add(tilt);
    const pad = rbox(0.2, 0.1, 0.84, 0.05, M.leatherDark); pad.position.set(s * 0.76, 0.98, -0.02); tilt.add(pad);
  });
  at(chair, 4.4, 0, 3.6); chair.rotation.y = -2.5;
  g.add(chair);

  const ottoman = new THREE.Group();
  star(ottoman, 4, 0.46, 0.1);
  const pad = new THREE.Group(); pad.position.y = 0.56; pad.rotation.x = 0.08; ottoman.add(pad);
  pad.add(at(flatSlab(1.12, 0.94, 0.07, 0.22, M.walnutLight), 0, 0, 0));
  pad.add(at(flatSlab(1.0, 0.82, 0.2, 0.2, M.leatherDark, 0.06), 0, 0.14, 0));
  at(ottoman, 3.42, 0, 2.3); ottoman.rotation.y = -2.5;
  g.add(ottoman);

  // side table: marble on a brass stem
  const table = new THREE.Group(); table.position.set(5.42, 0, 2.72);
  const marble = M.marble.clone(); marble.map = M.marble.map.clone(); marble.map.repeat.set(0.5, 0.5); marble.map.needsUpdate = true;
  const tabletop = cyl(0.46, 0.46, 0.05, marble, 48); tabletop.position.y = 1.02; table.add(tabletop);
  table.add(at(cyl(0.035, 0.035, 0.96, M.brass, 12), 0, 0.52, 0), at(cyl(0.3, 0.32, 0.04, M.brass, 40), 0, 0.02, 0));
  // a small dome lamp
  table.add(at(cyl(0.1, 0.12, 0.03, M.brass, 24), 0.1, 1.06, -0.08), at(cyl(0.018, 0.018, 0.3, M.brass, 10), 0.1, 1.2, -0.08));
  const domeMat = lampMat(M, '#fff0d8', '#ffc98a', 2.2, 0.18, { roughness: 0.4, side: THREE.DoubleSide });
  const dome = shade(new THREE.Mesh(new THREE.SphereGeometry(0.25, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), domeMat), true, false);
  dome.position.set(0.1, 1.3, -0.08); table.add(dome);
  halo(M, table, 0.1, 1.36, -0.08, 1.7, '#ffc98a', 0.45);
  const light = new THREE.PointLight('#ffc27a', 7, 5.5, 1.8); light.position.set(0.1, 1.5, -0.08); table.add(light);
  // a cup and saucer
  table.add(at(cyl(0.12, 0.09, 0.016, M.ceramic, 24), -0.16, 1.055, 0.12), at(cyl(0.07, 0.052, 0.085, M.ceramic, 20), -0.16, 1.105, 0.12));
  table.add(at(cyl(0.06, 0.06, 0.006, new THREE.MeshStandardMaterial({ color: '#3b2416', roughness: 0.2 }), 16), -0.16, 1.146, 0.12));
  g.add(table);
  return { group: g, light };
}

// ------------------------------------------------------------------ bookcase under the corkboard

export function buildBookcase(M) {
  const g = new THREE.Group();
  const cx = 4.7, cz = -4.62, w = 2.3, d = 0.62, legH = 0.22, h = 1.68, y0 = legH, y1 = legH + h, mid = (y0 + y1) / 2;
  g.add(bake([
    boxG(w, 0.06, d, cx, y0 + 0.03, cz), boxG(w + 0.06, 0.06, d + 0.04, cx, y1 - 0.03, cz), boxG(w - 0.08, 0.05, d - 0.04, cx, mid, cz),
    boxG(0.06, h, d, cx - w / 2 + 0.03, mid, cz), boxG(0.06, h, d, cx + w / 2 - 0.03, mid, cz),
  ], M.walnutLight));
  g.add(bake([boxG(w - 0.06, h - 0.06, 0.03, cx, mid, cz - d / 2 + 0.03)], M.walnutDark, false, true));
  const legs = [];
  [[-1, -1], [1, -1], [-1, 1], [1, 1]].forEach(([sx, sz]) => legs.push(cylG(0.04, 0.022, legH, cx + sx * (w / 2 - 0.14), legH / 2, cz + sz * (d / 2 - 0.1), 10)));
  g.add(bake(legs, M.brass));

  // books, baked into one mesh per cloth colour
  const cloth = ['#7b3229', '#c19a56', '#2f4a44', '#1d2a3f', '#e7dcc4', '#3a3b3d', '#b98068'];
  const piles = cloth.map(() => []);
  const r = T.rng(77);
  const row = (x0, x1, y, maxH) => {
    let x = x0;
    while (x < x1 - 0.07) {
      const bw = 0.06 + r() * 0.085, bh = maxH * (0.72 + r() * 0.28), bd = 0.4 + r() * 0.08;
      piles[Math.floor(r() * cloth.length)].push(boxG(bw, bh, bd, x + bw / 2, y + bh / 2, cz + 0.02));
      x += bw + 0.008;
    }
  };
  const stack = (x, y, n) => { for (let i = 0; i < n; i++) piles[Math.floor(r() * cloth.length)].push(boxG(0.5 - r() * 0.08, 0.075, 0.38, x, y + 0.04 + i * 0.078, cz + 0.02)); };
  const shelfLow = y0 + 0.06, shelfHigh = mid + 0.025, room = (h - 0.17) / 2 - 0.06;
  row(cx - 1.06, cx + 0.4, shelfLow, room); stack(cx + 0.76, shelfLow, 4);
  row(cx - 1.06, cx - 0.2, shelfHigh, room); row(cx + 0.42, cx + 1.06, shelfHigh, room);
  piles.forEach((parts, i) => { if (parts.length) g.add(bake(parts, new THREE.MeshStandardMaterial({ color: cloth[i], roughness: 0.85 }))); });
  // a small brass globe between the books
  g.add(at(ball(0.15, M.brass, 24), cx + 0.1, shelfHigh + 0.23, cz + 0.02), at(cyl(0.07, 0.09, 0.08, M.walnutDark, 16), cx + 0.1, shelfHigh + 0.04, cz + 0.02));

  // on top: a wooden radio and a small plant
  const radio = new THREE.Group(); radio.position.set(cx - 0.45, y1, cz + 0.02);
  radio.add(at(rbox(0.98, 0.5, 0.42, 0.09, M.walnut), 0, 0.25, 0));
  radio.add(at(rbox(0.5, 0.32, 0.03, 0.03, M.cream), -0.17, 0.26, 0.2));
  const slats = []; for (let i = 0; i < 6; i++) slats.push(boxG(0.44, 0.014, 0.012, -0.17, 0.15 + i * 0.045, 0.222));
  radio.add(bake(slats, M.walnutLight, false, false));
  const dial = lampMat(M, '#f3e2b6', '#ffcb7a', 1.2, 0.1); const dialMesh = cyl(0.12, 0.12, 0.02, dial, 28); dialMesh.rotation.x = Math.PI / 2; radio.add(at(dialMesh, 0.26, 0.31, 0.205));
  radio.add(new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.014, 8, 28), M.brass).translateX(0.26).translateY(0.31).translateZ(0.212));
  [0.17, 0.35].forEach((x) => { const k = cyl(0.03, 0.03, 0.03, M.brass, 14); k.rotation.x = Math.PI / 2; radio.add(at(k, x, 0.11, 0.215)); });
  g.add(radio);
  g.userData.radio = radio; g.userData.dial = dial;           // main.js makes it the music's switch
  const pot = cyl(0.14, 0.11, 0.2, M.ceramic, 24); at(pot, cx + 0.72, y1 + 0.1, cz + 0.02); g.add(pot);
  const sprig = leafCluster(M, 9, 12, 0.34, 0.02, 0.36); at(sprig, cx + 0.72, y1 + 0.18, cz + 0.02); g.add(sprig);
  return g;
}

// ------------------------------------------------------------------ the fireside

// A stone fireplace with a burning fire, a round mirror above it, a low daybed, a coffee table
// and a wool rug. Nothing here is tall enough to hide the studio from the home view.
export function buildFireside(M) {
  const g = new THREE.Group();
  const { x: hx, d: hd } = HEARTH, face = -5 + hd;                 // z of the breast's front face
  const stone = M.stone, soot = new THREE.MeshStandardMaterial({ color: '#141312', roughness: 1 });

  // surround, mantel shelf and hearth
  g.add(bake([
    boxG(0.46, 2.2, 0.3, hx - 1.14, 1.1, face + 0.15), boxG(0.46, 2.2, 0.3, hx + 1.14, 1.1, face + 0.15),
    boxG(2.74, 0.52, 0.3, hx, 1.94, face + 0.15), boxG(2.9, 0.07, 0.36, hx, 2.2, face + 0.18),
  ], stone));
  g.add(at(rbox(3.26, 0.11, 0.56, 0.03, stone), hx, 2.3, face + 0.26));
  const inset = [];
  [-1.14, 1.14].forEach((dx) => frameXY(inset, hx + dx - 0.15, hx + dx + 0.15, 0.3, 1.6, face + 0.305, 0.035, 0.02));
  frameXY(inset, hx - 0.9, hx + 0.9, 1.8, 2.08, face + 0.305, 0.035, 0.02);
  g.add(bake(inset, M.trim, false, true));
  g.add(at(box(1.84, 1.7, 0.02, soot), hx, 0.85, face + 0.012));
  const hearthStone = M.marble.clone(); hearthStone.color = new THREE.Color('#5d5a57');
  g.add(at(rbox(3.0, 0.07, 1.0, 0.02, hearthStone), hx, 0.035, face + 0.5));

  // the firebox: an old brick back and splayed brick sides, blackened above the fire
  const brickMat = new THREE.MeshStandardMaterial({ map: WT.brickTexture(), roughness: 0.95, side: THREE.DoubleSide });
  const fireBack = new THREE.Mesh(new THREE.PlaneGeometry(1.56, 1.66), brickMat); at(fireBack, hx, 0.83, face + 0.03); g.add(fireBack);
  [-1, 1].forEach((s) => {
    const ax = hx + s * 0.78, az = face + 0.03, bx = hx + s * 0.91, bz = face + 0.3;
    const side = new THREE.Mesh(new THREE.PlaneGeometry(Math.hypot(bx - ax, bz - az), 1.66), brickMat);
    side.position.set((ax + bx) / 2, 0.83, (az + bz) / 2); side.rotation.y = Math.atan2(-(bz - az), bx - ax);
    g.add(side);
  });
  const smokeShelf = new THREE.Mesh(new THREE.PlaneGeometry(1.82, 0.3), new THREE.MeshStandardMaterial({ color: '#0d0b0a', roughness: 1, side: THREE.DoubleSide }));
  smokeShelf.rotation.x = Math.PI / 2; at(smokeShelf, hx, 1.665, face + 0.16); g.add(smokeShelf);

  // the fire: a black grate on a bed of embers, three charred logs, flames and sparks
  const grate = [boxG(1.2, 0.03, 0.03, hx, 0.16, face + 0.34), boxG(1.2, 0.03, 0.03, hx, 0.16, face + 0.08)];
  for (let i = -3; i <= 3; i++) grate.push(boxG(0.03, 0.03, 0.3, hx + i * 0.18, 0.16, face + 0.21), boxG(0.03, 0.12, 0.03, hx + i * 0.18, 0.2, face + 0.35));
  [-0.56, 0.56].forEach((dx) => grate.push(boxG(0.04, 0.16, 0.04, hx + dx, 0.08, face + 0.34), boxG(0.04, 0.16, 0.04, hx + dx, 0.08, face + 0.08)));
  g.add(bake(grate, M.black));
  const emberMap = WT.emberTexture();
  const emberMat = new THREE.MeshStandardMaterial({ map: emberMap, emissiveMap: emberMap, emissive: '#ff6a1c', emissiveIntensity: 2.4, roughness: 1 });
  emberMat.userData.keep = true;
  const embers = new THREE.Mesh(new THREE.PlaneGeometry(1.05, 0.3), emberMat); embers.rotation.x = -Math.PI / 2; at(embers, hx, 0.185, face + 0.21); g.add(embers);
  const ash = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.26), new THREE.MeshStandardMaterial({ color: '#4a4540', roughness: 1 })); ash.rotation.x = -Math.PI / 2; at(ash, hx, 0.075, face + 0.17); g.add(ash);
  const bark = new THREE.MeshStandardMaterial({ map: WT.barkTexture(), roughness: 1 });
  const logEnd = new THREE.MeshStandardMaterial({ map: emberMap, emissiveMap: emberMap, emissive: '#ff5a14', emissiveIntensity: 0.9, roughness: 1, color: '#6a3a22' });
  logEnd.userData.keep = true;
  [[-0.18, 0.27, 0.2, 0.12, 0.1], [0.22, 0.27, 0.22, -0.2, 0.11], [0.02, 0.45, 0.17, 0.5, 0.09]].forEach(([dx, y, dz, turn, rad]) => {
    const log = new THREE.Mesh(new THREE.CylinderGeometry(rad, rad * 1.08, 0.98, 12, 1), [bark, logEnd, logEnd]);
    log.castShadow = true; log.rotation.set(0, turn, Math.PI / 2); at(log, hx + dx, y, face + dz); g.add(log);
  });
  const flameMap = T.flameTexture();
  const flames = [[-0.4, 0.5, 0.36], [-0.22, 0.86, 0.44], [-0.06, 1.05, 0.46], [0.1, 0.98, 0.44], [0.28, 0.78, 0.4], [0.42, 0.52, 0.34], [-0.12, 0.62, 0.3], [0.2, 0.6, 0.3], [0.0, 1.22, 0.26]].map(([dx, h, w], i) => {
    const mat = new THREE.SpriteMaterial({ map: flameMap, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, opacity: 0.9, color: i > 5 ? '#ffd9a0' : '#ffffff' });
    const sprite = new THREE.Sprite(mat); sprite.center.set(0.5, 0.04);
    sprite.position.set(hx + dx, 0.28, face + 0.16 + (i % 3) * 0.05);
    g.add(sprite);
    return { sprite, h, w, phase: i * 1.7 };
  });
  // sparks rising from the logs and fading
  const SPARKS = 36, sparkPos = new Float32Array(SPARKS * 3), sparks = [];
  for (let i = 0; i < SPARKS; i++) sparks.push({ age: Math.random() * 2, life: 1 + Math.random() * 1.4, x: 0, y: 0, z: 0, vx: 0, vy: 0 });
  const sparkGeo = new THREE.BufferGeometry(); sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
  const sparkMat = new THREE.PointsMaterial({ color: '#ffb35a', size: 0.05, map: M.fx.glowMap, transparent: true, opacity: 0.95, depthWrite: false, blending: THREE.AdditiveBlending });
  const sparkPoints = new THREE.Points(sparkGeo, sparkMat); sparkPoints.frustumCulled = false; g.add(sparkPoints);
  function updateSparks(dt) {
    sparks.forEach((p, i) => {
      p.age += dt;
      if (p.age > p.life) { p.age = 0; p.life = 0.9 + Math.random() * 1.5; p.x = hx + (Math.random() - 0.5) * 0.7; p.y = 0.45; p.z = face + 0.15 + Math.random() * 0.15; p.vx = (Math.random() - 0.5) * 0.12; p.vy = 0.35 + Math.random() * 0.5; }
      p.x += (p.vx + Math.sin(p.age * 7 + i) * 0.05) * dt; p.y += p.vy * dt;
      const k = p.age / p.life;
      sparkPos[i * 3] = p.x; sparkPos[i * 3 + 1] = k > 0.97 || p.y > 1.6 ? -10 : p.y; sparkPos[i * 3 + 2] = p.z;
    });
    sparkGeo.attributes.position.needsUpdate = true;
  }
  const light = new THREE.PointLight('#ff9a4a', 12, 8, 1.7); light.position.set(hx, 0.9, face + 0.75); g.add(light);
  const glowMat = new THREE.SpriteMaterial({ map: M.fx.glowMap, color: '#ff8a3a', transparent: true, opacity: 0.5, depthWrite: false, blending: THREE.AdditiveBlending });
  const glow = new THREE.Sprite(glowMat); glow.scale.setScalar(3.2); glow.position.set(hx, 0.7, face + 0.4); g.add(glow);

  // brass andirons at the front of the grate, and a brass fender along the hearth
  [-0.5, 0.5].forEach((dx) => {
    g.add(at(cyl(0.022, 0.03, 0.34, M.brass, 12), hx + dx, 0.24, face + 0.45));
    g.add(at(ball(0.05, M.brass, 16), hx + dx, 0.45, face + 0.45));
    g.add(at(cyl(0.05, 0.06, 0.05, M.brass, 16), hx + dx, 0.095, face + 0.45));
    g.add(at(box(0.03, 0.03, 0.3, M.black), hx + dx, 0.16, face + 0.3));
  });
  const fender = [];
  const fz = face + 0.86, fw = 1.18;
  fender.push(cylG(0.016, 0.016, fw * 2, hx, 0.17, fz, 10, [0, 0, Math.PI / 2]), cylG(0.01, 0.01, fw * 2, hx, 0.06, fz, 8, [0, 0, Math.PI / 2]));
  [-1, 1].forEach((s) => {
    fender.push(cylG(0.016, 0.016, fz - face - 0.32, hx + s * fw, 0.17, (fz + face + 0.32) / 2, 10, [Math.PI / 2, 0, 0]));
    fender.push(ballG(0.03, hx + s * fw, 0.18, fz), ballG(0.026, hx + s * fw, 0.18, face + 0.32));
  });
  for (let i = -5; i <= 5; i++) fender.push(cylG(0.007, 0.007, 0.11, hx + i * (fw / 5.5), 0.115, fz, 6));
  g.add(bake(fender, M.brass, true, false));

  // a stand of fire irons on the right, a basket of logs on the left
  const tools = new THREE.Group(); tools.position.set(hx + 1.36, 0.07, face + 0.55);
  tools.add(at(cyl(0.11, 0.12, 0.025, M.black, 20), 0, 0.012, 0), at(cyl(0.012, 0.012, 0.78, M.black, 8), 0, 0.4, 0), at(ball(0.03, M.brass, 12), 0, 0.81, 0));
  tools.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.008, 6, 16), M.black).rotateX(Math.PI / 2), 0, 0.72, 0));
  [0, 1, 2, 3].forEach((k) => {
    const a = (k / 4) * Math.PI * 2 + 0.4, x = Math.cos(a) * 0.06, z = Math.sin(a) * 0.06;
    tools.add(at(cyl(0.007, 0.007, 0.6, M.black, 6), x, 0.42, z), at(ball(0.018, M.brass, 10), x, 0.74, z));
    if (k === 0) tools.add(at(cyl(0.03, 0.022, 0.12, new THREE.MeshStandardMaterial({ color: '#2a2622', roughness: 1 }), 10), x, 0.1, z));
    if (k === 1) tools.add(at(box(0.09, 0.1, 0.012, M.black), x, 0.1, z));
    if (k === 2) tools.add(at(box(0.012, 0.09, 0.012, M.black), x + 0.012, 0.13, z));
  });
  g.add(tools);
  const basket = new THREE.Group(); basket.position.set(hx - 1.34, 0.07, face + 0.56);
  const wicker = new THREE.MeshStandardMaterial({ map: T.caneTexture(), color: '#b98d58', roughness: 0.9, side: THREE.DoubleSide });
  basket.add(at(new THREE.Mesh(new THREE.CylinderGeometry(0.2, 0.17, 0.28, 24, 1, true), wicker), 0, 0.14, 0));
  basket.add(at(cyl(0.17, 0.17, 0.01, wicker, 24), 0, 0.01, 0));
  basket.add(at(new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.012, 6, 28), M.brass).rotateX(Math.PI / 2), 0, 0.28, 0));
  [[-0.06, 0.06, 0.3], [0.06, -0.02, -0.4], [0.0, 0.0, 0.1], [-0.05, -0.07, 1.2]].forEach(([x, z, turn], k) => {
    const lg = new THREE.Mesh(new THREE.CylinderGeometry(0.045, 0.05, 0.46, 10), [bark, new THREE.MeshStandardMaterial({ color: '#c49a6c', roughness: 0.9 }), new THREE.MeshStandardMaterial({ color: '#c49a6c', roughness: 0.9 })]);
    lg.castShadow = true; lg.rotation.set(0.25 * (k % 2 ? 1 : -1), turn, 0.15); at(lg, x, 0.3 + k * 0.025, z); basket.add(lg);
  });
  g.add(basket);

  // a round mirror in a brass ring
  const mirror = new THREE.Group(); mirror.position.set(hx, 4.02, face + 0.03);
  mirror.add(shade(new THREE.Mesh(new THREE.TorusGeometry(0.84, 0.045, 12, 64), M.brass), true, false));
  const glass = cyl(0.82, 0.82, 0.02, new THREE.MeshStandardMaterial({ color: '#b9c6c2', roughness: 0.06, metalness: 1 }), 64); glass.rotation.x = Math.PI / 2; glass.castShadow = false; mirror.add(glass);
  g.add(mirror);

  // candlesticks on the mantel
  const wax = new THREE.MeshStandardMaterial({ color: '#f3ead6', roughness: 0.6 });
  const candleFlame = new THREE.SpriteMaterial({ map: flameMap, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending });
  const candles = [];
  [[-1.3, 0.5], [-1.08, 0.36], [1.12, 0.36], [1.34, 0.5]].forEach(([dx, h]) => {
    const stick = new THREE.Group(); stick.position.set(hx + dx, 2.355, face + 0.26);
    stick.add(at(cyl(0.085, 0.1, 0.03, M.brass, 20), 0, 0.015, 0), at(cyl(0.02, 0.03, h, M.brass, 12), 0, 0.03 + h / 2, 0), at(cyl(0.06, 0.03, 0.04, M.brass, 16), 0, 0.05 + h, 0));
    stick.add(at(cyl(0.03, 0.03, 0.3, wax, 12), 0, 0.22 + h, 0));
    const tip = new THREE.Sprite(candleFlame); tip.center.set(0.5, 0.05); tip.scale.set(0.09, 0.17, 1); tip.position.set(0, 0.37 + h, 0); stick.add(tip);
    candles.push(tip);
    halo(M, stick, 0, 0.45 + h, 0, 0.7, '#ffc27a', 0.3);
    g.add(stick);
  });

  // wool rug
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(5.0, 3.75), (() => { const map = T.woolRugTexture(); return new THREE.MeshStandardMaterial({ map, bumpMap: map, bumpScale: 2, roughness: 1 }); })());
  rug.rotation.x = -Math.PI / 2; at(rug, hx, 0.032, -0.6); rug.receiveShadow = true;
  const rugBody = box(5.0, 0.03, 3.75, new THREE.MeshStandardMaterial({ color: '#d9d0bd', roughness: 1 })); at(rugBody, hx, 0.016, -0.6); rugBody.castShadow = false;
  g.add(rugBody, rug);

  // coffee table: a round walnut top on three legs, with a brass tray, two mugs and some books
  const table = new THREE.Group(); table.position.set(hx, 0, -0.95);
  table.add(at(cyl(0.86, 0.86, 0.06, M.walnutLight, 56), 0, 0.72, 0), at(cyl(0.8, 0.74, 0.04, M.walnut, 56), 0, 0.67, 0));
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * Math.PI * 2 + 0.5, leg = cyl(0.045, 0.026, 0.68, M.walnut, 10);
    leg.position.set(Math.cos(a) * 0.5, 0.34, Math.sin(a) * 0.5); leg.rotation.set(Math.sin(a) * 0.16, 0, -Math.cos(a) * 0.16); table.add(leg);
  }
  table.add(at(cyl(0.34, 0.34, 0.02, M.brass, 40), -0.22, 0.762, 0.12));
  table.add(new THREE.Mesh(new THREE.TorusGeometry(0.34, 0.014, 8, 40), M.brass).rotateX(Math.PI / 2).translateZ(-0.778).translateX(-0.22).translateY(0.12));
  const cocoa = new THREE.MeshStandardMaterial({ color: '#4a2a1a', roughness: 0.3 });
  [[-0.34, 0.2], [-0.1, 0.02]].forEach(([x, z]) => {
    table.add(at(cyl(0.085, 0.07, 0.15, M.ceramic, 20), x, 0.85, z), at(cyl(0.074, 0.074, 0.006, cocoa, 16), x, 0.922, z));
    const ear = new THREE.Mesh(new THREE.TorusGeometry(0.042, 0.013, 8, 14), M.ceramic); ear.rotation.y = 0.6; table.add(at(ear, x + 0.09, 0.85, z + 0.04));
  });
  ['#2f4a44', '#c19a56', '#7b3229'].forEach((color, i) => {
    const book = rbox(0.5 - i * 0.04, 0.07, 0.36 - i * 0.02, 0.01, new THREE.MeshStandardMaterial({ color, roughness: 0.85 }));
    at(book, 0.34, 0.785 + i * 0.07, -0.18); book.rotation.y = 0.5 + (i % 2 ? 0.14 : -0.1); table.add(book);
  });
  g.add(table);

  // daybed: a walnut frame, a cream cushion, two leather bolsters, pillows and a folded throw
  const bed = new THREE.Group(); bed.position.set(hx, 0, 1.85);
  const boucleMap = WT.boucleTexture().clone(); boucleMap.needsUpdate = true; boucleMap.repeat.set(5, 2);
  const boucle = new THREE.MeshStandardMaterial({ color: '#f1ebdf', map: boucleMap, bumpMap: boucleMap, bumpScale: 2.2, roughness: 1 });
  bed.add(at(rbox(3.5, 0.14, 1.46, 0.04, M.walnutLight), 0, 0.55, 0));
  const legs = [];
  [-1.55, 0, 1.55].forEach((x) => [-0.58, 0.58].forEach((z) => legs.push(cylG(0.05, 0.03, 0.5, x, 0.25, z, 10))));
  bed.add(bake(legs, M.walnut));
  bed.add(at(rbox(3.4, 0.3, 1.38, 0.11, boucle), 0, 0.76, 0));
  [-1.42, 1.42].forEach((x) => { const roll = cyl(0.2, 0.2, 1.3, M.leather, 24); roll.rotation.x = Math.PI / 2; bed.add(at(roll, x, 1.08, 0)); });
  const pillow = (color, x, z, turn) => { const m = rbox(0.74, 0.74, 0.22, 0.1, new THREE.MeshPhysicalMaterial({ color, roughness: 0.85, sheen: 1, sheenRoughness: 0.4, sheenColor: new THREE.Color('#f0e2c0') }), 4); m.rotation.set(-0.5, turn, 0); return at(m, x, 1.18, z); };
  bed.add(pillow('#2f4a44', -0.95, -0.3, 0.5), pillow('#b98a3e', -0.62, -0.05, 0.25));
  const throwRug = rbox(0.9, 0.1, 1.2, 0.04, new THREE.MeshStandardMaterial({ color: '#b08a5a', roughness: 1 })); at(throwRug, 0.85, 0.95, 0.05); throwRug.rotation.y = 0.12; bed.add(throwRug);
  g.add(bed);

  const update = (dt) => updateSparks(dt);
  return { group: g, light, flames, candles, glowMat, update, throwRug, emberMat };
}

// ------------------------------------------------------------------ teaching and academic service

// Two working objects in the open aisles: a teaching easel and a small review table.
// Their whole groups can be tagged by main.js, so the furniture itself is clickable.
export function buildAcademicCorners(M) {
  const teaching = new THREE.Group();
  teaching.position.set(-5.05, 0, 1.65);
  teaching.rotation.y = Math.PI / 2;

  const chalkCanvas = T.makeCanvas(768, 576), chalk = chalkCanvas.getContext('2d');
  chalk.fillStyle = '#203d35'; chalk.fillRect(0, 0, 768, 576);
  const random = T.rng(3244);
  for (let i = 0; i < 4500; i++) {
    chalk.fillStyle = `rgba(235,237,210,${random() * 0.055})`;
    chalk.fillRect(random() * 768, random() * 576, 1 + random() * 4, 1);
  }
  chalk.fillStyle = '#eee7ce'; chalk.font = '500 67px "Source Serif 4", Georgia, serif';
  chalk.fillText('Teaching', 52, 90);
  chalk.strokeStyle = '#bdc5aa'; chalk.lineWidth = 2;
  chalk.beginPath(); chalk.moveTo(52, 113); chalk.lineTo(712, 113); chalk.stroke();
  chalk.font = '500 27px Inter, sans-serif'; chalk.fillText('CS3244', 54, 168);
  chalk.font = '400 23px Inter, sans-serif'; chalk.fillText('Machine learning', 54, 205);
  chalk.font = '500 27px Inter, sans-serif'; chalk.fillText('CS4347 / CS5647', 54, 420);
  chalk.font = '400 23px Inter, sans-serif'; chalk.fillText('Sound & music computing', 54, 457);
  // A chalk network and an audio wave make the board recognisable from across the room.
  const layers = [[80, [264, 328]], [190, [242, 296, 350]], [300, [264, 328]]];
  chalk.strokeStyle = 'rgba(219,227,203,.56)'; chalk.lineWidth = 2;
  for (let layer = 0; layer < layers.length - 1; layer++) {
    for (const y of layers[layer][1]) for (const yy of layers[layer + 1][1]) {
      chalk.beginPath(); chalk.moveTo(layers[layer][0], y); chalk.lineTo(layers[layer + 1][0], yy); chalk.stroke();
    }
  }
  chalk.strokeStyle = '#dce4ce'; chalk.fillStyle = '#203d35'; chalk.lineWidth = 3;
  for (const [x, ys] of layers) for (const y of ys) {
    chalk.beginPath(); chalk.arc(x, y, 12, 0, Math.PI * 2); chalk.fill(); chalk.stroke();
  }
  chalk.strokeStyle = '#ddc17f'; chalk.lineWidth = 3;
  chalk.beginPath();
  for (let x = 390; x <= 700; x += 2) {
    const y = 296 + Math.sin((x - 390) * 0.052) * 40 * Math.sin((x - 390) / 310 * Math.PI);
    if (x === 390) chalk.moveTo(x, y); else chalk.lineTo(x, y);
  }
  chalk.stroke();
  chalk.strokeStyle = 'rgba(220,228,206,.4)'; chalk.lineWidth = 1;
  chalk.beginPath(); chalk.moveTo(385, 296); chalk.lineTo(706, 296); chalk.stroke();
  chalk.fillStyle = '#becab5'; chalk.font = '400 18px Inter, sans-serif';
  chalk.fillText('share · explore · learn', 54, 526);

  const board = rbox(1.88, 1.48, 0.09, 0.035, M.walnutDark); at(board, 0, 2.13, 0); teaching.add(board);
  const face = new THREE.Mesh(new THREE.PlaneGeometry(1.71, 1.30), new THREE.MeshStandardMaterial({ map: T.toTexture(chalkCanvas), roughness: 0.96 }));
  at(face, 0, 2.13, 0.051); face.receiveShadow = true; teaching.add(face);
  const edges = [];
  frameXY(edges, -0.94, 0.94, 1.39, 2.87, 0.075, 0.065, 0.06);
  teaching.add(bake(edges, M.walnutLight));
  const brace = (a, b, radius, material) => {
    const from = new THREE.Vector3(...a), to = new THREE.Vector3(...b), direction = to.clone().sub(from);
    const beam = cyl(radius, radius * 1.05, direction.length(), material, 12);
    beam.position.copy(from.add(to).multiplyScalar(0.5));
    beam.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), direction.normalize());
    return beam;
  };
  teaching.add(brace([-0.80, 0.055, 0.14], [-0.52, 2.68, -0.07], 0.037, M.walnutLight));
  teaching.add(brace([0.80, 0.055, 0.14], [0.52, 2.68, -0.07], 0.037, M.walnutLight));
  teaching.add(brace([0, 0.055, -0.78], [0, 2.55, -0.10], 0.034, M.walnut));
  teaching.add(at(box(1.48, 0.07, 0.09, M.walnutLight), 0, 0.54, 0.08));
  teaching.add(at(rbox(1.96, 0.055, 0.24, 0.015, M.walnutLight), 0, 1.365, 0.105));
  [-0.70, 0.70].forEach((x) => { teaching.add(at(ball(0.032, M.brass, 12), x, 1.47, 0.098)); });
  const chalkStick = cyl(0.018, 0.018, 0.25, M.ivory, 12); chalkStick.rotation.z = Math.PI / 2;
  at(chalkStick, -0.42, 1.415, 0.13); teaching.add(chalkStick);
  const eraser = rbox(0.24, 0.07, 0.105, 0.014, M.walnutDark); at(eraser, 0.51, 1.425, 0.13); teaching.add(eraser);

  const service = new THREE.Group();
  service.position.set(0.0, 0, 4.18);
  service.rotation.y = -0.14;
  service.add(at(rbox(1.65, 0.08, 1.02, 0.055, M.walnutLight), 0, 1.15, 0));
  service.add(at(box(1.42, 0.19, 0.80, M.walnut), 0, 1.025, 0));
  for (const x of [-0.66, 0.66]) for (const z of [-0.36, 0.36]) {
    service.add(brace([x * 1.08, 0.055, z * 1.08], [x, 1.10, z], 0.037, M.walnutDark));
    service.add(at(cyl(0.04, 0.038, 0.12, M.brass, 12), x * 1.08, 0.07, z * 1.08));
  }
  const drawer = rbox(1.34, 0.13, 0.025, 0.01, M.walnutLight); at(drawer, 0, 1.025, 0.415); service.add(drawer);
  const pull = cyl(0.014, 0.014, 0.28, M.brass, 12); pull.rotation.z = Math.PI / 2;
  at(pull, 0, 1.025, 0.45); service.add(pull);

  // An open review folio: content is decorative, while the service panel carries the full list.
  const folio = new THREE.Group(); at(folio, -0.14, 1.21, 0.02); folio.rotation.y = -0.11;
  folio.add(at(flatSlab(1.08, 0.72, 0.045, 0.03, M.leatherDark), 0, 0, 0));
  const pageCanvas = T.makeCanvas(1024, 640), paper = pageCanvas.getContext('2d');
  paper.fillStyle = '#eee7d6'; paper.fillRect(0, 0, 1024, 640);
  paper.fillStyle = '#253f35'; paper.font = '600 57px "Source Serif 4", Georgia, serif'; paper.fillText('Peer review', 45, 80);
  paper.font = '500 30px Inter, sans-serif'; paper.fillText('Research community', 45, 130);
  paper.fillStyle = '#a48b55'; paper.fillRect(45, 160, 410, 3);
  paper.fillStyle = '#71766b';
  for (let i = 0; i < 14; i++) paper.fillRect(45, 200 + i * 25, 370 - (i % 4) * 29, 5);
  paper.fillStyle = '#253f35'; paper.font = '600 52px "Source Serif 4", Georgia, serif'; paper.fillText('Service', 558, 80);
  paper.font = '500 32px Inter, sans-serif'; paper.fillText('ACL ARR', 558, 143);
  paper.fillStyle = '#a48b55'; paper.fillRect(558, 173, 410, 3);
  paper.strokeStyle = '#68776a'; paper.lineWidth = 3;
  for (let i = 0; i < 4; i++) {
    const y = 235 + i * 76;
    paper.strokeRect(558, y - 14, 20, 20);
    paper.beginPath(); paper.moveTo(562, y - 5); paper.lineTo(569, y + 1); paper.lineTo(580, y - 18); paper.stroke();
    paper.fillStyle = '#71766b'; paper.fillRect(598, y - 13, 330 - (i % 2) * 38, 5); paper.fillRect(598, y + 9, 278, 4);
  }
  const page = new THREE.Mesh(new THREE.PlaneGeometry(0.99, 0.64), new THREE.MeshStandardMaterial({ map: T.toTexture(pageCanvas), roughness: 0.94 }));
  page.rotation.x = -Math.PI / 2; at(page, 0, 0.027, 0); page.receiveShadow = true; folio.add(page);
  folio.add(at(box(0.014, 0.008, 0.66, M.walnutDark), 0, 0.03, 0));
  service.add(folio);

  // A slim correspondence tray and fountain pen finish the working surface.
  const tray = new THREE.Group(); at(tray, 0.58, 1.20, -0.21);
  tray.add(at(box(0.32, 0.022, 0.42, M.brass), 0, 0, 0));
  tray.add(at(box(0.022, 0.075, 0.42, M.brass), -0.15, 0.035, 0), at(box(0.022, 0.075, 0.42, M.brass), 0.15, 0.035, 0));
  tray.add(at(box(0.32, 0.075, 0.022, M.brass), 0, 0.035, -0.20));
  for (let i = 0; i < 3; i++) {
    const sheet = box(0.26, 0.008, 0.34, M.paper); at(sheet, (i % 2) * 0.007, 0.02 + i * 0.009, 0.005); sheet.rotation.y = (i - 1) * 0.04; tray.add(sheet);
  }
  service.add(tray);
  const pen = new THREE.Group(); pen.rotation.z = Math.PI / 2; pen.rotation.y = 0.33;
  pen.add(cyl(0.016, 0.016, 0.40, M.ebony, 14), at(cyl(0.018, 0.018, 0.055, M.brass, 14), 0, 0.12, 0));
  pen.add(at(cyl(0.016, 0.002, 0.065, M.brass, 14), 0, -0.23, 0));
  at(pen, 0.37, 1.21, 0.34); service.add(pen);

  return {
    teaching, service,
    hotspots: { teaching: [-5.05, 2.98, 1.65], service: [0, 1.55, 4.18] },
  };
}

// ------------------------------------------------------------------ the wall clock

// A ball clock that tells the visitor's own time.
export function buildClock(M) {
  const g = new THREE.Group(); g.position.set(-5.955, 4.2, 3.0); g.rotation.y = Math.PI / 2;
  const rods = [], balls = [], marks = [];
  for (let k = 0; k < 12; k++) {
    const a = (k / 12) * Math.PI * 2, sx = Math.sin(a), cy = Math.cos(a);
    rods.push(new THREE.CylinderGeometry(0.011, 0.011, 0.52, 6).rotateZ(-a).translate(sx * 0.45, cy * 0.45, 0.06));
    (k % 3 ? balls : marks).push(ballG(0.075, sx * 0.75, cy * 0.75, 0.06));
  }
  rods.push(cylG(0.2, 0.2, 0.07, 0, 0, 0.05, 32, [Math.PI / 2, 0, 0]));
  g.add(bake(rods, M.brass), bake(balls, M.walnutLight), bake(marks, M.brass));
  const face = cyl(0.155, 0.155, 0.08, M.walnutDark, 32); face.rotation.x = Math.PI / 2; face.position.z = 0.052; g.add(face);
  const hand = (w, len) => { const pivot = new THREE.Group(); pivot.position.z = 0.1; const m = box(w, len, 0.012, M.black); m.position.y = len / 2 - 0.04; m.castShadow = false; pivot.add(m); g.add(pivot); return pivot; };
  const hour = hand(0.05, 0.36), minute = hand(0.032, 0.56);
  const pin = cyl(0.03, 0.03, 0.03, M.brass, 14); pin.rotation.x = Math.PI / 2; pin.position.z = 0.11; g.add(pin);
  return { group: g, hour, minute };
}

// ------------------------------------------------------------------ plants

export function leafCluster(M, count, seed, height, spread, scale = 1) {
  const g = new THREE.Group();
  const r = T.rng(seed);
  const mats = [M.leaf, M.leafDark, M.leafLight];
  for (let i = 0; i < count; i++) {
    const a = r() * Math.PI * 2, tilt = 0.35 + r() * 0.7, len = (0.55 + r() * 0.45) * scale;
    const leaf = shade(new THREE.Mesh(new THREE.IcosahedronGeometry(0.5, 1), mats[i % 3]), true, false);
    leaf.scale.set(0.42 * len, 0.09, len);
    const stem = new THREE.Group();
    stem.rotation.set(0, a, 0);
    const rise = height * (0.25 + r() * 0.75);
    const out = spread + r() * 0.25 * Math.min(1, scale + 0.3);
    const holder = new THREE.Group(); holder.rotation.x = -tilt; holder.position.set(0, rise, out);
    leaf.position.z = len * 0.5;
    holder.add(leaf); stem.add(holder);
    // a thin stalk from the soil to the leaf
    const from = new THREE.Vector3(0, 0, 0), to = new THREE.Vector3(0, rise, out);
    const stalk = new THREE.Mesh(new THREE.CylinderGeometry(0.018 * Math.min(1, scale + 0.2), 0.026 * Math.min(1, scale + 0.2), from.distanceTo(to), 5), M.leafDark);
    stalk.position.copy(from).lerp(to, 0.5);
    stalk.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), to.clone().sub(from).normalize());
    stem.add(stalk);
    g.add(stem);
  }
  return g;
}

// The fireside's back corner, outside the holidays: a tall plant where the tree stands.
export function buildCornerPlant(M) {
  const g = new THREE.Group();
  const x = 11.55, z = -3.9, potR = 0.48, potH = 0.86;
  const profile = [[0, 0], [potR * 0.78, 0], [potR * 0.86, 0.04], [potR, potH * 0.86], [potR * 1.04, potH], [potR * 0.92, potH], [0, potH]].map(([a, b]) => new THREE.Vector2(a, b));
  g.add(at(shade(new THREE.Mesh(new THREE.LatheGeometry(profile, 40), M.ceramic)), x, 0, z));
  g.add(at(cyl(potR * 0.9, potR * 0.9, 0.03, M.soil, 24), x, potH - 0.05, z));
  const plant = leafCluster(M, 26, 41, 3.0, 0.06, 1.5); at(plant, x, potH - 0.08, z); g.add(plant);
  return g;
}

// A leaf as a strip from base to tip: its width follows shape(t), the middle sits forward so it
// folds a little along the rib, and it bends back and twists as it rises. u runs across, v up.
function bladeGeo({ len, wid, shape = () => 1, segs = 16, fold = 0.2, bend = 0.1, twist = 0 }) {
  const pos = [], uv = [], idx = [];
  for (let i = 0; i <= segs; i++) {
    const t = i / segs, w = wid * shape(t), y = t * len, zc = bend * len * t * t, a = twist * t;
    const ca = Math.cos(a), sa = Math.sin(a);
    [[-w / 2, 0], [0, fold * w], [w / 2, 0]].forEach(([x, z], k) => { pos.push(x * ca - z * sa, y, x * sa + z * ca + zc); uv.push(k / 2, t); });
    if (i < segs) { const b = i * 3; idx.push(b, b + 3, b + 1, b + 1, b + 3, b + 4, b + 1, b + 4, b + 2, b + 2, b + 4, b + 5); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setIndex(idx); g.computeVertexNormals();
  return g;
}

export function buildPlants(M) {
  const g = new THREE.Group();
  // the big plant, a bird of paradise, sits in a white bowl on a walnut stand
  const px = -5.15, pz = 3.95, bowlY = 0.42, bowlH = 0.72, bowlR = 0.52;
  const profile = [[0, 0], [bowlR * 0.82, 0], [bowlR * 0.95, 0.05], [bowlR, bowlH], [bowlR * 0.9, bowlH], [bowlR * 0.88, bowlH - 0.06], [0, bowlH - 0.06]].map(([a, b]) => new THREE.Vector2(a, b));
  const bowl = shade(new THREE.Mesh(new THREE.LatheGeometry(profile, 48), M.ceramic)); at(bowl, px, bowlY, pz); g.add(bowl);
  g.add(at(cyl(bowlR * 0.87, bowlR * 0.87, 0.03, M.soil, 24), px, bowlY + bowlH - 0.08, pz));
  const stand = [boxG(bowlR * 2.1, 0.05, 0.07, px, bowlY - 0.03, pz), boxG(0.07, 0.05, bowlR * 2.1, px, bowlY - 0.03, pz)];
  [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(([sx, sz]) => stand.push(cylG(0.035, 0.024, bowlY + 0.3, px + sx * bowlR * 1.02, (bowlY + 0.3) / 2, pz + sz * bowlR * 1.02, 10)));
  g.add(bake(stand, M.walnutLight));
  {
    const r = T.rng(5), soilY = bowlY + bowlH - 0.07;
    const stemMat = new THREE.MeshStandardMaterial({ color: '#4d6e3f', roughness: 0.6 });
    const leafMat = new THREE.MeshStandardMaterial({ map: WT.paddleLeafTexture(), alphaTest: 0.4, side: THREE.DoubleSide, roughness: 0.5 });
    const stems = [];
    for (let i = 0; i < 11; i++) {
      const a = (i / 11) * Math.PI * 2 + r() * 0.4, out = 0.18 + r() * 0.35, h = 0.9 + r() * 0.8;
      const base = new THREE.Vector3(Math.cos(a) * 0.08, 0, Math.sin(a) * 0.08);
      const tip = new THREE.Vector3(Math.cos(a) * out, h, Math.sin(a) * out);
      const curve = new THREE.QuadraticBezierCurve3(base, new THREE.Vector3(Math.cos(a) * out * 0.3, h * 0.6, Math.sin(a) * out * 0.3), tip);
      stems.push(new THREE.TubeGeometry(curve, 10, 0.016, 6));
      const leaf = new THREE.Mesh(bladeGeo({ len: 0.75 + r() * 0.3, wid: 0.34, segs: 12, fold: 0.12, bend: 0.22, twist: (r() - 0.5) * 0.6 }), leafMat);
      leaf.castShadow = true;
      leaf.rotation.order = 'YXZ'; leaf.rotation.set(0.25 + r() * 0.45, -a + Math.PI / 2, (r() - 0.5) * 0.3);
      leaf.position.copy(tip);
      const holder = new THREE.Group(); holder.position.set(px, soilY, pz); holder.add(leaf); g.add(holder);
    }
    const stemMesh = shade(new THREE.Mesh(mergeGeometries(stems), stemMat), true, false); at(stemMesh, px, soilY, pz); g.add(stemMesh);
  }

  // the snake plant stands in a glazed pot on a saucer in the back corner
  const sx = -5.32, sz = -4.4, potR = 0.42, potH = 0.8;
  const potProfile = [[0, 0.02], [potR * 0.72, 0.02], [potR * 0.8, 0.06], [potR, potH * 0.82], [potR * 1.05, potH * 0.92], [potR * 1.02, potH], [potR * 0.92, potH], [potR * 0.9, potH - 0.06], [0, potH - 0.06]].map(([a, b]) => new THREE.Vector2(a, b));
  const glaze = new THREE.MeshPhysicalMaterial({ map: WT.glazeTexture(), roughness: 0.3, clearcoat: 0.8, clearcoatRoughness: 0.2 });
  g.add(at(shade(new THREE.Mesh(new THREE.LatheGeometry(potProfile, 48), glaze)), sx, 0, sz));
  const saucer = [[0, 0], [potR * 0.95, 0], [potR * 1.02, 0.045], [potR * 0.97, 0.05], [potR * 0.9, 0.015], [0, 0.015]].map(([a, b]) => new THREE.Vector2(a, b));
  g.add(at(shade(new THREE.Mesh(new THREE.LatheGeometry(saucer, 40), glaze)), sx, 0, sz));
  g.add(at(cyl(potR * 0.88, potR * 0.88, 0.03, M.soil, 24), sx, potH - 0.08, sz));
  {
    // bark mulch on the soil
    const r = T.rng(31), chips = [];
    for (let i = 0; i < 70; i++) {
      const a = r() * Math.PI * 2, d = Math.sqrt(r()) * potR * 0.82;
      chips.push(new THREE.BoxGeometry(0.03 + r() * 0.03, 0.008, 0.02 + r() * 0.02).rotateY(r() * 3).rotateX((r() - 0.5) * 0.3).translate(sx + Math.cos(a) * d, potH - 0.06, sz + Math.sin(a) * d));
    }
    g.add(bake(chips, new THREE.MeshStandardMaterial({ color: '#6b4a32', roughness: 1 }), false, true));
    // the blades: tall, stiff, a little twisted, banded, with yellow margins
    const leafMat = new THREE.MeshStandardMaterial({ map: WT.snakeLeafTexture(), roughness: 0.45, side: THREE.DoubleSide });
    const shape = (t) => Math.pow(Math.sin(Math.PI * Math.min(1, t * 0.97 + 0.03)), 0.55) * (1 - t * 0.3);
    for (let i = 0; i < 15; i++) {
      const len = 0.85 + r() * 0.85, a = r() * Math.PI * 2, d = r() * 0.2;
      const blade = shade(new THREE.Mesh(bladeGeo({ len, wid: 0.09 + r() * 0.05, shape, segs: 18, fold: 0.25, bend: 0.04 + r() * 0.06, twist: (r() - 0.5) * 1.4 }), leafMat), true, false);
      blade.rotation.order = 'YXZ'; blade.rotation.set(-(0.04 + r() * 0.22) * (d / 0.2 + 0.3), a, (r() - 0.5) * 0.1);
      blade.position.set(sx + Math.cos(a) * d, potH - 0.07, sz + Math.sin(a) * d);
      g.add(blade);
    }
  }
  return g;
}
