// After Blender exports matching-rig gestures, transplant ONLY their animation
// tracks into the untouched original chibi assets. Geometry and old walk/idle
// are checked byte-for-byte after Meshopt decoding. Run after `npm ci`:
//   node restore-chibi-actions.mjs /tmp/chibi-actions
import { NodeIO } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTMeshoptCompression } from '@gltf-transform/extensions';
import { resample } from '@gltf-transform/functions';
import { MeshoptEncoder, MeshoptDecoder } from 'meshoptimizer';
import { readFile, writeFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { createHash } from 'node:crypto';
import path from 'node:path';
await Promise.all([MeshoptEncoder.ready, MeshoptDecoder.ready]);
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS).registerDependencies({
  'meshopt.encoder': MeshoptEncoder, 'meshopt.decoder': MeshoptDecoder,
});
const directory = fileURLToPath(new URL('../../house/pets/', import.meta.url));
const authored = process.argv[2] || '/tmp/chibi-actions';
const manifest = JSON.parse(await readFile(new URL('../blender/pets_chibi_manifest.json', import.meta.url), 'utf8'));
const configuration = JSON.parse(await readFile(path.join(directory, 'pets.json'), 'utf8'));
const hash = values => {
  const digest = createHash('sha256');
  for (const value of values) digest.update(ArrayBuffer.isView(value) ? Buffer.from(value.buffer, value.byteOffset, value.byteLength) : JSON.stringify(value));
  return digest.digest('hex');
};
function modelSignature(doc) {
  const values = [];
  for (const node of doc.getRoot().listNodes()) values.push(node.getName(), node.getTranslation(), node.getRotation(), node.getScale(), node.listChildren().map(c => c.getName()));
  for (const mesh of doc.getRoot().listMeshes()) for (const p of mesh.listPrimitives()) {
    values.push(mesh.getName(), p.getIndices()?.getArray() || [], p.getMaterial()?.getName() || '');
    for (const name of p.listSemantics().sort()) values.push(name, p.getAttribute(name).getArray());
  }
  for (const skin of doc.getRoot().listSkins()) values.push(skin.listJoints().map(n => n.getName()), skin.getInverseBindMatrices().getArray());
  for (const m of doc.getRoot().listMaterials()) values.push(m.getName(), m.getBaseColorFactor(), m.getRoughnessFactor(), m.getMetallicFactor(), m.getEmissiveFactor());
  return hash(values);
}
function oldAnimationSignature(doc) {
  const values = [];
  for (const a of doc.getRoot().listAnimations().filter(a => /_(walk|idle)$/.test(a.getName()))) {
    values.push(a.getName());
    for (const c of a.listChannels()) values.push(c.getTargetNode().getName(), c.getTargetPath(), c.getSampler().getInterpolation(), c.getSampler().getInput().getArray(), c.getSampler().getOutput().getArray());
  }
  return hash(values);
}
for (const pet of ['golden', 'collie', 'cat']) {
  const target = await io.read(path.join(directory, `${pet}_chibi.glb`));
  const source = await io.read(path.join(authored, `${pet}_gestures.glb`));
  const appearance = modelSignature(target), locomotion = oldAnimationSignature(target);
  const originalNodeCount = target.getRoot().listNodes().length;
  const nodes = new Map(target.getRoot().listNodes().map(n => [n.getName(), n]));
  // Both rigs must use the same rest coordinate frames before copying tracks.
  for (const node of source.getRoot().listNodes()) {
    const original = nodes.get(node.getName());
    if (!original || node.getMesh()) continue;
    for (const property of ['Translation', 'Scale']) {
      if (Math.max(...node[`get${property}`]().map((v, i) => Math.abs(v - original[`get${property}`]()[i]))) > 1e-5) {
        throw new Error(`Incompatible ${property} rest frame: ${pet}/${node.getName()}`);
      }
    }
    const a = node.getRotation(), b = original.getRotation();
    const rotationError = Math.min(Math.hypot(...a.map((v,i) => v-b[i])), Math.hypot(...a.map((v,i) => v+b[i])));
    if (rotationError > 1e-5) throw new Error(`Incompatible rotation rest frame: ${pet}/${node.getName()}`);
  }
  const buffer = target.getRoot().listBuffers()[0];
  await source.transform(resample());
  const copiedAccessors = new Map();
  function accessor(a) {
    if (!copiedAccessors.has(a)) copiedAccessors.set(a, target.createAccessor(a.getName()).setType(a.getType()).setNormalized(a.getNormalized()).setArray(a.getArray().slice()).setBuffer(buffer));
    return copiedAccessors.get(a);
  }
  for (const a of target.getRoot().listAnimations().filter(a => a.getName().endsWith('_call'))) a.dispose();
  for (const a of source.getRoot().listAnimations()) {
    const animation = target.createAnimation(a.getName());
    for (const c of a.listChannels()) {
      const sourceNode = c.getTargetNode();
      const node = nodes.get(sourceNode.getName());
      if (!node) throw new Error(`Missing original bone: ${sourceNode.getName()}`);
      const sourceSampler = c.getSampler();
      let output = accessor(sourceSampler.getOutput());
      const track = c.getTargetPath();
      if (track === 'translation' || track === 'scale') {
        const getter = track === 'translation' ? 'getTranslation' : 'getScale';
        const sourceRest = sourceNode[getter](), originalRest = node[getter]();
        const data = sourceSampler.getOutput().getArray();
        // Static bone lengths/scales sometimes carry ~1e-7 Blender rounding.
        // Preserve the original rest values for these otherwise-static tracks.
        if (data.every((v, i) => Math.abs(v - sourceRest[i % 3]) < 1e-5)) {
          const exact = data.slice();
          for (let i = 0; i < exact.length; i++) exact[i] = originalRest[i % 3];
          output = target.createAccessor().setType('VEC3').setArray(exact).setBuffer(buffer);
        }
      }
      const sampler = target.createAnimationSampler().setInterpolation(sourceSampler.getInterpolation())
        .setInput(accessor(sourceSampler.getInput())).setOutput(output);
      animation.addSampler(sampler);
      animation.addChannel(target.createAnimationChannel().setTargetNode(node).setTargetPath(track).setSampler(sampler));
    }
  }
  target.createExtension(EXTMeshoptCompression).setRequired(true).setEncoderOptions({ method: EXTMeshoptCompression.EncoderMethod.QUANTIZE });
  if (modelSignature(target) !== appearance || oldAnimationSignature(target) !== locomotion) throw new Error(`Original ${pet} changed before export`);
  const destination = path.join(directory, `${pet}_chibi_actions.glb`);
  await io.write(destination, target);
  const result = await io.read(destination);
  if (modelSignature(result) !== appearance || oldAnimationSignature(result) !== locomotion || result.getRoot().listNodes().length !== originalNodeCount) {
    throw new Error(`Original ${pet} model or walk/idle changed in export`);
  }
  configuration[pet] = { ...manifest[pet], beats: [.375], actions: ['walk', 'idle', 'call', 'sniff', 'stretch', ...(pet === 'cat' ? ['groom'] : [])] };
  configuration.files[pet] = `pets/${pet}_chibi_actions.glb`;
  console.log(`${pet}: original model and walk/idle EXACT; added ${source.getRoot().listAnimations().map(a => a.getName()).join(', ')}`);
}
await writeFile(path.join(directory, 'pets.json'), JSON.stringify(configuration) + '\n');
