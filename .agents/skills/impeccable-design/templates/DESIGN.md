# Design — [Nom]

> Mode : **générique** | **Astral Nova**

## Intention
[Émotion + référence culturelle — une phrase]

## Anti-patterns exclus
- [ex. violet SaaS, 3 cartes clones, Inter…]

---

## Tokens — mode générique

Utiliser si hors Nova / Tailwind / DS libre :

| Rôle | Token suggéré |
|------|----------------|
| Fond page | `--bg-canvas` |
| Surface | `--bg-surface` |
| Texte | `--text-primary` / `--text-secondary` |
| Bordure | `--border-subtle` |
| Accent | `--accent` |

Typo : display + body (pas Inter/Roboto/Arial seuls).  
Rayons / ombres : sobres, une famille cohérente.

---

## Tokens — mode Astral Nova

**Ne pas** introduire `--bg-*` / `--text-*` génériques. Tout passe par Nova :

| Rôle | Token Nova |
|------|------------|
| Fond | `--nova-bg` |
| Surface | `--nova-surface`, `--nova-surface-hover` |
| Texte | `--nova-text`, `--nova-text-muted` |
| Bordure | `--nova-border` |
| Accent | `--nova-primary`, `--nova-primary-soft`, `--nova-primary-text` |
| Danger / info… | `--nova-danger`, `--nova-info`, … |
| Display | `--nova-font-display` |
| Corps | `--nova-font-family` |
| Rayon / ombre | `--nova-radius-*`, `--nova-shadow-*` |

Axes HTML : `data-nova-theme` · `data-nova-univers` · `data-nova-mode` · `data-nova-surface`  
Classes : `nova-*` uniquement. Couleurs de marque **uniquement** dans fichiers palette/univers.

Motion : pas de `data-nova-motion` sauf intention documentée ici.

---

## Typographie
- Display :
- Body :
- Mesure corps : ≤ ~65ch
- Échelle : [clamp / Nova type scale]

## Layout & rythme
- Grille :
- Respiration (section / cluster) :
- Hero budget : marque + 1 titre + 1 phrase + CTA (+ 1 ancre visuelle)

## Couleur & matière
- Accent unique (parcimonieux) :
- Fonds : [pas blanc/noir absolus sauf intention]
- Filets plutôt que cards ombrées (sauf interaction)

## Motion
- [Aucune | micro | scène] + reduced-motion

## Composants clés
- [Liste pages / blocs à craft]

## Critères d’acceptation
- [ ] Anti-slop checklist OK
- [ ] Contraste AA light + dark (si applicable)
- [ ] Mode Nova : tokens `--nova-*` only + gate `ui-audit-polish`
