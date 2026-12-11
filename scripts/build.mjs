import { mkdir, writeFile } from 'node:fs/promises';
import { bundle, Features } from 'lightningcss';
import * as esbuild from 'esbuild';

const outputDir = 'dist';
await mkdir(outputDir, { recursive: true });

// drafts.customMedia parse seulement ; include force l’expansion (sinon @media (--nova-*) reste brut).
const cssBundleOptions = {
  drafts: {
    customMedia: true,
  },
  include: Features.CustomMediaQueries,
  sourceMap: false,
};

// --- Core CSS ---
for (const [filename, minify] of [['nova.css', false], ['nova.min.css', true]]) {
  const result = bundle({
    filename: 'src/core/index.css',
    minify,
    ...cssBundleOptions,
  });
  await writeFile(`${outputDir}/${filename}`, result.code);
}

console.log('Nova CSS bundles generated.');

// --- Core JS IIFE (sans motion) ---
for (const [outfile, minify] of [
  ['dist/nova.iife.js', false],
  ['dist/nova.iife.min.js', true],
]) {
  await esbuild.build({
    entryPoints: ['src/javascript/index.js'],
    bundle: true,
    format: 'iife',
    outfile,
    minify,
    target: ['es2018'],
  });
}

console.log('Nova JS IIFE bundles generated (nova.iife.js / nova.iife.min.js).');

// --- Motion CSS (opt-in, bundle séparé) ---
for (const [filename, minify] of [
  ['nova-motion.css', false],
  ['nova-motion.min.css', true],
]) {
  const result = bundle({
    filename: 'src/motion/index.css',
    minify,
    ...cssBundleOptions,
  });
  await writeFile(`${outputDir}/${filename}`, result.code);
}

console.log('Nova Motion CSS bundles generated.');

// --- Motion JS IIFE ---
for (const [outfile, minify] of [
  ['dist/nova-motion.iife.js', false],
  ['dist/nova-motion.iife.min.js', true],
]) {
  await esbuild.build({
    entryPoints: ['src/javascript/motion.js'],
    bundle: true,
    format: 'iife',
    outfile,
    minify,
    target: ['es2018'],
  });
}

console.log('Nova Motion JS IIFE bundles generated (nova-motion.iife.js / .min.js).');
