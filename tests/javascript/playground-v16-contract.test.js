import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
import { describe, it } from 'node:test';

describe('playground-v16 contract', () => {
  it('expose hub, motion page et toggle', () => {
    assert.ok(existsSync('examples/playground-v16/index.html'));
    assert.ok(existsSync('examples/playground-v16/motion.html'));
    assert.ok(existsSync('examples/playground-v16/direction.html'));
    assert.ok(existsSync('examples/playground-v16/playground.js'));

    const hub = readFileSync('examples/playground-v16/index.html', 'utf8');
    assert.match(hub, /data-pg-motion-toggle/);
    assert.match(hub, /motion\.html/);
    assert.match(hub, /direction\.html/);
    assert.match(hub, /v1\.7/);
    assert.match(hub, /Univers métier/);
    assert.ok(existsSync('examples/playground-v16/commerce-editorial.html'));
    assert.ok(existsSync('examples/playground-v16/industrial-precision.html'));
    assert.ok(existsSync('examples/playground-v16/coastal-living.html'));

    const motionPage = readFileSync('examples/playground-v16/motion.html', 'utf8');
    assert.match(motionPage, /data-nova-motion="on"/);
    assert.match(motionPage, /nova-motion\.css/);
    assert.match(motionPage, /nova-motion-reveal/);
    assert.match(motionPage, /nova-motion-lift/);
    assert.match(motionPage, /pg-swatch/);
    assert.match(motionPage, /data-pg-motion-toggle/);

    const directionPage = readFileSync('examples/playground-v16/direction.html', 'utf8');
    assert.match(directionPage, /--nova-background/);
    assert.match(directionPage, /--nova-surface/);
    assert.match(directionPage, /--nova-primary/);
    assert.match(directionPage, /--nova-text/);
    assert.match(directionPage, /nova-motion-lift/);
    assert.match(directionPage, /nova-hero-inner--solo/);
    assert.match(directionPage, /nova-hero-copy/);

    const motionPageHtml = readFileSync('examples/playground-v16/motion.html', 'utf8');
    assert.match(motionPageHtml, /nova-hero-inner--solo/);
  });

  it('playground.js gère Motion on/off', () => {
    const js = readFileSync('examples/playground-v16/playground.js', 'utf8');
    assert.match(js, /createMotion/);
    assert.match(js, /STORAGE_MOTION/);
    assert.match(js, /setMotionEnabled/);
    assert.match(js, /syncMotionQuery/);
    assert.match(js, /Motion on/);
    assert.match(js, /Motion off/);
    assert.match(js, /data-pg-motion-toggle/);
    assert.match(js, /params\.get\('motion'\) === 'off'/);
  });
});
