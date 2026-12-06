# Créer un thème / univers Nova v1.5

> **1.6 — direction artistique :** [`docs/v1.6/THEME-CREATE-DIRECTION.md`](../v1.6/THEME-CREATE-DIRECTION.md)  
> Signatures actuelles : `src/themes/direction-signatures.css`

## Deux axes

| Axe | Attribut | Quand |
|-----|----------|--------|
| **Palette** | `data-nova-theme` | Couleur produit (apps Forum, Blog, Website…) |
| **Univers** | `data-nova-univers` | Direction éditoriale premium (opt-in) |

Mode : `data-nova-mode="light|dark|system"`.

## Nouvelle palette couleur

1. Copier `src/themes/palettes/_template.css` (ou `indigo.css`) → `src/themes/palettes/{nom}.css` (sans préfixe `_`).
2. Remplir le contrat light **et** dark (voir `tests/javascript/theme-contract.test.js`).
3. Soft states : préférer `color-mix(in oklch, var(--nova-primary) 12%, transparent)` pour `--nova-primary-soft`.
4. Ajouter le nom dans `src/javascript/theme.js` (`THEMES`) + imports `src/themes/index.css` / palettes index.
5. `node scripts/check-theme.mjs src/themes/palettes/{nom}.css` · `npm test` · `npm run build`.

### Surfaces soft vs raw

Par défaut, `soft-harmonize.css` lave les surfaces palette. Pour conserver une identité papier / cream :

```html
<html data-nova-univers="family" data-nova-surface="raw" data-nova-mode="light">
```

Univers `family` force `--nova-surface-mode: raw` (exclu des lavages).

## Nouvel univers sectoriel

1. Créer `src/themes/univers/{slug}.css` avec sélecteur `[data-nova-univers="{slug}"]`.
2. Définir au minimum : background, surface(+elevated), text, text-muted, primary(+contrast/hover/soft), border(+strong), focus-ring, font-display, icon-stroke.
3. Ajouter la variante opposée via `[data-nova-univers="{slug}"][data-nova-mode="light|dark"]`.
4. Alias courts (optionnel) : même bloc CSS + entrée dans `UNIVERS_ALIASES` de `theme.js`.
5. Importer dans `src/themes/univers/index.css`.
6. Documenter dans `docs/v1.5/NAMING.md`.
7. Smoke : `examples/playground-v15/`.

## Activation

```html
<html data-nova-theme="indigo" data-nova-univers="swiss-minimal-light" data-nova-mode="light">
```

```js
Nova.theme.setUnivers('swiss-light'); // alias → swiss-minimal-light
Nova.theme.setMode('dark');
```

### Premium × palette (typo unique, couleurs Nova)

Univers `premium` = Georgia / rythmes / code chrome **sans** écraser les couleurs.

```html
<html data-nova-univers="premium" data-nova-theme="green" data-nova-mode="light">
```

```js
Nova.theme.setUnivers('premium');
Nova.theme.set('orange'); // white | blue | maroon-light | red | indigo | orange | green
Nova.theme.setMode('dark');
```

Playground : `examples/playground-v15/premium.html`.

### Family (parchment storybook)

```html
<html data-nova-univers="family" data-nova-mode="light" data-nova-surface="raw">
```

- Primary CTA = ink `#121212` · accent liens démo = `--nova-accent` (`#ff3e00`)
- Cards = inset hairline · pas de soft-harmonize
- Illustrations = contenu / `--nova-illu-*` (hors chrome)
- Playground : `examples/playground-v15/family.html`

### Atelier Black (studio gold / charbon)

```html
<html data-nova-univers="atelier-black" data-nova-mode="dark" data-nova-surface="raw">
```

- Primary gold `#d4af37` · bg `#0c0c0c` · light éditorial `#f7f6f2`
- Alias `atelier-noir` · **pas** de canvas pale
- Playground : `examples/playground-v15/atelier-black.html`

### Canvas pâle (contraste composants)

```html
<html data-nova-theme="indigo" data-nova-canvas="pale" data-nova-mode="light">
```

Éligible : palettes · Premium · Swiss · Tech · Atelier light. Exclus : Family · Atelier Black · Editorial · Dev.
