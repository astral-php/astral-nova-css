import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { describe, it } from 'node:test';

describe('nova direction signatures (1.6)', () => {
  it('importe direction-signatures dans themes/index.css', () => {
    const index = readFileSync('src/themes/index.css', 'utf8');
    assert.match(index, /direction-signatures\.css/);
  });

  it('couvre les univers et palettes (dont 1.7 métier + 1.8 Apple/Fluent/M3)', () => {
    const css = readFileSync('src/themes/direction-signatures.css', 'utf8');
    for (const u of [
      'atelier-black', 'warm-atelier-light', 'editorial-dark', 'swiss-minimal-light',
      'dev', 'saas-tech-modern', 'premium', 'family',
      'commerce-editorial', 'industrial-precision', 'coastal-living',
      'apple-design',
      'fluent-2',
      'material-3',
    ]) {
      assert.match(css, new RegExp(`\\[data-nova-univers="${u}"\\]`));
    }
    for (const t of [
      'white', 'blue', 'green', 'indigo', 'maroon-light', 'orange', 'red',
      'mineral', 'cobalt-steel', 'ocean',
      'nebula', 'aurora', 'supernova',
    ]) {
      assert.match(css, new RegExp(`\\[data-nova-theme="${t}"\\]`));
    }
    assert.match(css, /\[data-nova-canvas="pale"\]/);
  });

  it('docs + gabarit direction présents', () => {
    assert.ok(existsSync('docs/v1.6/DIRECTION.md'));
    assert.ok(existsSync('docs/v1.6/THEME-CREATE-DIRECTION.md'));
    assert.ok(existsSync('src/themes/univers/_template-direction.css'));
    const tpl = readFileSync('src/themes/univers/_template-direction.css', 'utf8');
    assert.match(tpl, /data-nova-univers=/);
    assert.doesNotMatch(tpl, /data-nova-theme="nouveau/);
  });
});
