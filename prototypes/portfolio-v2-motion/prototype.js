// Phase 1E Isolated Motion Prototype Script
// Architecture: Single-owner GSAP 3 + ScrollTrigger + Lenis (autoRaf: false via gsap.ticker)
// Zero production Next.js / repo side-effects. Includes complete cleanup & deterministic fallback modes.

(function () {
  'use strict';

  const root = document.documentElement;
  const reduceMedia = window.matchMedia ? window.matchMedia('(prefers-reduced-motion: reduce)') : null;

  let lenis = null;
  let tickerFn = null;
  let mm = null;
  let globalCtx = null;
  let flowTween = null;
  let latticeFloatTween = null;
  let isFlowUserPaused = false;
  let isLatticeUserPaused = false;
  let isHeroInView = true;
  let isAutomationInView = false;
  let railTriggerRef = null;
  let activePanelIndex = 0;
  let fallbackScrollListener = null;
  const magneticCleanups = [];

  function isReducedMotion() {
    const attr = root.getAttribute('data-motion-mode');
    if (attr === 'reduced') return true;
    if (attr === 'full') return !!(reduceMedia && reduceMedia.matches && root.dataset.motionUserOverride !== 'true');
    return !!(reduceMedia && reduceMedia.matches);
  }

  function hasGSAP() {
    return typeof window.gsap !== 'undefined';
  }

  function hasScrollTrigger() {
    return hasGSAP() && typeof window.ScrollTrigger !== 'undefined';
  }

  function hasLenis() {
    return typeof window.Lenis !== 'undefined';
  }

  // ---------- 1. UI Controls (Theme, Motion Toggle, Drawer, Copy Email, Filters, Ecosystem, Pipeline) ----------

  const themeBtn = document.getElementById('theme-toggle');
  function setTheme(theme) {
    root.setAttribute('data-theme', theme);
    try { localStorage.setItem('p1e_theme', theme); } catch (_) {}
    if (themeBtn) {
      themeBtn.setAttribute('aria-pressed', String(theme === 'light'));
      themeBtn.textContent = theme === 'dark' ? '☀ Light' : '☾ Dark';
    }
  }
  setTheme(root.getAttribute('data-theme') || 'dark');
  if (themeBtn) {
    themeBtn.addEventListener('click', function () {
      setTheme((root.getAttribute('data-theme') || 'dark') === 'dark' ? 'light' : 'dark');
    });
  }

  const motionBtn = document.getElementById('motion-toggle');
  function updateMotionButtonUI() {
    const reduced = isReducedMotion();
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', String(reduced));
      motionBtn.textContent = reduced ? 'FX: Reduced' : 'FX: Full';
    }
  }

  function setReducedMotionMode(enableReduced, fromUser) {
    if (fromUser) root.dataset.motionUserOverride = 'true';
    root.setAttribute('data-motion-mode', enableReduced ? 'reduced' : 'full');
    try {
      if (fromUser) localStorage.setItem('p1e_motion', enableReduced ? 'reduced' : 'full');
    } catch (_) {}
    updateMotionButtonUI();
    destroyMotion();
    initMotion();
  }

  if (motionBtn) {
    updateMotionButtonUI();
    motionBtn.addEventListener('click', function () {
      setReducedMotionMode(!isReducedMotion(), true);
    });
  }

  if (reduceMedia && typeof reduceMedia.addEventListener === 'function') {
    reduceMedia.addEventListener('change', function () {
      if (root.dataset.motionUserOverride !== 'true') {
        root.setAttribute('data-motion-mode', reduceMedia.matches ? 'reduced' : 'full');
        updateMotionButtonUI();
        destroyMotion();
        initMotion();
      }
    });
  }

  // Mobile Drawer
  const openBtn = document.getElementById('mobile-menu-open');
  const closeBtn = document.getElementById('mobile-menu-close');
  const drawer = document.getElementById('mobile-drawer');
  if (openBtn && closeBtn && drawer) {
    const closeDrawer = function () {
      drawer.classList.remove('open');
      openBtn.setAttribute('aria-expanded', 'false');
      openBtn.focus();
    };
    openBtn.addEventListener('click', function () {
      drawer.classList.add('open');
      openBtn.setAttribute('aria-expanded', 'true');
      closeBtn.focus();
    });
    closeBtn.addEventListener('click', closeDrawer);
    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        drawer.classList.remove('open');
        openBtn.setAttribute('aria-expanded', 'false');
      });
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('open')) closeDrawer();
    });
  }

  // Copy Email
  const copyBtn = document.getElementById('copy-email-btn');
  const copyStatus = document.getElementById('copy-email-status');
  if (copyBtn && copyStatus) {
    copyBtn.addEventListener('click', async function () {
      try {
        if (navigator.clipboard) await navigator.clipboard.writeText('Zafaransari4347@gmail.com');
        copyStatus.textContent = '✓ Copied Zafaransari4347@gmail.com';
      } catch (_) {
        copyStatus.textContent = 'Copy unavailable — please use mailto link.';
      }
    });
  }

  // Ecosystem Interactive Focus / Dim
  const ecoNodes = Array.from(document.querySelectorAll('[data-eco-node]'));
  if (ecoNodes.length) {
    let lockedNode = null;
    const applyEcoHighlight = function (activeEl) {
      ecoNodes.forEach(function (n) {
        if (!activeEl) {
          n.classList.remove('is-active', 'is-dimmed');
        } else if (n === activeEl) {
          n.classList.add('is-active');
          n.classList.remove('is-dimmed');
        } else {
          n.classList.remove('is-active');
          n.classList.add('is-dimmed');
        }
      });
    };
    ecoNodes.forEach(function (node) {
      node.addEventListener('mouseenter', function () { if (!lockedNode) applyEcoHighlight(node); });
      node.addEventListener('mouseleave', function () { if (!lockedNode) applyEcoHighlight(null); });
      node.addEventListener('focus', function () { if (!lockedNode) applyEcoHighlight(node); });
      node.addEventListener('blur', function () { if (!lockedNode) applyEcoHighlight(null); });
      node.addEventListener('click', function () {
        lockedNode = lockedNode === node ? null : node;
        applyEcoHighlight(lockedNode);
      });
    });
  }

  // Automation Pipeline Controls + SVG Topology Switching
  const wfTabs = Array.from(document.querySelectorAll('[data-wf-tab]'));
  const pipeNodes = Array.from(document.querySelectorAll('[data-pipe-node]'));
  const inspector = document.getElementById('node-inspector-text');
  const pauseBtn = document.getElementById('pipeline-pause-btn');
  const latticePauseBtn = document.getElementById('lattice-pause-btn');

  function syncFlowPlayback() {
    if (!flowTween) return;
    if (document.hidden || isReducedMotion() || isFlowUserPaused || !isAutomationInView) {
      flowTween.pause();
    } else {
      flowTween.play();
    }
  }

  function syncLatticePlayback() {
    if (!latticeFloatTween) return;
    if (document.hidden || isReducedMotion() || isLatticeUserPaused || !isHeroInView) {
      latticeFloatTween.pause();
    } else {
      latticeFloatTween.play();
    }
  }

  document.addEventListener('visibilitychange', function () {
    syncFlowPlayback();
    syncLatticePlayback();
    if (hasGSAP()) {
      if (document.hidden) window.gsap.globalTimeline.pause();
      else window.gsap.globalTimeline.resume();
    }
  });

  if (latticePauseBtn) {
    latticePauseBtn.addEventListener('click', function () {
      isLatticeUserPaused = !isLatticeUserPaused;
      latticePauseBtn.setAttribute('aria-pressed', String(isLatticeUserPaused));
      latticePauseBtn.textContent = isLatticeUserPaused ? '▶ Play Lattice' : '⏸ Pause Lattice';
      syncLatticePlayback();
    });
  }

  wfTabs.forEach(function (tab) {
    tab.addEventListener('click', function () {
      wfTabs.forEach(function (t) { t.setAttribute('aria-selected', 'false'); });
      tab.setAttribute('aria-selected', 'true');
      const labels = (tab.getAttribute('data-wf-labels') || '').split('|');
      labels.forEach(function (lbl, idx) {
        const svgText = document.getElementById('svg-wf-' + idx);
        if (svgText && lbl) svgText.textContent = lbl;
      });
      if (inspector) inspector.textContent = tab.getAttribute('data-wf-desc') || '';
    });
  });

  pipeNodes.forEach(function (node) {
    node.addEventListener('click', function () {
      pipeNodes.forEach(function (n) { n.setAttribute('aria-pressed', 'false'); });
      node.setAttribute('aria-pressed', 'true');
      if (inspector) inspector.textContent = node.getAttribute('data-node-detail') || '';
    });
  });

  if (pauseBtn) {
    pauseBtn.addEventListener('click', function () {
      isFlowUserPaused = !isFlowUserPaused;
      pauseBtn.setAttribute('aria-pressed', String(isFlowUserPaused));
      pauseBtn.textContent = isFlowUserPaused ? '▶ Play Flow' : '⏸ Pause Flow';
      syncFlowPlayback();
    });
  }

  // Work Archive Filters
  const filterBtns = Array.from(document.querySelectorAll('[data-filter]'));
  const workCards = Array.from(document.querySelectorAll('[data-category]'));
  const emptyState = document.getElementById('archive-empty');
  const resetBtn = document.getElementById('archive-reset-btn');
  function applyArchiveFilter(cat) {
    filterBtns.forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-filter') === cat));
    });
    let visible = 0;
    workCards.forEach(function (c) {
      const match = cat === 'all' || c.getAttribute('data-category') === cat;
      c.style.display = match ? '' : 'none';
      if (match) visible++;
    });
    if (emptyState) emptyState.style.display = visible === 0 ? 'block' : 'none';
  }
  filterBtns.forEach(function (btn) {
    btn.addEventListener('click', function () { applyArchiveFilter(btn.getAttribute('data-filter')); });
  });
  if (resetBtn) {
    resetBtn.addEventListener('click', function () { applyArchiveFilter('all'); });
  }

  // ---------- 2. Horizontal Rail Navigation UI ----------

  const railDots = Array.from(document.querySelectorAll('[data-rail-index]'));
  const railPrev = document.getElementById('rail-prev');
  const railNext = document.getElementById('rail-next');
  const railReadout = document.getElementById('rail-index-readout');
  const railFill = document.getElementById('rail-progress-fill');
  const railPanels = Array.from(document.querySelectorAll('#rail-track .project-panel'));

  function updateRailUI(progress) {
    const count = railPanels.length || 5;
    const clamped = Math.max(0, Math.min(1, progress || 0));
    const idx = Math.min(count - 1, Math.round(clamped * (count - 1)));
    activePanelIndex = idx;
    if (railReadout) railReadout.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(count).padStart(2, '0');
    if (railFill) railFill.style.transform = 'scaleX(' + clamped.toFixed(4) + ')';
    railDots.forEach(function (dot, i) {
      dot.setAttribute('aria-current', String(i === idx));
    });
  }

  function scrollToCoord(y) {
    if (lenis && !isReducedMotion()) {
      lenis.scrollTo(y, { duration: 0.85 });
    } else {
      window.scrollTo({ top: y, behavior: isReducedMotion() ? 'auto' : 'smooth' });
    }
  }

  function goToPanel(index) {
    const count = railPanels.length || 5;
    const targetIdx = Math.max(0, Math.min(count - 1, index));
    if (railTriggerRef && typeof railTriggerRef.start === 'number' && typeof railTriggerRef.end === 'number') {
      const ratio = count > 1 ? targetIdx / (count - 1) : 0;
      const targetY = railTriggerRef.start + (railTriggerRef.end - railTriggerRef.start) * ratio;
      updateRailUI(ratio);
      scrollToCoord(targetY);
    } else if (railPanels[targetIdx]) {
      updateRailUI(count > 1 ? targetIdx / (count - 1) : 0);
      railPanels[targetIdx].scrollIntoView({ behavior: isReducedMotion() ? 'auto' : 'smooth', block: 'nearest' });
    }
  }

  railDots.forEach(function (dot) {
    dot.addEventListener('click', function () {
      goToPanel(Number(dot.getAttribute('data-rail-index')) || 0);
    });
  });
  if (railPrev) railPrev.addEventListener('click', function () { goToPanel(activePanelIndex - 1); });
  if (railNext) railNext.addEventListener('click', function () { goToPanel(activePanelIndex + 1); });

  // Keyboard access to horizontally offscreen panels inside desktop pinned showcase
  const workViewportEl = document.getElementById('work-viewport');
  railPanels.forEach(function (panel, idx) {
    panel.addEventListener('focusin', function () {
      if (workViewportEl) workViewportEl.scrollLeft = 0;
      if (railTriggerRef) {
        goToPanel(idx);
      }
    });
  });

  // Smooth anchor scrolling synchronized with Lenis or native fallback
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const href = anchor.getAttribute('href');
      if (!href || href === '#' || href === '#resume-pending') return;
      const target = document.querySelector(href);
      if (!target) return;
      e.preventDefault();
      const top = target.getBoundingClientRect().top + window.scrollY - 76;
      scrollToCoord(Math.max(0, top));
    });
  });

  // Route curtain transitions + bfcache pageshow reset
  const curtain = document.querySelector('.route-curtain');
  window.addEventListener('pageshow', function () {
    if (curtain) {
      curtain.style.transform = 'scaleY(0)';
    }
  });
  document.querySelectorAll('a[data-route-link]').forEach(function (link) {
    link.addEventListener('click', function (e) {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      const href = link.getAttribute('href');
      if (!href || href.startsWith('#') || href.startsWith('http')) return;
      if (isReducedMotion() || !hasGSAP() || !curtain) return;
      e.preventDefault();
      window.gsap.set(curtain, { transformOrigin: 'bottom center' });
      window.gsap.to(curtain, {
        scaleY: 1,
        duration: 0.2,
        ease: 'power2.in',
        onComplete: function () { window.location.href = href; }
      });
    });
  });

  // ---------- 3. Motion Subsystem Setup & Full Teardown ----------

  function setImmediateVisibleState() {
    root.classList.remove('motion-pin-active');
    const clearEls = document.querySelectorAll(
      '#hero .eyebrow, #hero .hero-role, #hero .hero-word, #hero .lead, #hero .cta-row .btn, #hero .scroll-cue, ' +
      '#hero .lattice-svg, #hero .lattice-inner-group, #identity .portrait-placeholder, #identity .pillars-list li, ' +
      '#impact .impact-cell, #systems .eco-group, #contact .closing-line-inner, .site-footer .footer-inner'
    );
    clearEls.forEach(function (el) {
      el.style.opacity = '';
      el.style.transform = '';
      el.style.clipPath = '';
    });
    const spine = document.querySelector('#experience .timeline-spine-fill');
    if (spine) spine.style.transform = 'scaleY(1)';
    document.querySelectorAll('#impact .impact-num[data-counter-target]').forEach(function (el) {
      el.textContent = el.getAttribute('aria-label') || el.textContent;
    });
    updateRailUI(0);
  }

  function initFallbackProgress() {
    const bar = document.querySelector('.progress-bar');
    if (!bar) return;
    const onScroll = function () {
      const docH = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const ratio = Math.max(0, Math.min(1, window.scrollY / docH));
      bar.style.transform = 'scaleX(' + ratio.toFixed(4) + ')';
    };
    fallbackScrollListener = onScroll;
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  function setupMagneticButtons() {
    if (isReducedMotion() || !hasGSAP()) return;
    const canHover = window.matchMedia && window.matchMedia('(min-width: 1024px) and (pointer: fine)').matches;
    if (!canHover) return;
    const gsap = window.gsap;
    const targets = document.querySelectorAll('[data-magnetic]');
    targets.forEach(function (el) {
      const qx = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3.out' });
      const qy = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3.out' });
      const onMove = function (e) {
        const rect = el.getBoundingClientRect();
        const cx = rect.left + rect.width / 2;
        const cy = rect.top + rect.height / 2;
        const dx = Math.max(-12, Math.min(12, (e.clientX - cx) * 0.25));
        const dy = Math.max(-12, Math.min(12, (e.clientY - cy) * 0.25));
        qx(dx);
        qy(dy);
      };
      const onLeave = function () {
        gsap.to(el, { x: 0, y: 0, duration: 0.45, ease: 'elastic.out(1, 0.45)', overwrite: 'auto' });
      };
      el.addEventListener('mousemove', onMove);
      el.addEventListener('mouseleave', onLeave);
      magneticCleanups.push(function () {
        el.removeEventListener('mousemove', onMove);
        el.removeEventListener('mouseleave', onLeave);
        gsap.set(el, { clearProps: 'x,y' });
      });
    });
  }

  function destroyMotion() {
    while (magneticCleanups.length) {
      try { magneticCleanups.pop()(); } catch (_) {}
    }
    if (fallbackScrollListener) {
      window.removeEventListener('scroll', fallbackScrollListener);
      fallbackScrollListener = null;
    }
    if (flowTween) {
      try { flowTween.kill(); } catch (_) {}
      flowTween = null;
    }
    if (latticeFloatTween) {
      try { latticeFloatTween.kill(); } catch (_) {}
      latticeFloatTween = null;
    }
    railTriggerRef = null;
    if (mm) {
      try { mm.revert(); } catch (_) {}
      mm = null;
    }
    if (globalCtx) {
      try { globalCtx.revert(); } catch (_) {}
      globalCtx = null;
    }
    if (tickerFn && hasGSAP()) {
      try { window.gsap.ticker.remove(tickerFn); } catch (_) {}
      tickerFn = null;
    }
    if (lenis) {
      try { lenis.destroy(); } catch (_) {}
      lenis = null;
    }
    if (hasScrollTrigger()) {
      try {
        window.ScrollTrigger.getAll().forEach(function (st) { st.kill(true); });
        window.ScrollTrigger.clearScrollMemory();
      } catch (_) {}
    }
    // Guarantee zero orphaned pin spacers
    document.querySelectorAll('.pin-spacer').forEach(function (spacer) {
      if (spacer.parentNode) {
        while (spacer.firstChild) spacer.parentNode.insertBefore(spacer.firstChild, spacer);
        spacer.parentNode.removeChild(spacer);
      }
    });
    setImmediateVisibleState();
  }

  function initMotion() {
    updateMotionButtonUI();

    if (isReducedMotion()) {
      setImmediateVisibleState();
      initFallbackProgress();
      return;
    }

    if (!hasGSAP() || !hasScrollTrigger()) {
      // Missing GSAP or ScrollTrigger fallback
      setImmediateVisibleState();
      initFallbackProgress();
      return;
    }

    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    function startLenis() {
      if (!hasLenis() || lenis || isReducedMotion()) return;
      lenis = new window.Lenis({
        lerp: 0.1,
        smoothWheel: true,
        autoRaf: false
      });
      lenis.on('scroll', ScrollTrigger.update);
      tickerFn = function (time) {
        if (lenis) lenis.raf(time * 1000);
      };
      gsap.ticker.add(tickerFn);
      gsap.ticker.lagSmoothing(0);
    }

    function stopLenis() {
      if (tickerFn) {
        try { gsap.ticker.remove(tickerFn); } catch (_) {}
        tickerFn = null;
      }
      if (lenis) {
        try { lenis.destroy(); } catch (_) {}
        lenis = null;
      }
    }

    globalCtx = gsap.context(function () {
      // Route arrival reveal
      if (curtain) {
        gsap.set(curtain, { scaleY: 0 });
      }

      // Global scroll progress bar (GPU scaleX)
      const progBar = document.querySelector('.progress-bar');
      if (progBar) {
        gsap.fromTo(progBar, { scaleX: 0 }, {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: { id: 'st-global-progress', trigger: document.body, start: 'top top', end: 'bottom bottom', scrub: true }
        });
      }

      // Scene 01: Hero Choreography
      const heroWords = document.querySelectorAll('#hero .hero-word, main .hero-word');
      if (heroWords.length) {
        const tlHero = gsap.timeline({ defaults: { ease: 'expo.out' } });
        tlHero
          .from('#hero .eyebrow, #hero .hero-role', { y: 14, opacity: 0, duration: 0.35, stagger: 0.05, clearProps: 'transform,opacity' }, 0)
          .from(heroWords, { yPercent: 100, opacity: 0, duration: 0.55, stagger: 0.07, clearProps: 'transform,opacity' }, 0.06)
          .from('#hero .lead, main .lead', { y: 14, opacity: 0, duration: 0.4, clearProps: 'transform,opacity' }, 0.24)
          .from('#hero .cta-row .btn, #hero .scroll-cue', { y: 12, opacity: 0, duration: 0.38, stagger: 0.05, clearProps: 'transform,opacity' }, 0.32);
        if (document.querySelector('#hero .lattice-svg')) {
          tlHero.from('#hero .lattice-svg', { scale: 0.94, opacity: 0, duration: 0.65, clearProps: 'transform,opacity' }, 0.1);
          latticeFloatTween = gsap.to('#hero .lattice-inner-group', {
            y: -6, rotation: 1.2, duration: 4.2, ease: 'sine.inOut', repeat: -1, yoyo: true, transformOrigin: '50% 50%'
          });
          isHeroInView = true;
          syncLatticePlayback();
          ScrollTrigger.create({
            id: 'st-hero-visibility',
            trigger: '#hero',
            start: 'top bottom',
            end: 'bottom top',
            onEnter: function () { isHeroInView = true; syncLatticePlayback(); },
            onLeave: function () { isHeroInView = false; syncLatticePlayback(); },
            onEnterBack: function () { isHeroInView = true; syncLatticePlayback(); },
            onLeaveBack: function () { isHeroInView = false; syncLatticePlayback(); }
          });
        }
      }

      // Scene 02: Identity clip reveal + stagger
      if (document.querySelector('#identity')) {
        const tlId = gsap.timeline({
          scrollTrigger: { id: 'st-identity-reveal', trigger: '#identity', start: 'top 82%', once: true }
        });
        tlId
          .from('#identity .portrait-placeholder', { clipPath: 'inset(0 0 100% 0)', scale: 1.04, duration: 0.65, ease: 'expo.out', clearProps: 'clipPath,transform' }, 0)
          .from('#identity .pillars-list li', { y: 18, opacity: 0, duration: 0.45, stagger: 0.06, ease: 'power2.out', clearProps: 'transform,opacity' }, 0.1);
      }

      // Scene 03: Impact tabular counters
      if (document.querySelector('#impact')) {
        gsap.from('#impact .impact-cell', {
          y: 16, opacity: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { id: 'st-impact-counters', trigger: '#impact', start: 'top 85%', once: true,
            onEnter: function () {
              document.querySelectorAll('#impact .impact-num[data-counter-target]').forEach(function (el) {
                const target = parseFloat(el.getAttribute('data-counter-target') || '0');
                const dec = parseInt(el.getAttribute('data-counter-decimals') || '0', 10);
                const suffix = el.getAttribute('data-counter-suffix') || '';
                const obj = { val: 0 };
                gsap.to(obj, {
                  val: target, duration: 0.65, ease: 'power2.out',
                  onUpdate: function () { el.textContent = obj.val.toFixed(dec) + suffix; },
                  onComplete: function () { el.textContent = el.getAttribute('aria-label') || (target.toFixed(dec) + suffix); }
                });
              });
            }
          }
        });
      }

      // Scene 04: Experience timeline vertical spine scrub
      const spine = document.querySelector('#experience .timeline-spine-fill');
      if (spine) {
        gsap.fromTo(spine, { scaleY: 0 }, {
          scaleY: 1, ease: 'none',
          scrollTrigger: { id: 'st-experience-spine', trigger: '#experience .timeline-list', start: 'top 75%', end: 'bottom 65%', scrub: 0.6 }
        });
      }

      // Scene 06: Ecosystem grid entrance
      if (document.querySelector('#systems')) {
        gsap.from('#systems .eco-group', {
          y: 16, opacity: 0, duration: 0.45, stagger: 0.05, ease: 'power2.out', clearProps: 'transform,opacity',
          scrollTrigger: { id: 'st-ecosystem-grid', trigger: '#systems', start: 'top 82%', once: true }
        });
      }

      // Scene 07: Automation SVG packet loop controlled by ScrollTrigger in-view + Pause toggle
      const packetPaths = document.querySelectorAll('#automation .pipe-packet-path');
      if (packetPaths.length) {
        flowTween = gsap.fromTo(packetPaths, { strokeDashoffset: 48 }, {
          strokeDashoffset: 0, duration: 2.4, ease: 'none', repeat: -1, paused: true
        });
        ScrollTrigger.create({
          id: 'st-automation-visibility',
          trigger: '#automation',
          start: 'top bottom',
          end: 'bottom top',
          onEnter: function () { isAutomationInView = true; syncFlowPlayback(); },
          onLeave: function () { isAutomationInView = false; syncFlowPlayback(); },
          onEnterBack: function () { isAutomationInView = true; syncFlowPlayback(); },
          onLeaveBack: function () { isAutomationInView = false; syncFlowPlayback(); }
        });
      }

      // Scene 08: Closing reveal
      if (document.querySelector('#contact .closing-line-inner')) {
        gsap.from('#contact .closing-line-inner', {
          yPercent: 100, opacity: 0, duration: 0.55, stagger: 0.08, ease: 'expo.out', clearProps: 'transform,opacity',
          scrollTrigger: { id: 'st-closing-reveal', trigger: '#contact', start: 'top 84%', once: true }
        });
      }
    });

    // Responsive matchMedia boundaries (Desktop >= 1024px vs Mobile/Tablet < 1024px)
    mm = gsap.matchMedia();

    mm.add('(min-width: 1024px)', function () {
      startLenis();
      const stage = document.querySelector('#work .work-pin-stage');
      const viewport = document.getElementById('work-viewport');
      const track = document.getElementById('rail-track');

      if (stage && viewport && track) {
        root.classList.add('motion-pin-active');
        // Force synchronous style recalc before measuring horizontalTravel
        const getTravel = function () {
          return Math.max(0, track.scrollWidth - viewport.clientWidth);
        };
        const tween = gsap.to(track, {
          x: function () { return -getTravel(); },
          ease: 'none',
          scrollTrigger: {
            id: 'st-work-horizontal-pin',
            trigger: stage,
            start: 'top top',
            end: function () { return '+=' + Math.max(1, getTravel()); },
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            refreshPriority: 1,
            scrub: 0.8,
            invalidateOnRefresh: true,
            onUpdate: function (self) {
              updateRailUI(self.progress);
            }
          }
        });
        railTriggerRef = tween.scrollTrigger;
      }

      // Hero lattice scroll parallax on desktop
      if (document.querySelector('#hero .lattice-svg')) {
        gsap.to('#hero .lattice-svg', {
          yPercent: -8, rotation: 4, ease: 'none',
          scrollTrigger: { id: 'st-hero-lattice-exit', trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.5 }
        });
      }

      // Footer subtle curtain glide on desktop
      const footerInner = document.querySelector('.site-footer .footer-inner');
      if (footerInner) {
        gsap.fromTo(footerInner, { yPercent: -12, opacity: 0.75 }, {
          yPercent: 0, opacity: 1, ease: 'none',
          scrollTrigger: { id: 'st-footer-curtain', trigger: '.site-footer', start: 'top bottom', end: 'bottom bottom', scrub: 0.4 }
        });
      }

      return function cleanupDesktop() {
        stopLenis();
        root.classList.remove('motion-pin-active');
        railTriggerRef = null;
        if (track) gsap.set(track, { clearProps: 'x,transform' });
      };
    });

    mm.add('(max-width: 1023px)', function () {
      stopLenis();
      root.classList.remove('motion-pin-active');
      railTriggerRef = null;
      updateRailUI(0);
    });

    setupMagneticButtons();
    ScrollTrigger.sort();
    ScrollTrigger.refresh();
  }

  // Initialize cleanly once DOM & deferred scripts are ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initMotion);
  } else {
    initMotion();
  }

  // Deterministic QA inspection hook (prototype-only)
  window.__PORTFOLIO_MOTION__ = {
    getState: function () {
      const sts = hasScrollTrigger() ? window.ScrollTrigger.getAll() : [];
      const track = document.getElementById('rail-track');
      const viewport = document.getElementById('work-viewport');
      const horizontalTravel = (track && viewport) ? Math.max(0, track.scrollWidth - viewport.clientWidth) : 0;
      return {
        gsapLoaded: hasGSAP(),
        scrollTriggerLoaded: hasScrollTrigger(),
        lenisLoaded: hasLenis(),
        lenisActive: Boolean(lenis),
        reducedMotion: isReducedMotion(),
        motionPinActiveClass: root.classList.contains('motion-pin-active'),
        scrollTriggerCount: sts.length,
        scrollTriggerIds: sts.map(function (s) { return s.vars && s.vars.id ? s.vars.id : 'anon'; }),
        pinSpacerCount: document.querySelectorAll('.pin-spacer').length,
        horizontalTravel: horizontalTravel,
        activePanelIndex: activePanelIndex,
        flowUserPaused: isFlowUserPaused,
        flowTweenPaused: flowTween ? flowTween.paused() : true,
        automationInView: isAutomationInView,
        latticeUserPaused: isLatticeUserPaused,
        latticeTweenPaused: latticeFloatTween ? latticeFloatTween.paused() : true,
        heroInView: isHeroInView,
        tabHidden: Boolean(document.hidden)
      };
    },
    destroy: destroyMotion,
    reinit: function () { destroyMotion(); initMotion(); },
    setReducedMotion: function (flag) { setReducedMotionMode(Boolean(flag), true); },
    goToPanel: goToPanel
  };
})();
