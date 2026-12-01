# Motion plan — Emil → opportunities → animate/choreograph

Personality: measured craft, precise landings, occasional delight. Native navigation, contact and content never wait for animation. CSS and a small IntersectionObserver; no dependency needed.

| Element | Purpose / frequency | Trigger | Properties / exact recipe | Mobile / reduced motion |
|---|---|---|---|---|
| Hero heading | First-visit hierarchy / rare | Initial load | transform translateY(12px), opacity; 600ms cubic-bezier(0.23,1,0.32,1), 0ms | Same small movement; opacity 160ms without movement under reduce |
| Hero intro | Support heading / rare | Load | Same, 500ms, delay 60ms | Reduce drops delay |
| Hero image | First-visit delight / rare | Load | scale(1.025) →1, opacity; 700ms; delay 100ms | No scale under reduce |
| Section heading groups | Discovery / occasional | Enter viewport, once | translateY(12px)→0 + opacity; 500ms same curve | Small group only; reduce opacity160ms, no transform |
| Contact buttons | Feedback / occasional | Pointer press | scale .97, press100ms/release160ms | Disable transform under reduce; keyboard instant |
| Service row arrow | Feedback / occasional | Fine-pointer hover | translateX(4px), 180ms; interruptible transition | Fine hover only; reduce static |

Static: navigation, address, phone, Google rating and hours. Reject parallax (no explanation), rating counters (data must be readable), looping scissors/thread (distraction), full-page stagger (delays contact), auto carousels (unnecessary). Native FAQ toggles stay immediate, including keyboard.

Timeline: heading lead 0–600ms; intro support 60–560ms overlaps; photo support 100–800ms overlaps. CTA static, available immediately. Marketing entrance budget is longer than UI; press/hover stay under300ms. Group reveals never nest and fire once. Without JS content is fully visible.
