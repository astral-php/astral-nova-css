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

test('1.8 Fluent 2 univers + demo + critical spring', () => {
  assert.ok(existsSync('src/themes/univers/fluent-2.css'));
  assert.ok(existsSync('examples/playground-v16/fluent-2.html'));
  const universIndex = readFileSync('src/themes/univers/index.css', 'utf8');
  assert.match(universIndex, /fluent-2\.css/);
  const css = readFileSync('src/themes/univers/fluent-2.css', 'utf8');
  assert.match(css, /\.nova-card-inner/);
  assert.match(css, /\.nova-modal/);
  assert.match(css, /--nova-glass-blur/);
  assert.match(css, /--nova-radius-card/);
  assert.match(css, /cubic-bezier\(0\.22, 1, 0\.36, 1\)/);
  assert.doesNotMatch(css, /pointermove/);
  const demo = readFileSync('examples/playground-v16/fluent-2.html', 'utf8');
  assert.match(demo, /data-nova-univers="fluent-2"/);
  assert.match(demo, /data-nova-modal-open/);
});

test('1.8 fluent-2 blocks canvas pale and accepts alias', () => {
  const dom = new JSDOM('<!doctype html><html><body></body></html>');
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  try {
    theme.setUnivers('fluent');
    assert.equal(theme.getUnivers(), 'fluent-2');
    assert.equal(theme.supportsCanvasPale(), false);
    assert.equal(theme.isPaletteUnivers('fluent-2'), true);
  } finally {
    theme.disposeModeListener();
    delete globalThis.window;
    delete globalThis.document;
  }
});

test('1.8 Material 3 univers + demo fidèle + critical spring', () => {
  assert.ok(existsSync('src/themes/univers/material-3.css'));
  assert.ok(existsSync('examples/playground-v16/material-3.html'));
  const universIndex = readFileSync('src/themes/univers/index.css', 'utf8');
  assert.match(universIndex, /material-3\.css/);
  const css = readFileSync('src/themes/univers/material-3.css', 'utf8');
  assert.match(css, /--nova-radius-modal/);
  assert.match(css, /#fef7ff/);
  assert.match(css, /#141218/);
  assert.match(css, /#6750a4/);
  assert.match(css, /#d0bcff/);
  assert.match(css, /cubic-bezier\(0\.22, 1, 0\.36, 1\)/);
  assert.doesNotMatch(css, /pointermove/);
  const overrides = readFileSync('src/components/material-3-overrides.css', 'utf8');
  assert.match(overrides, /border-radius:\s*9999px/);
  assert.match(overrides, /\.nova-btn-tonal/);
  assert.match(overrides, /height:\s*40px/);
  const demo = readFileSync('examples/playground-v16/material-3.html', 'utf8');
  assert.match(demo, /data-nova-univers="material-3"/);
  assert.match(demo, /Filled Button/);
  assert.match(demo, /Tonal Button/);
  assert.match(demo, /Chip Standard/);
  assert.match(demo, /Champ Outlined M3/);
  assert.match(demo, /Synchronisation cloud automatique/);
  assert.match(demo, /pg-m3-toggle/);
  assert.doesNotMatch(demo, /class="nova-switch"/);
  assert.ok(existsSync('examples/playground-v16/material-3-effects.js'));
  assert.match(demo, /Présentation/);
  assert.match(demo, /Design Tokens/);
  assert.match(demo, /Motion &amp; Ripple/);
  assert.match(demo, /Dialog Material 3/);
  assert.match(demo, /28px/);
  assert.match(demo, /data-nova-modal-open/);
});

test('1.8 material-3 blocks canvas pale and accepts alias', () => {
  const dom = new JSDOM('<!doctype html><html><body></body></html>');
  globalThis.window = dom.window;
  globalThis.document = dom.window.document;
  try {
    theme.setUnivers('m3');
    assert.equal(theme.getUnivers(), 'material-3');
    assert.equal(theme.supportsCanvasPale(), false);
    assert.equal(theme.isPaletteUnivers('material-3'), false);
  } finally {
    theme.disposeModeListener();
    delete globalThis.window;
    delete globalThis.document;
  }
});
