// Phase 1D Isolated Design Prototype Script (zero GSAP/Three.js production code)
(function () {
  const root = document.documentElement;
  const themeBtn = document.getElementById('theme-toggle');
  const setTheme = (theme) => {
    root.setAttribute('data-theme', theme);
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
      themeBtn.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
    }
  };
  const paramTheme = new URLSearchParams(window.location.search).get('theme');
  if (paramTheme === 'light' || paramTheme === 'dark') setTheme(paramTheme);
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const current = root.getAttribute('data-theme') || 'dark';
      setTheme(current === 'dark' ? 'light' : 'dark');
    });
  }

  // Mobile drawer
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  if (openBtn && closeBtn && drawer) {
    openBtn.addEventListener('click', () => {
      drawer.classList.add('open');
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    });
    const closeDrawer = () => {
      drawer.classList.remove('open');
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    };
    closeBtn.addEventListener('click', closeDrawer);
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
  }

  // Copy email
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-email-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async () => {
      try {
        if (navigator.clipboard) await navigator.clipboard.writeText('Zafaransari4347@gmail.com');
        copyStatus.textContent = '✓ Copied Zafaransari4347@gmail.com';
      } catch {
        copyStatus.textContent = 'Copy unavailable — please use mailto link.';
      }
    });
  }

  // Pipeline workflow tabs & node selection
  const tabs = document.querySelectorAll('[data-wf-tab]');
  const nodes = document.querySelectorAll('[data-pipe-node]');
  const inspector = document.getElementById('node-inspector-text');
  const pauseBtn = document.getElementById('pipeline-pause-btn');

  tabs.forEach((tab) => {
    tab.addEventListener('click', () => {
      tabs.forEach((t) => t.setAttribute('aria-selected', 'false'));
      tab.setAttribute('aria-selected', 'true');
      if (inspector) inspector.textContent = tab.getAttribute('data-wf-desc') || '';
    });
  });

  nodes.forEach((node) => {
    node.addEventListener('click', () => {
      nodes.forEach((n) => n.setAttribute('aria-pressed', 'false'));
      node.setAttribute('aria-pressed', 'true');
      if (inspector) inspector.textContent = node.getAttribute('data-node-detail') || '';
    });
  });

  if (pauseBtn) {
    pauseBtn.addEventListener('click', () => {
      const paused = pauseBtn.getAttribute('aria-pressed') === 'true';
      pauseBtn.setAttribute('aria-pressed', String(!paused));
      pauseBtn.textContent = paused ? '⏸ Pause Flow' : '▶ Play Flow';
    });
  }

  // Archive filter (/work/)
  const filterBtns = document.querySelectorAll('[data-filter]');
  const workCards = document.querySelectorAll('[data-category]');
  const emptyState = document.getElementById('archive-empty');
  filterBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const cat = btn.getAttribute('data-filter');
      filterBtns.forEach((b) => b.setAttribute('aria-pressed', 'false'));
      btn.setAttribute('aria-pressed', 'true');
      let visible = 0;
      workCards.forEach((c) => {
        const match = cat === 'all' || c.getAttribute('data-category') === cat;
        c.style.display = match ? '' : 'none';
        if (match) visible++;
      });
      if (emptyState) emptyState.style.display = visible === 0 ? 'block' : 'none';
    });
  });
})();
