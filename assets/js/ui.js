/* =============================================================================
   UI
   Behaviour layer: theme, header/progress, mobile nav, scroll-spy, reveal,
   project filters + dialog (with #project-<id> deep links), skill evidence
   panel, copy-to-clipboard, toast, print-to-PDF and footer metadata.
   Each init function is independent and safe to call once.
   ========================================================================== */
(function () {
  'use strict';

  const Site = window.Site;
  const { $, $$ } = Site;
  const UI = (Site.ui = {});
  const THEME_COLORS = { light: '#f6f8fb', dark: '#070c16' };
  const smooth = () => (Site.prefersReducedMotion() ? 'auto' : 'smooth');

  /* ---------- Theme ---------- */
  UI.initTheme = () => {
    const root = document.documentElement;
    const button = $('[data-theme-toggle]');
    const media = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

    const stored = () => {
      try {
        return localStorage.getItem('theme');
      } catch (e) {
        return null;
      }
    };

    const apply = (theme, persist) => {
      root.setAttribute('data-theme', theme);
      if (persist) {
        try {
          localStorage.setItem('theme', theme);
        } catch (e) {
          /* storage unavailable: the choice lasts for this page view */
        }
      }
      if (button) button.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
      $$('meta[name="theme-color"]').forEach((m) => m.setAttribute('content', THEME_COLORS[theme]));
      Site.emit('themechange', { theme });
    };

    apply(root.getAttribute('data-theme') === 'dark' ? 'dark' : 'light', false);

    if (button) {
      button.addEventListener('click', () => {
        root.classList.add('theme-anim');
        apply(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark', true);
        window.setTimeout(() => root.classList.remove('theme-anim'), 400);
      });
    }

    if (media && media.addEventListener) {
      media.addEventListener('change', (event) => {
        if (!stored()) apply(event.matches ? 'dark' : 'light', false);
      });
    }
  };

  /* ---------- Header state, reading progress, back-to-top ---------- */
  UI.initScroll = () => {
    const header = $('[data-header]');
    const bar = $('[data-progress]');
    const toTop = $('[data-to-top]');
    let queued = false;

    const update = () => {
      queued = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (header) header.classList.toggle('is-scrolled', y > 8);
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
      if (toTop) toTop.classList.toggle('is-visible', y > 900);
    };

    const request = () => {
      if (!queued) {
        queued = true;
        window.requestAnimationFrame(update);
      }
    };

    window.addEventListener('scroll', request, { passive: true });
    window.addEventListener('resize', request);
    request(); // first read happens in a frame, never as a forced synchronous layout

    if (toTop) {
      toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: smooth() });
        const brand = $('.brand');
        if (brand) brand.focus({ preventScroll: true });
      });
    }
  };

  /* ---------- Mobile navigation ---------- */
  UI.initNav = () => {
    const header = $('[data-header]');
    const toggle = $('[data-nav-toggle]');
    const list = $('[data-nav-list]');
    if (!header || !toggle || !list) return;
    const label = toggle.querySelector('.sr-only');
    const isOpen = () => toggle.getAttribute('aria-expanded') === 'true';

    const setOpen = (open) => {
      toggle.setAttribute('aria-expanded', String(open));
      header.classList.toggle('nav-open', open);
      if (label) label.textContent = open ? 'Close menu' : 'Open menu';
    };

    toggle.addEventListener('click', () => setOpen(!isOpen()));
    list.addEventListener('click', (event) => {
      if (event.target.closest('a')) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && isOpen()) {
        setOpen(false);
        toggle.focus();
      }
    });
    document.addEventListener('click', (event) => {
      if (isOpen() && !header.contains(event.target)) setOpen(false);
    });
    // Same query as the CSS breakpoint, so JS and CSS can never disagree.
    const mobile = window.matchMedia('(max-width: 899px)');
    if (mobile.addEventListener) {
      mobile.addEventListener('change', (event) => {
        if (!event.matches) setOpen(false);
      });
    }
  };

  /* ---------- Scroll-spy: highlights the section currently in view ---------- */
  UI.initScrollSpy = () => {
    if (!('IntersectionObserver' in window)) return;
    const links = $$('.site-nav__list a[href^="#"]');
    const targets = new Map();
    links.forEach((link) => {
      const section = document.getElementById(link.hash.slice(1));
      if (section && !section.hidden) targets.set(section, link);
    });
    const hero = document.getElementById('top');
    if (hero) targets.set(hero, null);

    // On very tall screens the last section may never reach the middle band:
    // at the bottom of the page, the last nav target always wins.
    const lastLink = [...targets.values()].filter(Boolean).pop();
    let current = null; // section link currently in the middle band

    const apply = () => {
      const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
      const active = atBottom && lastLink ? lastLink : current;
      links.forEach((l) => (l === active ? l.setAttribute('aria-current', 'true') : l.removeAttribute('aria-current')));
    };

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) current = targets.get(entry.target);
        });
        apply();
      },
      { rootMargin: '-45% 0px -50% 0px' }
    );
    targets.forEach((_, section) => observer.observe(section));

    let queued = false;
    window.addEventListener(
      'scroll',
      () => {
        if (queued) return;
        queued = true;
        window.requestAnimationFrame(() => {
          queued = false;
          apply();
        });
      },
      { passive: true }
    );
  };

  /* ---------- Reveal on scroll ---------- */
  UI.initReveal = () => {
    const items = $$('.reveal');
    const showAll = () => items.forEach((el) => el.classList.add('is-visible'));
    if (!('IntersectionObserver' in window) || Site.prefersReducedMotion()) {
      showAll();
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.06 }
    );
    items.forEach((el) => observer.observe(el));
    window.addEventListener('beforeprint', showAll);
  };

  /* ---------- Flash highlight for a jumped-to card ---------- */
  UI.flash = (target) => {
    const card = target.matches('[data-flash]') ? target : target.querySelector('[data-flash]');
    if (!card) return;
    card.classList.remove('is-flash');
    void card.offsetWidth; // restart the animation
    card.classList.add('is-flash');
    window.setTimeout(() => card.classList.remove('is-flash'), 1700);
  };

  /* ---------- Exact in-page navigation ----------
     Sections use `content-visibility: auto` so off-screen ones skip layout on
     load. Their estimated sizes would make anchor jumps land in the wrong
     place, so the first in-page navigation switches to full layout for good. */
  UI.fullLayout = () => document.documentElement.classList.add('cv-off');

  UI.initAnchors = () => {
    document.addEventListener(
      'click',
      (event) => {
        const link = event.target.closest('a[href^="#"]');
        if (link && link.getAttribute('href').length > 1) UI.fullLayout();
      },
      true
    );
    window.addEventListener('beforeprint', UI.fullLayout);
  };

  UI.jumpTo = (target) => {
    UI.fullLayout();
    target.classList.add('is-visible');
    // Centre short cards; align tall ones to the top (scroll-padding clears the
    // sticky header) so their title is never hidden.
    const header = $('[data-header]');
    const room = window.innerHeight - (header ? header.offsetHeight : 0) - 32;
    target.scrollIntoView({ behavior: smooth(), block: target.offsetHeight < room ? 'center' : 'start' });
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    target.focus({ preventScroll: true });
    UI.flash(target);
  };

  /* ---------- Projects: filters ---------- */
  UI.initProjects = () => {
    const grid = $('[data-project-grid]');
    if (!grid) return;
    const buttons = $$('[data-filter]');
    const status = $('[data-project-status]');
    const cards = $$('.project-card', grid);

    cards.forEach((card) => {
      card.style.viewTransitionName = card.id; // per-card morph when filtering
    });

    // `animate: false` updates the DOM synchronously, which callers that need
    // the result immediately (e.g. jumping to a card) rely on: view transitions
    // run their update callback asynchronously.
    const apply = (filter, animate = true) => {
      const run = () => {
        let shown = 0;
        cards.forEach((card) => {
          const match = filter === 'all' || card.dataset.categories.split(' ').includes(filter);
          card.hidden = !match;
          if (match) {
            shown += 1;
            card.classList.add('is-visible');
          }
        });
        buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.filter === filter)));
        if (status) status.textContent = `Showing ${shown} ${shown === 1 ? 'project' : 'projects'}`;
      };
      if (animate && document.startViewTransition && !Site.prefersReducedMotion()) document.startViewTransition(run);
      else run();
    };

    UI.resetProjectFilter = () => apply('all', false);
    buttons.forEach((button) => button.addEventListener('click', () => apply(button.dataset.filter)));
    grid.addEventListener('click', (event) => {
      const opener = event.target.closest('[data-project-open]');
      if (opener) UI.openProject(opener.dataset.projectOpen, opener);
    });
  };

  /* ---------- Project dialog (native <dialog>) ---------- */
  UI.initDialog = (content, index) => {
    const dialog = $('[data-dialog]');
    const body = $('[data-dialog-content]');
    if (!dialog || !body) return;
    let trigger = null;
    let returnHash = '#projects';
    let pressedOnBackdrop = false;
    // Interactive figures inside the dialog (assets/js/viz.js): one delegated listener.
    if (Site.viz && Site.viz.attach) Site.viz.attach(body);

    UI.openProject = (id, opener) => {
      const project = (content.projects || []).find((p) => p.id === id);
      if (!project) return;
      body.innerHTML = Site.render.projectDialog(project, content.projectCategories || [], index);
      trigger = opener || document.activeElement;
      // Remember where the URL pointed so closing restores it (not always #projects).
      if (!dialog.open) returnHash = location.hash.indexOf('#project-') === 0 ? '#projects' : location.hash;
      if (!dialog.open) {
        if (typeof dialog.showModal === 'function') dialog.showModal();
        else dialog.setAttribute('open', '');
      }
      body.scrollTop = 0;
      if (Site.viz && Site.viz.mount) Site.viz.mount(body);
      history.replaceState(null, '', `#project-${id}`);
    };

    const close = () => {
      if (typeof dialog.close === 'function') dialog.close();
      else {
        dialog.removeAttribute('open');
        dialog.dispatchEvent(new Event('close'));
      }
    };

    // A backdrop click must start and end on the dialog element itself; otherwise a
    // text selection dragged from the panel onto the backdrop would close it.
    dialog.addEventListener('pointerdown', (event) => {
      pressedOnBackdrop = event.target === dialog;
    });

    dialog.addEventListener('click', (event) => {
      if (event.target.closest('[data-dialog-close]')) {
        close();
        return;
      }
      if (event.target === dialog && pressedOnBackdrop) close();
      pressedOnBackdrop = false;
    });

    dialog.addEventListener('close', () => {
      if (location.hash.indexOf('#project-') === 0) {
        history.replaceState(null, '', returnHash || location.pathname + location.search);
      }
      if (trigger && document.contains(trigger)) trigger.focus({ preventScroll: true });
      trigger = null;
    });

    const fromHash = () => {
      const match = location.hash.match(/^#project-([\w-]+)$/);
      if (match && (content.projects || []).some((p) => p.id === match[1])) {
        const card = document.getElementById(`project-${match[1]}`);
        UI.openProject(match[1], card ? card.querySelector('[data-project-open]') : null);
      }
    };
    window.addEventListener('hashchange', fromHash);
    UI.openFromHash = fromHash;
  };

  /* ---------- Skills: evidence panel ---------- */
  UI.initSkills = (content, index) => {
    const panel = $('[data-skill-panel]');
    if (!panel) return;
    const status = $('[data-skill-status]');
    const buttons = $$('[data-skill]');
    const narrow = window.matchMedia('(max-width: 960px)'); // same as the one-column CSS breakpoint

    const select = (id, fromUser) => {
      const skill = index.byId[id];
      const entries = index.evidence[id] || [];
      buttons.forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.skill === id)));
      panel.innerHTML = Site.render.skillPanel(skill, entries);
      if (!fromUser) return;
      if (status) status.textContent = `${skill.name}: applied in ${entries.length} ${entries.length === 1 ? 'place' : 'places'}.`;
      // On one-column layouts the panel sits below the groups: bring it into view.
      if (narrow.matches) {
        const rect = panel.getBoundingClientRect();
        if (rect.top > window.innerHeight - 120 || rect.bottom < 0) panel.scrollIntoView({ behavior: smooth(), block: 'nearest' });
      }
    };

    buttons.forEach((button) => button.addEventListener('click', () => select(button.dataset.skill, true)));

    // Start with the featured skill (skills.featured in content.js) or, failing
    // that, the most evidenced one, so the panel is never empty.
    const ids = buttons.map((b) => b.dataset.skill);
    const featured = content.skills && content.skills.featured;
    const first = ids.includes(featured)
      ? featured
      : ids.sort((a, b) => (index.evidence[b] || []).length - (index.evidence[a] || []).length)[0];
    if (first) select(first, false);
    else panel.innerHTML = Site.render.skillPanel(null, []);

    panel.addEventListener('click', (event) => {
      const link = event.target.closest('[data-evidence-link]');
      // Leave modified clicks (new tab / window) to the browser.
      if (!link || event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const target = document.getElementById(link.hash.slice(1));
      if (!target) return;
      event.preventDefault();
      if (target.hidden && UI.resetProjectFilter) UI.resetProjectFilter();
      window.requestAnimationFrame(() => UI.jumpTo(target));
    });
  };

  /* ---------- Clipboard + toast ---------- */
  UI.toast = (message) => {
    const toast = $('[data-toast]');
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add('is-visible');
    window.clearTimeout(UI.toastTimer);
    UI.toastTimer = window.setTimeout(() => toast.classList.remove('is-visible'), 2400);
  };

  const copyText = (text) => {
    if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(text);
    return new Promise((resolve, reject) => {
      const area = document.createElement('textarea');
      area.value = text;
      area.setAttribute('readonly', '');
      area.style.position = 'fixed';
      area.style.opacity = '0';
      document.body.appendChild(area);
      area.select();
      const ok = document.execCommand && document.execCommand('copy');
      document.body.removeChild(area);
      if (ok) resolve();
      else reject(new Error('copy failed'));
    });
  };

  UI.initCopy = () => {
    document.addEventListener('click', (event) => {
      const button = event.target.closest('[data-copy]');
      // Busy flag is set synchronously so repeat clicks during the async copy are ignored.
      if (!button || button.dataset.busy) return;
      button.dataset.busy = 'true';
      const original = button.innerHTML;
      copyText(button.dataset.copy).then(
        () => {
          UI.toast('Copied to clipboard');
          button.innerHTML = Site.icon('check', 16);
          button.classList.add('is-done');
          window.setTimeout(() => {
            button.innerHTML = original;
            button.classList.remove('is-done');
            delete button.dataset.busy;
          }, 1600);
        },
        () => {
          UI.toast('Could not copy. Please select the text instead.');
          delete button.dataset.busy;
        }
      );
    });
  };

  /* ---------- Print / save as PDF ---------- */
  UI.initPrint = () => {
    document.addEventListener('click', (event) => {
      if (!event.target.closest('[data-print-cv]')) return;
      $$('.reveal').forEach((el) => el.classList.add('is-visible'));
      window.print();
    });
  };

  /* ---------- Footer metadata ---------- */
  UI.initFooter = (content) => {
    const year = $('[data-year]');
    if (year) year.textContent = String(new Date().getFullYear());
    const updated = $('[data-updated]');
    const value = content.meta && content.meta.lastUpdated;
    if (updated && value) {
      updated.setAttribute('datetime', Site.isoYM(value));
      updated.textContent = Site.formatYM(value, true);
    }
  };
})();
