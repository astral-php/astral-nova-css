# Nova CSS — Gel contrat v1.5 (baseline)

> **Statut :** figé pour adoption apps (feuille Astral **2.2**)  
> **Date :** 2026-11-27  
> **Playground de référence :** `examples/playground-v15/`  
> **Tag cible :** `1.5.0` (après smoke apps + validation propriétaire)

## Principe

Le système actuel est **complet pour brancher les apps**.  
Pas d’élargissement de surface API / nouveaux univers « fun » tant que Forum / Blog / Hub / Deploy / Website / Starter consomment ce contrat sans exception.

## Contrat figé (ne pas casser)

| Axe | Gel |
|-----|-----|
| Tokens | préfixe **`--nova-*`** uniquement |
| Attributs | `data-nova-theme` · `data-nova-univers` · `data-nova-mode` (+ `data-nova-surface` · `data-nova-density`) |
| Palettes ×7 | white, blue, maroon-light, red, indigo, orange, green |
| Univers | swiss / editorial / tech / atelier / **dev** / **premium** / **family** / **atelier-black** (+ alias) |
| Canvas | `data-nova-canvas="pale\|brand"` — pale seulement thèmes éligibles (pas family / atelier-black / editorial / dev) |
| Anti-flashy | opacity 100→25 · cards blanc · tables zèbre · soft-harmonize (opt-out `raw`) |
| Heroes | `--cover` · `--code` (Dev) · `--mark` (logo) |
| Forms / feedback | check, radio, switch, file, range · skeleton, progress, spinner |
| JS | `Nova.theme` · `createInteractions` · IIFE CDN |

Sources de vérité : `docs/v1.5/NAMING.md` · `THEME-CREATE.md` · `COMPONENTS.md`.

## Hors gel (contenu, pas API)

- Illustrations / mascots Family (`--nova-illu-*` = optionnel app)
- Maquettes playground (pages Blog/Shop…) = exemples, pas contrat package
- Police custom « Family » = substitute tant que licence non livrée

## Évolutions notées (post-adoption / post-1.5.0)

Priorisées pour **après** branchement apps + tag :

1. **Audit contraste WCAG** light/dark × palettes × soft (badges opacity-25, Family ink/cream) — **priorité perception pro**
2. **Maquettes de référence** (1–2 par famille d’usage, modèle *Atelier Côte*) — ancrer le rendu « site réel » (landing, admin, contenu) **avant** d’ajouter des palettes / univers
3. **Skill / rule migration Nova** (checklist layout, admin, auth, forms, smoke URLs) — dette feuille 2.2
4. **Smoke apps** : matrix Forum / Blog / Website / Hub / Deploy / Starter sur `dist/nova.css` gelé
5. Densité admin (`data-nova-density=compact`) — smoke réel shells
6. Validateur thème CI (`check:theme` sur toutes palettes + univers à chaque PR)
7. Éventuel token `--nova-accent` généralisé hors Family (si apps le demandent)
8. Shop Nova (lot **2.2c**) — audit vues avant toute vague
9. Phase 3 feuille : doc site + 1er tuto (porte FTP) — hors package CSS
10. ~~Canvas pale~~ / ~~atelier-black~~ / hub playground Premium — **livrés** (2026-11-29) dans la baseline étendue
11. **Starter sobre** (moins float-chips / watermark / bling) + canvas pale — alignement apps sur soft Premium
12. **Motion Premium (JS natif)** — animations subtiles opt-in (révélation scroll, micro-feedback, hero) · module type `Nova.createMotion()` / `data-nova-motion` · respect `prefers-reduced-motion` · **prototyper en phase test dans `examples/playground-v15/`** avant toute surface API packagée  
    → **Chantier 1.6 ouvert (2026-12-06)** : ADR accepté [`docs/v1.6/ADR-001-nova-css-1-6.md`](../v1.6/ADR-001-nova-css-1-6.md) · playground cible **`playground-v16`** · direction sur thèmes actuels · Vite = package **`astral-vite-nova` 1.0** à part · nouveaux thèmes → **1.7**

**Non-objectifs immédiats (toujours valides hors ADR 1.6) :** nouveaux univers marketing **dans 1.6.0**, gradients lourds, elevation flashy, double DS, libs d’animation tierces. Les **+2/+3 thèmes** sont reportés en **1.7** après gel 1.6.

## Adoption apps (rappel feuille 2.2)

Ordre produit déjà en cours :

```
Forum ✅ · Blog ✅ · Hub → Deploy → Website (UI) ✅
→ figer Nova (ici)
→ brancher / aligner apps sur ce contrat
→ Phase 3 docs/tutos → FTP
→ Shop reporté (2.2c)
```

Apps : rester sur **palette produit** (`data-nova-theme`) tant que l’univers n’est pas requis.  
Univers = opt-in direction éditoriale (Website / Starter démo / docs Dev).

## Checklist gel (mainteneurs)

- [x] Playground-v15 représentatif (composants + pages + univers)
- [x] Soft / opacity / Family / Premium / Dev documentés
- [x] Tests contrats verts (`npm test`)
- [x] Tag **1.5.0** GitHub (2026-11-29) · Packagist / jsDelivr à confirmer
- [ ] Smoke apps sur la baseline gelée
