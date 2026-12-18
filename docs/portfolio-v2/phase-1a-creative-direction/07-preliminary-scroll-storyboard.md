# 07 — Preliminary Scroll Storyboard

**Scope:** High-level narrative and interaction arc across the portfolio landing experience (8 primary scenes). Detailed keyframe choreography, easing curves, and token timings are reserved for Phase 1B/1C.

---

## Scene 1 — Cinematic Introduction (Hero)

* **Narrative Purpose:** Establish MD Zafar Ansari's senior positioning (*Senior Web Developer & Automation Architect*, `3.5+ years`) and immediate engineering authority within 2 seconds.
* **Visual Composition:** Asymmetric 12-column editorial split: oversized kinetic display headline on the left (`8 cols`), subtle architectural WebGL wireframe / node sculpture on the right (`4 cols`), framed by `1px` architectural gridlines and a slim scroll cue.
* **Primary Motion Concept:** Masked headline line-reveal + subtle WebGL ambient vertex/node drift reacting gently to pointer position + magnetic primary CTA.
* **Scroll Interaction:** Initial load entrance (`< 900ms` total); on early scroll down, WebGL camera shifts gently (`scrub: 1`) while hero gridlines compress cleanly into the sticky header threshold.
* **Content Hierarchy:** Role eyebrow (`Senior Web Developer & Automation Architect`) → Primary statement H1 → 1-sentence value prop → Primary CTA (`Explore Case Studies`) + Secondary CTA (`Download CV`).
* **Desktop vs. Mobile:** Desktop uses 2-column split + live R3F canvas (`dpr <= 2`); Mobile (`<768px`) stacks vertically and swaps the live WebGL canvas for a lightweight SVG/CSS architectural motif or paused low-poly frame to protect LCP and battery.
* **Accessibility Considerations:** Content readable immediately in SSR HTML; no blocking preloader; under `prefers-reduced-motion: reduce)`, headlines render immediately without mask motion and WebGL pauses on static frame.
* **Estimated Complexity:** Medium–High (`Next.js + GSAP + R3F`).
* **Potential Performance Risks:** WebGL bundle blocking LCP — mitigated via `next/dynamic(..., { ssr: false })` and `priority` font/LCP loading before canvas mount.

---

## Scene 2 — Professional Identity & Engineering Ethos (About)

* **Narrative Purpose:** Bridge frontend craft with backend microservices, Headless WordPress ecosystems, and business automation ownership.
* **Visual Composition:** Editorial 2-column magazine spread: portrait with restrained monochrome/duotone editorial crop + `clip-path` wipe (`4 cols`) paired with structured narrative manifesto and 4 core practice pillars (`8 cols`), separated from Scene 1 by a hairline ticker/divider.
* **Primary Motion Concept:** Scroll-triggered `clip-path` portrait mask reveal + subtle text line-stagger (`power2.out`) + portrait parallax (`yPercent: -8` max on desktop).
* **Scroll Interaction:** Triggers once on viewport entry (`top 80%`); parallax limited to image container only.
* **Content Hierarchy:** Section index (`01 / IDENTITY`) → Lead architectural thesis → Concise CV-grounded bio → 4 Practice Pillars (`Headless CMS`, `Microservices`, `AI Automation`, `QA & DevOps`).
* **Desktop vs. Mobile:** Desktop side-by-side offset editorial spread; Mobile single-column stack with portrait centered cleanly and zero parallax.
* **Accessibility Considerations:** Meaningful `alt` text on portrait; zero parallax on body copy; crisp `>= 4.5:1` foreground contrast.
* **Estimated Complexity:** Low–Medium.
* **Potential Performance Risks:** Image decode jank — mitigated via pre-sized WebP/AVIF asset.

---

## Scene 3 — Business Impact & Verified Achievements

* **Narrative Purpose:** Deliver immediate recruiter and hiring-manager proof using strictly CV-verified scale metrics.
* **Visual Composition:** Wide horizontal architectural ledger/band featuring **4–5 bold typographic metric columns** separated by vertical hairlines (`3.5+ Years`, `50+ Landing Pages`, `69 Forms → Salesforce`, `99.9% Uptime`, `5 E-Commerce Builds`) with concise context captions beneath each.
* **Primary Motion Concept:** Scroll-triggered tabular number count-up (`tabular-nums`) synced with subtle hairline rule draw (`scaleX: 0 → 1`).
* **Scroll Interaction:** Triggers once at `top 85%` (non-pinned, snappy `~600ms`).
* **Content Hierarchy:** Section index (`02 / IMPACT`) → Large numeric value → Outcome label → Source context (*EdTech Organization [NDA Pending] / E-Commerce Brand [Employer Name NDA Pending]*).
* **Desktop vs. Mobile:** Desktop 5-column horizontal ledger; Tablet 2–3 columns; Mobile clean 2-column or stacked ledger rows with horizontal rules.
* **Accessibility Considerations:** Final metric values present in DOM for screen readers (`aria-label` on animated counters); instant static numbers under reduced motion.
* **Estimated Complexity:** Low.
* **Potential Performance Risks:** Layout shift during counting — prevented using `font-variant-numeric: tabular-nums` and fixed widths.

