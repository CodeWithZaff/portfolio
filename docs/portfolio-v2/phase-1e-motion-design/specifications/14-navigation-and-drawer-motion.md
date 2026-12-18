# 14 — Navigation, Header & Drawer Motion

**Storyboard:** [route-nav-micro-storyboard.svg](../../../../design/motion-storyboards/phase-1e/closing/route-nav-micro-storyboard.svg)

- **Sticky Header:** `72px` translucent architectural bar (`backdrop-filter: blur(12px)`) housing ZA monogram, desktop nav links, Resume action, `#motion-toggle` (`FX: Full` <-> `FX: Reduced`), `#theme-toggle`, and mobile trigger.
- **Mobile Drawer:** Opening `#mobile-menu-open` reveals `#mobile-drawer` (`role="dialog"`, `aria-modal="true"`), shifts focus to `#mobile-menu-close`, closes on link click or `Escape`, and restores focus to `#mobile-menu-open`. All interactive controls meet `>= 44px` minimum height.
- **Anchor Links:** Intercepted cleanly via `scrollToCoord()` so smooth Lenis scrolling lands reliably at section tops regardless of pinned spacers.
