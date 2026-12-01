# Composition sweep — find-animation-opportunities

Reviewed first rendered composition and page/controller/system source. Stack: Next static, Tailwind, existing craft curve; no motion dependency.

| # | Location | Today / accepted | Purpose | Frequency | Recipe |
|---|---|---|---|---|---|
| 1 | app/page.tsx hero | Heading and photo coordinated | Hierarchy and first-visit delight | Rare | Heading12px rise600ms; support500ms after60ms; image scale1.025→1 /700ms after100ms, cubic-bezier(.23,1,.32,1) |
| 2 | motion-controller.tsx / heading groups | One shot on entering viewport | Discovery without jarring appearance | Occasional |12px rise + opacity500ms; observer unobserves after entry; reduce opacity160ms |
| 3 | design-system Action | Pointer press responds | Feedback | Occasional |scale .97 press100ms, release160ms; keyboard/focus and reduced motion no transform |
| 4 | service-link arrow | Arrow echoes direction | Feedback | Occasional |translateX4px180ms custom curve, fine pointer hover only; reduce static |

Rejected: rating counter (function: data must not move); address/phone reveal (hinders contact); scrolling parallax (no explanation); looping thread/scissors (frequency/distraction); native FAQ/menu animation (keyboard actions should remain immediate). No draggable UI or view switching exists. Main contact CTA stays outside delayed entrances.

Verdict: short first-visit choreography and a few once-only headings give enough life. No library needed. Handoff implemented via animate/choreograph; exact timeline in motion-plan.md. Review in the browser remains required.
