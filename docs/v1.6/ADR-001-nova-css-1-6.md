# ADR-001 — Astral Nova CSS **1.6** (motion, direction, Vite à part)

- **Date :** 2026-12-06
- **Statut :** ✅ **accepté** (propriétaire)
- **Décideurs :** propriétaire Astral · cadrage Agent
- **Bac source :** `astral-informations/astral-worspace-nova/astral-nova-css/v1.6/`
- **Package canon :** `components-astral/astral-nova-css` (ligne **1.5.0** gelée)

## Contexte

La feuille **2.2** reporte Shop Premium (**2.2c**) tant que **motion** et une DX **Vite** ne sont pas disponibles. Le gel **1.5** (`docs/v1.5/FREEZE.md`) autorise le prototypage motion puis une surface API packagée. Un bac **v1.6** (motion opt-in, kit Vite, pack direction frontend) est prêt sous `astral-worspace-nova`, sans être encore fusionné au dépôt canon.

Objectifs produit :

1. Compléter la librairie (**1.6**) sans élargir tout de suite la gamme de thèmes.
2. Préparer Shop / vitrine motion tout en gardant les apps actuelles sur CDN **sans** motion.
3. Séparer le **runtime CSS/JS Nova** du **toolchain Vite**.

## Décision

### D1 — Périmètre tag `astral-nova-css@1.6.0`

Livrer dans le package canon :

1. **Motion Premium opt-in** — CSS + JS natifs (`data-nova-motion="on"|"off"`), `prefers-reduced-motion`, bundles séparés `dist/nova-motion.*` (CSS + IIFE/ES). Non chargé par défaut avec `nova.css` / `nova.iife.js`.
2. **Orientation frontend-design** — signatures directionnelles / standard créatif appliqués et documentés pour **tous les thèmes et univers actuels** (pas seulement les futurs). Complète `THEME-CREATE.md` via `THEME-CREATE-DIRECTION` (méthode + tokens), sans casser NAMING 1.5.
3. **Playground v1.6** — `examples/playground-v16/` (référence gel) : motion + orientation sur les thèmes existants. Le showcase client du bac (mélange libre univers/couleurs) reste un **labo de présentation**, pas le contrat.

**Hors 1.6.0 :** aucun nouveau thème / palette marketing obligatoire.

### D2 — Convention de nommage (inchangée)

Conserver le contrat **1.5** :

- Attributs : `data-nova-theme` · `data-nova-univers` · `data-nova-mode` · (+ surface / density) · **`data-nova-motion`**
- Tokens : préfixe **`--nova-*`** uniquement
- **Interdit** d’adopter le sélecteur nu `[data-univers=…]` du kit Vite démo

### D3 — `astral-vite-nova` **1.0.0** (package séparé)

Le toolchain Vite (HMR, multi-entrées, playground DX) est un package **à part** :

- Nom cible : **`astral-vite-nova`** (ou `@astral-php/…` selon catalogue) version **1.0.0**
- Usage : **CDN** et/ou **local** (vendor / path repo)
- Aligné sur le contrat `data-nova-*` ; **ne réécrit pas** le design system
- N’est **pas** une dépendance runtime obligatoire des apps PHP Astral

### D4 — Nouveaux thèmes en **1.7**

Après **gel / tag 1.6.0** : vague **2 à 3** thèmes supplémentaires en **`1.7.0`** (briefs séparés, showcase fidèle un univers + une palette, checks direction + contraste).

### D5 — Ordre d’exécution

```
ADR (ici) ✅
→ Motion dans astral-nova-css (src + dist + tests)
→ Direction sur thèmes/univers actuels
→ Playground-v16
→ Package astral-vite-nova 1.0.0
→ Tag nova-css 1.6.0 + cascade nova-design
→ (plus tard) 1.7 thèmes → Shop 2.2c → Forge next
```

## Alternatives rejetées

| Alternative | Motif de rejet |
|-------------|----------------|
| Fusionner Vite **dans** `nova-css` 1.6 comme seul build | Couple runtime apps au toolchain ; DX Vite utile mais optionnelle |
| Remplacer les thèmes 1.5 par le mini-set du kit Vite | Perte de contrat ; dérive naming |
| Inclure 2–3 thèmes **dans** 1.6.0 | Gonfle le tag ; FREEZE demandait direction/maquettes avant élargir la gamme |
| Motion allumé par défaut / lib tierce | Perf, a11y, charge CDN ; FREEZE = opt-in natif |
| Sync fichier-à-fichier vendor via Deploy pour shipper 1.6 | Hors sujet ADR ; canal packages séparé (réflexion Deploy) |

## Conséquences

- Apps actuelles (Forum, Blog, Hub, Website, Starter, Deploy) restent valides sur **core 1.6 sans motion**.
- Shop 2.2c devient **techniquement débloquable** après 1.6 (+ vite-nova disponible).
- Skills multi-agents : pipeline `unslop` → **frontend-design** → **theme-create** → **motion** (si besoin) → **ui-audit-polish** ; miroirs `.agents` / `.cursor` / `.claude`.
- Cascade release : tag `nova-css` 1.6 → bump `astral-nova-design` → starter / apps qui pinent le meta.
- Playground-v15 reste historique ; **v16** = référence docs/tests pour le gel 1.6.

## Critères de sortie 1.6.0 (acceptés)

- [x] Motion opt-in documenté + tests verts *(sources + `MOTION.md` + `check:motion` — 2026-12-06)*
- [x] `dist/nova-motion(.min).css` + JS (IIFE) CDN/local *(build pipeline)*
- [x] Orientation / signatures pour **chaque** palette & univers **existant** *(direction-signatures.css + check:direction — 2026-12-06)*
- [x] Contrat `data-nova-*` 1.5 non cassé *(motion scopé ; core IIFE sans motion)*
- [x] Apps OK **sans** charger motion *(bundles séparés)*
- [ ] Skills/rules sync (motion + frontend-design + pipeline)
- [x] **Aucun** nouveau thème marketing dans le tag 1.6.0
- [x] `astral-vite-nova` **1.0.0** publié à part (CDN | local) — scaffold + smoke prod playground 2026-12-06
- [x] **`examples/playground-v16/`** représentatif (motion + orientation + toggle on/off) — 2026-12-06
- [x] Docs : `docs/v1.6/MOTION.md` + DIRECTION + ADR + MAJ `PLAYGROUND.md`

## Références

- Gel 1.5 : `docs/v1.5/FREEZE.md` (§12 Motion)
- Naming : `docs/v1.5/NAMING.md`
- Bac : `astral-informations/astral-worspace-nova/astral-nova-css/v1.6/`
  - `motion/astral-nova-motion-opt-in/`
  - `vite/astral-nova-css-vite/` → base de **`astral-vite-nova`**
  - `design-frontend-nova/`
- File active : `astral-informations/travail-en-cours.md`
