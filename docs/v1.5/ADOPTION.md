# Adoption v1.5 (opt-in)

> **Baseline figée :** voir [`FREEZE.md`](./FREEZE.md) (2026-11-27).  
> Prochaine étape feuille 2.2 : **brancher / aligner les apps** sur ce contrat, puis tag **1.5.0**.

Les apps actuelles (Forum, Blog, Website, Starter, Hub…) **continuent** avec `data-nova-theme` + `data-nova-mode` uniquement, sauf besoin explicite d’univers.

## Activer une palette (défaut apps)

```html
<html data-nova-theme="indigo" data-nova-mode="light">
```

## Activer un univers (opt-in)

```html
<html
  data-nova-theme="indigo"
  data-nova-univers="swiss-minimal-light"
  data-nova-mode="light">
```

Ou en JS (CDN IIFE) :

```js
Nova.theme.setUnivers('tech'); // alias → saas-tech-modern
Nova.theme.setMode('dark');
```

### Cas spéciaux

| Intention | Attributs |
|-----------|-----------|
| Typo premium × couleur produit | `data-nova-univers="premium"` + `data-nova-theme="…"` |
| Docs / framework | `data-nova-univers="dev"` |
| Marketing parchment | `data-nova-univers="family"` + `data-nova-surface="raw"` |

## Recommandations

| Surface | Suggestion |
|---------|------------|
| Starter / Forum / Blog / Shop | **palette seule** (green / maroon / orange / blue…) |
| Website marque | tester `swiss` / `editorial` / garder indigo palette |
| Docs site | `dev` |
| Landing storybook | `family` (raw) — illustrations = contenu app |

## Portes feuille 2.2

- Nova CSS : **gel baseline** → smoke apps → tag **1.5.0**
- Pas de FTP site avant Phase 3 docs/tutos
- Shop = lot **2.2c** (audit) — ne pas migrer à chaud
