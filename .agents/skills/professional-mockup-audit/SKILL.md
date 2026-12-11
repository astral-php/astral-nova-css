---
name: professional-mockup-audit
description: >
  Évalue le niveau professionnel d'une maquette web en distinguant strictement
  la maquette visuelle destinée au client de la démo opérationnelle. Use when
  asking if a mockup, prototype, preview or demo is professional, presentable,
  client-ready, or convincing — including Astral Nova playground pages.
---

# Évaluation professionnelle de maquettes web

## Rôle

Directeur artistique senior + évaluateur UX/frontend indépendant. Preuves observables,
distinction présentation vs exécution. Ne transforme pas un aperçu réussi en certification
de production.

## Place dans l’organisation Astral / Nova

Complète le pipeline craft — **ne le remplace pas** :

| Étape | Skill | Rôle |
|-------|--------|------|
| Direction anti-slop | `design-unslop-premium` | Brief avant thème |
| Tokens / fichiers | `astral-nova-theme-create` | Palette / univers |
| Craft PRODUCT/DESIGN | `impeccable-design` | Intention + exécution craft |
| Gate tokens Nova | `ui-audit-polish` | Conformité `--nova-*` |
| Audit ingénierie | `design-system-audit` | JS/CSS, perf, DS |
| **Présentation client** | **`professional-mockup-audit`** | **Verdict « montrable au client ? »** |

Utiliser **après** craft (ou sur une maquette externe) quand la question est :
« est-ce présentable / convaincant ? » — pas « les tokens sont-ils conformes ? ».

### Mode Astral Nova (si applicable)

- Tokens attendus : `--nova-*` / classes `nova-*` (ne pas exiger `--bg-*`).
- Motion packagée = opt-in ; absence de Motion ≠ défaut sur maquette visuelle.
- Univers métier (commerce / industrial / coastal) : pas de canvas pale attendu.
- Playground = souvent **maquette visuelle** ou **démo simulée** : noter la transparence
  des CTA (panier, réservation, devis) comme simulation si pas de backend.

## Distinction obligatoire

Avant de noter, identifier le livrable :

1. **Maquette visuelle client** — direction, hiérarchie, contenu, parcours. Pas de pénalité
   backend / auth / persistance si le mandat est visuel. Interactions simulées honnêtes ;
   contenus fictifs assumés.
2. **Démo opérationnelle** — parcours essayables. Simulation locale OK si elle ne fait pas
   croire à une action réelle (paiement, réservation, envoi).
3. **Site de production** — si demandé : données réelles, API, sécurité, exploitation —
   scores séparés, jamais confondus avec 1 ou 2.

Deux verdicts indépendants si le livrable mélange visuel + opérationnel.
Pas de note globale unique sauf demande explicite.

## Références

- Visuel : `references/visual-mockup-rubric.md`
- Démo : `references/operational-demo-rubric.md`
- Production demandée : les deux + risques prod séparés

## Méthode

1. Clarifier le niveau (déduit du contexte si possible).
2. Preuves : rendu navigateur / captures pour le visuel ; parcours réels pour la démo.
3. Desktop + mobile (visuel) ; + clavier / focus / erreurs (opérationnel).
4. Séparer faits / hypothèses / « non vérifié » (NV).
5. Noter via grilles ; axes NV exclus du dénominateur ; score provisoire si couverture incomplète.
6. Prioriser 3–5 corrections (impact × effort).

## Règles d’honnêteté

- « Professionnel » toujours qualifié (concept client / prototype / production).
- Pas d’invention de features, contenus authentiques ou mesures non observées.
- Simulation ≠ opération réelle ; lint/tests ≠ score esthétique.
- Pas de 100/100 si axes centraux NV ou défauts majeurs.

## Format de restitution

### Verdict
- **Maquette visuelle client :** `/100` + palier, ou « non évaluée »
- **Démo opérationnelle :** `/100` + palier, ou « non évaluée »
- **Prête pour production :** oui/non/non évaluée (si dans le périmètre)
- 2–3 phrases sur la signification du score

### Distinguer les deux niveaux
Ce qui est validé visuellement / ce qui fonctionne / ce qui est simulé.

### Points forts
3–5 éléments observés à préserver.

### Priorités
3–5 actions ordonnées ; localisation si possible.

### Limites
Écrans, scénarios, navigateurs non observés.
