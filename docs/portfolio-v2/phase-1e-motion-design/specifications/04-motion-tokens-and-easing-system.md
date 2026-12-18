# 04 — Motion Tokens & Easing System

Exact machine-readable specification: [motion-tokens.json](../machine-readable/motion-tokens.json) (duplicated at [motion-tokens/](../machine-readable/motion-tokens.json)).

- **Asymmetric Timing:** Route exit transitions (`200ms`, `power2.in`) run faster than destination arrivals (`350ms`, `expo.out`).
- **Composited Whitelist:** Only `transform`, `opacity`, `clip-path`, and SVG `stroke-dashoffset` are animated by timelines. Theme switching uses CSS `background-color` and `color` (`250ms ease`, reduced to `0.01ms` under reduced motion).
- **Scrub Ease Rule:** Every continuous `scrub` trigger (`st-global-progress`, `st-hero-lattice-exit`, `st-experience-spine`, `st-work-horizontal-pin`, `st-footer-curtain`) enforces `ease: "none"`.
