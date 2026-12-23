/*
 * Shriradhakrishnasharnam Informatics — Shri Software Ecosystem
 * Copyright (C) 2026 B. R. Shriradhakrishnasharnam / Shriradhakrishnasharnam Informatics
 *
 * SPDX-License-Identifier: AGPL-3.0-or-later
 * See LICENSE for full AGPLv3 terms and NOTICE for trademark & commercial licensing.
 */

(() => {
  const THEME_KEY = 'srk_portal_theme';
  const THEMES = ['light', 'dark', 'grayscale'];
  const LIVE_BASE = 'https://shriradhakrishnasharnam-informatics.github.io/';
  const GH_BASE = 'https://github.com/Shriradhakrishnasharnam-Informatics/';

  const THEME_ICONS = {
    light: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="12" r="4"/><line x1="12" y1="2" x2="12" y2="5"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="4.93" y1="4.93" x2="7.05" y2="7.05"/><line x1="16.95" y1="16.95" x2="19.07" y2="19.07"/><line x1="2" y1="12" x2="5" y2="12"/><line x1="19" y1="12" x2="22" y2="12"/><line x1="4.93" y1="19.07" x2="7.05" y2="16.95"/><line x1="16.95" y1="7.05" x2="19.07" y2="4.93"/></svg>',
    dark: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>',
    grayscale: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="9"/><path d="M12 3a9 9 0 0 1 0 18z" fill="currentColor"/></svg>'
  };

  let activeFilter = 'all';
  let searchQuery = '';
  let deferredInstall = null;

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function applyTheme(theme) {
    const valid = THEMES.includes(theme) ? theme : 'light';
    document.documentElement.dataset.theme = valid;
    try { localStorage.setItem(THEME_KEY, valid); } catch (_) {}
    const host = document.getElementById('themeIconHost');
    if (host) host.innerHTML = THEME_ICONS[valid];
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.content = valid === 'dark' ? '#12100E' : (valid === 'grayscale' ? '#000000' : '#D84315');
    }
  }

  function renderDirectory() {
    const grid = document.getElementById('ecosystemGrid');
    if (!grid) return;
    const { PROJECTS, t, pick } = window.PortalI18n;
    const q = searchQuery.trim().toLowerCase();

    const filtered = PROJECTS.filter((p) => {
      const catOk = activeFilter === 'all' || p.category === activeFilter;
      if (!catOk) return false;
      if (!q) return true;
      const hay = [
        p.id,
        p.name.en, p.name.hi, p.name.sa,
        p.desc.en, p.desc.hi, p.desc.sa,
        p.platform.en
      ].join(' ').toLowerCase();
      return hay.includes(q);
    });

    if (!filtered.length) {
      grid.innerHTML = `<div class="empty-filter" style="grid-column:1 / -1;">${esc(t('noMatches'))}</div>`;
      return;
    }

    const extIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>';
    const codeIcon = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>';

    grid.innerHTML = filtered.map((p) => `
      <article class="project-card ${p.featured ? 'featured' : ''}">
        <div class="project-card-head">
          <span class="project-icon-box" style="--proj-color:${esc(p.color)}" aria-hidden="true">${p.icon}</span>
          <div class="project-title-group">
            <h3>${esc(pick(p.name))}</h3>
            <div class="project-slug">${esc(p.id)}</div>
          </div>
          <span class="platform-badge">${esc(pick(p.platform))}</span>
        </div>
        <p class="project-desc">${esc(pick(p.desc))}</p>
        <div class="project-actions">
          <a class="btn btn-primary btn-sm" href="${LIVE_BASE}${esc(p.id)}/" target="_blank" rel="noopener noreferrer">
            ${esc(t('launchLiveApp'))} ${extIcon}
          </a>
          <a class="btn btn-sm" href="${GH_BASE}${esc(p.id)}" target="_blank" rel="noopener noreferrer">
            ${codeIcon} ${esc(t('sourceCodeBtn'))}
          </a>
        </div>
      </article>
    `).join('');
  }

  function init() {
    // Theme init
    let savedTheme = 'light';
    try { savedTheme = localStorage.getItem(THEME_KEY) || 'light'; } catch (_) {}
    applyTheme(savedTheme);

    // Language init
    window.PortalI18n.applyDom();
    renderDirectory();

    // Language buttons
    document.querySelectorAll('.lang-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        window.PortalI18n.setLang(btn.dataset.lang);
        window.PortalI18n.applyDom();
        renderDirectory();
      });
    });

    // Theme cycler
    document.getElementById('themeCycleBtn').addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || 'light';
      const next = THEMES[(THEMES.indexOf(cur) + 1) % THEMES.length];
      applyTheme(next);
    });

    // Mobile drawer
    const menuBtn = document.getElementById('menuToggleBtn');
    const drawer = document.getElementById('mobileDrawer');
    menuBtn.addEventListener('click', () => {
      const open = drawer.classList.toggle('open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
    drawer.querySelectorAll('a').forEach((a) => {
      a.addEventListener('click', () => {
        drawer.classList.remove('open');
        menuBtn.setAttribute('aria-expanded', 'false');
      });
    });

    // Ecosystem filter pills
    document.querySelectorAll('.filter-pill').forEach((pill) => {
      pill.addEventListener('click', () => {
        activeFilter = pill.dataset.filter;
        document.querySelectorAll('.filter-pill').forEach((el) => {
          const active = el === pill;
          el.classList.toggle('active', active);
          el.setAttribute('aria-pressed', active ? 'true' : 'false');
        });
        renderDirectory();
      });
    });

    // Live keyword search
    const searchInput = document.getElementById('directorySearch');
    searchInput.addEventListener('input', () => {
      searchQuery = searchInput.value;
      renderDirectory();
    });

    // Optional PWA install button
    const installBtn = document.getElementById('portalInstallBtn');
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      deferredInstall = e;
      if (installBtn) installBtn.hidden = false;
    });
    if (installBtn) {
      installBtn.addEventListener('click', async () => {
        if (!deferredInstall) return;
        deferredInstall.prompt();
        await deferredInstall.userChoice;
        deferredInstall = null;
        installBtn.hidden = true;
      });
    }

    // Service Worker registration
    if ('serviceWorker' in navigator && location.protocol !== 'file:') {
      navigator.serviceWorker.register('./sw.js').catch(() => {});
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
