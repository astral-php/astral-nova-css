# DESIGN.md — Système Visuel & Règles d'Interface

## 1. Direction Artistique
- **Concept visuel** : [ex. Éditorial technique haute précision, inspiré de l'imprimerie suisse]
- **Principe directeur** : [ex. Chaque pixel doit justifier sa présence ; la couleur signale uniquement l'état ou l'action]

## 2. Typographie
- **Police Titres (`--font-display`)** : [Nom + graisses]
- **Police Corps (`--font-sans`)** : [Nom + graisses]
- **Police Code/Données (`--font-mono`)** : [Nom + tabular-nums]
- **Échelle fluide** :
  - `display`: `clamp(2.25rem, 4vw + 1rem, 4rem)` / `line-height: 1.08` / `letter-spacing: -0.03em`
  - `h2`: `clamp(1.5rem, 2.5vw + 0.75rem, 2.25rem)` / `line-height: 1.15`
  - `body`: `1rem` / `line-height: 1.6` / `max-width: 65ch`

## 3. Palette de Couleurs (Tokens Sémantiques)
- `--bg-canvas`: `#FAFAFA` (Fond principal)
- `--bg-surface`: `#FFFFFF` (Cartes / panneaux)
- `--bg-subtle`: `#F2F3F5` (Zones secondaires)
- `--text-primary`: `#111318` (Contraste > 15:1)
- `--text-secondary`: `#4B5262` (Contraste > 7:1)
- `--border-subtle`: `#E2E5EC`
- `--accent-primary`: `#0F52BA` (Action principale unique)
- `--accent-hover`: `#0A3D8F`
- `--status-success` / `--status-warning` / `--status-danger`

## 4. Espacements, Rayons & Élévation
- **Grille de base** : Multiple de `4px` (`4, 8, 12, 16, 24, 32, 48, 64, 96`)
- **Rayons de bordure** : `--radius-sm: 4px`, `--radius-md: 8px`, `--radius-lg: 12px`
- **Élévation** : Privilégier les bordures `1px solid var(--border-subtle)` aux ombres portées lourdes.

## 5. Mouvement & Accessibilité
- **Durées** : `150ms` (micro-états), `250ms` (transitions de panneau), `cubic-bezier(0.22, 1, 0.36, 1)`
- **Focus** : `outline: 2px solid var(--accent-primary); outline-offset: 2px;`
