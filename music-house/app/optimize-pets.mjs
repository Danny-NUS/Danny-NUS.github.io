// Run after `npm ci` and the Blender pets_natural.py export:
//   cd music-house/app && node optimize-pets.mjs
// The glTF Transform dependencies are provided by the existing @gltf-transform/cli.
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS } from '@gltf-transform/extensions';
import { dedup, prune, resample, meshopt } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { stat, rename } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
await MeshoptEncoder.ready;
await MeshoptDecoder.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS)
  .registerDependencies({ 'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder });
for (const kind of ['golden', 'collie', 'cat']) {
  const path = fileURLToPath(new URL(`../../house/pets/${kind}_natural.glb`, import.meta.url));
  const before = (await stat(path)).size;
  const document = await io.read(path);
  const animations = document.getRoot().listAnimations().map(a => a.getName());
  await document.transform(dedup(), prune(), resample(), meshopt({
    encoder: MeshoptEncoder, level: 'medium', quantizePosition: 16,
    quantizeNormal: 12, quantizeTexcoord: 14, quantizeColor: 16,
  }));
  const temporary = path.replace(/\.glb$/, '.optimized.glb');
  await io.write(temporary, document);
  const result = await io.read(temporary);
  if (JSON.stringify(result.getRoot().listAnimations().map(a => a.getName())) !== JSON.stringify(animations)) {
    throw new Error(`Animation list changed while optimizing ${kind}`);
  }
  const skin = result.getRoot().listMeshes().flatMap(m => m.listPrimitives()).find(p => p.getAttribute('JOINTS_0'));
  if (!skin || skin.getAttribute('COLOR_0')?.getType() !== 'VEC4') throw new Error(`Missing fur RGBA or skin for ${kind}`);
  await rename(temporary, path);
  console.log(`${kind}: ${Math.round(before / 1024)} → ${Math.round((await stat(path)).size / 1024)} KB`);
}
