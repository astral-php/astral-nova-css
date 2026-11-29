# Thèmes Nova — 0.2

## Identifiants de thèmes

`white`, `blue`, `maroon-light`, `red`, `indigo`, `orange`, `green`.

## Dimensions indépendantes

```html
<html data-nova-theme="indigo" data-nova-mode="light">
```

- `data-nova-theme` sélectionne la palette de marque.
- `data-nova-mode` sélectionne le mode de couleur résolu (`light` ou `dark`).
- `data-nova-mode-preference="system"` enregistre une préférence système optionnelle choisie via l’API JavaScript.

Thème et mode sont indépendants. Ne pas créer d’identifiants de thèmes séparés pour les variantes sombres.

## Contrat de tokens sémantiques

Chaque palette doit définir les tokens suivants en modes clair et sombre :

- Marque : `--nova-primary`, `--nova-primary-hover`, `--nova-primary-contrast`, `--nova-primary-soft`, `--nova-focus-ring`.
- Surfaces : `--nova-background`, `--nova-surface`, `--nova-surface-hover`, `--nova-border`.
- Texte : `--nova-text`, `--nova-text-muted`.
- Statut : `--nova-success`, `--nova-success-soft`, `--nova-success-contrast`, `--nova-warning`, `--nova-warning-soft`, `--nova-warning-contrast`, `--nova-danger`, `--nova-danger-soft`, `--nova-danger-contrast`, `--nova-info`, `--nova-info-soft`, `--nova-info-contrast`.

Chaque sélecteur clair déclare explicitement `color-scheme: light` ; chaque sélecteur sombre déclare `color-scheme: dark`.

## API JavaScript

```js
Nova.theme.set('indigo');
Nova.theme.setMode('dark');   // mode explicite
Nova.theme.setMode('system'); // résolution depuis prefers-color-scheme
Nova.theme.get();
Nova.theme.getMode();
Nova.theme.getModePreference();
```

L’API ne persiste pas automatiquement les préférences. Les applications restent responsables du stockage, du consentement et de la synchronisation avec le compte utilisateur.

## Surcharges applicatives personnalisées

Les applications peuvent surcharger les variables sémantiques documentées dans un sélecteur scopé. Ne pas forker les styles de composants uniquement pour changer la couleur de marque d’une application.

## Accessibilité et contraste

Chaque paire thème/mode doit être mesurée pour le texte normal (4,5:1), le grand texte (3:1), les frontières UI significatives et les indicateurs de focus. Les couleurs de statut ne doivent pas être communiquées par la couleur seule. Les contrôles automatisés sont requis, mais une revue visuelle et avec technologies d’assistance reste nécessaire.

Les valeurs de palette sont des candidats design tant que la matrice de contraste complète n’est pas mesurée et validée.
