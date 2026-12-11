import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';

test('opacity utilities expose 100/75/50/25 scale', async () => {
  const css = await readFile(new URL('../../src/utilities/opacity.css', import.meta.url), 'utf8');
  for (const token of ['--nova-opacity-100', '--nova-opacity-75', '--nova-opacity-50', '--nova-opacity-25']) {
    assert.ok(css.includes(token), `missing ${token}`);
  }
  for (const cls of ['.nova-opacity-100', '.nova-opacity-75', '.nova-opacity-50', '.nova-opacity-25']) {
    assert.ok(css.includes(cls), `missing ${cls}`);
  }
});

test('soft-harmonize respects raw / family opt-out', async () => {
  const css = await readFile(new URL('../../src/themes/palettes/soft-harmonize.css', import.meta.url), 'utf8');
  assert.ok(css.includes('data-nova-surface="raw"'));
  assert.ok(css.includes('data-nova-univers="family"'));
  assert.ok(css.includes('storybook-parchment'));
  /* A10 — identité forte aussi hors soft quand palette posée */
  assert.ok(css.includes('data-nova-univers="editorial-dark"'));
  assert.ok(css.includes('data-nova-univers="dev"'));
  /* bg teinté exclu quand canvas pale (sinon écrase le blanc Premium) */
  assert.ok(css.includes('data-nova-canvas="pale"'));
});

test('family univers defines parchment chrome + accent', async () => {
  const css = await readFile(new URL('../../src/themes/univers/family.css', import.meta.url), 'utf8');
  assert.ok(css.includes('--nova-background: #fbfaf9'));
  assert.ok(css.includes('--nova-primary: #121212'));
  assert.ok(css.includes('--nova-accent: #ff3e00'));
  assert.ok(css.includes('--nova-surface-mode: raw'));
  assert.ok(css.includes('inset 0 0 0 1px'));
});

test('atelier-black univers defines gold on charcoal', async () => {
  const css = await readFile(new URL('../../src/themes/univers/atelier-black.css', import.meta.url), 'utf8');
  assert.ok(css.includes('--nova-background: #0c0c0c'));
  assert.ok(css.includes('--nova-primary: #d4af37'));
  assert.ok(css.includes('--nova-surface-mode: raw'));
  assert.ok(css.includes('[data-nova-mode="light"]'));
});

test('canvas-pale only targets eligible themes', async () => {
  const css = await readFile(new URL('../../src/themes/canvas-pale.css', import.meta.url), 'utf8');
  assert.ok(css.includes('data-nova-canvas="pale"'));
  assert.ok(css.includes('swiss-minimal-light'));
  assert.ok(css.includes('saas-tech-modern'));
  assert.ok(css.includes('[data-nova-univers="premium"]'));
  assert.ok(css.includes('data-nova-univers="family"'));
  assert.ok(css.includes('data-nova-univers="editorial-dark"'));
  assert.ok(css.includes('--nova-background: #ffffff'));
  /* Pale = bg page seulement — pas d’écrasement des surfaces teintées */
  assert.equal((css.match(/--nova-surface:/g) || []).length, 0);
  assert.equal((css.match(/--nova-card-bg:/g) || []).length, 0);
});

test('marketing hero mark + forms controls exist', async () => {
  const marketing = await readFile(new URL('../../src/components/marketing.css', import.meta.url), 'utf8');
  const forms = await readFile(new URL('../../src/components/forms.css', import.meta.url), 'utf8');
  const feedback = await readFile(new URL('../../src/components/feedback.css', import.meta.url), 'utf8');
  assert.ok(marketing.includes('.nova-hero--mark'));
  assert.ok(marketing.includes('.nova-hero-mark'));
  assert.ok(forms.includes('.nova-check'));
  assert.ok(forms.includes('.nova-switch'));
  assert.ok(forms.includes('.nova-file'));
  assert.ok(feedback.includes('.nova-skeleton'));
  assert.ok(feedback.includes('.nova-progress'));
  assert.ok(feedback.includes('.nova-spinner'));
});
