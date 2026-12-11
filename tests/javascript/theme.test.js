import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('theme module exposes the documented palette identifiers', async () => {
  const source = await readFile(new URL('../../src/javascript/theme.js', import.meta.url), 'utf8');
  for (const name of [
    'white', 'blue', 'maroon-light', 'red', 'indigo', 'orange', 'green',
    'mineral', 'cobalt-steel', 'ocean',
    'nebula', 'aurora', 'supernova',
  ]) {
    assert.ok(source.includes(`'${name}'`));
  }
});

test('theme module exposes univers API with aliases', async () => {
  const source = await readFile(new URL('../../src/javascript/theme.js', import.meta.url), 'utf8');
  assert.ok(source.includes('setUnivers'));
  assert.ok(source.includes('swiss-minimal-light'));
  assert.ok(source.includes("'swiss-light'"));
  assert.ok(source.includes('saas-tech-modern'));
  assert.ok(source.includes("'dev'"));
  assert.ok(source.includes("'astral-dev'"));
  assert.ok(source.includes("'premium'"));
  assert.ok(source.includes("'family'"));
  assert.ok(source.includes("'storybook-parchment'"));
  assert.ok(source.includes("'atelier-black'"));
  assert.ok(source.includes("'atelier-noir'"));
  assert.ok(source.includes("'commerce-editorial'"));
  assert.ok(source.includes("'industrial-precision'"));
  assert.ok(source.includes("'coastal-living'"));
  assert.ok(source.includes("'apple-design'"));
  assert.ok(source.includes("'fluent-2'"));
  assert.ok(source.includes("'material-3'"));
  assert.ok(source.includes('supportsCanvasPale'));
  assert.ok(source.includes('setCanvas'));
  assert.ok(source.includes('isPaletteUnivers'));
  assert.ok(source.includes('clear()') || source.includes('clear ()') || source.includes('clear() {'));
});
