// Bundles studio/src into assets/studio.js. Run: cd studio && npm install && npm run build
import * as esbuild from 'esbuild';

const options = {
  entryPoints: ['src/index.js'],
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  outfile: '../assets/studio.js',
  legalComments: 'eof',
  logLevel: 'info',
};

if (process.argv.includes('--watch')) {
  const ctx = await esbuild.context(options);
  await ctx.watch();
} else {
  await esbuild.build(options);
}
