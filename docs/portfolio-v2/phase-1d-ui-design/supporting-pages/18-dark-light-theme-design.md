# 18 — Dark Architectural & Light Editorial Theme Design

**Rendered Comparisons:** [`desktop-1440-dark-hero.png`](../../../../design/high-fidelity/screenshots/desktop-1440-dark-hero.png) vs. [`desktop-1440-light-hero.png`](../../../../design/high-fidelity/screenshots/desktop-1440-light-hero.png) · [`404-1440-dark.png`](../../../../design/high-fidelity/screenshots/404-1440-dark.png) vs. [`404-1440-light.png`](../../../../design/high-fidelity/screenshots/404-1440-light.png)

* **Browser Finding Caught & Fixed:** During initial Light screenshot testing, running theme resolution at the bottom of `<body>` caused a mid-transition cyan-to-teal frame on load. Moving theme attribute initialization into a pre-paint `<head>` script eliminated flash (FOUC) completely across all routes.
* **Independent Tuning:** Light Editorial mode swaps `#22D3EE` → `#0E7490` (`#FFFFFF` button text `5.36:1`), `#34D399` → `#047857` (`5.11:1`), and `#090C12` → `#F7F7F5` paper with `#FFFFFF` elevated cards (`#E2E4DE` borders).
