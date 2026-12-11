# Grille — Maquette visuelle client

Cette grille mesure la qualité de présentation et de direction artistique, pas le niveau
d'intégration serveur. Noter chaque axe de 0 à 10. Pour chaque note, citer au moins une preuve observable.

## Axes (70 points)

1. **Adéquation au brief et au public (0–10)**  
   Le concept répond-il au secteur, à l'audience, au positionnement et à l'action recherchée?
2. **Identité et direction artistique (0–10)**  
   La composition, les couleurs, la typographie, les images et le ton sont-ils intentionnels,
   distinctifs et cohérents plutôt qu'un assemblage générique?
3. **Hiérarchie et lisibilité (0–10)**  
   Le sujet et l'action principale sont-ils compréhensibles rapidement? Les tailles, contrastes,
   espacements et longueurs de ligne soutiennent-ils la lecture?
4. **Composition et rythme (0–10)**  
   La grille, les alignements, l'asymétrie, les respirations et les changements de rythme
   rendent-ils la page équilibrée et mémorable?
5. **Typographie et détails visuels (0–10)**  
   Les styles typographiques ont-ils une fonction claire? Les titres, prix, labels, icônes,
   états et espacements sont-ils soignés?
6. **Pertinence et crédibilité des médias/contenus (0–10)**  
   Les images correspondent-elles à ce qu'elles illustrent? Les textes, données, noms, prix,
   horaires et appels à l'action sont-ils crédibles ou explicitement indiqués comme exemples?
7. **Cohérence responsive observée (0–10)**  
   La direction reste-t-elle convaincante sur les vues effectivement inspectées, sans
   débordement, perte de hiérarchie ou cible essentielle masquée?

## Conversion

`score provisoire sur 100 = points obtenus / points évalués × 100`, arrondi à l'entier
le plus proche. Indiquer aussi la couverture (ex. `6/7 axes évalués`). Un axe « NV » est
exclu du dénominateur, jamais traité comme un axe validé.

Ne présente un score comme définitif que si les 7 axes sont évalués, avec au minimum une
vue desktop et une vue mobile observées. Sinon, affiche « score provisoire » et nomme
explicitement les axes/vues manquants.

- **90–100 — Présentation client aboutie** : direction forte et cohérente, détails et médias
  crédibles; seules des finitions mineures restent.
- **80–89 — Professionnelle avec réserves** : convaincante à montrer, quelques écarts de
  contenu, responsive ou finition doivent être annoncés.
- **70–79 — Concept prometteur** : intention visible, mais des défauts empêchent une
  présentation client sans explication ou retouche.
- **50–69 — Maquette de travail** : structure présente, mais identité, cohérence ou qualité
  de rendu insuffisante pour porter la proposition.
- **0–49 — À reprendre avant présentation** : problèmes fondamentaux d'adéquation,
  de lisibilité ou de composition.

## Ce qui ne doit pas diminuer le score visuel à lui seul

- Pas d'API, d'authentification, de base de données ou de persistance lorsqu'il s'agit
  uniquement de faire juger une direction visuelle.
- Interactions non implémentées si elles sont hors mandat et que la maquette ne prétend
  pas être manipulable.

## Écarts visuels qui comptent

- Un bouton ou un formulaire qui suggère une action réelle alors qu'il n'en existe aucune,
  si ce comportement induit le client en erreur.
- Données fictives non marquées, fausses coordonnées ou contenu de marque présenté comme
  authentique.
- Images génériques, répétées ou sans rapport avec le produit annoncé.
- Police ou image distante indisponible qui modifie visiblement le rendu; noter le risque
  et ne pas extrapoler à partir d'une capture où elle s'est chargée.
- Capture unique sans inspection responsive : noter les autres tailles « non vérifiées »,
  plutôt que leur attribuer une note positive ou négative.