---

## Scene 4 — Experience & Technical Leadership Timeline

* **Narrative Purpose:** Show clear progression from e-commerce specialist and freelance consultant to Senior Web Developer & Technical Lead. *(Note: exact month/year dates flagged pending Phase 0A confirmation.)*
* **Visual Composition:** Asymmetric sticky-left / scrolling-right editorial timeline: sticky left rail displays section title + active role counter, while the right column steps through *EdTech Organization [Employer Name NDA Pending] (Present)*, *E-Commerce Brand [Employer Name NDA Pending] (2 Years)*, and *Freelance Technical Consultant*.
* **Primary Motion Concept:** Scroll-linked vertical progress spine (`scaleY` scrubbed to container) + active role highlight transition as each role crosses viewport center.
* **Scroll Interaction:** Native CSS `position: sticky` left header + GSAP `ScrollTrigger` active state updates (avoids heavy GSAP pinning here to keep pin count low!).
* **Content Hierarchy:** Role & Company → Duration badge → Leadership/architecture bullet highlights → Applied stack tags.
* **Desktop vs. Mobile:** Desktop sticky 4/8 split; Mobile unsticks header and stacks clean accordion/list blocks.
* **Accessibility Considerations:** Semantic `<ol>` timeline structure; no hidden/clipped text.
* **Estimated Complexity:** Medium.
* **Potential Performance Risks:** Sticky behavior inside `overflow: hidden` ancestors — ensure ancestors use `overflow-x: clip`.

---

## Scene 5 — Featured Engineering Case Studies (Signature Showcase)

* **Narrative Purpose:** Showcase flagship CV projects (*WILA Headless CMS*, *Unified EdTech Platform*, *Admission & Document Microservice*, *Custom Gutenberg Block Engine*, *E-Commerce Brand [Employer Name NDA Pending] E-Commerce*) as deep engineering case studies rather than flat cards.
* **Visual Composition:** **Pinned Horizontal Case-Study Rail** (1 of max 2 pinned sections per `ui-ux-pro-max` rules): each slide shows project index (`01`–`05`), architecture summary, visual/wireframe preview, stack pills, and a `Read Case Study` trigger opening an MDX case study page/drawer.
* **Primary Motion Concept:** Smooth GSAP `ScrollTrigger` horizontal track (`pin: true, scrub: 1`) + subtle image scale/mask inside each frame + progress bar (`01 / 05`) + optional GSAP `Flip`/route transition into full MDX detail page.
* **Scroll Interaction:** Vertical scroll scrubs horizontal rail smoothly on desktop (`>=1024px`); keyboard Next/Prev buttons and direct project index pills also jump to any slide.
* **Content Hierarchy:** Index + Category → Project Title → Business Objective & Architecture Highlight → Stack Badges → `View Case Study` / GitHub (`WILA`).
* **Desktop vs. Mobile:** Desktop (`>=1024px`) pinned horizontal rail; Tablet & Mobile (`<1024px`) **automatically disables pinning** and converts cleanly to native vertical stacked editorial panels or horizontal snap-carousel (`gsap.matchMedia()`).
* **Accessibility Considerations:** Keyboard arrow/tab navigation works without trapping; skip-showcase link available; under `prefers-reduced-motion`, renders clean vertical grid with zero pinning.
* **Estimated Complexity:** High.
* **Potential Performance Risks:** Pin reflow jitter with Lenis + ScrollTrigger — solved by wiring `lenis.on('scroll', ScrollTrigger.update)` and calling `ScrollTrigger.refresh()` after fonts/images settle.

---

## Scene 6 — Technology Ecosystem & Engineering Capabilities

