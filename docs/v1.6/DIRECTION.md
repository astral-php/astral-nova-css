# Nova CSS 1.6 — Orientation frontend (thèmes actuels)

> ADR : [`ADR-001`](./ADR-001-nova-css-1-6.md) · Création : [`THEME-CREATE-DIRECTION.md`](./THEME-CREATE-DIRECTION.md)

## Livrable

Fichier **`src/themes/direction-signatures.css`**, importé en fin de `src/themes/index.css` :

- **8 univers** (`data-nova-univers`) : tracking, leading, measure, rayons, ease/durées, pont motion  
- **7 palettes** (`data-nova-theme`) : modulateurs typo / rythme uniquement (couleurs = contrat 1.5)  
- **Canvas pale** (`data-nova-canvas="pale"`) : rythme galerie

## Pont motion

Les univers posent notamment :

- `--nova-motion-duration-base` / `--slow` / `--stagger-step`  
- `--nova-motion-ease-out-expo`  
- `--nova-motion-distance-md` / `--nova-motion-spotlight-color`

Consommés quand `nova-motion.css` est chargé + `data-nova-motion="on"`.

## Checks

```bash
npm run check:direction
```

## Skills

Pipeline : `design-unslop-premium` → **frontend-design** (direction) → `astral-nova-theme-create` → `ui-audit-polish` · motion si besoin.
