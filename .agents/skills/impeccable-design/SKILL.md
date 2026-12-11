---
name: impeccable-design
description: >-
  Design craft multi-contexte : PRODUCT.md + DESIGN.md, anti-AI-slop, 23 commandes
  de craft. Mode générique (Tailwind / tokens libres) OU mode Astral Nova
  (--nova-*, data-nova-*). Use when polishing UI, creating PRODUCT/DESIGN docs,
  running /polish /audit /typeset, or elevating Nova univers / playground demos.
---

# Impeccable Design — craft UI (générique + Astral Nova)

Skill de **direction design + exécution craft**, utilisable :

| Mode | Quand | Tokens / stack |
|------|--------|----------------|
| **Générique** | Projet hors Nova, Tailwind, CSS custom, autre DS | `--bg-*`, `--text-*`, utilitaires libres |
| **Astral Nova** | Package `astral-nova-css`, apps Astral, playground Nova | **`--nova-*`**, `nova-*`, `data-nova-*` uniquement |

**Détection** : si le dépôt / la page consomme `astral-nova-css` ou des `data-nova-*` → **mode Nova**. Sinon → mode générique. En doute, demander une fois puis documenter le mode dans PRODUCT.md.

## Pipeline Astral (quand mode Nova)

Ordre recommandé avec les skills existants :

1. **`design-unslop-premium`** — direction anti-slop (brief)  
2. **`astral-nova-theme-create`** — fichiers palette / univers  
3. **Ce skill (`impeccable-design`)** — PRODUCT.md + DESIGN.md + craft page / démo  
4. **`ui-audit-polish`** — gate conformité Nova  
5. **`professional-mockup-audit`** — verdict « présentable client ? » (visuel vs démo opérationnelle)  
6. **`design-system-audit`** — audit ingénierie (JS/CSS, perf, tokens) si revue profonde

Ne remplace pas `NAMING.md` / `THEME-CREATE.md` / `FREEZE.md` : il les **consomme**.

## Shape of intention (les deux modes)

Avant tout pixel : **qui** utilise le produit, **quel** problème, **quelle** émotion, **contraintes** (perf, a11y, stack). Écrire ou mettre à jour :

1. `docs/PRODUCT.md` (ou `Design/<slug>/PRODUCT.md` pour un univers)  
2. `docs/DESIGN.md` (idem)

Templates : `templates/PRODUCT.md` · `templates/DESIGN.md` (sections **Générique** et **Nova**).

Puis : `references/anti-slop-checklist.md` → craft → `references/evaluation-rubrics.md`.

---

## Règles tokens (distinction critique)

### Mode générique

```css
--bg-canvas, --bg-surface, --text-primary, --text-secondary, --border-subtle, --accent
```

Tailwind / CSS variables libres OK. Éviter Inter / Roboto / Arial / system-ui seuls.

### Mode Astral Nova (obligatoire)

| Interdit (générique) | Remplacer par |
|----------------------|---------------|
| `--bg-canvas` | `--nova-bg` / surface via thème |
| `--bg-surface` | `--nova-surface`, `--nova-surface-hover` |
| `--text-primary` | `--nova-text` |
| `--text-secondary` | `--nova-text-muted` |
| `--border-subtle` | `--nova-border` |
| accent libre `#…` | `--nova-primary`, `--nova-primary-soft`, … |
| classes ad hoc brand | `nova-*` + tokens thème/univers |

Axes HTML :

```html
<html data-nova-theme="mineral"
      data-nova-univers="commerce-editorial"
      data-nova-mode="light"
      data-nova-surface="raw">  <!-- raw seulement si identité papier/cream -->
```

- Pas de couleur de marque hardcodée hors fichiers **palette / univers**.  
- Motion packagée : **opt-in** `[data-nova-motion="on"]` seulement (défaut = off).  
- Canvas pale : **bloqué** pour univers métier (commerce / industrial / coastal) — FREEZE.  
- Soft-harmonize : respecter opt-outs documentés (ex. `commerce-editorial`).

---

## Ban list (toujours)

- Pas Inter / Roboto / Arial / Space Grotesk / system-ui seuls.  
- Pas violet-sur-blanc / purple-to-indigo « AI SaaS ».  
- Pas cream `#F4F1EA` + terracotta + serif display « template brochure ».  
- Pas 3 cartes identiques, hero badge stack, gradient mesh violet.  
- Pas Motion / animation gadget sans intention ; respecter `prefers-reduced-motion`.

---

## Commandes (résumé)

| Cmd | Rôle |
|-----|------|
| `/collaborate` | Workshop vision → docs |
| `/audit` | Rubriques 0–10 |
| `/polish` | Pass craft global |
| `/typeset` / `/whitespace` / `/layout` | Typo, rythme, structure |
| `/colorize` / `/overture` | Couleur / direction |
| `/normalize` / `/optimize` / `/harden` | Cohérence, perf, a11y |
| `/bolder` / `/quieter` / `/delight` / `/distill` | Intensité |
| `/critique` / `/teach` / `/extract` | Revue, guide, design system extract |
| `/onboard` / `/animate` | Guide nouveau, motion **intentionnel** |

Détail d’orchestration : en mode Nova, `/colorize` et `/extract` doivent produire des tokens `--nova-*` et pointer vers palette/univers, jamais inventer une 2ᵉ couche `--bg-*`.

## Références

- `references/anti-slop-checklist.md`  
- `references/evaluation-rubrics.md`  
- Contrats Nova : `docs/v1.5/NAMING.md`, `THEME-CREATE.md`, `FREEZE.md`
