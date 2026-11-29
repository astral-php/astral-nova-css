# Contrat avec astral-template

`astral-template` possède les structures de pages, les layouts, les partials PHP et la composition des vues. Nova possède les primitives visuelles, les thèmes et les composants CSS/JS réutilisables.

`astral-template` peut fournir une intégration Nova par défaut, mais ne doit pas exiger Astral Core. Il doit supporter : (1) assets Nova activés, (2) un autre système CSS fourni par l’application consommatrice, et (3) des chemins d’assets personnalisés. Une application PHP hors Astral doit pouvoir utiliser `astral-template` sans adopter Astral Core.

Éviter de dupliquer le CSS boutons/cartes/formulaires de Nova dans les packages template. La composition de layout spécifique au template appartient à `astral-template` ; les règles des composants visuels appartiennent à Nova.

## Ajouts Starter Nova (travail d’intégration 0.7)

Les layouts Starter Nova consomment également `.nova-auth-layout`, `.nova-page-footer`,
`.nova-user-menu`, `.nova-sidebar-footer` et `.nova-topbar-title`.
Ces sélecteurs sont définis dans les styles source de layout/composants et inclus dans
`dist/nova.css` et `dist/nova.min.css`. Reconstruire les bundles de distribution avec
`npm run build` après installation des dépendances de développement déclarées.
