import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { theme } from '../../src/javascript/theme.js';

test('1.7 métier palettes + univers files exist and are imported', () => {
  for (const f of [
    'src/themes/palettes/mineral.css',
    'src/themes/palettes/cobalt-steel.css',
    'src/themes/palettes/ocean.css',
    'src/themes/univers/commerce-editorial.css',
    'src/themes/univers/industrial-precision.css',
    'src/themes/univers/coastal-living.css',
  ]) {
    assert.ok(existsSync(f), f);
  }
  const themesIndex = readFileSync('src/themes/index.css', 'utf8');
  assert.match(themesIndex, /mineral\.css/);
  assert.match(themesIndex, /cobalt-steel\.css/);
  assert.match(themesIndex, /ocean\.css/);
  const universIndex = readFileSync('src/themes/univers/index.css', 'utf8');
  assert.match(universIndex, /commerce-editorial\.css/);
  assert.match(universIndex, /industrial-precision\.css/);
  assert.match(universIndex, /coastal-living\.css/);
});

test('1.7 métier univers block canvas pale and accept aliases', () => {
  const dom = new JSDOM('<!doctype html><html><body></body></html>');
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  try {
    theme.setUnivers('commerce');
    assert.equal(theme.getUnivers(), 'commerce-editorial');
    assert.equal(theme.supportsCanvasPale(), false);
    theme.set('mineral');
    theme.setCanvas('pale');
    assert.equal(theme.getCanvas(), 'brand');
    assert.equal(theme.isPaletteUnivers('industrial-precision'), true);
  } finally {
    theme.disposeModeListener();
    delete globalThis.window;
    delete globalThis.document;
  }
});

test('1.7 playground demos exist', () => {
  assert.ok(existsSync('examples/playground-v16/commerce-editorial.html'));
  assert.ok(existsSync('examples/playground-v16/industrial-precision.html'));
  assert.ok(existsSync('examples/playground-v16/coastal-living.html'));
});
