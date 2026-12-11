import { theme } from '../../src/javascript/theme.js?v=16-162';
import { createInteractions, showToast } from '../../src/javascript/components.js?v=16-162';
import { createMotion, motion } from '../../src/javascript/motion.js?v=16-162';

if (typeof window !== 'undefined') {
  window.Nova = {
    ...(window.Nova ?? {}),
    theme,
    createInteractions,
    showToast,
    motion,
    createMotion,
  };
}

const STORAGE_UNIVERS = 'nova-pg-univers';
const STORAGE_MODE = 'nova-pg-mode';
const STORAGE_THEME = 'nova-pg-theme';
const STORAGE_CANVAS = 'nova-pg-canvas';
const STORAGE_MOTION = 'nova-pg-motion';
const DEFAULT_PALETTE = 'indigo';
/** Accueil hub v1.7 — URL dossier (pas index.html) */
const HUB_HOME = './';

const LAB_LABELS = {
  family: 'Family',
  premium: 'Premium',
  dev: 'Dev',
  'atelier-black': 'Atelier Black',
  'swiss-minimal-light': 'Swiss',
  'editorial-dark': 'Editorial',
  'saas-tech-modern': 'Tech',
  'warm-atelier-light': 'Atelier',
  'commerce-editorial': 'Commerce',
  'industrial-precision': 'Industrial',
  'coastal-living': 'Coastal',
};

/** Pages contenu (pas les vitrines univers / hub) */
const CONTENT_PAGES = [
  { file: 'composants.html', label: 'Composants', kind: 'composants' },
  { file: 'motion.html', label: 'Motion', kind: 'composants' },
  { file: 'direction.html', label: 'Direction', kind: 'composants' },
  { file: 'accueil.html', label: 'Accueil', kind: 'page' },
  { file: 'blog.html', label: 'Blog', kind: 'page' },
  { file: 'shop.html', label: 'Shop', kind: 'page' },
  { file: 'cms.html', label: 'CMS', kind: 'page' },
  { file: 'tarifs.html', label: 'Tarifs', kind: 'page' },
  { file: 'catalogue.html', label: 'Catalogue', kind: 'page' },
  { file: 'contact.html', label: 'Contact', kind: 'page' },
  { file: 'admin.html', label: 'Admin', kind: 'page' },
];

function hubParams() {
  return new URLSearchParams(window.location.search);
}

function isHubShell() {
  return document.documentElement.hasAttribute('data-pg-hub');
}

function currentFile() {
  const path = location.pathname.replace(/\\/g, '/');
  return path.split('/').pop() || 'index.html';
}

function currentPageMeta() {
  const file = currentFile();
  return CONTENT_PAGES.find((p) => p.file === file)
    || { file, label: file.replace(/\.html$/i, ''), kind: 'page' };
}

const LEGACY_VITRINE = new Set([
  'premium.html',
  'family.html',
  'dev.html',
  'atelier-black.html',
  'admin-dev.html',
  'lab.html',
  'exemples.html',
  'maquette-atelier-cote.html',
]);

/** Chrome thème unifié sur les pages contenu (pas hub / anciennes vitrines) */
function useThemeChrome() {
  if (isHubShell()) return false;
  const file = currentFile();
  if (LEGACY_VITRINE.has(file)) return false;
  return CONTENT_PAGES.some((p) => p.file === file);
}

function themeQueryString(overrides = {}) {
  const params = new URLSearchParams();
  params.set('hub', '1');
  const univers = overrides.univers ?? theme.getUnivers();
  if (univers) params.set('univers', univers);
  const palette = overrides.theme ?? theme.get();
  if (palette && theme.isPaletteUnivers(univers ?? theme.getUnivers())) {
    params.set('theme', palette);
  }
  const canvas = overrides.canvas ?? theme.getCanvas();
  if (canvas && canvas !== 'brand') params.set('canvas', canvas);
  const modePref = overrides.mode
    ?? localStorage.getItem(STORAGE_MODE)
    ?? theme.getModePreference?.()
    ?? theme.getMode();
  if (modePref) params.set('mode', modePref);
  const motionPref = overrides.motion
    ?? localStorage.getItem(STORAGE_MOTION)
    ?? (document.documentElement.getAttribute('data-nova-motion') === 'on' ? 'on' : null);
  if (motionPref === 'on' || motionPref === 'off') {
    params.set('motion', motionPref);
  }
  return `?${params.toString()}`;
}

