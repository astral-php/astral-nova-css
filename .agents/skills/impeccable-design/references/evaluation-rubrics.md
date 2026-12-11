# Grilles d'Évaluation : `critique` & `audit`

## 1. Grille `critique` (Revue UX & Direction Artistique)

Évalue chaque axe sur **10** avec justification factuelle :

| Axe | Critères d'évaluation |
| :--- | :--- |
| **1. Hiérarchie & Lisibilité** | Le regard sait-il où se poser en moins de 3 secondes ? L'action principale est-elle évidente ? |
| **2. Identité & Anti-Slop** | L'interface a-t-elle une personnalité propre ou ressemble-t-elle à un template générique ? |
| **3. Densité & Respiration** | L'espace négatif met-il en valeur le contenu ? Y a-t-il du bruit visuel inutile ? |
| **4. Clarté Éditoriale (Copy)** | Les titres et boutons expriment-ils une valeur concrète plutôt que du jargon vague ? |
| **5. Fluidité du Parcours** | Les étapes s'enchaînent-elles sans friction cognitive ni surprise ? |

**Format de restitution obligatoire pour `critique` :**
- Score global (`/50`) et synthèse en 2 phrases.
- Ce qui fonctionne déjà (à préserver).
- Top 3 à 5 actions prioritaires classées par **Impact Fort / Effort Faible** en premier.

---

## 2. Grille `audit` (Qualité Technique & Production)

Classe chaque anomalie détectée selon sa sévérité :

- **P0 — Bloquant (Critique)** : Empêche l'utilisation (contraste illisible `< 3:1`, bouton inaccessible au clavier, formulaire cassé sur mobile, piège à focus, débordement horizontal masquant une action).
- **P1 — Majeur (Haute priorité)** : Dégrade fortement l'expérience (contraste texte `< 4.5:1`, absence d'état d'erreur ou de chargement, images sans dimensions causant du CLS, cibles tactiles `< 44px`).
- **P2 — Modéré (Amélioration recommandée)** : Dette UX/UI (hiérarchie de titres non sémantique, troncature manquante sur noms longs, transitions saccadées, incohérence des tokens d'espacement).
- **P3 — Finition (Polish)** : Micro-détails visuels (alignement optique d'icônes, chiffres non tabulaires, micro-copie perfectible).

**Format de restitution obligatoire pour `audit` :**
Pour chaque finding : `[Sévérité] Composant/Sélecteur — Problème constaté — Impact utilisateur — Correctif exact (code)`.
