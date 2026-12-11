import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { JSDOM } from 'jsdom';
import { NovaMotionController } from '../../src/javascript/motion.js';

describe('nova motion lifecycle (1.6.1)', () => {
  it('expose destroy et nettoie sans fermer les dialogs', () => {
    const dom = new JSDOM(`<!doctype html><html data-nova-motion="on"><body>
      <div class="nova-motion-spotlight"></div>
      <dialog open id="dlg"><button data-nova-modal-close type="button">x</button></dialog>
    </body></html>`, { url: 'https://example.test/' });

    globalThis.window = dom.window;
    globalThis.document = dom.window.document;
    globalThis.requestAnimationFrame = (cb) => {
      cb(0);
      return 1;
    };
    globalThis.cancelAnimationFrame = () => {};

    const controller = new NovaMotionController();
    controller.init({ root: document.documentElement });
    assert.equal(document.documentElement.getAttribute('data-nova-motion-ready'), 'true');
    assert.equal(typeof controller.destroy, 'function');

    const source = controller.initModals;
    assert.equal(source, undefined);

    controller.destroy();
    assert.equal(document.documentElement.getAttribute('data-nova-motion-ready'), null);
    assert.ok(document.getElementById('dlg').open);

    controller.disable();
    assert.equal(document.documentElement.getAttribute('data-nova-motion'), 'off');

    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
  });

  it('supporte 20 cycles enable/disable sans throw', () => {
    const dom = new JSDOM(`<!doctype html><html data-nova-motion="on"><body>
      <div class="nova-motion-reveal"></div>
    </body></html>`, { url: 'https://example.test/' });
    globalThis.window = dom.window;
    globalThis.document = dom.window.document;
    globalThis.requestAnimationFrame = (cb) => {
      cb(0);
      return 1;
    };
    globalThis.cancelAnimationFrame = () => {};
    globalThis.IntersectionObserver = class {
      observe() {}
      unobserve() {}
      disconnect() {}
    };

    const controller = new NovaMotionController();
    for (let i = 0; i < 20; i += 1) {
      controller.enable();
      controller.disable();
    }
    assert.equal(document.documentElement.getAttribute('data-nova-motion'), 'off');

    delete globalThis.window;
    delete globalThis.document;
    delete globalThis.requestAnimationFrame;
    delete globalThis.cancelAnimationFrame;
    delete globalThis.IntersectionObserver;
  });
});
