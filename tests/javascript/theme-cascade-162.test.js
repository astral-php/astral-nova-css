import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { theme } from '../../src/javascript/theme.js';

function withDom(run) {
  const dom = new JSDOM('<!doctype html><html><body></body></html>', { pretendToBeVisual: true });
  const { window } = dom;
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.CSS = window.CSS;
  try {
    return run(window);
  } finally {
    theme.disposeModeListener();
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.CSS;
  }
}

test('A06 setMode(system) listens to prefers-color-scheme change', () => {
  withDom((window) => {
    const listeners = [];
    const mql = {
      matches: false,
      media: '(prefers-color-scheme: dark)',
      addEventListener(type, fn) { listeners.push({ type, fn }); },
      removeEventListener(type, fn) {
        const i = listeners.findIndex(l => l.type === type && l.fn === fn);
        if (i >= 0) listeners.splice(i, 1);
      },
    };
    window.matchMedia = (query) => {
      if (query.includes('prefers-color-scheme')) return mql;
      return { matches: false, addEventListener() {}, removeEventListener() {} };
    };

    theme.setMode('system');
    assert.equal(document.documentElement.dataset.novaModePreference, 'system');
    assert.equal(document.documentElement.dataset.novaMode, 'light');
    assert.equal(listeners.length, 1);

    mql.matches = true;
    listeners[0].fn();
    assert.equal(document.documentElement.dataset.novaMode, 'dark');

    theme.setMode('light');
    assert.equal(listeners.length, 0);
  });
});

test('A07 setUnivers clears pale when blocked and forces atelier-black dark', () => {
  withDom(() => {
    theme.set('indigo');
    theme.setUnivers('premium');
    theme.setCanvas('pale');
    assert.equal(theme.getCanvas(), 'pale');

    theme.setUnivers('family');
    assert.equal(theme.getCanvas(), 'brand');
    assert.equal(theme.supportsCanvasPale(), false);

    theme.setUnivers('atelier-black');
    assert.equal(theme.getMode(), 'dark');
  });
});

test('A07 setCanvas pale preserves dark preference while forcing light', () => {
  withDom(() => {
    theme.set('green');
    theme.setUnivers('premium');
    theme.setMode('dark');
    theme.setCanvas('pale');
    assert.equal(theme.getMode(), 'light');
    assert.equal(theme.getModePreference(), 'dark');
    assert.equal(theme.getCanvas(), 'pale');
  });
});
