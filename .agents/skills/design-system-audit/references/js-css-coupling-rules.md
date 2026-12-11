# Règles de découplage JS / CSS (`astral-nova-css`)

## Principe fondamental
Le **CSS** définit l'apparence, les thèmes, les transitions, les états visuels et les adaptations responsives.  
Le **JavaScript** gère l'état applicatif, les interactions, l'accessibilité dynamique (`aria-*`, focus, clavier) et les transitions d'état sémantiques — **sans embarquer de valeurs esthétiques brutes** (couleurs hex/rgb, pixels d'espacement, polices, ombres).

## Règles à auditer

### 1. Interdiction des styles esthétiques codés en dur dans le JS
- **À éviter** : `el.style.backgroundColor = '#...'`, `el.style.padding = '16px'`, `el.style.fontSize = '1.25rem'`, injection de `<style>` contenant des règles de présentation fixes.
- **À privilégier** : basculer des classes CSS sémantiques ou des attributs d'état (`data-state="..."`, `aria-expanded="..."`, classes d'état) pilotés par `astral-nova-css` ou vos feuilles de thème.

### 2. Exceptions légitimes pour `element.style`
L'écriture directe via `style` en JS n'est acceptable que pour des **valeurs dynamiques calculées à l'exécution** impossibles à exprimer proprement en CSS pur :
- coordonnées/dimensions dynamiques calculées (ex. positionnement d'un popover/tooltip via librairie dédiée, barre de progression proportionnelle, dimensionnement virtuel) ;
- transmission d'une variable CSS numérique/dynamique (`el.style.setProperty('--progress', `${value}%`)`) dont l'interprétation visuelle reste dans le CSS.

### 3. Pas de duplication des breakpoints ou noms de thèmes en dur
- **À éviter** : dupliquer des seuils de largeur (`if (window.innerWidth < 768)`) éparpillés dans plusieurs scripts sans source unique.
- **À privilégier** : s'appuyer sur `window.matchMedia(...)` aligné sur les breakpoints du design system, ou piloter l'affichage via CSS/attributs lorsque la logique est purement présentationnelle.

### 4. Séparation des sélecteurs JS et des classes de style
- **À éviter** : utiliser des classes purement esthétiques ou utilitaires de `astral-nova-css` comme hooks de sélection JS (`document.querySelectorAll('.btn-primary.mt-4')`), ce qui rend le refactoring CSS cassant.
- **À privilégier** : utiliser des hooks dédiés (`data-js-...`, `data-action`, `data-target` ou IDs/attributs sémantiques) distincts des classes de présentation.

### 5. États interactifs et accessibilité synchronisés
- Lorsqu'un composant change d'état (menu ouvert, onglet actif, modale, alerte, accordéon), mettre à jour l'état sémantique/ARIA (`aria-expanded`, `aria-selected`, `hidden`, `inert` ou `data-state`) et laisser le CSS piloter l'apparence et les animations, en respectant `prefers-reduced-motion`.

### 6. Nettoyage et cycle de vie
- Tout listener, observateur (`ResizeObserver`, `MutationObserver`, `IntersectionObserver`) ou attribut temporaire ajouté par le JS doit être proprement nettoyé lors de la destruction ou fermeture du composant.
