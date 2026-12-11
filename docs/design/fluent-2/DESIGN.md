# Design — Fluent 2

> Mode : **Astral Nova** · **Fluent 2 · Acrylic · Reveal soft**

## Intention

Surfaces neutres élevées par la lumière, rayons concentriques calculés, ressorts critiques sans rebond parasite et accents de marque calibrés WCAG AA.

## Trois piliers

| Pilier | Manifestation |
|--------|----------------|
| **Fluent 2** | Segoe UI Variable, grille 4px, densité compacte, brand `#0f6cbd` (AA) |
| **Acrylic** | `--nova-glass-blur` 24px/130%, navbar + modale |
| **Reveal soft** | Halo radial marque (CSS) — pas de `pointermove` document ; opt-in tracking hors scope |

## Rayons concentriques

```
--nova-radius-card-inner + --nova-card-pad = --nova-radius-card
```

Échelle Fluent (6px + 16px).

Marge entre cartes : `--nova-card-gap` = `1rem` (16px · grille Fluent) — `.pg-f2-cards` · 3 colonnes.

## Motion

`--nova-ease-spring` = ease critique `cubic-bezier(0.22, 1, 0.36, 1)` — **pas** la courbe decelerate Fluent (risque de rebond perçu).

## Anti-patterns

- Ressort avec overshoot / rebond parasite
- Reveal sur tout le document à chaque `pointermove`
- Classes `.an-*` / handlers inline de l’esquisse
