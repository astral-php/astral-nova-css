# Intégrations et adaptateurs

## Philosophie des adaptateurs
Les adaptateurs sont des couches de compatibilité optionnelles. Ils exposent les tokens Nova ou font correspondre les conventions d’un écosystème à Nova. Ils ne doivent pas dupliquer toute la bibliothèque de composants ni introduire une dépendance runtime dans le core Nova.

## Adaptateurs disponibles (1.1)

### Tailwind CSS v4
Pont de tokens CSS-first : `src/integrations/tailwind-v4/theme.css` (`@theme`). Les utilitaires Tailwind restent des aides de layout optionnelles ; les classes de composants Nova restent l’API de composants canonique.

### Tailwind CSS v3
Pont preset : `src/integrations/tailwind-v3/preset.cjs`. Ne pas présumer que v3 et v4 partagent le même modèle de configuration.

### Bootstrap — release ultérieure
Bootstrap fait explicitement partie de la feuille de route des adaptateurs, pas du core initial. Cibler d’abord la ligne stable Bootstrap 5.3 et tester les interactions d’espaces de noms CSS / cascade. N’évaluer Bootstrap 6 qu’après sa release stable et une fois les exigences de support navigateurs comprises. Ne pas charger Bootstrap et le CSS des composants Nova de façon indiscriminée : documenter quel système possède chaque composant pour éviter collisions et styles dupliqués.

### Candidats futurs
Bulma, Foundation et d’autres systèmes largement utilisés pourront être évalués selon la demande communautaire, le coût de maintenance et la qualité de leurs API de theming.

## Critères d’acceptation des adaptateurs
- Package séparé ou point d’entrée clairement isolé.
- Versions upstream supportées explicites.
- Aucune dépendance du core Nova vers le framework upstream.
- Stratégie de conflit / cascade documentée.
- Tests smoke d’intégration automatisés.
- Politique de dépréciation claire lorsque les versions upstream atteignent la fin de support.

## Politique de feuille de route des adaptateurs

Les adaptateurs sont des couches de compatibilité optionnelles. Ils ne doivent pas être importés par le bundle core Nova et ne doivent pas remplacer silencieusement les styles du framework déjà présents dans l’application.

Ordre prévu :
1. Pont de tokens Tailwind CSS v4.
2. Pont preset / configuration Tailwind CSS v3.
3. Adaptateur Bootstrap dans une release ultérieure, ciblant d’abord Bootstrap 5.x stable.
4. Évaluer d’autres systèmes (par exemple Bulma ou Foundation) uniquement lorsqu’il existe un besoin d’intégration concret.

Un adaptateur Bootstrap fera correspondre les tokens sémantiques Nova aux variables compatibles Bootstrap et documentera la coexistence. Il ne bundlera pas Bootstrap et ne transformera pas Nova en package de thème Bootstrap.
