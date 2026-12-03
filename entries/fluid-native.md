---
name: fluid-native
title: Fluid Native (Physical Motion Register)
summary: "iOS-feel motion: springs that keep your throw, rubber-band edges, pills that morph"
category: wardrobe
aliases: [fluid native, fluid interface, fluid interfaces, feels native, feel native, native feel, ios feel, feels like ios, feels like an iphone app, apple feel, apple style motion, apple motion, physical motion, physics based ui, springy ui, spring animations, interruptible animation, rubber banding, rubber band, dynamic island, morphing pill, liquid ui, gesture driven, momentum, feels like a real app, web app feels janky]
media: [css, svg]
---

# Fluid Native

A motion register where every element behaves like a physical object
under your finger. It follows the pointer exactly during a drag. When
released, it keeps the speed you threw it with and settles on a spring.
It resists at edges instead of stopping dead. It can be grabbed again
mid-animation. Small containers grow and morph into larger ones (the
Dynamic Island) instead of being replaced. It is a wardrobe dressed in
motion, not in colour. It can sit over almost any visual register, but
it dictates the [[motion-ceremony]] and [[interaction-feel]] dials
completely.

## You know it when you see

- A sheet that follows your finger 1:1, then flings shut or snaps open depending on how fast you let go
- Scrolling past the end stretches a little and springs back instead of stopping
- A small pill at the top grows into a call or music player and shrinks back, all one shape the whole time
- Tapping during an animation doesn't wait; the element turns around from where it is
- Buttons shrink slightly under the finger and spring back on release; nothing just snaps

## Dials

- **[[motion-ceremony]] — spring, not duration.** Specify motion as a spring (response 0.3–0.5s, damping ratio 0.75–0.9 for UI, about 1.0 for anything that must not overshoot). Duration falls out of the physics. Routine UI overshoots barely or not at all. Visible bounce is saved for gesture releases.
- **velocity handoff** — on release, the spring starts with the gesture's velocity. This is the single most important dial: without it the element "lets go" and the illusion breaks.
- **interruptibility** — every animation can be retargeted mid-flight from its current value and velocity. Never queue, and never jump to the end state first.
- **rubber-band coefficient** — overscroll distance = `(1 − 1/(x·c/d + 1))·d`, with `c ≈ 0.55`. Higher feels looser.
- **projection threshold** — decide snap points from where the throw *would* land (position + velocity × decay), not from where the finger let go.
- **press response** — scale to 0.96–0.98 on press-down with no delay, and spring back on release.
- **shape continuity ([[morphing]], [[layout-motion]])** — a container that changes role changes shape (shared-element / FLIP) instead of cross-fading to a new surface.
- **[[touch-gestures]] hygiene** — no 300ms tap delay, no sticky hover on touch, `touch-action` set per gesture, safe-area insets respected, `overscroll-behavior` set deliberately.

## Behaviors

- **Direct manipulation first** — if something can be dragged, it tracks 1:1 and never animates toward the finger.
- **Reduced motion** — keep the 1:1 tracking (it is feedback, not decoration), but replace springs with short crossfades and drop rubber-banding and morphs.
- **Budget** — physicality is for things the user moves. Content the system changes (a list refreshing, a toast) uses quiet ease-out. If everything springs, the page feels unstable.

## Techniques

- **CSS `linear()` spring curves** — bake a spring into `transition-timing-function: linear(...)` for one-shot transitions. This is cheap, but it can't take a velocity or be interrupted, so use it for presses and reveals only.
- **Motion (framer-motion) springs** — `type: "spring"`, with `drag` + `dragElastic` + `dragTransition` for velocity handoff and rubber-banding; `layout` / `layoutId` for morphing. This is the usual React choice. Use it if the project already has it.
- **Hand-rolled spring integrator** — a critically damped spring stepped in `requestAnimationFrame`, fed the pointer velocity from the last ~100ms of `pointermove` samples. No dependency. Use it outside React.
- **Vaul / native sheet libraries** — for the bottom-sheet case ([[sheet-drawer]]), use a tested library rather than rebuilding fling and snap logic.

## Starting points

- Emil Kowalski's skills (Apple Design, Gestures, Mobile Native) — https://aiforui.dev/skills, MIT; registered in LIBRARIES.md under Craft Rules
- Apple, "Designing Fluid Interfaces" (WWDC 2018) — the canonical talk on velocity handoff, projection, and rubber-banding
- Bencho's island and liquid blocks (Dynamic island, Liquid toggle, Elastic slider, Pull to refresh) — registered in LIBRARIES.md; check whether a block is free or Pro
- Vaul — https://vaul.emilkowal.ski (drawer with fling and snap points)

## Search queries

- `designing fluid interfaces wwdc velocity projection`
- `spring animation velocity handoff pointer`
- `rubber band overscroll formula`
- `framer motion drag elastic momentum`
- `css linear() spring easing generator`

## Related

[[interaction-feel]] (the dial set this register fixes), [[motion-ceremony]],
[[touch-gestures]], [[sheet-drawer]], [[morphing]], [[layout-motion]],
[[squash-and-stretch]] (the cartoon cousin of the same physics),
[[continuous-controls]], [[pressable-glass]] (pairs with the Liquid
Glass material), [[toast-notification]] (Dynamic Island as a status
surface).
