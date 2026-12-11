/**
 * Material 3 — effects (port material3-effects.js)
 * Ripple + onglets + bascule clair/sombre. Dépend de window.Nova (playground.js).
 */
const STORAGE_MODE = 'nova-pg-mode';

const reduceMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function novaTheme() {
  return window.Nova?.theme ?? null;
}

export function initMaterial3Tabs(root = document) {
  root.querySelectorAll('[data-pg-m3-tabs]').forEach((group) => {
    const tabs = [...group.querySelectorAll('[role="tab"]')];
    const panels = [...group.querySelectorAll('[role="tabpanel"]')];
    tabs.forEach((tab, index) => {
      tab.addEventListener('click', () => {
        tabs.forEach((t, i) => {
          const on = i === index;
          t.setAttribute('aria-selected', on ? 'true' : 'false');
          panels[i]?.classList.toggle('is-active', on);
          if (panels[i]) panels[i].hidden = !on;
        });
      });
    });
  });
}

export function initMaterial3Ripple(root = document) {
  if (reduceMotion()) return;
  root.addEventListener('pointerdown', (e) => {
    const target = e.target.closest('.nova-btn, .pg-m3-tab');
    if (!target || target.disabled) return;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement('span');
    ripple.className = 'nova-ripple';
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${e.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${e.clientY - rect.top - size / 2}px`;
    target.appendChild(ripple);
    ripple.addEventListener('animationend', () => ripple.remove());
  });
}

export function initMaterial3SchemeToggle(root = document) {
  root.querySelectorAll('[data-pg-m3-scheme]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const api = novaTheme();
      const current = api?.getMode?.() || document.documentElement.dataset.novaMode || 'light';
      const next = current === 'dark' ? 'light' : 'dark';
      if (api?.setMode) api.setMode(next);
      else document.documentElement.dataset.novaMode = next;
      localStorage.setItem(STORAGE_MODE, next);
    });
  });
}

export function initMaterial3Effects(root = document) {
  initMaterial3Tabs(root);
  initMaterial3Ripple(root);
  initMaterial3SchemeToggle(root);
}

initMaterial3Effects();
