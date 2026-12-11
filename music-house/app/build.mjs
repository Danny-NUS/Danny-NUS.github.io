import * as esbuild from 'esbuild';
await esbuild.build({ entryPoints: ['src/main.js'], bundle: true, format: 'esm', minify: true, target: 'es2022', outfile: '../../house/house.js', logLevel: 'info' });
