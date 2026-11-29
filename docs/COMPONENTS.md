# Composants

## Contrat initial des composants
Les composants utilisent des classes sémantiques et des variables CSS. Ils doivent rester utilisables sans le JavaScript Nova, sauf si le composant est intrinsèquement interactif.

| Composant | Classes | Notes |
|---|---|---|
| Bouton | `nova-btn`, `nova-btn-primary`, `nova-btn-secondary`, `nova-btn-danger` | Sémantique bouton native |
| Carte | `nova-card` | Tokens surface, bordure et rayon |
| Contrôle de formulaire | `nova-form-group`, `nova-label`, `nova-input`, `nova-select`, `nova-textarea`, `nova-help`, `nova-error` | Grouper les contrôles liés ; associer labels et erreurs en HTML |
| Badge | `nova-badge`, `nova-badge-success` etc. | Le texte de statut ne doit pas reposer sur la couleur seule |
| Alerte | `nova-alert`, `nova-alert-info/success/warning/danger` | Utiliser un rôle / live region adapté dans le balisage |
| Layout | `nova-container`, `nova-stack`, `nova-cluster` | Petites primitives de composition |
| Hero marketing | `nova-hero`, `nova-hero-inner`, `nova-hero-copy`, `nova-hero-visual`, `nova-watermark`, `nova-float-chip` | Motifs landing ; tokens de thème uniquement |
| Carte feature | `nova-feature-card`, `nova-feature-grid` | Cartes marketing navigables avec surface d’icône douce |
| Fenêtre de code | `nova-code-window` | Aperçu IDE sombre neutre (utilisable sur chaque palette) |
| Typographie | `nova-display`, `nova-lead`, `nova-eyebrow` | Aides d’échelle marketing |
| Hero mark / code / cover | `nova-hero--mark`, `nova-hero--code`, `nova-hero--cover` | Mark = logo SVG ; code = Dev seulement ; cover = image |
| Check / radio / switch | `nova-check`, `nova-radio`, `nova-switch` | Input natif + box/track |
| Fichier / range | `nova-file`, `nova-range` | Enrichissement progressif |
| Skeleton / progress / spinner | `nova-skeleton`, `nova-progress`, `nova-spinner` | Tokens soft / reduced-motion |
| Échelle d’opacité | `nova-opacity-100` … `25` | Lavis primary anti-flashy |

### Règle soft feedback (DEV-3)
Les surfaces soft d’alerte (`.nova-alert-*`) doivent utiliser la teinte sémantique (`--nova-danger`, `--nova-warning`, …) pour la couleur du texte.  
Les tokens `*-contrast` restent réservés aux boutons pleins (primary / danger).

## Règles d’écriture des composants
- Aucun sélecteur spécifique à un thème dans les styles de composants.
- Aucune modification sémantique implicite des éléments natifs.
- Fournir les états hover, active, focus-visible et disabled lorsque c’est applicable.
- Éviter d’utiliser la couleur comme seul signal de statut.
- Préférer la sémantique HTML native et l’enrichissement progressif.


## Composants applicatifs 0.3

| Composant | Classes | Contrat |
|---|---|---|
| Shell applicatif | `nova-app-shell`, `nova-sidebar`, `nova-main`, `nova-shell-toggle` | Deux colonnes sur desktop ; sidebar off-canvas sous 64rem (`data-nova-shell`, `is-nav-open`). |
| Header marketing | `nova-header`, `nova-nav-toggle`, `nova-header-panel` | Navigation marketing sticky avec panneau mobile (`data-nova-header`). |
| Étapes | `nova-steps`, `nova-step` | Grille de principes / étapes numérotées (Starter « Le minimum »). |
| Top bar et page | `nova-topbar`, `nova-page`, `nova-page-header`, `nova-page-title` | Enveloppes structurelles uniquement ; les applications possèdent leur contenu et leurs actions. |
| Navigation | `nova-nav`, `nova-nav-link`, `nova-nav-section` | Utiliser des liens pour la navigation et `aria-current="page"` pour la page courante. |
| Fil d’Ariane | `nova-breadcrumbs` | Utiliser un `nav` labellisé et marquer l’élément courant avec `aria-current="page"`. |
| Tableaux | `nova-table-wrap`, `nova-table` | Utiliser le balisage table natif, des en-têtes scopés et une caption. |
| Pagination | `nova-pagination`, `nova-pagination-list`, `nova-pagination-link` | Utiliser un `nav` labellisé ; marquer la page courante et exposer les liens indisponibles avec `aria-disabled`. |
| Onglets | `nova-tabs`, `nova-tab-list`, `nova-tab`, `nova-tab-panel` | Présentation CSS uniquement en 0.3 ; le clavier et le basculement de panneaux appartiennent au module JS 0.4. |

Tous les composants consomment des tokens sémantiques `--nova-*` et évitent les sélecteurs spécifiques à une palette. L’exemple `examples/admin-dashboard/index.html` est une démonstration HTML autonome et n’exige pas Astral Core.

## Interactions JavaScript (0.4)

Importer le module optionnel avec `import { createInteractions } from '@astral-php/nova-css/javascript';` et appeler `createInteractions()` une fois le document disponible. Il utilise des événements délégués ; conserver le handle retourné et appeler `destroy()` lorsque la page/vue propriétaire est disposée.

| Fonctionnalité | Contrat HTML |
|---|---|
| Modale | `<dialog>` natif avec `data-nova-modal-open="dialog-id"` et `data-nova-modal-close` |
| Dropdown | Wrapper `data-nova-dropdown` et bouton `data-nova-dropdown-toggle` |
| Onglets | `role="tablist"`, `data-nova-tab`, `aria-controls`, et éléments `role="tabpanel"` associés |
| Accordion | `data-nova-accordion`, `aria-controls`, et un panneau dont l’état `hidden` est géré |
| Tiroir | Panneau `data-nova-drawer` avec un ID, `data-nova-drawer-open="panel-id"`, et `data-nova-drawer-close` |
| Toast | `data-nova-toast="message"` ou `Nova.interactions.toast(message, options)` |
| Tooltip | CSS seul `data-nova-tooltip="message"` sur un élément focusable avec `nova-tooltip` |

Le module gère Escape pour fermer les dropdowns, tiroirs et dialogs natifs ouverts. La sémantique dialog native est préférée pour la gestion du focus modal. Les applications doivent s’assurer que le contenu du tiroir a un nom accessible et fournir un contrôle de fermeture visible. Les onglets et accordéons doivent conserver leurs relations ARIA. `showToast()` crée une live region polie ; les notifications danger utilisent `role="alert"`.

Tout comportement d’interaction est opt-in. Le CSS reste utilisable sans JavaScript ; les contrôles doivent être masqués ou désactivés par l’application lorsqu’une interaction est essentielle et que JavaScript est indisponible.
