import fs from 'node:fs';
import path from 'node:path';

const signaturesPath = path.resolve('src/themes/direction-signatures.css');
const requiredUnivers = [
  'atelier-black',
  'warm-atelier-light',
  'editorial-dark',
  'swiss-minimal-light',
  'dev',
  'saas-tech-modern',
  'premium',
  'family',
  'commerce-editorial',
  'industrial-precision',
  'coastal-living',
  'apple-design',
];
const requiredThemes = [
  'white',
  'blue',
  'green',
  'indigo',
  'maroon-light',
  'orange',
  'red',
  'mineral',
  'cobalt-steel',
  'ocean',
  'nebula',
  'aurora',
  'supernova',
];
const requiredTokens = [
  '--nova-display-tracking',
  '--nova-measure',
  '--nova-ease-out',
  '--nova-duration-reveal',
];
const forbiddenPatterns = [
  { regex: /#f4f1ea/i, reason: 'Cliché IA : fond crème #F4F1EA' },
  { regex: /#d97757/i, reason: 'Cliché IA : terracotta #D97757' },
  { regex: /\[data-nova-palette=/i, reason: 'Attribut non contrat : data-nova-palette (utiliser data-nova-theme)' },
  { regex: /\[data-univers=/i, reason: 'Attribut non contrat : data-univers (utiliser data-nova-univers)' },
];

let errors = 0;

if (!fs.existsSync(signaturesPath)) {
  console.error('[FAIL] src/themes/direction-signatures.css manquant');
  process.exit(1);
}

const content = fs.readFileSync(signaturesPath, 'utf8');

for (const rule of forbiddenPatterns) {
  if (rule.regex.test(content)) {
    console.error(`[FAIL] ${rule.reason}`);
    errors += 1;
  }
}

for (const name of requiredUnivers) {
  if (!content.includes(`[data-nova-univers="${name}"]`)) {
    console.error(`[FAIL] Signature univers manquante : ${name}`);
    errors += 1;
  }
}

for (const name of requiredThemes) {
  if (!content.includes(`[data-nova-theme="${name}"]`)) {
    console.error(`[FAIL] Signature palette manquante : ${name}`);
    errors += 1;
  }
}

if (!content.includes('[data-nova-canvas="pale"]')) {
  console.error('[FAIL] Signature canvas pale manquante');
  errors += 1;
}

for (const token of requiredTokens) {
  if (!content.includes(token)) {
    console.error(`[FAIL] Token direction manquant : ${token}`);
    errors += 1;
  }
}

// Les univers ne doivent pas réécrire toute la palette via --nova-bg dans ce fichier
const universBlocks = content.split('[data-nova-univers=');
for (let i = 1; i < universBlocks.length; i += 1) {
  const block = universBlocks[i].slice(0, universBlocks[i].indexOf('}'));
  if (/--nova-bg\s*:/.test(block) || /--nova-accent\s*:/.test(block)) {
    console.error('[FAIL] direction-signatures ne doit pas réécrire --nova-bg/--nova-accent sur les univers (contrat couleur 1.5)');
    errors += 1;
    break;
  }
}

if (errors > 0) {
  process.exit(1);
}

console.log(
  `[OK] Audit directionnel Nova validé (univers ×${requiredUnivers.length}, palettes ×${requiredThemes.length}, canvas pale, naming).`,
);
