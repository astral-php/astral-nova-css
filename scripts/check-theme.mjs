#!/usr/bin/env node
/**
 * Valide qu’une palette / univers contient le contrat token minimal.
 * Usage: node scripts/check-theme.mjs [path.css]
 * Sans argument : scanne toutes les palettes et univers publiés (A01).
 */
import { readFile, readdir } from 'node:fs/promises';
import { resolve, join } from 'node:path';

const requiredPalette = [
  '--nova-primary:', '--nova-primary-hover:', '--nova-primary-contrast:', '--nova-primary-soft:',
  '--nova-background:', '--nova-surface:', '--nova-surface-hover:', '--nova-text:',
  '--nova-text-muted:', '--nova-border:', '--nova-focus-ring:',
  '--nova-success:', '--nova-warning:', '--nova-danger:', '--nova-info:',
];

const requiredUnivers = [
  '--nova-background:', '--nova-surface:', '--nova-text:', '--nova-text-muted:',
  '--nova-primary:', '--nova-primary-contrast:', '--nova-border:', '--nova-focus-ring:',
];

const file = process.argv[2];
let files = file ? [resolve(file)] : [];

async function cssFiles(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  const candidates = entries
    .filter((entry) => entry.isFile() && entry.name.endsWith('.css') && !entry.name.startsWith('_'))
    .map((entry) => join(directory, entry.name));
  const contractFiles = [];
  for (const candidate of candidates) {
    const css = await readFile(candidate, 'utf8');
    if (
      !candidate.endsWith('soft-harmonize.css')
      && /data-nova-(theme|univers)=/.test(css)
    ) {
      contractFiles.push(candidate);
    }
  }
  return contractFiles;
}

if (!file) {
  files = [
    ...await cssFiles(resolve('src/themes/palettes')),
    ...await cssFiles(resolve('src/themes/univers')),
  ];
}

let failures = 0;

for (const cssFile of files) {
  const css = await readFile(cssFile, 'utf8');
  const isUnivers = /data-nova-univers=/.test(css);
  const required = isUnivers ? requiredUnivers : requiredPalette;
  const missing = required.filter((token) => !css.includes(token));

  if (missing.length) {
    failures += 1;
    console.error(`FAIL ${cssFile}`);
    missing.forEach((token) => console.error(`  missing ${token}`));
  } else {
    console.log(`OK ${cssFile} (${isUnivers ? 'univers' : 'palette'})`);
  }
}

if (failures > 0) process.exit(1);
