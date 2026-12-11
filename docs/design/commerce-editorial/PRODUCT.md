# Product — Commerce Editorial

> Mode : **Astral Nova**

## Problème
Présenter une collection boutique avec le calme d’un catalogue imprimé — lisible, crédible, sans look « template e-commerce IA ».

## Public
Marchands / designers qui évaluent Nova pour une vitrine produit éditoriale (demo playground + référence apps Shop).

## Promesse
Une page qui sent l’atelier et le papier : serif posée, pin/ivoire (mineral), fiches et panier clairs — zéro Motion gadget.

## Périmètre
- In : hero éditorial, collection, fiche produit, panier résumé, light/dark
- Out : checkout réel, Motion packagée, canvas pale, filtres catalogue avancés

## Contraintes
- Stack : **astral-nova-css** 1.7
- A11y : WCAG AA (cible)
- Motion : off (pas de `data-nova-motion`)
- Perf : CSS package + playground chrome uniquement

## Succès mesurable
- Lecture hero en &lt; 3 s : marque + promesse + 1 CTA
- Tokens 100 % `--nova-*` ; gate `ui-audit-polish` sans bloquant
- Anti-slop §0 Nova OK (pas de 3 cartes clones, pas Inter/violet SaaS)

## — Astral Nova —
- Package : `astral-nova-css` @ 1.7.0-dev
- Palette : `mineral`
- Univers : `commerce-editorial`
- Surface : `raw`
- Canvas pale : **non**
- Playground : `examples/playground-v16/commerce-editorial.html`
