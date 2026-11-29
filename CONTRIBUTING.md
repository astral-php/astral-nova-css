# Contribuer à Nova

1. Garder le framework CSS core agnostique et sans dépendance runtime.
2. Utiliser l’espace de noms de classes `nova-` et l’espace de noms de propriétés personnalisées `--nova-`.
3. Les composants doivent consommer des tokens sémantiques, jamais coder en dur la couleur de marque d’un thème.
4. Garder les palettes de thèmes séparées des définitions de modes clair/sombre.
5. Les nouveaux adaptateurs appartiennent à `src/integrations/` et doivent rester optionnels.
6. Inclure les considérations clavier, focus, reduced-motion et contraste pour les composants interactifs.
7. Ajouter des tests et mettre à jour la documentation pour les changements d’API publique.
8. Ne pas committer la sortie générée `dist/` sauf si la politique de release l’exige explicitement.

Utiliser le versionnement sémantique une fois l’API publique déclarée stable.