function hrefWithTheme(file) {
  return `./${file}${themeQueryString()}`;
}

function ensureHubStyles() {
  if (document.querySelector('link[data-pg-hub-css]')) return;
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = './hub.css?v=16-162';
  link.dataset.pgHubCss = '1';
  document.head.appendChild(link);
}

function ensureThemeChrome() {
  if (!useThemeChrome()) return null;

  ensureHubStyles();
  document.documentElement.setAttribute('data-pg-hub-lab', '');
  document.body.classList.add('pg-hub-lab');

  const chromeHtml = `
      <a class="nova-btn nova-btn-outline nova-btn-sm" href="${HUB_HOME}">← Accueil v1.7</a>
      <a class="hub-labbar__title" data-pg-hub-title href="${HUB_HOME}">Thème</a>
      <nav class="hub-labbar__nav" aria-label="Section">
        <a class="hub-labbar__link" data-pg-nav-composants href="./composants.html">Composants</a>
        <a class="hub-labbar__link" data-pg-nav-motion href="./motion.html">Motion</a>
        <a class="hub-labbar__link" data-pg-nav-direction href="./direction.html">Direction</a>
        <details class="hub-labbar__pages">
          <summary>Pages</summary>
          <div class="hub-labbar__pages-menu" data-pg-pages-menu></div>
        </details>
      </nav>
      <div class="hub-labbar__actions">
        <button type="button" class="nova-btn nova-btn-outline nova-btn-sm" data-pg-canvas-btn="brand">Fond teinté</button>
        <button type="button" class="nova-btn nova-btn-outline nova-btn-sm" data-pg-canvas-btn="pale">Fond pâle</button>
        <span class="nova-text-muted hub-labbar__na" data-pg-canvas-na hidden>Fond pâle non disponible</span>
        <button type="button" class="nova-btn nova-btn-outline nova-btn-sm" data-pg-motion-toggle aria-pressed="false">Motion off</button>
        <select class="pg-select" data-pg-mode aria-label="Mode">
          <option value="light">Clair</option>
          <option value="dark">Sombre</option>
          <option value="system">Système</option>
        </select>
      </div>
    `;

  let bar = document.querySelector('[data-pg-hub-labbar]');
  if (!bar) {
    bar = document.createElement('div');
    bar.className = 'hub-labbar';
    bar.setAttribute('data-pg-hub-labbar', '');
    const skip = document.querySelector('.nova-skip-link');
    if (skip?.nextSibling) {
      skip.parentNode.insertBefore(bar, skip.nextSibling);
    } else {
      document.body.prepend(bar);
    }
  }

  if (!bar.dataset.chromeReady) {
    bar.dataset.chromeReady = '1';
    bar.innerHTML = chromeHtml;
    const menu = bar.querySelector('[data-pg-pages-menu]');
    if (menu) {
      menu.innerHTML = CONTENT_PAGES
        .filter((p) => p.kind === 'page')
        .map((p) => `<a href="${hrefWithTheme(p.file)}" data-pg-page-link="${p.file}">${p.label}</a>`)
        .join('');
    }
  }

  document.querySelectorAll('.pg-nav').forEach((nav) => {
    nav.hidden = true;
    nav.setAttribute('aria-hidden', 'true');
  });

  return bar;
}

function formatThemeTitle(pageLabel) {
  const univers = theme.getUnivers() || 'premium';
  const base = LAB_LABELS[univers] || univers;
  const palette = theme.get();
  const head = palette && theme.isPaletteUnivers(univers)
    ? `${base} · ${palette}`
    : base;
  return pageLabel ? `${head} · ${pageLabel}` : head;
}

