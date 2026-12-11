# Design — Commerce Editorial

> Mode : **Astral Nova**

## Intention
Catalogue atelier : pin profond, ivoire mat, serif Georgia — commerce calme, pas marketplace flashy.

## Anti-patterns exclus
- Violet SaaS / gradient mesh
- Inter / Roboto / Space Grotesk / system-ui seul
- Grille 3 cartes identiques sans ancre
- Badges flottants sur media hero
- Canvas pale + Motion opt-in

---

## Tokens — mode Astral Nova

| Rôle | Token Nova |
|------|------------|
| Fond | `--nova-background` |
| Surface | `--nova-surface`, `--nova-surface-hover` |
| Texte | `--nova-text`, `--nova-text-muted` |
| Bordure | `--nova-border` |
| Accent | `--nova-primary`, `--nova-primary-soft` |
| Display | `--nova-font-display` (Georgia stack) |
| Corps | `--nova-font-family` (Segoe / Helvetica Neue — pas Inter) |

Axes :

```html
data-nova-univers="commerce-editorial"
data-nova-theme="mineral"
data-nova-mode="light|dark"
data-nova-surface="raw"
```

Motion : **aucune** (`data-nova-motion` absent).

---

## Typographie
- Display : Georgia / Iowan Old Style
- Body : Segoe UI / Helvetica Neue
- Mesure : `--nova-measure` ≈ 58ch
- Tracking display : `--nova-display-tracking`

## Layout & rythme
- Hero : marque Maison Astral + 1 titre + 1 phrase + CTA collection (pas de stats)
- Collection : ancre large (2 cols) + 2 pièces secondaires (asymétrie)
- Fiche / panier : filets et `nova-description-list`, cards seulement pour actions

## Couleur & matière
- Accent pin `#254d3c` (mineral) parcimonieux
- Fonds ivoire / pin dark — pas blanc absolu
- Ombres très soft (`--nova-shadow-card`) ou filet seul

## Motion
Aucune scène ; hover CSS natif boutons uniquement + `prefers-reduced-motion` respecté par le package.

## Composants clés
- Playground `commerce-editorial.html`
- Univers `src/themes/univers/commerce-editorial.css`
- Palette `src/themes/palettes/mineral.css`

## Critères d’acceptation
- [x] Anti-slop checklist §0 Nova
- [x] Contraste AA light + dark (mineral)
- [x] Tokens `--nova-*` only + structure PRODUCT/DESIGN
