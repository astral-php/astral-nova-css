# Checklist Qualité Design, UX & Accessibilité (`astral-nova-css`)

## 1. Identité, Thèmes & Cohérence Nova Design
- [ ] Les couleurs de marque, surfaces, textes et bordures proviennent des variables/tokens du thème actif (ex. variantes Nova Design) plutôt que de valeurs littérales dispersées.
- [ ] Le contraste texte / arrière-plan respecte au minimum **4.5:1** pour le texte courant et **3:1** pour les grands textes, icônes informatives, bordures et indicateurs d'état.
- [ ] Les composants personnalisés reprennent les codes visuels de `astral-nova-css` (rayons, bordures, élévations, densités, états actifs).

## 2. Typographie & Hiérarchie de l'information
- [ ] Hiérarchie claire entre titres (`h1`–`h6`), sous-titres, corps de texte, métadonnées et libellés (taille, graisse, interlignage).
- [ ] Tailles de police lisibles et fluides/adaptatives, sans texte critique sous `12px`–`14px` hors mentions légales/badges encadrés.
- [ ] `line-height` confortable (~`1.4`–`1.6` pour le texte courant, plus resserré sur les grands titres) et longueur de ligne maîtrisée (~`55`–`80` caractères dans les zones de lecture).
- [ ] `font-variant-numeric: tabular-nums` utilisé sur les chiffres alignés (tableaux, compteurs, métriques, prix).

## 3. Espacement, Grille & Rythme vertical
- [ ] Espacements (`margin`, `padding`, `gap`) réguliers et cohérents, alignés sur l'échelle d'espacement du design system.
- [ ] Respiration suffisante autour des blocs, cartes, formulaires et sections pour éviter l'effet « mur de texte » ou l'entassement.
- [ ] Alignement rigoureux des colonnes, libellés de champs, icônes et actions.

## 4. États Interactifs & Retour Utilisateur
- [ ] Tous les éléments interactifs (liens, boutons, champs, onglets, cartes cliquables) disposent d'états `:hover`, `:focus-visible`, `:active` et `:disabled` distincts et nets.
- [ ] L'indicateur de focus clavier (`:focus-visible`) est clairement visible et jamais supprimé sans remplacement explicite.
- [ ] Les états de chargement, vide (`empty state`), succès et erreur sont prévus, compréhensibles et cohérents.

## 5. Responsive Design & Ergonomie Tactile
- [ ] Aucun débordement horizontal involontaire (`overflow-x`) sur mobile, tablette et desktop.
- [ ] Les zones tactiles principales offrent une cible confortable (repère ~`40px–44px` minimum ou espacement suffisant entre cibles proches).
- [ ] Les tableaux, barres d'actions, navigations et modales s'adaptent proprement aux petits écrans (scroll horizontal maîtrisé, empilement ou menu adapté).

## 6. Mouvement, Transitions & Performance Perçue
- [ ] Les transitions sont brèves, fluides et intentionnelles (pas d'animations parasites ou trop lentes).
- [ ] Les animations privilégient `transform` et `opacity` plutôt que des propriétés déclenchant des recalculs de layout coûteux.
- [ ] La règle `@media (prefers-reduced-motion: reduce)` réduit ou neutralise les animations et défilements non essentiels.
- [ ] Les icônes (`astral-nova-icons` ou SVG) ont des dimensions maîtrisées, un alignement vertical propre et `aria-hidden="true"` lorsqu'elles sont purement décoratives.
