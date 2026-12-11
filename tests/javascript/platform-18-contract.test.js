import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { JSDOM } from 'jsdom';
import { theme } from '../../src/javascript/theme.js';

test('1.8 Apple palettes + univers files exist and are imported', () => {
  for (const f of [
    'src/themes/palettes/nebula.css',
    'src/themes/palettes/aurora.css',
    'src/themes/palettes/supernova.css',
    'src/themes/univers/apple-design.css',
  ]) {
    assert.ok(existsSync(f), f);
  }
  const themesIndex = readFileSync('src/themes/index.css', 'utf8');
  assert.match(themesIndex, /nebula\.css/);
  assert.match(themesIndex, /aurora\.css/);
  assert.match(themesIndex, /supernova\.css/);
  const universIndex = readFileSync('src/themes/univers/index.css', 'utf8');
  assert.match(universIndex, /apple-design\.css/);
});

test('1.8 apple-design blocks canvas pale and accepts alias', () => {
  const dom = new JSDOM('<!doctype html><html><body></body></html>');
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  try {
    theme.setUnivers('apple');
    assert.equal(theme.getUnivers(), 'apple-design');
    assert.equal(theme.supportsCanvasPale(), false);
    theme.set('nebula');
    theme.setCanvas('pale');
    assert.equal(theme.getCanvas(), 'brand');
    assert.equal(theme.isPaletteUnivers('apple-design'), true);
  } finally {
    theme.disposeModeListener();
    delete globalThis.window;
    delete globalThis.document;
  }
});

test('1.8 playground apple demo exists', () => {
  assert.ok(existsSync('examples/playground-v16/apple-design.html'));
  const demo = readFileSync('examples/playground-v16/apple-design.html', 'utf8');
  assert.match(demo, /nova-card-inner/);
  assert.match(demo, /nova-card--interactive/);
  assert.match(demo, /nova-modal/);
  assert.match(demo, /data-nova-modal-open/);
});

test('1.8 apple-design scopes card + modal glass', () => {
  const css = readFileSync('src/themes/univers/apple-design.css', 'utf8');
  assert.match(css, /\.nova-card-inner/);
  assert.match(css, /\.nova-card--interactive/);
  assert.match(css, /\.nova-modal/);
  assert.match(css, /--nova-glass-blur/);
  assert.match(css, /--nova-radius-card/);
  assert.match(css, /cubic-bezier\(0\.22, 1, 0\.36, 1\)/);
  assert.doesNotMatch(css, /1\.56/);
  assert.match(css, /prefers-reduced-motion/);
});
