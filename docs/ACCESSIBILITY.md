# Accessibilité Nova

Nova fournit des valeurs par défaut et des aides orientées accessibilité. Ce sont des aides à l’implémentation, pas une garantie de conformité WCAG. Chaque application reste responsable du HTML sémantique, des libellés significatifs, des noms/rôles/états corrects, de l’ordre du contenu, du contraste et des tests de bout en bout.

## Aides disponibles

- `.nova-skip-link` : placer en premier dans le `body` et le pointer vers le contenu principal de la page (par exemple `href="#main-content"`).
- `.nova-sr-only` : masquer visuellement un texte tout en le laissant disponible pour les technologies d’assistance.
- `:focus-visible` : l’indicateur de focus partagé utilise `--nova-focus-ring`, `--nova-focus-width` et `--nova-focus-offset`.
- Les media queries `forced-colors` et `prefers-reduced-motion` sont respectées par la couche d’accessibilité du core.
- Les tiroirs ouverts via `createInteractions()` piègent le focus Tab, se ferment sur Escape et restaurent le focus sur l’élément déclencheur.
- Les onglets gèrent le déplacement au clavier (flèches) lorsqu’ils sont implémentés avec `role="tablist"`, `data-nova-tab`, `aria-controls` et les éléments `role="tabpanel"` associés.

## Balisage requis côté application

- Définir un titre de page unique et un unique landmark principal clair (`<main id="main-content">`).
- Associer chaque contrôle de formulaire à un `<label>` visible ; utiliser `aria-describedby` pour l’aide et les messages d’erreur.
- Poser `aria-invalid="true"` uniquement lorsqu’un contrôle a une erreur, et exposer le texte d’erreur dans l’arbre d’accessibilité.
- Donner un nom accessible aux boutons icône seule.
- Utiliser des légendes de tableau et des cellules d’en-tête correctes (`<th scope="col">` / `<th scope="row">`).
- Ne pas communiquer un statut par la couleur seule.

## Validation avant de revendiquer WCAG 2.2 AA

Exécuter des contrôles automatisés (par exemple axe-core) et des tests manuels au clavier. Vérifier les sept thèmes dans les deux modes pour le texte, l’UI non textuelle, les indicateurs de focus et les états des composants. Tester aux zooms 200 % et 400 %, sur viewports étroits, sous Windows High Contrast / `forced-colors`, et avec au moins un lecteur d’écran bureau et un mobile. Contrôler l’ordre de focus des modales et tiroirs, les annonces, la récupération d’erreurs et la taille des cibles tactiles. Documenter les exceptions et retester chaque paire thème/mode.

La release de développement 0.6 n’a pas subi cet audit complet et ne doit pas être présentée comme conforme WCAG 2.2 AA.
