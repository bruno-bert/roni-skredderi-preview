# Motion review — review-animations

Reviewed page.tsx, motion-controller.tsx, globals.css, design-system and token recipes against STANDARDS.md. Direct browser review of the static artifact at1440×900 and390×844; native FAQ and reduced motion checked.

| Before / candidate | After / observed | Why |
|---|---|---|
| Workshop photograph in hero | Licensed fabric/scissors illustration in hero; workshop illustration in process | Avoid implying the photographed person is Roni |
| Uncoordinated first-view elements | Heading600ms, support60ms offset/500ms, photo100ms offset/700ms | One overlapping first-visit introduction; CTA immediately available |
| Moving functional facts | Address, phone, rating and contact actions static | No delays in information/action |
| Reduced-motion transforms | Browser reports fade and transform none on heading/photo | Movement/delays collapse into a brief opacity cue |
| Hover on touch | Fine-pointer media query only | Prevent sticky mobile hover; transitions retarget |

Verdict: Approve. Marketing timings have a stated first-visit purpose. UI press100ms/release160ms and arrow180ms stay within budget. Once-only heading reveals500ms use transform/opacity and unobserve after entry. No loops, scroll hijack, layout animation, scale(0), transition-all or ease-in. Native details/anchors remain immediate. No physical device or gesture testing is claimed.

Build: web/docs passed with sequential compilation and one worker. Mobile390/390 without overflow; both images load including lazy image on scroll; FAQ opens. Automated tests, lint and Storybook disabled. Lighthouse is recorded separately.
