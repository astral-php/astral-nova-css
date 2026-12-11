---
name: design-system-audit
description: >
  Audite la cohérence du Design System, l'utilisation de `astral-nova-css` (Nova Design),
  le découplage JS/CSS, l'accessibilité, la performance et la qualité visuelle ("premium")
  d'une application ou d'un composant web. À utiliser dès que l'utilisateur demande un audit
  UI/UX, une revue de feuilles de style, une vérification de conformité Nova Design,
  un contrôle de couplage JS/CSS ou un diagnostic qualité d'interface.
---

# Audit de Design System — Astral / Nova Design (`astral-nova-css`)

## Objectif
Évaluer de manière méthodique et actionnable la conformité d'une interface, d'un template ou d'un ensemble de composants vis-à-vis de **Nova Design** (`astral-nova-css`), de l'écosystème Astral (`astral-nova-design`, `astral-nova-icons`) et des bonnes pratiques d'ingénierie front-end modernes.

## Sources de référence à charger
- Pour les règles de séparation des responsabilités entre JavaScript et CSS : lire `references/js-css-coupling-rules.md`.
- Pour la grille d'évaluation visuelle, typographique, chromatique, d'espacement et d'UX : lire `references/premium-design-checklist.md`.
- Pour le craft anti-slop et la distinction **générique vs Nova** : skill voisin `impeccable-design/` (`SKILL.md`, `references/anti-slop-checklist.md` §0, rubriques). Pipeline thème : unslop → theme-create → impeccable → `ui-audit-polish` → (ce skill si audit ingénierie).

## Périmètre d'audit
1. **Tokens, thèmes et variantes Nova Design** : variables CSS (`--nova-*` ou équivalents), thèmes/variantes (ex. *orange*, *maroon-light*, clair/sombre), cohérence des surfaces, bordures, ombres et rayons.
2. **Utilisation du moteur `astral-nova-css`** : classes utilitaires et composants natifs vs CSS ad hoc / inline styles / règles dupliquées, surcharge de spécificité (`!important`, sélecteurs sur-qualifiés), ordre des couches/feuilles.
3. **Architecture & couplage JS / CSS** : détection des styles injectés en JS, manipulation directe de `element.style`, classes d'état vs règles de présentation, synchronisation des breakpoints et thèmes.
4. **Qualité visuelle, accessibilité et ergonomie** : hiérarchie typographique, contrastes (WCAG AA/AAA), états interactifs (`:hover`, `:focus-visible`, `:active`, `[disabled]`, `[aria-*]`), responsive et respect de `prefers-reduced-motion`.
5. **Performance front-end** : poids CSS mort/redondant, layout thrashing / reflows évitables, transitions coûteuses (`width`, `height`, `top`, `left` vs `transform`, `opacity`), chargement des polices et icônes (`astral-nova-icons`).

## Méthodologie d'exécution
1. **Cartographier le périmètre** : identifier les fichiers CSS/SCSS, templates (PHP/HTML/composants), scripts JS et éventuelles surcharges locales.
2. **Vérifier l'alignement Nova Design** : repérer les écarts par rapport aux tokens et classes de `astral-nova-css`, ainsi que les styles locaux qui devraient être mutualisés ou configurés via variables/thèmes.
3. **Croiser les deux checklists** :
   - Appliquer les règles de `references/js-css-coupling-rules.md`.
   - Évaluer chaque point de `references/premium-design-checklist.md`.
4. **Classer les constats par sévérité** :
   - **Critique** : casse l'accessibilité, bloque l'affichage/thématisation, crée un couplage JS/CSS fragile ou une régression majeure.
   - **Majeur** : incohérence visible avec Nova Design, duplication importante, surcharge CSS risquée, problème responsive ou état interactif manquant.
   - **Mineur** : micro-ajustement d'espacement/typographie, nettoyage cosmétique, optimisation légère.
5. **Produire un plan d'action concret** : pour chaque problème, fournir la localisation, le diagnostic, l'impact et un exemple de correction conforme à `astral-nova-css`.

## Format de rapport attendu
- **Synthèse exécutive** : note globale (ex. `/100`), points forts et 3 priorités immédiates.
- **Conformité Nova Design & Tokens** : usage des variables/classes, gestion des variantes/thèmes, écarts détectés.
- **Couplage JS / CSS** : violations et recommandations tirées de `js-css-coupling-rules.md`.
- **Revue Qualité & Accessibilité** : résultats issus de `premium-design-checklist.md`.
- **Plan de remédiation priorisé** : actions ordonnées (Quick wins / Chantiers structurants) avec extraits de code.
