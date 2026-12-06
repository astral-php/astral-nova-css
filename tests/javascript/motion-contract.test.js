import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { describe, it } from 'node:test';
import { createMotion, motion, NovaMotionController } from '../../src/javascript/motion.js';

describe('nova motion contract (1.6)', () => {
  it('exporte createMotion + instance + controller', () => {
    assert.equal(typeof createMotion, 'function');
    assert.ok(motion instanceof NovaMotionController);
    assert.equal(typeof motion.init, 'function');
    assert.equal(typeof motion.enable, 'function');
    assert.equal(typeof motion.disable, 'function');
  });

  it('shippe les sources CSS motion', () => {
    for (const file of [
      'src/motion/index.css',
      'src/motion/tokens.css',
      'src/motion/recipes.css',
      'src/motion/components.css',
      'src/motion/reduced-motion.css',
    ]) {
      assert.ok(existsSync(file), `manquant: ${file}`);
    }
  });

  it('scope opt-in data-nova-motion dans recipes/components', () => {
    const recipes = readFileSync('src/motion/recipes.css', 'utf8');
    const components = readFileSync('src/motion/components.css', 'utf8');
    assert.match(recipes, /\[data-nova-motion="on"\]/);
    assert.match(components, /\[data-nova-motion="on"\]/);
    assert.doesNotMatch(recipes, /\[data-univers=/);
  });

  it('tokens adaptent les univers via data-nova-univers', () => {
    const tokens = readFileSync('src/motion/tokens.css', 'utf8');
    assert.match(tokens, /data-nova-univers="premium"/);
    assert.match(tokens, /data-nova-univers="dev"/);
    assert.doesNotMatch(tokens, /\[data-univers=/);
  });

  it('reduced-motion est présent', () => {
    const css = readFileSync('src/motion/reduced-motion.css', 'utf8');
    assert.match(css, /prefers-reduced-motion:\s*reduce/);
  });
});
