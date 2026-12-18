# 17 — Motion-Supported Content Strategy

**Visual Reference:** [`visuals/06-eight-scene-narrative-map.svg`](visuals/06-eight-scene-narrative-map.svg)

| Scene | Narrative Purpose | Primary Copy Focus & Reveal Order | Suggested Motion Pattern | Desktop vs. Mobile Density | Reduced-Motion & Immediate-Access Rule |
| :---: | :--- | :--- | :--- | :--- | :--- |
| **01. Hero** | Instant senior identity | 1. Title/Name (`SSR`) → 2. 3-word H1 → 3. Value prop + CTAs → 4. 3D Lattice | `SplitText` (`<=8` words) + lazy R3F lattice | Tight: `<=30` words above fold | H1, Title, and Resume CTA immediately visible (`opacity: 1`); static SVG lattice fallback |
| **02. Identity** | Engineering ethos | 1. Portrait mask → 2. Manifesto H2 + Short Bio → 3. 4 Pillars | `clip-path` wipe + subtle stagger | Desktop `4/8` spread; Mobile stacked | Body text never split or parallaxed |
| **03. Impact** | Fast recruiter proof | 5 tabular metrics + scope labels | `tabular-nums` count-up + hairline draw | 5-col desktop ledger; 2-col/list mobile | Full final numbers always in SSR DOM `aria-label` |
| **04. Experience** | Leadership progression | EdTech Organization [NDA Pending] → E-Commerce Brand [Employer Name NDA Pending] → Freelance | Sticky left heading + spine `scaleY` | `4/8` sticky desktop; stacked `<ol>` mobile | Static spine + instant readable list |
| **05. Selected Work** | Deep engineering proof | Index → Title → Problem → Stack → Outcome → `/work/[slug]/` CTA | Pinned Horizontal Rail (`>=1024px` only) | 4–5 panels desktop; vertical stack `<1024px` | Full project cards accessible on `/work/` and vertical stack without horizontal pinning |
| **06. Ecosystem** | Verified stack | 6 categories + applied project links | Filter tab layout transition | Interactive matrix desktop; tabs/accordion mobile | Static grouped list immediately legible |
| **07. AI & Automation** | Systems differentiator | 2 toggleable workflows + node inspector | SVG `stroke-dashoffset` pulse + Pause toggle | Left-to-right canvas desktop; vertical flow mobile | Pauses automatically offscreen & under reduced motion |
| **08. Contact & Closing** | Conversion | Practices + Edu → Closing H2 → Form/Email/Links → Curtain Footer | Magnetic Submit + Curtain Footer (`>=1024px`) | `5/7` split desktop; form-first mobile | Resume/Email never blocked by animations |
