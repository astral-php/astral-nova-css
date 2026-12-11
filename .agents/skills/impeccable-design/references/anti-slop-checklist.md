# Catalogue Anti-AI-Slop & Règles Détectables (62 Règles Synthétisées)

Ce guide recense les motifs génériques ("tells") et défauts techniques à éliminer systématiquement lors de la génération ou revue d'interfaces.

## 0. Mode Astral Nova (si applicable)

Appliquer **en plus** du reste dès que le projet consomme `astral-nova-css` :

- **N0** — Tokens uniquement `--nova-*` (pas de couche parallèle `--bg-canvas` / `--text-primary`).
- **N1** — Classes `nova-*`, attributs `data-nova-*` ; pas de couleur de marque hors palette/univers.
- **N2** — Motion packagée = opt-in `[data-nova-motion="on"]` ; défaut = off.
- **N3** — Canvas pale interdit sur univers métier (commerce / industrial / coastal) sauf dérogation FREEZE.
- **N4** — Soft-harmonize : respecter les opt-outs d’univers (ex. `commerce-editorial`).
- **N5** — Gate finale : skill `ui-audit-polish` (+ `design-system-audit` si revue ingénierie).

Mode générique : ignorer N0–N5 ; tokens `--bg-*` / Tailwind OK.

## 1. Typographie & Hiérarchie
1. **Police par défaut non intentionnelle** : Éviter `Inter`, `Roboto`, `system-ui` seul sur des pages marketing ou vitrines éditoriales.
2. **Hiérarchie plate** : Un titre principal (`h1`) doit avoir un rapport d'échelle franc avec le corps de texte (minimum `2.25x` à `4x` sur desktop via `clamp()`).
3. **Lignes trop longues** : Limiter la largeur des paragraphes de lecture à `55ch–72ch` (`max-width: 65ch`).
4. **Sauts de niveaux de titres** : Ne jamais passer de `<h1>` à `<h4>` pour des raisons purement esthétiques.
5. **Tracking inversé** : Resserrer légèrement l'approche (`-0.02em` à `-0.04em`) sur les grands titres ; l'aérer (`+0.05em` à `+0.1em`) uniquement sur les petites étiquettes en majuscules (`uppercase`).
6. **Chiffres non tabulaires** : Utiliser `font-variant-numeric: tabular-nums` pour les tableaux de prix, compteurs, métriques et horodatages.

## 2. Couleurs & Contraste
7. **Syndrome SaaS Violet-Bleu** : Bannir les dégradés `#6366f1 -> #a855f7` par défaut.
8. **Gris sur fond coloré** : Ne jamais utiliser un gris neutre (`#6b7280`) sur un fond teinté ; utiliser une teinte dérivée de la couleur de fond avec un contraste WCAG AA minimum (`4.5:1` pour le texte normal, `3:1` pour les grands titres et composants UI).
9. **Saturation excessive des fonds** : Les surfaces de fond doivent rester désaturées ; réserver la saturation élevée aux accents et états d'alerte.
10. **Mode sombre bâclé** : Ne pas inverser simplement noir et blanc. Utiliser des gris profonds nuancés (`#0B0D10`, `#12151B`, `#1A1E26`) et réduire légèrement la saturation des couleurs d'accentuation.

## 3. Mise en Page & Composants
11. **Cartes imbriquées (Card-in-Card)** : Éviter de placer une carte bordée/ombrée à l'intérieur d'une autre carte bordée/ombrée. Utiliser plutôt des séparateurs subtils, de l'espace blanc ou un changement léger de tonalité de surface.
12. **Tuile d'icône carrée arrondie systématique** : Ne pas mettre un carré `40x40px` teinté avec une icône Lucide au-dessus de chaque bloc de fonctionnalité.
13. **Grilles symétriques monotones** : Alterner les rythmes (bento asymétrique, mise en page éditoriale 2 colonnes asymétriques, liste typographique pleine largeur).
14. **Rembourrage (padding) étriqué** : Assurer une respiration interne cohérente (minimum `16px–24px` dans les cartes, `64px–120px` entre les sections majeures).
15. **Boutons pillules partout** : Harmoniser les rayons de bordure (`border-radius`) avec le caractère du produit (ex. `2px–4px` technique/éditorial, `8px–12px` moderne, `9999px` uniquement pour les tags/pills ou produits très organiques).

## 4. Interaction, Accessibilité & Robustesse
16. **Absence d'états d'interaction** : Chaque élément cliquable doit définir `:hover`, `:focus-visible`, `:active` et `:disabled`.
17. **Suppression de l'outline focus** : Interdiction formelle d'écrire `outline: none` sans fournir un anneau de focus alternatif très visible.
18. **Animations lourdes** : Animer uniquement `transform`, `opacity` et `clip-path`. Jamais `width`, `height`, `top`, `left` ou `margin`.
19. **Cibles tactiles trop petites** : Minimum `44x44px` sur mobile pour tout bouton, lien de navigation ou champ de formulaire.
20. **Débordement de contenu dynamique** : Prévoir `min-width: 0` dans les conteneurs Flex/Grid et gérer les chaînes longues sans espaces (`overflow-wrap: anywhere`).
