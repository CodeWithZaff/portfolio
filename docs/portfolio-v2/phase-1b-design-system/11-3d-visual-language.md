# 11 — 3D & WebGL Visual Language

**Visual Reference Artifact:** [`visuals/09-architectural-lattice-concepts.svg`](../../../design/brand/09-architectural-lattice-concepts.svg)  
**Scope:** Design & visual language specification only (production R3F scene architecture belongs to Phase 1F / Phase 2).

---

## 1. Visual Direction & Anti-Patterns

The hero 3D focal visual must express **modular software architecture, decoupled layers, and structural precision**—never rotating planets, generic glowing spheres, random particle snowstorms, or arcade-neon bloom shaders.

---

## 2. Three Architectural Lattice Explorations

| Exploration | Geometry Language | Strengths | Recommendation |
| :--- | :--- | :--- | :--- |
| **Variation 01: Modular Isometric Cube Lattice** *(Recommended)* | Nested wireframe architectural cubes (`LineSegments`) with `InstancedMesh` vertex nodes at key structural intersections (`<= 4` draw calls) | Instantly communicates modularity (Frontend / CMS / Microservices / QA), crisp silhouette in both Dark & Light modes, translates cleanly to 2D SVG fallback | **Recommended** |
| **Variation 02: Decoupled Plane Stack** | Three parallel translucent isometric planes connected by vertical dashed data conduits | Literal representation of 3-tier Next.js + API + Infra architecture; ultra-low triangle count (`~24`) | Strong runner-up; flatter silhouette |
| **Variation 03: Geodesic Network Polyhedron** | Dual-shell wireframe polyhedron with linked core vertices | Evokes distributed webhooks & AI agents | Risks resembling cliché globe/AI meshes |

---

## 3. Material, Lighting & Theme Mapping

* **Dark Architectural Mode:**
  * Outer Lattice Edges: `#5E7291` (`0.45` opacity) · Inner Core Edges: `#22D3EE` (`0.85` opacity) · Accent Truss: `#34D399` · Vertex Nodes: `#F4F6FA`
  * Lighting: Subtle ambient (`0.45`) + directional cyan key light (`#22D3EE`) + soft emerald rim (`#34D399`); **zero heavy post-processing bloom passes** (protects 60 FPS).
* **Light Editorial Mode:**
  * Outer Lattice Edges: `#475569` (`0.40` opacity) · Inner Core Edges: `#0E7490` (`0.90` opacity) · Accent Truss: `#047857` · Vertex Nodes: `#0F172A`
  * Crisp architectural drafting-pen feel against `#F7F7F5` paper.
* **Camera, Pointer & Idle Boundaries:**
  * Perspective FOV `35°` (restrained architectural orthographic-like look).
  * Pointer parallax tilt clamped to **`±6°`** max; idle drift ultra-subtle (`0.08 rad/s`); scroll scrub subtly separates inner/outer lattice depth (`maxCameraScrollShift: 1.2`).

---

## 4. Performance & Accessibility Constraints

* **Non-Blocking LCP:** Hero headline, bio, and CTAs render immediately in SSR HTML; R3F canvas mounts lazily via `next/dynamic(..., { ssr: false })` inside an `aria-hidden="true"` container.
* **GPU & Device Guards:** Cap `dpr` at `[1, 2]`; share geometries; call `geometry.dispose()` and `material.dispose()` on unmount; pause `frameloop` via `IntersectionObserver` when scrolled offscreen or tab hidden.
* **Fallbacks:** On `<768px` mobile viewports, `prefers-reduced-motion: reduce`, or WebGL context failure, render the crisp **static isometric SVG lattice** (`< 4 KB`)—plus an optional Pause/Play motion toggle for desktop users.
