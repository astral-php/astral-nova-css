# Design — Material 3

> Mode : **Astral Nova** · port fidèle `audit-1.6-1.8/themes/astral-nova-material3/`

## Intention

Surfaces tonales Material You (clair `#fef7ff` / sombre `#141218`), formes démo (carte **12px**, dialog **28px**), boutons pilule + ripple nettoyé, accents baseline indigo calibrés AA.

## Contenu démo (obligatoire)

1. **Boutons Ripple & Badges** — Filled · Tonal · Outlined · Ouvrir un Dialog · chips Standard / Actif / En attente / Erreur  
2. **Champ Outlined M3** + **Interrupteur Material You** (`.pg-m3-toggle` — track 52×32, **pas** un `nova-btn`)  
3. **Onglets** — Présentation · Design Tokens · Motion & Ripple  
4. **Dialog** — titre, texte 28px / élévation tonale, Annuler / Confirmer  

## Découpage (comme l’esquisse)

| Esquisse | Nova 1.8 |
|----------|----------|
| `material3-tokens.css` | tokens light/dark dans `univers/material-3.css` |
| `material3-components.css` | composants scopés `[data-nova-univers="material-3"]` |
| `material3-effects.js` | `examples/playground-v16/material-3-effects.js` |

## Tokens light / dark

Alignés sur `material3-tokens.css` (`--md3-*` → `--nova-*` + containers secondaires).

## Anti-patterns

- Inventer un hero marketing hors démo  
- Assombrir / éclaircir les primaires hors tokens démo  
- Ripple sans `animationend` remove · `pointermove` document  