function syncThemeChrome() {
  const bar = ensureThemeChrome();
  if (!bar) {
    const existing = document.querySelector('[data-pg-hub-labbar]');
    if (existing && isHubShell()) {
      existing.hidden = true;
    }
    return;
  }

  bar.hidden = false;
  bar.removeAttribute('hidden');

  const page = currentPageMeta();
  const title = bar.querySelector('[data-pg-hub-title]');
  if (title) title.textContent = formatThemeTitle(page.label);

  const composants = bar.querySelector('[data-pg-nav-composants]');
  if (composants) {
    composants.href = hrefWithTheme('composants.html');
    if (page.file === 'composants.html') composants.setAttribute('aria-current', 'page');
    else composants.removeAttribute('aria-current');
  }

  const motionLink = bar.querySelector('[data-pg-nav-motion]');
  if (motionLink) {
    motionLink.href = hrefWithTheme('motion.html');
    if (page.file === 'motion.html') motionLink.setAttribute('aria-current', 'page');
    else motionLink.removeAttribute('aria-current');
  }

  const directionLink = bar.querySelector('[data-pg-nav-direction]');
  if (directionLink) {
    directionLink.href = hrefWithTheme('direction.html');
    if (page.file === 'direction.html') directionLink.setAttribute('aria-current', 'page');
    else directionLink.removeAttribute('aria-current');
  }

  bindMotionControls();
  const motionOn = document.documentElement.getAttribute('data-nova-motion') === 'on';
  document.querySelectorAll('[data-pg-motion-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(motionOn));
    btn.textContent = motionOn ? 'Motion on' : 'Motion off';
    btn.classList.toggle('nova-btn-primary', motionOn);
    btn.classList.toggle('nova-btn-outline', !motionOn);
  });

  bar.querySelectorAll('[data-pg-page-link]').forEach((link) => {
    const file = link.getAttribute('data-pg-page-link');
    link.href = hrefWithTheme(file);
    if (file === page.file) link.setAttribute('aria-current', 'page');
    else link.removeAttribute('aria-current');
  });

  const pagesToggle = bar.querySelector('.hub-labbar__pages > summary');
  if (pagesToggle) {
    pagesToggle.textContent = page.kind === 'page' ? `Pages · ${page.label}` : 'Pages';
  }

  document.querySelectorAll('[data-pg-side-pages] a[href]').forEach((link) => {
    const href = link.getAttribute('href') || '';
    const file = href.replace(/^\.\//, '').split('?')[0];
    if (!file.endsWith('.html')) return;
    link.href = hrefWithTheme(file);
  });

  const univers = theme.getUnivers();
  const canPale = theme.supportsCanvasPale(univers, theme.get());
  const canvas = theme.getCanvas();
  bar.querySelectorAll('[data-pg-canvas-btn]').forEach((btn) => {
    const value = btn.getAttribute('data-pg-canvas-btn');
    btn.hidden = !canPale;
    btn.disabled = !canPale;
    const active = canPale && (
      (value === 'brand' && canvas === 'brand')
      || (value === 'pale' && canvas === 'pale')
    );
    btn.setAttribute('aria-pressed', String(active));
    btn.classList.toggle('nova-btn-primary', active);
    btn.classList.toggle('nova-btn-outline', !active);
  });

  const paleHint = bar.querySelector('[data-pg-canvas-na]');
  if (paleHint) paleHint.hidden = canPale;

  document.title = `${formatThemeTitle(page.label)} — Astral Nova CSS`;
}

/** Applique ?univers=&theme=&canvas=&mode= avant le chrome localStorage */
function applyUrlOverrides() {
  const params = hubParams();
  let touched = false;

  if (params.has('univers')) {
    const u = params.get('univers');
    try {
      theme.setUnivers(u);
      localStorage.setItem(STORAGE_UNIVERS, theme.getUnivers() || u);
      touched = true;
    } catch { /* ignore invalid */ }
  }

  if (params.has('theme')) {
    const t = params.get('theme');
    try {
      theme.set(t);
      localStorage.setItem(STORAGE_THEME, t);
      if (!params.has('univers')) {
        theme.setUnivers('premium');
        localStorage.setItem(STORAGE_UNIVERS, 'premium');
      }
      touched = true;
    } catch { /* ignore invalid */ }
  }

  if (params.has('mode')) {
    const m = params.get('mode');
    try {
      theme.setMode(m);
      localStorage.setItem(STORAGE_MODE, m === 'system' ? 'system' : theme.getMode());
      touched = true;
    } catch { /* ignore invalid */ }
  }

  if (params.has('canvas')) {
    const c = params.get('canvas');
    try {
      theme.setCanvas(c);
      localStorage.setItem(STORAGE_CANVAS, c === 'pale' ? 'pale' : 'brand');
      if (c === 'pale') localStorage.setItem(STORAGE_MODE, 'light');
      touched = true;
    } catch { /* ignore invalid */ }
  }

  if (params.get('hub') === '1' || useThemeChrome()) {
    document.documentElement.setAttribute('data-pg-hub-lab', '');
    document.documentElement.setAttribute('data-pg-force-univers', '');
    document.body?.classList.add('pg-hub-lab');
  }

  return touched;
}

