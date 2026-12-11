#!/usr/bin/env node
/**
 * Contraste WCAG AA sur couples hex littéraux des palettes (complément A21).
 * Ignore color-mix / var() — ces cas restent en revue manuelle / computed styles.
 */
import { readFile, readdir } from 'node:fs/promises';
import { join } from 'node:path';

function hexToRgb(hex) {
  const value = hex.replace('#', '');
  const expanded = value.length === 3
    ? value.split('').map((char) => char + char).join('')
    : value;
  return [
    parseInt(expanded.slice(0, 2), 16),
    parseInt(expanded.slice(2, 4), 16),
    parseInt(expanded.slice(4, 6), 16),
  ];
}

function luminance(hex) {
  const rgb = hexToRgb(hex).map((channel) => {
    const value = channel / 255;
    return value <= 0.03928
      ? value / 12.92
      : ((value + 0.055) / 1.055) ** 2.4;
  });
  return (0.2126 * rgb[0]) + (0.7152 * rgb[1]) + (0.0722 * rgb[2]);
}

function contrast(foreground, background) {
  const lighter = Math.max(luminance(foreground), luminance(background));
  const darker = Math.min(luminance(foreground), luminance(background));
  return (lighter + 0.05) / (darker + 0.05);
}

function tokenMap(css) {
  const tokens = new Map();
  for (const match of css.matchAll(/(--[\w-]+)\s*:\s*([^;]+);/g)) {
    tokens.set(match[1], match[2].trim());
  }
  return tokens;
}

const directory = 'src/themes/palettes';
const entries = await readdir(directory, { withFileTypes: true });
const paletteFiles = entries
  .filter((entry) => entry.isFile() && entry.name.endsWith('.css') && entry.name !== 'soft-harmonize.css')
  .map((entry) => join(directory, entry.name));

let failures = 0;
let checked = 0;

for (const file of paletteFiles) {
  const css = await readFile(file, 'utf8');
  if (!css.includes('[data-nova-theme=')) continue;

  const blocks = [...css.matchAll(/\[data-nova-theme="[^"]+"\][^{}]*\{([^}]*)\}/g)];
  for (const [, body] of blocks) {
    const tokens = tokenMap(body);
    const pairs = [
      ['--nova-primary-contrast', '--nova-primary', 4.5],
      ['--nova-text', '--nova-background', 4.5],
      ['--nova-text-muted', '--nova-background', 3],
      ['--nova-danger-contrast', '--nova-danger', 4.5],
    ];

    for (const [foregroundToken, backgroundToken, minimum] of pairs) {
      const foreground = tokens.get(foregroundToken);
      const background = tokens.get(backgroundToken);
      if (!foreground?.startsWith('#') || !background?.startsWith('#')) continue;

      checked += 1;
      const ratio = contrast(foreground, background);
      if (ratio < minimum) {
        failures += 1;
        console.error(`FAIL ${file}: ${foregroundToken}/${backgroundToken} = ${ratio.toFixed(2)}:1 (min ${minimum})`);
      }
    }
  }
}

if (failures > 0) process.exit(1);
console.log(`[OK] Contraste WCAG vérifié sur ${checked} couples hex de palettes.`);
