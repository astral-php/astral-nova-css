# Architecture

## Objectif
Nova est le moteur CSS partagé de l’écosystème Astral. Il standardise les primitives visuelles et les composants UI réutilisables, tout en laissant la structure applicative et la logique métier aux projets consommateurs.

## Couches
1. **Core** — reset, tokens, typographie, valeurs d’accessibilité par défaut.
2. **Thèmes** — sélection de palette et modes clair/sombre indépendants.
3. **Composants** — motifs UI sémantiques et réutilisables.
4. **Utilitaires** — petits aides de mise en page et d’espacement ; ce n’est pas un clone de framework utilitaire.
5. **JavaScript** — enrichissement progressif optionnel pour les composants interactifs.
6. **Intégrations** — ponts optionnels vers Tailwind, Bootstrap et d’autres écosystèmes.

## Sens des dépendances
- `astral-nova-css` n’a aucune dépendance envers Astral Core ni `astral-template`.
- `astral-template` peut dépendre des assets Nova pour sa présentation Astral par défaut, mais reste installable et utilisable sans Astral Core.
- Les applications peuvent consommer Nova directement ou via `astral-template`.
- Les adaptateurs dépendent des tokens Nova ; le core Nova ne dépend jamais d’un adaptateur.

## Contrat de nommage
- Classes CSS : `nova-*`
- Propriétés CSS personnalisées : `--nova-*`
- Attributs HTML data : `data-nova-*`
- Espace de noms JavaScript global/module : `Nova`

## Contrat de thème
L’élément racine déclare `data-nova-theme="indigo"` et `data-nova-mode="light"`. Les thèmes exposent des variables sémantiques telles que `--nova-primary`, `--nova-surface`, `--nova-text` et `--nova-border`. Les composants ne consomment que des variables sémantiques.

## Stratégie de build
Le CSS source est modulaire. Le build de release compile/minifie avec Lightning CSS vers des bundles distribuables. Le CSS runtime n’a aucune dépendance JavaScript.