function syncModeSelectForUnivers(universName) {
  const darkOnly = universName === 'atelier-black' || universName === 'atelier-noir';
  document.querySelectorAll('[data-pg-mode]').forEach((select) => {
    [...select.options].forEach((opt) => {
      const hide = darkOnly && opt.value !== 'dark';
      opt.hidden = hide;
      opt.disabled = hide;
    });
    if (darkOnly) {
      select.value = 'dark';
      theme.setMode('dark');
      localStorage.setItem(STORAGE_MODE, 'dark');
    }
  });
}

function syncSurfaceForUnivers(universName) {
  const root = document.documentElement;
  const raw = universName === 'family'
    || universName === 'storybook-parchment'
    || universName === 'atelier-black'
    || universName === 'atelier-noir';
  if (raw) root.setAttribute('data-nova-surface', 'raw');
  else if (root.getAttribute('data-nova-surface') === 'raw' && !root.hasAttribute('data-pg-force-univers')) {
    root.removeAttribute('data-nova-surface');
  }
}

function applyCanvasState(universName) {
  const canPale = theme.supportsCanvasPale(universName, theme.get());
  const stored = localStorage.getItem(STORAGE_CANVAS) || 'brand';

  if (canPale) {
    const next = stored === 'pale' ? 'pale' : 'brand';
    theme.setCanvas(next);
    if (next === 'pale') {
      localStorage.setItem(STORAGE_MODE, 'light');
      document.querySelectorAll('[data-pg-mode]').forEach((select) => {
        select.value = 'light';
      });
    }
  } else {
    theme.clearCanvas();
  }

  document.querySelectorAll('[data-pg-canvas]').forEach((select) => {
    select.hidden = !canPale;
    select.disabled = !canPale;
    select.setAttribute('aria-hidden', String(!canPale));
    select.value = canPale && stored === 'pale' ? 'pale' : 'brand';
  });
}

function syncCanvasForUnivers(universName) {
  applyCanvasState(universName);
  syncModeSelectForUnivers(universName);
  syncThemeChrome();
}

function syncPaletteForUnivers(universName) {
  const root = document.documentElement;
  const isPremium = theme.isPaletteUnivers(universName);
  syncSurfaceForUnivers(universName);

  if (isPremium) {
    const palette = localStorage.getItem(STORAGE_THEME)
      || root.dataset.novaTheme
      || DEFAULT_PALETTE;
    try {
      theme.set(palette);
      localStorage.setItem(STORAGE_THEME, palette);
    } catch {
      theme.set(DEFAULT_PALETTE);
      localStorage.setItem(STORAGE_THEME, DEFAULT_PALETTE);
    }
  } else if (root.dataset.novaTheme && !root.hasAttribute('data-pg-keep-theme')) {
    theme.clear();
  }

  document.querySelectorAll('[data-pg-theme]').forEach((select) => {
    select.hidden = !isPremium;
    select.disabled = !isPremium;
    select.setAttribute('aria-hidden', String(!isPremium));
    const current = theme.get() || localStorage.getItem(STORAGE_THEME) || DEFAULT_PALETTE;
    if ([...select.options].some((opt) => opt.value === current)) {
      select.value = current;
    }
  });

  syncCanvasForUnivers(universName);
}

