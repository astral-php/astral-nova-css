# Astral Nova CSS

[![Node](https://img.shields.io/badge/Node-18%2B-339933?logo=node.js&logoColor=white)](https://nodejs.org)
[![Version](https://img.shields.io/badge/version-1.8.0-blue)](./CHANGELOG.md)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg)](./LICENSE)
[![Tests](https://img.shields.io/badge/tests-npm%20test-9933CC)](./package.json)

**Nova est le moteur CSS et le système visuel partagé des applications Astral.** Il fournit tokens de design, thèmes de couleur, composants réutilisables, utilitaires de mise en page et comportements JavaScript optionnels. Ce n’est **pas** un remplacement de Tailwind CSS, Bootstrap ou d’un autre framework CSS.

> Statut : **`1.8.0`** — directions plateforme (Apple / Fluent 2 / Material 3) · précédent **1.7.0** · baseline **1.5.0** gelée (`docs/v1.5/FREEZE.md`).

## Principes

- CSS natif d’abord : les composants de base fonctionnent sans Tailwind, Vite, JavaScript ni Astral Core.
- Thèmes interchangeables : palettes produit (`white`, `blue`, `maroon-light`, `red`, `indigo`, `orange`, `green`) + métier **1.7** (`mineral`, `cobalt-steel`, `ocean`) ; modes clair / sombre indépendants et résolution système optionnelle.
- Adaptateurs optionnels : Tailwind (opt-in) ; Bootstrap reporté ; Nova reste agnostique du framework.
- Pas de verrouillage : `astral-template-nova` consomme Nova, mais les assets restent utilisables hors Astral.
- Amélioration progressive et motifs d’interaction accessibles.
- Shell applicatif, navigation, tableaux, pagination et onglets en CSS (0.3+) ; interactions JS optionnelles (modal, dropdown, tabs, accordion, toast, drawer).

## Packages

- NPM : `@astral-php/nova-css`
- Composer : `astral-php/astral-nova-css` (assets publics ; aucune dépendance runtime PHP)

## Démarrage rapide

```html
<html lang="fr" data-nova-theme="indigo" data-nova-mode="light">
<head>
  <link rel="stylesheet" href="/assets/nova/nova.css">
</head>
<body>
  <main class="nova-container nova-stack">
    <section class="nova-card">
      <h1 class="nova-heading">Bonjour Nova</h1>
      <p class="nova-text-muted">La fondation visuelle d’Astral.</p>
      <button class="nova-btn nova-btn-primary">Commencer</button>
    </section>
  </main>
</body>
</html>
```

Module d’interactions optionnel :

```js
import { createInteractions } from '@astral-php/nova-css/javascript';
createInteractions();
```

Événements délégués ; retourne un `destroy()`. Les tags de release livrent `dist/` (`nova.css`, `nova.min.css`, IIFE, `nova-motion.*`). Rebuild : `npm run build`. Aperçu : `examples/playground-v16/` (référence **1.8**) · `examples/playground-v15/` (baseline 1.5).

## Contrat de thème

Définir `data-nova-theme` (palette) et `data-nova-mode` (`light` | `dark`) sur l’élément racine. Thème et mode sont séparés. Les applications peuvent surcharger les custom properties sémantiques documentées après import de Nova.

Univers (`data-nova-univers`) et canvas (`data-nova-canvas="pale"|brand`) : voir `docs/v1.5/`.

## Adaptateurs

Les adaptateurs exposent les tokens Nova à un autre écosystème de style. Ils ne doivent **pas** faire dépendre le cœur Nova de cet écosystème.

| Adaptateur | Statut | Cible |
|---|---|---|
| Tailwind CSS v4 | **1.1.0+** opt-in (`src/integrations/tailwind-v4/theme.css`) | Pont CSS-first |
| Tailwind CSS v3 | **1.1.0+** opt-in (`src/integrations/tailwind-v3/preset.cjs`) | Preset / config |
| Bootstrap | Reporté | Cible initiale Bootstrap 5.x stable |
| Autres | Backlog | Selon demande et coût de maintenance |

Bootstrap n’est **pas** inclus dans le bundle cœur.

## Playground

- Référence interactive **v1.8** : `examples/playground-v16/` (Apple / Fluent 2 / Material 3, univers métier, motion on/off)
- Baseline **v1.5** : `examples/playground-v15/`
- Ancien lab : `examples/playground/index.html`
- Hub local : https://astral-nova-playground.local/

Servir la racine du dépôt en HTTP (les modules ES ne chargent pas correctement en `file://`).

## Releases notables

- **`1.8.0`** — Apple Design · Fluent 2 · Material 3 (`--nova-*` / `data-nova-*`) + playground directions
- **`1.7.0`** — univers métier ×3 (commerce-editorial, industrial-precision, coastal-living) + palettes mineral/cobalt-steel/ocean
- **`1.6.2`** — A06–A15 cascade thème/canvas + overlays Escape + shell/tabs a11y
- **`1.6.1`** — A01–A05 audit P0 · `check:accessibility` · custom-media build-safe · skill `design-system-audit`
- **`1.6.0`** — motion opt-in (`data-nova-motion`), direction-signatures, playground-v16 — `docs/v1.6/` · Vite = `astral-vite-nova` 1.0
- **`1.5.0`** — contrat Premium figé (univers, canvas pale, anti-flashy, forms/feedback) — `docs/v1.5/FREEZE.md`
- **`1.0.0`** — marketing (`nova-hero`, `nova-feature-card`, `nova-code-window`), Theme Gallery, shell responsive
- **`0.8.x-dev`** — contrats d’intégration Starter / Template Nova
- **`0.6`** — aides accessibilité et responsive (pas une garantie WCAG 2.2 AA)

## CDN (JS unique)

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/astral-php/astral-nova-css@1.8.0/dist/nova.min.css">
<script src="https://cdn.jsdelivr.net/gh/astral-php/astral-nova-css@1.8.0/dist/nova.iife.min.js"></script>
<!-- Motion opt-in (séparé) -->
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/astral-php/astral-nova-css@1.8.0/dist/nova-motion.min.css">
<script src="https://cdn.jsdelivr.net/gh/astral-php/astral-nova-css@1.8.0/dist/nova-motion.iife.min.js"></script>
<script>
  Nova.createInteractions();
  Nova.theme.set('green');
</script>
<html data-nova-theme="green" data-nova-motion="on">
```

`dist/nova.iife.min.js` expose `window.Nova` (`theme`, `createInteractions`, `showToast`, …). Motion : bundles séparés + `data-nova-motion="on"`. Les modules ESM sous `src/javascript/` restent disponibles pour les bundlers.

## Développement

```bash
npm install
npm run build
npm run lint:css
npm run test
```

Via Composer : assets sous `vendor/astral-php/astral-nova-css/` — copier l’arbre (chemins relatifs préservés) vers le dossier public de l’app (`composer nova:publish` côté starter).

## Documentation

- [Architecture](docs/ARCHITECTURE.md)
- [Spécifications](docs/SPECIFICATIONS.md)
- [Thèmes](docs/THEMES.md)
- [Composants](docs/COMPONENTS.md)
- [Accessibilité](docs/ACCESSIBILITY.md)
- [Playground](docs/PLAYGROUND.md)
- [Validation locale](docs/VALIDATION-0.8.md)
- [Intégrations](docs/INTEGRATIONS.md)
- [Feuille de route](docs/ROADMAP.md)
- [Contrat v1.5 (gel)](docs/v1.5/FREEZE.md)
- [Contribution](CONTRIBUTING.md)

## Licence

MIT. Voir [LICENSE](LICENSE).
