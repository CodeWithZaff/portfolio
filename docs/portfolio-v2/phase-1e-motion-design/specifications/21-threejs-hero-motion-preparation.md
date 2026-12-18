# 21 — Three.js Hero Motion Preparation (Optional Progressive Upgrade)

Per approved Phase 1B/1D/1E architecture, the baseline hero renders **Variation 01 — Modular Isometric Cube Lattice** as a crisp inline SVG requiring zero WebGL shaders, achieving instant first-paint readiness across mobile & low-power devices.

If optional Three.js / React Three Fiber (`r3f`) upgrade is later authorized in Phase 1F:
- Must remain **dynamic client-only (`next/dynamic` `ssr: false`)** behind WebGL capability + `!reducedMotion` + desktop checks, rendering the SVG lattice immediately on initial load / SSR / fallback.
- Must follow UI UX Pro Max `stacks/threejs.csv` rules: share `BufferGeometry`, prefer `InstancedMesh` if >50 elements, and strictly invoke `geometry.dispose()` + `material.dispose()` on unmount.
- Zero Three.js dependencies or canvases were added to Phase 1E prototype or repo.
