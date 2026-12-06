# Guide de Direction Artistique — Création de thème Nova (1.6)

Complète [`docs/v1.5/THEME-CREATE.md`](../v1.5/THEME-CREATE.md).  
Signatures livrées : [`src/themes/direction-signatures.css`](../../src/themes/direction-signatures.css).

## Axes (contrat naming)

| Axe | Attribut | Fichier type |
|-----|----------|--------------|
| **Palette** | `data-nova-theme` | `src/themes/palettes/*.css` + modulateur direction |
| **Univers** | `data-nova-univers` | `src/themes/univers/*.css` + signatures direction |
| **Canvas** | `data-nova-canvas` | `canvas-pale.css` + signatures canvas |

**Interdit :** utiliser `data-nova-theme` pour un univers, ou `data-nova-palette` (non contrat).

## Principe

Un thème Nova n’est pas un simple jeu de couleurs. Signature attendue :

1. **Matière / lumière** (contrat couleur palette ou univers fort)  
2. **Géométrie** (rayons hiérarchisés)  
3. **Voix typographique** (tracking, leading, measure)  
4. **Physique motion** (`--nova-ease-out`, `--nova-duration-*`, pont `--nova-motion-*`)

Les signatures 1.6 **n’écrasent pas** le contrat light/dark des 7 palettes : elles ajoutent typo / rythme / motion.

## Grille de contrôle

| Critère | Exigence | Anti-modèle |
|---------|----------|-------------|
| Palette & contraste | 4–6 teintes + WCAG AA min. | Crème `#F4F1EA` + terracotta `#D97757` par défaut |
| Typographie | 1–2 familles, échelle claire | Sur-titres MAJUSCULES espacées systématiques |
| Géométrie | Rayons / ombres hiérarchisés | Même radius + `rgba(0,0,0,.1)` partout |
| Layout | Alignement franc, respiration | Grille 3 cartes icône+titre+texte |
| Motion | Tokens calibrés + `prefers-reduced-motion` | Même slide sur chaque section |
| Micro-copie | FR clair, sans `→` décoratif systématique | « Découvrez nos fonctionnalités → » |

## Nouveau livrable

1. Brief (passe frontend-design / unslop).  
2. Palette **ou** univers selon `THEME-CREATE.md`.  
3. Ajouter le bloc direction dans `direction-signatures.css` (ou gabarit `_template-direction.css`).  
4. `npm run check:direction` · `npm test` · smoke playground-v16.  
5. Documenter dans NAMING / CHANGELOG.

## Gabarit

Voir `src/themes/univers/_template-direction.css` (`[data-nova-univers="…"]`).
