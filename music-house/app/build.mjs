import * as esbuild from 'esbuild';
import { readFile, writeFile } from 'node:fs/promises';
import { newsList, publications } from './src/publications.js';

// The full page is pre-rendered for visitors who can't load the 3D house.
const { content } = JSON.parse(await readFile('../../house/scene.json', 'utf8'));
let html = await readFile('../../index.html', 'utf8');
for (const [id, markup] of [
  ['news', newsList(content.news, true)],
  ['papers', publications([...content.papers].reverse())],
]) {
  const section = html.indexOf(`<section id="read-${id}">`);
  const heading = html.indexOf('</h2>', section);
  const end = html.indexOf('</section>', section);
  if (section < 0 || heading < 0 || end < heading) throw new Error(`Missing read-${id} section`);
  html = html.slice(0, heading + 5) + markup + html.slice(end);
}

await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: true, target: 'es2022', outfile: '../../house/house.js', logLevel: 'info' });
await writeFile('../../index.html', html);
