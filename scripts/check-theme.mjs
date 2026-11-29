#!/usr/bin/env node
/**
 * Valide qu’une palette / univers contient le contrat token minimal.
 * Usage: node scripts/check-theme.mjs src/themes/palettes/indigo.css
 *        node scripts/check-theme.mjs src/themes/univers/family.css
 */
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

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
if (!file) {
  console.error('Usage: node scripts/check-theme.mjs <path.css>');
  process.exit(1);
}

const css = await readFile(resolve(file), 'utf8');
const isUnivers = /data-nova-univers=/.test(css);
const required = isUnivers ? requiredUnivers : requiredPalette;
const missing = required.filter((token) => !css.includes(token));

if (missing.length) {
  console.error(`FAIL ${file}`);
  missing.forEach((token) => console.error(`  missing ${token}`));
  process.exit(1);
}

console.log(`OK ${file} (${isUnivers ? 'univers' : 'palette'})`);