function applyChrome() {
  const root = document.documentElement;
  applyUrlOverrides();
  ensureThemeChrome();

  const forceUnivers = root.hasAttribute('data-pg-force-univers') && root.dataset.novaUnivers;
  const storedUnivers = forceUnivers
    || localStorage.getItem(STORAGE_UNIVERS)
    || root.dataset.novaUnivers
    || 'swiss-minimal-light';
  let storedMode = localStorage.getItem(STORAGE_MODE) || root.dataset.novaMode || 'light';

  try {
    theme.setUnivers(storedUnivers);
  } catch {
    theme.setUnivers('swiss-minimal-light');
  }
  if (forceUnivers || useThemeChrome()) {
    localStorage.setItem(STORAGE_UNIVERS, theme.getUnivers() || storedUnivers);
  }

  const u = theme.getUnivers();
  if (u === 'atelier-black') storedMode = 'dark';

  theme.setMode(storedMode === 'system' ? 'system' : storedMode);
  syncPaletteForUnivers(theme.getUnivers());

  document.querySelectorAll('[data-pg-univers]').forEach((select) => {
    select.value = theme.getUnivers() || 'swiss-minimal-light';
    select.addEventListener('change', () => {
      const next = select.value;
      theme.setUnivers(next);
      localStorage.setItem(STORAGE_UNIVERS, next);
      syncPaletteForUnivers(next);
      if (useThemeChrome()) {
        location.search = themeQueryString({ univers: next }).slice(1);
      }
    });
  });

  document.querySelectorAll('[data-pg-theme]').forEach((select) => {
    select.addEventListener('change', () => {
      theme.set(select.value);
      localStorage.setItem(STORAGE_THEME, select.value);
      syncCanvasForUnivers(theme.getUnivers());
      if (useThemeChrome()) {
        location.search = themeQueryString({ theme: select.value, univers: 'premium' }).slice(1);
      }
    });
  });

  document.querySelectorAll('[data-pg-canvas]').forEach((select) => {
    select.addEventListener('change', () => {
      const value = select.value;
      theme.setCanvas(value);
      localStorage.setItem(STORAGE_CANVAS, value);
      if (value === 'pale') localStorage.setItem(STORAGE_MODE, 'light');
      syncThemeChrome();
    });
  });

  document.querySelectorAll('[data-pg-canvas-btn]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const value = btn.getAttribute('data-pg-canvas-btn') || 'brand';
      theme.setCanvas(value);
      localStorage.setItem(STORAGE_CANVAS, value);
      if (value === 'pale') {
        localStorage.setItem(STORAGE_MODE, 'light');
        document.querySelectorAll('[data-pg-mode]').forEach((select) => {
          select.value = 'light';
        });
      }
      document.querySelectorAll('[data-pg-canvas]').forEach((select) => {
        select.value = value;
      });
      syncThemeChrome();
    });
  });

  document.querySelectorAll('[data-pg-mode]').forEach((select) => {
    select.value = localStorage.getItem(STORAGE_MODE) || theme.getMode() || 'light';
    if (theme.getUnivers() === 'atelier-black') select.value = 'dark';
    select.addEventListener('change', () => {
      const next = select.value;
      theme.setMode(next);
      localStorage.setItem(STORAGE_MODE, next);
      /* Sombre ⇒ quitter le pale (CSS pale = light only) */
      if ((next === 'dark' || (next === 'system' && theme.getMode() === 'dark'))
        && theme.getCanvas() === 'pale') {
        theme.setCanvas('brand');
        localStorage.setItem(STORAGE_CANVAS, 'brand');
      }
      syncCanvasForUnivers(theme.getUnivers());
    });
  });

  syncThemeChrome();
}

function bindMenu() {
  document.querySelectorAll('[data-pg-menu-toggle]').forEach((btn) => {
    const id = btn.getAttribute('aria-controls');
    const menu = id ? document.getElementById(id) : null;
    if (!menu) return;
    btn.addEventListener('click', () => {
      const open = !menu.classList.contains('is-open');
      menu.classList.toggle('is-open', open);
      btn.setAttribute('aria-expanded', String(open));
    });
  });
}

