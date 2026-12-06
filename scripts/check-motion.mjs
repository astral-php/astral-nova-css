import fs from 'node:fs';
import path from 'node:path';

const motionDir = path.resolve('src/motion');
const files = ['tokens.css', 'recipes.css', 'components.css', 'reduced-motion.css', 'index.css'];

let errors = 0;

for (const file of files) {
  const full = path.join(motionDir, file);
  if (!fs.existsSync(full)) {
    console.error(`[FAIL] Fichier manquant : src/motion/${file}`);
    errors += 1;
    continue;
  }
  const content = fs.readFileSync(full, 'utf8');

  if (['recipes.css', 'components.css'].includes(file) && !content.includes('[data-nova-motion="on"]')) {
    console.error(`[FAIL] ${file} doit scopper ses animations sous [data-nova-motion="on"]`);
    errors += 1;
  }

  if (file === 'reduced-motion.css' && !content.includes('prefers-reduced-motion')) {
    console.error(`[FAIL] reduced-motion.css doit inclure @media (prefers-reduced-motion: reduce)`);
    errors += 1;
  }

  if (file === 'tokens.css' && content.includes('[data-univers=')) {
    console.error(`[FAIL] ${file} : utiliser data-nova-univers (pas data-univers nu)`);
    errors += 1;
  }

  const forbidden = /(transition|animation)[^;]*(width|height|top|left|margin|padding)\b/gi;
  const matches = content.match(forbidden);
  if (matches) {
    console.error(`[FAIL] Propriétés layout interdites animées dans ${file}:`, matches);
    errors += 1;
  }
}

const motionJs = path.resolve('src/javascript/motion.js');
if (!fs.existsSync(motionJs)) {
  console.error('[FAIL] src/javascript/motion.js manquant');
  errors += 1;
} else {
  const js = fs.readFileSync(motionJs, 'utf8');
  if (!js.includes('data-nova-motion') || !js.includes('createMotion')) {
    console.error('[FAIL] motion.js doit exposer data-nova-motion + createMotion');
    errors += 1;
  }
}

if (errors > 0) {
  process.exit(1);
}

console.log('[OK] Contrat Astral Nova Motion Opt-In validé (scope, reduced-motion, naming data-nova-*).');
