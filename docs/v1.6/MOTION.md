# Nova CSS 1.6 — Motion Opt-In

> Contrat : [`ADR-001`](./ADR-001-nova-css-1-6.md) · naming `data-nova-*`

## Principe

Le cœur `nova.css` / `nova.iife.js` **n’inclut pas** le motion.  
Les apps actuelles restent inchangées tant qu’elles ne chargent pas la couche motion.

## Activation

```html
<html lang="fr" data-nova-theme="blue" data-nova-univers="premium" data-nova-motion="on">
<link rel="stylesheet" href="…/nova.min.css" />
<link rel="stylesheet" href="…/nova-motion.min.css" />
<script src="…/nova.iife.min.js" defer></script>
<script src="…/nova-motion.iife.min.js" defer></script>
```

- `data-nova-motion="on"` : autorise les recettes CSS + init JS  
- JS pose `data-nova-motion-ready="true"` après `init()`  
- `prefers-reduced-motion: reduce` : animations neutralisées (`src/motion/reduced-motion.css`)

## API JS

| Surface | Rôle |
|---------|------|
| `NovaMotion` / `Nova.motion` | Instance partagée |
| `Nova.createMotion({ enable?: true })` | Factory + `init` |
| `.enable()` / `.disable()` / `.refresh()` | Contrôle runtime |

Auto-init au chargement du script IIFE **uniquement si** `data-nova-motion="on"` est déjà présent.

## Classes utilitaires (extrait)

| Classe | Effet |
|--------|--------|
| `.nova-motion-reveal` | Fade/slide au scroll (+ `.is-visible`) |
| `.nova-motion-reveal--scale` | Variante scale |
| `.nova-motion-stagger` | Cascade enfants |
| `.nova-motion-mask` | Masque typo |
| `.nova-motion-lift` / `.nova-motion-press` | Micro-feedback |
| `.nova-motion-magnetic` / `.nova-motion-spotlight` | Pointeur |
| `.nova-motion-progress` | Barre de lecture |

Composants existants (modales, tabs, nav, hero…) gagnent des transitions **sous** `[data-nova-motion="on"]` seulement.

## Bundles

| Fichier | Rôle |
|---------|------|
| `dist/nova-motion.css` / `.min.css` | Recettes |
| `dist/nova-motion.iife.js` / `.min.js` | Contrôleur CDN |
| `src/javascript/motion.js` | Source ESM |
| `src/motion/` | Source CSS |

## Checks

```bash
npm run check:motion
npm run build
```
