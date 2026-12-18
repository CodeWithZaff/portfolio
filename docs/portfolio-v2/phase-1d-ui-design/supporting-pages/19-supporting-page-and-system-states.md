# 19 — Supporting Pages & System Fallback States

**Visual References:** [`404-1440-dark.png`](../../../../design/high-fidelity/screenshots/404-1440-dark.png) · [`../interaction-states/system-states-and-fallbacks.svg`](../../../../design/high-fidelity/system-states-and-fallbacks.svg)

* **Custom 404 (`404.html`):** `"HTTP 404 // ROUTE NOT FOUND — NODE UNMAPPED."` with immediate `Return Home →` and `Explore Work Archive` actions in both Dark & Light themes.
* **Privacy Page Evaluation:** **Not required initially** under the approved email-only contact strategy (`mailto:` + client-side clipboard copy, zero external form endpoints, zero tracking cookies). Add `/privacy/` only if analytics or a form service is enabled later.
* **System Fallbacks Covered:** WebGL unavailable (`<4KB` SVG lattice), missing/loading media (`16:9` sanitized schematic placeholder, `CLS = 0`), empty archive filter (`Reset Filters`), copy-email failure (`mailto:` fallback), resume unavailable (`Request Resume via Email`).
