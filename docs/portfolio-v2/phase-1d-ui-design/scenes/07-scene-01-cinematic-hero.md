# 07 — Scene 01: Cinematic Hero

**Screenshots:** [`desktop-1440-dark-hero.png`](../../../../design/high-fidelity/screenshots/desktop-1440-dark-hero.png) · [`desktop-1440-light-hero.png`](../../../../design/high-fidelity/screenshots/desktop-1440-light-hero.png) · [`mobile-390-dark-hero.png`](../../../../design/high-fidelity/screenshots/mobile-390-dark-hero.png)

* **Recommended Layout:** Composition A — `7 / 5` Asymmetric Split (`12-col` desktop); single-column stack on `<1024px`.
* **Mandatory Copy:** `MD Zafar Ansari // Bengaluru`, `Senior Web Developer & Automation Architect`, `ENGINEER. ARCHITECT. BUILDER.` (`<h1>`), concise summary, `Explore My Work →`, `Download Resume ↓`, scroll cue.
* **Motion-Ready States:** SSR HTML visible immediately (`opacity: 1`); `SplitText` (`<= 8` words) animates cleanly after mount; R3F `Modular Isometric Cube Lattice` mounts lazily; pointer tilt `±6°` & scroll depth scrub on desktop; static SVG fallback (`< 4 KB`) on mobile/WebGL-unavailable/reduced-motion.