function bindLists() {
  const pages = new Map();

  const findByAttr = (selector, attr, id) =>
    Array.from(document.querySelectorAll(selector)).find((el) => el.getAttribute(attr) === id);

  const updateList = (list, requestedPage = 1) => {
    if (!list?.id) return;
    const search = findByAttr('[data-pg-search]', 'data-pg-search', list.id);
    const filter = findByAttr('[data-pg-filter]', 'data-pg-filter', list.id);
    const term = search ? search.value.trim().toLowerCase() : '';
    const category = filter ? filter.value : 'all';
    const items = Array.from(list.querySelectorAll('[data-pg-item]'));
    const matching = items.filter((item) => {
      const okTerm = item.textContent.toLowerCase().includes(term);
      const cat = item.getAttribute('data-pg-category') || '';
      return okTerm && (category === 'all' || category === cat);
    });
    const size = Math.max(1, Number(list.getAttribute('data-pg-page-size')) || matching.length || 1);
    const pageCount = Math.max(1, Math.ceil(matching.length / size));
    const page = Math.min(Math.max(1, requestedPage), pageCount);
    const visible = new Set(matching.slice((page - 1) * size, page * size));
    items.forEach((item) => { item.hidden = !visible.has(item); });
    pages.set(list.id, page);

    const empty = findByAttr('[data-pg-empty]', 'data-pg-empty', list.id);
    if (empty) empty.hidden = matching.length > 0;

    const pagination = findByAttr('[data-pg-pagination]', 'data-pg-pagination', list.id);
    if (pagination) {
      const status = pagination.querySelector('[data-pg-pagination-status]');
      if (status) {
        status.textContent = matching.length ? `Page ${page} sur ${pageCount}` : 'Aucun résultat';
      }
      pagination.querySelectorAll('[data-pg-page]').forEach((button) => {
        const dir = button.getAttribute('data-pg-page');
        button.disabled =
          matching.length === 0 ||
          (dir === 'previous' && page === 1) ||
          (dir === 'next' && page === pageCount);
      });
    }
  };

  document.querySelectorAll('[data-pg-list]').forEach((list) => updateList(list, 1));

  document.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const id = target.getAttribute('data-pg-search') || target.getAttribute('data-pg-filter');
    if (!id) return;
    updateList(document.getElementById(id), 1);
  });

  document.addEventListener('change', (event) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const id = target.getAttribute('data-pg-filter');
    if (!id) return;
    updateList(document.getElementById(id), 1);
  });

  document.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('[data-pg-page]') : null;
    if (!button) return;
    const pagination = button.closest('[data-pg-pagination]');
    const id = pagination?.getAttribute('data-pg-pagination');
    if (!id) return;
    const current = pages.get(id) || 1;
    const next = button.getAttribute('data-pg-page') === 'next' ? current + 1 : current - 1;
    updateList(document.getElementById(id), next);
  });
}

function bindToast() {
  const region = document.querySelector('[data-pg-toast]');
  if (!region) return;
  let timer;
  const show = (message) => {
    region.textContent = message;
    region.classList.add('is-visible');
    clearTimeout(timer);
    timer = setTimeout(() => region.classList.remove('is-visible'), 2600);
  };
  document.addEventListener('click', (event) => {
    const trigger = event.target instanceof Element ? event.target.closest('[data-pg-toast-trigger]') : null;
    if (trigger) show(trigger.getAttribute('data-pg-toast-trigger') || 'Action effectuée.');
  });
  document.querySelectorAll('form[data-pg-form]').forEach((form) => {
    form.addEventListener('submit', (event) => {
      event.preventDefault();
      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }
      show(form.getAttribute('data-pg-success') || 'Formulaire valide.');
    });
  });
}

function injectHeroMarks() {
  document.querySelectorAll('[data-pg-hero-mark]').forEach((slot) => {
    if (slot.dataset.pgHeroMarkReady === '1') return;
    const label = slot.getAttribute('data-pg-hero-mark') || 'Nova · CSS';
    slot.dataset.pgHeroMarkReady = '1';
    slot.innerHTML = `
      <div class="nova-hero-mark" aria-hidden="true">
        <svg viewBox="0 0 320 320" xmlns="http://www.w3.org/2000/svg" focusable="false">
          <circle class="nova-hero-mark__glow" cx="160" cy="148" r="118"/>
          <circle class="nova-hero-mark__ring" cx="160" cy="148" r="96"/>
          <circle class="nova-hero-mark__ring nova-hero-mark__ring--soft" cx="160" cy="148" r="72"/>
          <rect class="nova-hero-mark__frame" x="58" y="58" width="204" height="204" rx="18"/>
          <line class="nova-hero-mark__rule" x1="86" y1="118" x2="234" y2="118"/>
          <line class="nova-hero-mark__rule" x1="86" y1="148" x2="234" y2="148"/>
          <line class="nova-hero-mark__rule" x1="86" y1="178" x2="198" y2="178"/>
          <path class="nova-hero-mark__star" d="M160 78 L164.2 90.8 L178 92.2 L167.4 101.2 L170.6 114.6 L160 107.4 L149.4 114.6 L152.6 101.2 L142 92.2 L155.8 90.8 Z"/>
          <circle class="nova-hero-mark__star-core" cx="160" cy="96" r="3.5"/>
          <text class="nova-hero-mark__letter" x="160" y="168" text-anchor="middle">N</text>
          <text class="nova-hero-mark__label" x="160" y="214" text-anchor="middle">${label.replace(/[<>&]/g, '')}</text>
          <text class="nova-hero-mark__mono" x="86" y="248">{ css }</text>
          <text class="nova-hero-mark__mono" x="168" y="248">theme × typo</text>
        </svg>
      </div>
      <span class="nova-sr-only">Marque Astral Nova CSS</span>`;
  });
}

