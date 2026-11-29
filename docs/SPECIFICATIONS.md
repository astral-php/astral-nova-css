# Spécifications techniques

## Périmètre du cycle de développement initial
- Tokens de design natifs CSS et reset retenu.
- Sept palettes nommées : white, blue, maroon-light, red, indigo, orange, green.
- Modes clair et sombre indépendants.
- Composants fondationnels : boutons, cartes, contrôles de formulaire, badges, alertes, containers, layout stack/cluster.
- API JavaScript de thème optionnelle et fondation de modale accessible.
- Playground statique pour la revue visuelle.
- Métadonnées de packages Composer et NPM.
- Répertoire d’adaptateurs extensible et contrat d’adaptateur documenté.

## Hors périmètre
- Nova n’est pas un framework CSS généraliste concurrent de Tailwind ou Bootstrap.
- Pas de runtime JavaScript obligatoire.
- Pas de dépendance envers React, Vue, jQuery ou Astral Core.
- Pas de composants métier spécifiques à une application dans le package core.
- Pas de générateur de balisage forcé ni de moteur de templates.

## Politique navigateurs
Définir et publier une matrice de support navigateurs testée avant la 1.0. Préférer des fonctionnalités CSS largement supportées pour les composants core ; isoler les enrichissements progressifs derrière des feature queries.

## Socle d’accessibilité
Cible WCAG 2.2 AA. Le fonctionnement clavier, le focus visible, le balisage sémantique, les noms accessibles, le reduced motion et le contraste des couleurs sont des exigences de release. Les contrôles axe automatisés complètent les tests manuels ; ils ne les remplacent pas.

## Couches CSS
Utiliser des cascade layers documentées (`nova.reset`, `nova.tokens`, `nova.themes`, `nova.components`, `nova.utilities`). Éviter les sélecteurs globaux hors couche qui surchargeraient de façon inattendue les styles des consommateurs.

## Stabilité de l’API publique
Avant la 1.0, les API peuvent évoluer. À partir de la 1.0, les changements de noms de classes, de tokens, d’identifiants de thèmes et de méthodes JavaScript exigent des entrées de changelog et le respect de la politique SemVer.
