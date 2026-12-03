---
name: award-site
title: Award Site (Agency Showcase Register)
summary: "Awwwards-style: preloader, giant type, smooth scroll, cursor follower, WebGL hero"
category: wardrobe
aliases: [award site, award winning site, award winning website, awwwards, awwwards style, awwwards look, site of the day, agency site, agency website, creative agency, studio site, portfolio site, creative portfolio, showcase site, experiential site, immersive website, webgl site, lusion style, cursor follower, preloader, wow factor, make it award winning]
media: [css, svg, canvas, webgl]
---

# Award Site

The register of studio portfolios and campaign microsites that compete
on Awwwards and FWA. The site itself is the product being shown, so
ceremony is the point. Expect a counting preloader, a WebGL or video
hero, display type set at viewport width, eased "smooth" scroll with
pinned chapters, a custom cursor that grows over links, and text that
reveals line by line. It is legitimate for marketing, portfolios, and
launches. **It is the wrong register for product UI**: every one of its
dials costs speed, accessibility, or predictability, and product users
pay that cost on every visit.

## You know it when you see

- A black screen with a percentage counting to 100, then the page wipes in
- Huge headlines, often wider than the screen, that slide up a line at a time as you scroll
- Scrolling feels heavy and smooth, sections pin in place while images scale or swap underneath
- The mouse pointer is replaced by a circle that lags behind and grows into "View" over projects
- A 3D object or distorted image in the hero reacts to the cursor; hovering a project list shows a floating image following the pointer

## Dials

- **[[motion-ceremony]] — maximal, and budgeted per chapter.** Entrance choreography on every section: line-split type reveals (600–1200ms, expo-out), image clip-path wipes, staggered lists. The budget is spent per chapter, not per element. Each chapter gets one hero moment.
- **[[scroll-choreography]]** — eased scroll (lerp 0.08–0.12), pinned sections with scrubbed timelines, horizontal scroll runs inside vertical pages, and [[parallax]] at 2–3 depth layers.
- **[[cursor-effects]]** — follower dot or ring with 0.15–0.2 lerp lag, `mix-blend-mode: difference` over type, and a label state ("View", "Drag") on targets.
- **[[kinetic-type]] / [[type-composition]]** — display at 10–20vw, tight leading (0.85–0.95), mixed weights or a serif-and-grotesque pair, and text split into lines and characters for animation.
- **hero medium** — a WebGL scene ([[scene-staging]]), image distortion on hover ([[refraction-displacement]], [[liquid-ripple]]), or full-bleed video.
- **[[page-transitions]]** — route changes run a wipe, overlay, or shared-image transition instead of a reload flash.
- **[[color-roles]]** — usually stark (black/off-white plus one accent), so the motion and imagery carry the voice.
- **preloader** — a counter or logo animation for 1–3s. It is a real asset-loading gate when the WebGL scene needs it, and decoration otherwise.

## Behaviors

- **Reduced motion is mandatory** — with `prefers-reduced-motion`, disable smooth scroll, pins, and the custom cursor, and show text already revealed. The site must be fully readable with motion off.
- **Native scroll must still work** — keyboard, find-in-page, anchor links, and the scrollbar keep working under the smooth-scroll layer (don't hijack wheel deltas into fixed steps).
- **Touch strips the costume** — no cursor follower, lighter pins, and no hover-only reveals on touch devices.
- **Performance gate** — animate only `transform`, `opacity`, and `clip-path`, lazy-init WebGL, and target ≥ 50fps on a mid laptop. Award juries now score performance and usability as well as design.

## Structural pressure

Wants [[scroll-choreography]] chapters, [[split-screen]] project
reveals, full-bleed media, and sparse density. It fights
[[dashboard-tiles]], [[table-design]], [[form-grammar]], and any task
flow. A product's marketing site can wear it, but the app behind the
login should not.

## Techniques

- **CSS-first reveals** — `animation-timeline: view()` for scroll-linked reveals, `clip-path` wipes, and View Transitions for route changes. These cover a surprising amount with no library.
- **GSAP + ScrollTrigger + SplitText** — the standard toolkit for pinned, scrubbed timelines and line-split type. GSAP and its plugins have been free since 2025.
- **Lenis** — eased scroll that keeps native scroll semantics. Prefer it over libraries that transform the whole page.
- **three.js / OGL hero** — a structural addition. Confirm with the user, and offer a video or CSS-distortion hero as the no-new-stack option.

## Starting points

- Awwwards collections and Sites of the Day — registered in LIBRARIES.md (Discovery Sources)
- 60fps.design — registered in LIBRARIES.md (Reference Galleries), for motion references
- GSAP — https://gsap.com; Lenis — https://lenis.darkroom.engineering

## Search queries

- `awwwards site of the day`
- `gsap scrolltrigger splittext reveal`
- `lenis smooth scroll`
- `custom cursor follower mix-blend-mode difference`
- `webgl image hover distortion`

## Related

[[scroll-choreography]], [[cursor-effects]], [[kinetic-type]],
[[page-transitions]], [[parallax]], [[scene-staging]],
[[luxury-minimal]] (shares the sparse density, not the motion),
[[fashion-editorial]], [[motion-ceremony]] (the budget it deliberately
blows), [[generic-ai-look]] (its cheap imitation: fade-up on every block
with no hero moment).
