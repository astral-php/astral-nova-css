# Design — Apple Design

> Mode : **Astral Nova** · **HIG · Liquid Glass · Fluid Interfaces**

## Intention

Surfaces neutres élevées par la lumière, rayons concentriques calculés, ressorts critiques sans rebond parasite et accents cosmiques calibrés WCAG AA.

## Trois piliers

| Pilier | Manifestation |
|--------|----------------|
| **HIG** | Cibles ≥44px, focus-visible + halo soft, typo système, tracking −0.022em |
| **Liquid Glass** | `--nova-glass-blur` 22px/185%, navbar + modale, bordure spéculaire, scrim |
| **Fluid Interfaces** | `--nova-ease-spring` = ease critique `cubic-bezier(0.22, 1, 0.36, 1)` (pas d’overshoot) · `:active` scale 0.97 |

## Rayons concentriques

```
--nova-radius-card-inner + --nova-card-pad = --nova-radius-card
```

## Accents cosmiques

`nebula` · `aurora` · `supernova` via `data-nova-theme` — primaires unis AA ; gradient `--nova-gradient-cosmic` décoratif seulement.

## Anti-patterns

- Ressort avec overshoot (`1.56`) / rebond parasite
- CTA en gradient cosmique
- Classes `.an-*` / handlers inline
