# 09 — Motion Design System

**Visual Reference Artifact:** [`visuals/08-motion-pattern-storyboard.svg`](../../../design/motion-storyboards/08-motion-pattern-storyboard.svg)

---

## 1. Motion Principles & Timing Tokens

Every animation serves **spatial continuity, hierarchy, narrative progression, or cause-and-effect**—never delaying initial content comprehension.

| Token | Duration | Easing | Usage |
| :--- | :---: | :--- | :--- |
| `motion.micro` | `150ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Button press, focus ring, icon shift |
| `motion.hover` | `200ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Hover surface/border transitions |
| `motion.standard` | `300ms` | `cubic-bezier(0.22, 1, 0.36, 1)` | Tabs, drawers, theme crossfade |
| `motion.reveal` | `600ms` | `cubic-bezier(0.16, 1, 0.3, 1)` (`expo.out`) | Scroll section & image clip-path reveals |
| `motion.cinematic` | `900ms` | `cubic-bezier(0.16, 1, 0.3, 1)` (`expo.out`) | Hero above-the-fold typography entrance |
| `motion.routeExit` | `200ms` | `cubic-bezier(0.4, 0, 1, 1)` | Asymmetric fast exit (`<= 250ms` per `motion.csv`) |
| `motion.routeEnter` | `350ms` | `cubic-bezier(0.16, 1, 0.3, 1)` | Destination page settle |
| `motion.staggerStep` | `50ms` | — | List/card stagger (max `8` children per trigger) |
| `motion.charStagger` | `15ms` | `expo.out` | `SplitText` hero headline chars (`<= 8` words) |
| `motion.scrub` | `0.8s` | `none` (linear scrub) | `ScrollTrigger` continuous camera/rail scrub |

---

## 2. Reusable Motion Pattern Library (15 Patterns)

| # | Pattern | Purpose & Trigger | Duration / Easing | Animated Props | Desktop vs. Mobile | Reduced-Motion Alternative |
| :-: | :--- | :--- | :--- | :--- | :--- | :--- |
| 1 | **Staggered Text Reveal** | Establish hierarchy on section entry (`top 85%`) | `500ms`, `power2.out`, `50ms` stagger | `opacity`, `translateY(20px→0)` | Same (max 8 items) | Immediate `opacity: 1, y: 0` |
| 2 | **Masked Typography (`SplitText`)** | Hero H1 precision entrance (`mount`) | `600ms`, `expo.out`, `15ms` char stagger | `opacity`, `y(20→0)`, `rotateX(-40→0)` | Line-level reveal on mobile (`<=8` words); `split.revert()` cleanup | Plain static text immediately visible |
| 3 | **Image Masking (`clip-path`)** | Editorial portrait & project thumbnail reveal (`top 80%`) | `700ms`, `expo.out` | `clip-path: inset(...)`, `scale(1.06→1)` | Identical | Immediate unclipped image |
| 4 | **Layered Parallax** | Subtle depth on image/bg containers only (`scrub`) | Scrubbed | `yPercent: 5–12%` (decorative only) | Disabled below `768px` | Disabled (`yPercent: 0`) |
| 5 | **Magnetic CTA** | Tactile invitation on 1–2 focal CTAs (`pointermove`) | `350ms`, `elastic.out(1, 0.4)` | `x`, `y` (`<= 0.3×`, max `12px`) | Disabled on touch (`pointer: coarse`) | Disabled (`0px` offset) |
| 6 | **Animated Counters** | Draw eye to verified CV metrics (`top 85%`) | `700ms`, `power2.out` | Numeric text interpolation (`tabular-nums`) | Identical; final value in DOM `aria-label` | Immediate final metric |
| 7 | **Scroll-Linked Timeline** | Visualize career progression (`scrub: 0.6`) | Scrubbed | Vertical spine `scaleY(0→1)` | Spine vertical on all viewports | Full static spine (`scaleY: 1`) |
| 8 | **Horizontal Project Rail** | Immersive case-study showcase (`pin + scrub: 0.8`) | Scrubbed | Track `translateX` | Active `>=1024px`; unpinned vertical stack `<1024px` | Vertical grid + zero pinning |
| 9 | **Sticky Content** | Keep role context pinned beside scrolling detail | Native CSS `sticky` | None (layout-native) | Sticky `>=1024px`; stacked `<1024px` | Identical (zero scroll-jacking) |
| 10 | **Pinned Sections (Capped <=1)** | Reserve exclusively for Desktop Horizontal Rail | Scrubbed | Track `translateX` | Desktop `>=1024px` only | Disabled completely |
| 11 | **Architecture Node Activation** | Clarify stack connections (`hover / click / focus`) | `250ms`, `power2.out` | Border color, opacity of unrelated nodes | Click/tap inspector on mobile | Instant state highlight |
| 12 | **Data-Flow Visualization** | Illustrate n8n/AI/API packet flow (`in-view`) | `2.4s` linear loop | SVG `stroke-dashoffset` | Pauses automatically offscreen + Pause/Play button | Static directional arrows |
| 13 | **Theme Transition** | Smooth Dark <-> Light switch (`toggle click`) | `250ms`, `ease` | `background-color`, `color`, `border-color` | Identical (pre-paint `<script>` prevents FOUC) | Instant token swap (`0ms`) |
| 14 | **Page Transition** | Continuity between Home & Case Study routes | `200ms` exit / `350ms` enter | Overlay `yPercent` or single `Flip` image pair | Simplified crossfade on mobile | Instant route swap (`<=100ms` fade) |
| 15 | **Footer Curtain Reveal** | Memorable closing signature (`bottom` scrub) | Scrubbed | Footer `yPercent` behind main shell | Active `>=1024px` only (focus-safe) | Static flow footer |

### Performance & Cleanup Rules
* Always scope animations with `useGSAP({ scope: containerRef })` and `gsap.matchMedia()` so breakpoint transitions (`<1024px` vs `>=1024px`) and `prefers-reduced-motion` revert cleanly.
* Release `will-change: transform` after entrance tweens settle.
* Content must never remain permanently `opacity: 0` if JS fails (`no-js` progressive enhancement fallback).
