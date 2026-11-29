# Nova CSS v1.5 — Contrat de nommage (Étape A)

> **Décision (2026-11-25) :** une seule famille de tokens — préfixe **`--nova-`**.  
> Pas de `--bg` / `--accent` / `--surface` courts dans le kit ni dans le package.

## 1. Attributs HTML

| Attribut | Rôle | Exemples |
|----------|------|----------|
| `data-nova-theme` | Palette **couleur** (héritage 1.x) | `indigo`, `green`, `blue`, `orange`… |
| `data-nova-univers` | Thème **sectoriel / premium** (v1.5) | `editorial-dark`, `swiss`…, **`dev`**, **`premium`** (typo seule) |
| `data-nova-mode` | Mode clair/sombre/système | `light`, `dark`, `system` |

**Alias courts → canoniques (univers)**

| Alias projet | Valeur `data-nova-univers` | Fichier |
|--------------|----------------------------|---------|
| `editorial-dark` | `editorial-dark` | `themes/univers/editorial-dark.css` |
| `swiss-light` | `swiss-minimal-light` | `themes/univers/swiss-minimal-light.css` |
| `tech` | `saas-tech-modern` | `themes/univers/saas-tech-modern.css` |
| `saas-atelier-light` | `warm-atelier-light` | `themes/univers/warm-atelier-light.css` |
| `dev` / `astral-dev` | `dev` | `themes/univers/dev.css` — docs / site (couleurs figées) |
| `premium` | `premium` | `themes/univers/premium.css` — **typo / rythme seuls** ; couleurs = `data-nova-theme` |
| `family` / `storybook-parchment` | `family` | `themes/univers/family.css` — parchment storybook (cream + ink CTA) · **surface raw** |
| `atelier-black` / `atelier-noir` | `atelier-black` | `themes/univers/atelier-black.css` — studio gold / charbon · dark-first · **surface raw** |

Attributs complémentaires :

| Attribut | Rôle |
|----------|------|
| `data-nova-surface="raw\|soft"` | Opt-out soft-harmonize (`raw` = conserver surfaces univers/palette) |
| `data-nova-density="compact\|comfortable"` | Densité contrôles / sections |
| `data-nova-canvas="pale\|brand"` | Fond pâle (blanc) vs teinté — **seulement thèmes éligibles** |

### Deux modes d’usage

| Intention | Attributs |
|-----------|-----------|
| Univers sectoriel (Swiss, Dev, Tech, Family…) | `data-nova-univers="…"` — couleurs **incluses** |
| Design premium × couleur produit | `data-nova-univers="premium"` + `data-nova-theme="indigo\|orange\|…"` |

```html
<html data-nova-univers="premium" data-nova-theme="orange" data-nova-mode="light">
```

`Nova.theme.setUnivers()` accepte alias **ou** canonique (écrit toujours le canonique sur `<html>`).  
Chaque univers sectoriel expose **clair et sombre** via `data-nova-mode` ; **premium** s’appuie sur le dark/light de la **palette**.

Interdit : `data-theme`, `data-mode` (remplacés).  
Guide : [`THEME-CREATE.md`](./THEME-CREATE.md) · playground : `examples/playground-v15/premium.html`.

## 2. Tokens couleur / surface

| Ancien (kit proto) | Canonique Nova | Notes |
|--------------------|----------------|-------|
| `--bg` | `--nova-background` | **pas** `--nova-bg` |
| `--surface` | `--nova-surface` | |
| `--surface-elevated` | `--nova-surface-elevated` | alias runtime : `--nova-surface-hover` |
| `--text-primary` | `--nova-text` | |
| `--text-secondary` | `--nova-text-muted` | |
| `--accent` | `--nova-primary` | |
| `--accent-contrast` | `--nova-primary-contrast` | |
| `--accent-soft` | `--nova-primary-soft` | souvent `color-mix` |
| `--border` | `--nova-border` | |
| `--border-hairline` | `--nova-border` | |
| `--border-strong` | `--nova-border-strong` | nouveau v1.5 |
| `--bg-canvas` | `--nova-background` | |
| `--bg-surface` | `--nova-surface` | |
| `--bg-elevated` | `--nova-surface-elevated` | |
| `--bg-code` | `--nova-code-bg` | |
| `--ink-primary` | `--nova-text` | |
| `--ink-secondary` | `--nova-text-secondary` | |
| `--ink-muted` / `--muted` | `--nova-text-muted` | |
| `--text` | `--nova-text` | |
| `--accent-hover` | `--nova-primary-hover` | |
| `--danger` / `--success` | `--nova-danger` / `--nova-success` | |
| — | `--nova-card-bg` | Cards = blanc (#fff) en light |
| — | `--nova-table-bg` / `--nova-table-stripe` | Zèbre blanc / teinte soft (~6 %) |
| — | `--nova-opacity-100` … `--nova-opacity-25` | Échelle primary (aussi 12 / 06) |
| — | `--nova-accent` / `--nova-link` | Accent secondaire (défaut = primary ; Family = ember) |
| — | `--nova-illu-*` | Accents illustration (univers Family, hors chrome) |

### Opacité thème (anti-flashy)

| Token / classe | Rôle |
|----------------|------|
| `--nova-opacity-100` · `.nova-opacity-100` | Primary plein |
| `--nova-opacity-75` · `.nova-opacity-75` | 75 % |
| `--nova-opacity-50` · `.nova-opacity-50` | 50 % |
| `--nova-opacity-25` · `.nova-opacity-25` | 25 % (badges, lavages) |
| `--nova-opacity-12` / `--nova-opacity-06` | Surfaces / zèbres (pas de classes utilitaires obligatoires) |

Surfaces palette/univers : harmonisées via `themes/palettes/soft-harmonize.css` (lavages 4–8 %, pas de pastels saturés).

### Canvas pâle (`data-nova-canvas="pale"`)

Fond `#fafafa` / surfaces blanches pour maximiser le contraste des composants. **Éligible :** palettes produit · Premium+palette · Swiss · Tech · Atelier light. **Exclus :** Family · Atelier Black · Editorial · Dev. Light only. API : `Nova.theme.setCanvas('pale'|'brand')` · `supportsCanvasPale()`.

## 3. Typo / espace / rayon / motion / icônes

| Ancien | Canonique |
|--------|-----------|
| `--font-display` | `--nova-font-display` |
| `--font-sans` | `--nova-font-family` |
| `--text-xs` … `--text-display` | `--nova-text-xs` … `--nova-text-display` |
| `--space-xs` … `--space-section` | `--nova-space-xs` … `--nova-space-section` |
| `--gutter` | `--nova-gutter` |
| `--container-max` | `--nova-container-width` |
| `--radius-sm/md/lg` | `--nova-radius-sm/md/lg` |
| `--radius-pill` | `--nova-radius-full` |
| `--shadow-card` | `--nova-shadow-card` |
| `--ease-out-expo` | `--nova-ease-out-expo` |
| `--duration-fast/smooth` | `--nova-duration-fast` / `--nova-duration-smooth` |
| `--icon-size/stroke/color` | `--nova-icon-size` / `--nova-icon-stroke` / `--nova-icon-color` |

## 4. Compatibilité apps 1.x

Les apps (Forum, Blog, Website, Starter) qui consomment déjà `--nova-primary`, `--nova-background`, etc. **continuent sans changement**.  
Les tokens v1.5 **ajoutent** (échelle fluide, univers, icon stroke) sans renommer l’existant.

## 5. Règle d’or

Toute nouvelle variable CSS du design system doit commencer par `--nova-`.  
Tout nouvel attribut HTML de thème/mode doit commencer par `data-nova-`.
