import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { createInteractions } from '../../src/javascript/components.js';

function withDom(html, run) {
  const dom = new JSDOM(`<!doctype html><html><body>${html}</body></html>`, {
    pretendToBeVisual: true,
    url: 'https://example.test/',
  });
  const { window } = dom;
  globalThis.window = window;
  globalThis.document = window.document;
  globalThis.CSS = window.CSS;
  window.matchMedia = (query) => ({
    matches: String(query).includes('64rem'),
    media: query,
    addEventListener() {},
    removeEventListener() {},
  });
  try {
    return run(window);
  } finally {
    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.CSS;
  }
}

test('A11 Escape ferme seulement le dernier overlay', () => {
  withDom(`
    <dialog id="d1" open><button data-nova-modal-close>x</button></dialog>
    <div id="drawer" data-nova-drawer class="is-open" aria-hidden="false"><button data-nova-drawer-close>c</button></div>
  `, (window) => {
    const api = createInteractions(window.document);
    window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(window.document.getElementById('d1').open, false);
    assert.ok(window.document.getElementById('drawer').classList.contains('is-open'));
    window.document.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
    assert.equal(window.document.getElementById('drawer').classList.contains('is-open'), false);
    api.destroy();
  });
});

test('A14 createInteractions est unique par root et destroy idempotent', () => {
  withDom('<button type="button">ok</button>', (window) => {
    const a = createInteractions(window.document);
    const b = createInteractions(window.document);
    assert.equal(a, b);
    a.destroy();
    a.destroy();
    const c = createInteractions(window.document);
    assert.notEqual(a, c);
    c.destroy();
  });
});

test('A15 tabs horizontal ignore ArrowDown ; Home sélectionne le premier', () => {
  withDom(`
    <div data-nova-tabs>
      <div role="tablist" aria-orientation="horizontal">
        <button type="button" role="tab" data-nova-tab id="t1" aria-controls="p1" aria-selected="true" tabindex="0">1</button>
        <button type="button" role="tab" data-nova-tab id="t2" aria-controls="p2" aria-selected="false" tabindex="-1">2</button>
        <button type="button" role="tab" data-nova-tab id="t3" aria-controls="p3" aria-selected="false" tabindex="-1">3</button>
      </div>
      <div role="tabpanel" id="p1"></div>
      <div role="tabpanel" id="p2" hidden></div>
      <div role="tabpanel" id="p3" hidden></div>
    </div>
  `, (window) => {
    const api = createInteractions(window.document);
    const t1 = window.document.getElementById('t1');
    const t3 = window.document.getElementById('t3');
    t1.focus();
    t1.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'ArrowDown', bubbles: true }));
    assert.equal(t1.getAttribute('aria-selected'), 'true');
    t1.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'End', bubbles: true }));
    assert.equal(t3.getAttribute('aria-selected'), 'true');
    t3.dispatchEvent(new window.KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    assert.equal(t1.getAttribute('aria-selected'), 'true');
    api.destroy();
  });
});

test('A13 shell overlay pose aria-hidden ; desktop ne le force pas à true fermé', () => {
  withDom(`
    <div data-nova-shell class="nova-app-shell">
      <button type="button" data-nova-shell-toggle>menu</button>
      <aside class="nova-sidebar">nav</aside>
      <button type="button" data-nova-shell-backdrop hidden></button>
    </div>
  `, (window) => {
    const api = createInteractions(window.document);
    const shell = window.document.querySelector('[data-nova-shell]');
    const sidebar = window.document.querySelector('.nova-sidebar');
    const toggle = window.document.querySelector('[data-nova-shell-toggle]');

    /* matchMedia stub = overlay mode */
    toggle.click();
    assert.equal(sidebar.getAttribute('aria-hidden'), 'false');
    toggle.click();
    assert.equal(sidebar.getAttribute('aria-hidden'), 'true');

    window.matchMedia = () => ({
      matches: false,
      media: '(width <= 64rem)',
      addEventListener() {},
      removeEventListener() {},
    });
    toggle.click();
    toggle.click();
    assert.equal(sidebar.hasAttribute('aria-hidden'), false);
    api.destroy();
  });
});
