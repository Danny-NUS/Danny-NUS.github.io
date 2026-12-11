// Dump every coloured mesh primitive of a glb: its key (mesh index : primitive index), world positions, a face
// normal per vertex and its colour. Used to carry the day's baked corner colours over to the house's own vertices.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { MeshoptDecoder } from 'meshoptimizer';
import fs from 'node:fs';
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({ 'meshopt.decoder': MeshoptDecoder });
const [src, dst] = process.argv.slice(2);
const doc = await io.read(src);
const root = doc.getRoot(), meshes = root.listMeshes();
const nodeOf = new Map();
for (const n of root.listNodes()) if (n.getMesh() && !nodeOf.has(n.getMesh())) nodeOf.set(n.getMesh(), n);
const head = [], blobs = [];
const el = (acc, i, out) => { acc.getElement(i, out); return out; };
meshes.forEach((m, mi) => {
  const node = nodeOf.get(m); if (!node) return;
  const W = node.getWorldMatrix();
  m.listPrimitives().forEach((p, pi) => {
    const pos = p.getAttribute('POSITION'), col = p.getAttribute('COLOR_0'); if (!pos || !col) return;
    const n = pos.getCount(), P = new Float32Array(n * 3), N = new Float32Array(n * 3), C = new Float32Array(n * 3);
    const v = [0, 0, 0], c = [0, 0, 0, 0];
    for (let i = 0; i < n; i++) {
      el(pos, i, v);
      const x = W[0] * v[0] + W[4] * v[1] + W[8] * v[2] + W[12], y = W[1] * v[0] + W[5] * v[1] + W[9] * v[2] + W[13], z = W[2] * v[0] + W[6] * v[1] + W[10] * v[2] + W[14];
      P.set([x, y, z], i * 3); el(col, i, c); C.set([c[0], c[1], c[2]], i * 3);
    }
    const idx = p.getIndices(); const tri = idx ? idx.getArray() : Uint32Array.from({ length: n }, (_, i) => i);
    for (let t = 0; t < tri.length; t += 3) {
      const a = tri[t] * 3, b = tri[t + 1] * 3, d = tri[t + 2] * 3;
      const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], wx = P[d] - P[a], wy = P[d + 1] - P[a + 1], wz = P[d + 2] - P[a + 2];
      const nx = uy * wz - uz * wy, ny = uz * wx - ux * wz, nz = ux * wy - uy * wx;
      for (const k of [a, b, d]) { N[k] += nx; N[k + 1] += ny; N[k + 2] += nz; }
    }
    head.push([`${mi}:${pi}`, n, col.getNormalized() || col.getComponentType() === 5126 ? 1 : 0]);
    blobs.push(P, N, C);
  });
});
const h = Buffer.from(JSON.stringify(head));
const len = Buffer.alloc(4); len.writeUInt32LE(h.length);
fs.writeFileSync(dst, Buffer.concat([len, h, ...blobs.map((b) => Buffer.from(b.buffer))]));
console.log('primitives', head.length, 'vertices', head.reduce((s, x) => s + x[1], 0));
