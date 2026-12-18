# 20 — Component Visual Specification

**Visual References:** [`../../visuals/06-component-reference-sheet.svg`](../../../../design/high-fidelity/06-component-reference-sheet.svg) · [`../interaction-states/navigation-and-mobile-states.svg`](../../../../design/high-fidelity/navigation-and-mobile-states.svg) · [`../machine-readable/component-layout-specifications.json`](../machine-readable/component-layout-specifications.json)

Every component (`PrimaryButton`, `SecondaryButton`, `TextLink`, `MagneticCTA`, `HeaderNav`, `ThemeToggle`, `MobileDrawer`, `ProjectRailPanel`, `ArchiveCard`, `TechBadge`, `MetricCell`, `TimelineItem`, `PipelineNode`, `PipelineEdge`, `ProgressLine`, `CopyEmailControl`, `CodeBlock`, `Footer`) implements its meaningful subset of `Default`, `Hover`, `Active`, `Focus-Visible` (`2px solid var(--focus-ring)` + `2px` offset), `Disabled`, `Selected`, `Error`, `Success`, and `Reduced-Motion` using strictly `design-tokens.json` identifiers and `>= 44×44px` hit areas.