* **Narrative Purpose:** Replace beginner percentage skill bars with a senior-level interactive architecture & stack matrix covering all 6 CV skill domains.
* **Visual Composition:** Interactive **Layered Architecture Matrix / Stack Explorer** — 4 structured engineering strata (*Experience & CMS Layer*, *Application & Microservices Layer*, *Automation & AI Orchestration Layer*, *Infrastructure & Quality Layer*) with interactive hover/focus filtering that highlights interconnected technologies across layers.
* **Primary Motion Concept:** Motion / Framer Motion `layout` transitions for domain filter tabs + subtle SVG connection highlights between related layers (e.g., selecting *WILA* highlights `Next.js 15` ↔ `WordPress REST API` ↔ `Docker/Nginx`).
* **Scroll Interaction:** Enters cleanly on scroll (`stagger: 0.06`); interaction is click/keyboard-driven rather than scroll-scrubbed.
* **Content Hierarchy:** Layer Title → Core Technologies → Applied Production Context (e.g., `Playwright E2E + Jest → Admission regression prevention`).
* **Desktop vs. Mobile:** Desktop 4-tier interactive architectural matrix; Mobile collapsible/tabbed domain accordion.
* **Accessibility Considerations:** Full `role="tablist"` / keyboard arrow & focus support; zero color-only state signaling.
* **Estimated Complexity:** Medium.
* **Potential Performance Risks:** Overly dense DOM animations — keep hover/filter animations strictly GPU-composited (`opacity`, `transform`).

---

## Scene 7 — AI & Automation Architecture Visualization

* **Narrative Purpose:** Differentiate Zafar as an **Automation Architect** by visually demonstrating how *n8n*, *AI Agents*, *Node.js PDF/Barcode Microservices*, *Salesforce API*, and *Pabbly Connect* connect in production.
* **Visual Composition:** Full-width interactive **System Pipeline Canvas** (custom vector SVG + optional subtle R3F/Canvas backdrop) illustrating two toggleable real-world flows from the CV:
  1. *Lead Intake → AI Validation/Enrichment (n8n + AI Agents) → Salesforce CRM Routing*
  2. *Admission Portal (React/TS) → Node.js Microservice (PDF + Barcode + Gov API) → Playwright QA*
* **Primary Motion Concept:** Scroll-triggered node activation + animated SVG `stroke-dashoffset` data-pulse packets flowing along connection paths + interactive node inspection panel.
* **Scroll Interaction:** Reveals diagram sequentially on scroll entry; users can pause/play flow pulses or click/focus any node to inspect its CV-verified responsibilities.
* **Content Hierarchy:** Toggle tabs (`AI Business Ops` | `Document Microservice`) → Interactive Node Graph → Selected Node Architecture Breakdown.
* **Desktop vs. Mobile:** Desktop wide left-to-right pipeline diagram + inspector drawer; Mobile top-to-bottom vertical step pipeline.
* **Accessibility Considerations:** Explicit **Pause/Play animation toggle** (per `ui-ux-pro-max` Real-Time/Operations guidance); full keyboard focus on every pipeline node; static final diagram state under `prefers-reduced-motion`.
* **Estimated Complexity:** High.
* **Potential Performance Risks:** Continuous SVG/Canvas loop burning battery offscreen — pause RAF/animations automatically via `IntersectionObserver` when offscreen or tab hidden.

---

## Scene 8 — Education, Engineering Practices, Contact & Footer Reveal

* **Narrative Purpose:** Ground engineering rigor (*B.Sc. IT*, *ADRs*, *Technical SEO*, *Security Hardening*) and convert visitors into conversations cleanly.
* **Visual Composition:** Two-part closing act:
  1. **Practices & Education Strip:** Crisp typographic grid highlighting *Architecture Decision Records (ADRs)*, *Core Web Vitals & Schema*, *Playwright/Jest Testing*, and *B.Sc. IT (2017)*.
  2. **Contact & Curtain Footer:** Editorial collaboration prompt + accessible static-ready contact form + verified links (`Email`, `GitHub`, `LinkedIn`, `Resume PDF`) followed by a **Footer Curtain Reveal** exposing an oversized closing monogram/signature.
* **Primary Motion Concept:** Smooth form focus/validation micro-interactions + magnetic submit button + subtle parallax footer reveal (`yPercent` behind main content wrapper).
* **Scroll Interaction:** Footer reveal subtly uncovers on final scroll bottom (`scrub: true` on desktop; normal static footer on mobile/reduced-motion).
* **Content Hierarchy:** Availability/Collaboration heading → Contact Form & Direct Channels → Monogram & 2026 Copyright Footer.
* **Desktop vs. Mobile:** Desktop 2-column contact split + curtain footer; Mobile stacked form-first layout + standard static footer.
* **Accessibility Considerations:** Explicit `<label>` tags, inline validation & live region status feedback, `>= 4.5:1` input text contrast, keyboard-reachable footer links (no `z-index` traps under curtain reveal!).
* **Estimated Complexity:** Medium.
* **Potential Performance Risks:** Footer `position: fixed` curtain obscuring focus or breaking mobile height — disable curtain reveal below `1024px` and ensure `pointer-events` / focus-scroll offset never hides focused footer links.
