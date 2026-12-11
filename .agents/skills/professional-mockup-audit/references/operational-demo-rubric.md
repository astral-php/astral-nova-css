# Grille — Démo opérationnelle et vérification de production

La démo opérationnelle doit être testée comme une expérience manipulable. Une maquette
visuellement convaincante n'est pas, à elle seule, une démo fonctionnelle.

Noter chaque axe de 0 à 10. Ne noter que des parcours réellement essayés. Un axe inaccessible
est « non vérifié » (NV); ne pas lui attribuer automatiquement les points.

## Axes (70 points)

1. **Parcours principal (0–10)**  
   L'utilisateur peut-il accomplir le scénario annoncé du début à la fin? Les étapes, retours
   et confirmations sont-ils cohérents?
2. **Comportement des contrôles (0–10)**  
   Boutons, liens, menus, onglets, filtres et formulaires font-ils ce que leurs libellés
   promettent? Les actions non disponibles sont-elles désactivées ou signalées?
3. **Validation et retours d'état (0–10)**  
   Champs requis, erreurs, succès, chargement, absence de résultat et répétition d'action sont-ils
   gérés et compréhensibles?
4. **Fiabilité et robustesse observées (0–10)**  
   Le parcours résiste-t-il à des données invalides, une soumission répétée, un retour arrière,
   un contenu long et un échec réseau simulé lorsque pertinent?
5. **Accessibilité de l'interaction (0–10)**  
   L'ordre clavier, le focus visible, les libellés, les annonces `aria-live`, les états ARIA
   et la fermeture clavier fonctionnent-ils au test?
6. **Responsive et usage tactile (0–10)**  
   Les parcours testés restent-ils utilisables aux tailles mobiles et desktop? Les contrôles
   sont-ils accessibles et les contenus ne débordent-ils pas?
7. **Transparence de la simulation (0–10)**  
   Toute action simulée (disponibilité, réservation, paiement, envoi) est-elle clairement
   présentée comme une démonstration et non comme une opération réelle?

## Conversion et paliers

`score provisoire sur 100 = points obtenus / points évalués × 100`, arrondi à l'entier
le plus proche. Indiquer aussi la couverture (ex. `6/7 axes évalués`). Un axe « NV » est
exclu du dénominateur, jamais traité comme un axe validé.

Ne présente un score comme définitif que si les 7 axes sont évalués et que le parcours
principal a été essayé au clavier et au pointeur sur desktop et mobile. Sinon, affiche
« score provisoire » et nomme explicitement les tests manquants.

- **90–100 — Démo solide** : parcours présentés testés, états cohérents, simulations explicites.
- **80–89 — Démo présentable avec réserves** : scénario principal tient; problèmes secondaires
  ou cas limites restent.
- **70–79 — Prototype interactif** : plusieurs actions fonctionnent, mais le parcours comporte
  des limites visibles.
- **50–69 — Démo partielle** : seuls certains contrôles/scénarios sont opérationnels.
- **0–49 — Non démontrable** : parcours principal cassé, trompeur ou impossible à tester.

Un score élevé ici ne signifie jamais « prêt pour production ».

## Contrôle de vérité fonctionnelle

Pour chaque action importante, classifier explicitement :

- **Réel** : appelle le système attendu et son résultat est vérifié.
- **Simulé** : résultat local ou fixe; préciser cette limite à l'utilisateur.
- **Visuel seulement** : aucune action n'est déclenchée.
- **Non vérifié** : le contexte disponible ne permet pas de trancher.

Vérifier notamment qu'un faux « succès » ne laisse pas croire qu'une transaction, un envoi,
une réservation ou une mise à jour persistante a été accomplie.

## Production readiness (score séparé, jamais inclus automatiquement)

Si une mise en production est demandée, compléter une checklist séparée :

- Données authentiques, validation côté serveur et gestion des erreurs.
- API, persistance, permissions et sécurité appropriées au domaine.
- Confidentialité, consentement, conservation des données et conformité applicables.
- Gestion de disponibilité/concurrence et confirmation fiable pour les réservations ou paiements.
- États de chargement, vide, erreur, succès, indisponibilité et reprise.
- Mesure des performances, erreurs navigateur, dépendances, images/polices et fonctionnement
  sans ressources tierces critiques.
- Tests multi-navigateurs, responsive et accessibilité adaptés au risque.

Ne conclure « prêt pour production » que si les critères réellement requis ont été vérifiés.
Sinon donner un verdict conditionnel et les blocages.