/** Anciens liens premium.html / index.html hub → dossier ./ */
function rewriteLegacyLinks() {
  document.querySelectorAll('a[href]').forEach((link) => {
    const raw = link.getAttribute('href') || '';
    if (!raw || raw.startsWith('#') || raw.startsWith('mailto:') || raw.startsWith('http')) return;
    const path = raw.split('?')[0].replace(/^\.\//, '');
    if (
      path === 'premium.html'
      || path.endsWith('/premium.html')
      || path === 'index.html'
    ) {
      /* Ne pas réécrire les liens hors hub (ex. ancres internes) si déjà HUB_HOME */
      if (
        link.classList.contains('hub-brand')
        || link.classList.contains('hub-labbar__title')
        || link.classList.contains('pg-brand')
        || link.classList.contains('nova-footer-brand')
        || (link.textContent || '').includes('Accueil')
        || (link.textContent || '').includes('Hub Premium')
        || path === 'premium.html'
        || path.endsWith('/premium.html')
      ) {
        link.setAttribute('href', HUB_HOME);
      }
    }
  });

  document.querySelectorAll('.hub-brand[href], a[href="./index.html"]').forEach((link) => {
    const raw = link.getAttribute('href') || '';
    if (raw === './index.html' || raw === 'index.html') {
      link.setAttribute('href', HUB_HOME);
    }
  });
}

function ensureMotionStylesheet() {
  if (document.querySelector('link[data-nova-motion-css]')) {
    return;
  }
  const link = document.createElement('link');
  link.rel = 'stylesheet';
  link.href = '../../dist/nova-motion.css?v=16-162';
  link.dataset.novaMotionCss = '1';
  document.head.appendChild(link);
}

function isMotionWanted() {
  const params = hubParams();
  if (params.get('motion') === 'on') {
    return true;
  }
  if (params.get('motion') === 'off') {
    return false;
  }
  const stored = localStorage.getItem(STORAGE_MOTION);
  if (stored === 'on' || stored === 'off') {
    return stored === 'on';
  }
  return document.documentElement.getAttribute('data-nova-motion') === 'on';
}

function syncMotionQuery(on) {
  const url = new URL(window.location.href);
  url.searchParams.set('hub', '1');
  url.searchParams.set('motion', on ? 'on' : 'off');
  window.history.replaceState({}, '', `${url.pathname}${url.search}${url.hash}`);
}

function setMotionEnabled(on) {
  ensureMotionStylesheet();
  if (on) {
    localStorage.setItem(STORAGE_MOTION, 'on');
    motion.enable();
    motion.refresh();
  } else {
    localStorage.setItem(STORAGE_MOTION, 'off');
    motion.disable();
  }
  syncMotionQuery(on);
  document.querySelectorAll('[data-pg-motion-toggle]').forEach((btn) => {
    btn.setAttribute('aria-pressed', String(on));
    btn.textContent = on ? 'Motion on' : 'Motion off';
    btn.classList.toggle('nova-btn-primary', on);
    btn.classList.toggle('nova-btn-outline', !on);
  });
}

function bindMotionControls() {
  document.querySelectorAll('[data-pg-motion-toggle]').forEach((btn) => {
    if (btn.dataset.novaMotionBound) {
      return;
    }
    btn.dataset.novaMotionBound = '1';
    btn.addEventListener('click', () => {
      const next = document.documentElement.getAttribute('data-nova-motion') !== 'on';
      setMotionEnabled(next);
    });
  });

  const motionNav = document.querySelector('[data-pg-nav-motion]');
  if (motionNav) {
    motionNav.href = hrefWithTheme('motion.html');
    motionNav.setAttribute('aria-current', currentFile() === 'motion.html' ? 'page' : 'false');
  }

  const directionNav = document.querySelector('[data-pg-nav-direction]');
  if (directionNav) {
    directionNav.href = hrefWithTheme('direction.html');
    directionNav.setAttribute('aria-current', currentFile() === 'direction.html' ? 'page' : 'false');
  }
}

applyChrome();
rewriteLegacyLinks();
bindMenu();
bindLists();
bindToast();
injectHeroMarks();
createInteractions();
setMotionEnabled(isMotionWanted());
bindMotionControls();
