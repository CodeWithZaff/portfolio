# MASTER SCROLL CHOREOGRAPHY — 8-Scene Blueprint (Phase 1E)

**Visual Master Map:** [master-scroll-choreography-map.svg](../../../design/motion-storyboards/phase-1e/scroll-maps/master-scroll-choreography-map.svg)  
**Machine-Readable Map:** [motion-scene-map.json](./machine-readable/motion-scene-map.json)

---

## 8-Scene Scroll Pacing Summary

| Scene | Anchor | Trigger Rule | Desktop Behavior (`>=1024px`) | Reduced / Mobile Behavior |
|---|---|---|---|---|
| **01 Hero** | `#hero` | `onMount` + scroll exit | Mask word stagger (`expo.out`), SVG lattice float & `-8%` scroll scrub | Immediate `opacity: 1`, zero idle float |
| **02 Identity** | `#identity` | `ScrollTrigger(top 82%, once)` | `4:5` frame `clip-path` unmask + 4 pillar rows stagger | Immediately visible, zero transform |
| **03 Impact** | `#impact` | `ScrollTrigger(top 85%, once)` | 5 provisional KPI cells count cleanly (`8`, `4`, `3`, `2`, `5`) | Final `aria-label` strings static |
| **04 Experience** | `#experience` | `ScrollTrigger(scrub: 0.6)` + CSS sticky | Sticky left header + scrubbed vertical spine `scaleY(0 -> 1)` | Unstuck vertical cards, full spine `scaleY(1)` |
| **05 Selected Work** | `#work` | **Single Pin (`scrub: 0.8`)** | Pinned viewport (`88px` top header clearance) scrolling `-horizontalTravel` across 5 cards + Prev/Next/Dot sync | Unpinned vertical/grid stack (`0` pin spacers) |
| **06 Ecosystem** | `#systems` | `ScrollTrigger(top 82%, once)` + focus | Grid reveal + active focus/click node dims 5 peers (`opacity: 0.48`) | Zero translate reveal, instant border highlight |
| **07 Automation** | `#automation` | `ScrollTrigger` in-view toggle | 3 workflow tabs update inline SVG diagram; packet flow runs only in-view and honors `⏸ Pause Flow` | Packet tween paused, static crisp flow arrows |
| **08 Closing** | `#contact` | `ScrollTrigger(top 84%)` + footer scrub | Masked closing headline + fine-pointer magnetic Email button + `-12%->0%` footer glide | Static flow footer, zero cursor displacement |

Pin Mechanics Visual: [horizontal-pin-mechanics-diagram.svg](../../../design/motion-storyboards/phase-1e/scroll-maps/horizontal-pin-mechanics-diagram.svg)
