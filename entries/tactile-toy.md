---
name: tactile-toy
title: Tactile Toy (Object-Play Controls)
summary: "controls as physical toys: dials, coins, tickets, receipts you crumple; playful and precise"
category: wardrobe
aliases: [tactile toy, toy ui, toylike ui, toy-like, tactile ui, tactile controls, playful controls, physical controls, fidget ui, satisfying ui, satisfying interactions, delightful micro interactions, fun interactions, object play, crumple, crumpled receipt, flip coin, roll dice, slot machine, flap board, split flap, ticket stub, playful ui, joyful ui, delight]
media: [css, svg, canvas]
---

# Tactile Toy

A register where controls look and behave like small physical objects
you want to play with. A rating is a dice roll, a confirmation is a
ticket you tear, a delete crumples the item into a ball, a counter flips
like a split-flap board, a picker is a wheel with detents. Unlike
[[skeuomorphism]], it doesn't imitate materials for realism. Unlike
[[cute-naive]], it isn't about innocence. It is about **play value**:
each control has one satisfying physical verb, and it is tuned
carefully enough to be worth repeating.

## You know it when you see

- Small controls that do something physical: a toggle that squishes, a slider that wobbles like jelly, a coin that flips
- Deleting something crumples or shreds it instead of just making it disappear
- Numbers flip or roll like a departure board or a counter, digit by digit
- You catch yourself repeating an interaction just because it feels good (dragging, flicking, tearing)
- Often paired with click, tick, or tear sounds, and a rest state that's calm, so the play only happens when you touch it

## Dials

- **play verb per control** — one physical action per control (flip, tear, crumple, roll, wind, squish). Two verbs on one control reads as noise.
- **[[interaction-feel]] — physics fidelity.** Springs with visible overshoot (damping ratio 0.5–0.7), detents on wheels and dials, and velocity carried from the gesture ([[fluid-native]]'s handoff). The toy has to feel *weighted*, not just animated.
- **[[squash-and-stretch]]** — deformation on press and impact (5–15% scale), volume conserved.
- **[[motion-ceremony]] — rest vs touch budget.** Zero idle motion, and full play only in response to input. A toy that moves on its own becomes a distraction.
- **[[material-texture]] / [[paper-ephemera]]** — receipt paper, ticket perforations, metal coins, felt. One material per object, rendered simply (flat with a single highlight) rather than photoreal.
- **sound** — optional synthesised ticks and clicks (Web Audio). Always pair with a visual equivalent and a mute toggle ([[visible-accessibility]]).
- **[[color-roles]]** — usually restrained surroundings so the toy carries the colour. A calm shell with playful controls is the usual balance.

## Behaviors

- **Play must not slow the task** — the outcome commits at once and the animation plays over it. A crumple-delete still deletes immediately (with [[undo-recovery]]), and the user never waits for the animation to finish.
- **Repeat-safe** — the 50th use must still feel good. Avoid long sequences and randomness that changes the result.
- **Reduced motion** — keep the outcome and a short state crossfade, and drop deformation, spin, and physics.
- **Where to spend it** — moments of commitment and reward (send, complete, rate, delete), not navigation or forms the user repeats under time pressure.

## Techniques

- **CSS transforms + `linear()` springs** — squish, flip (`rotateX` with `backface-visibility`), and wobble with no library.
- **Split-flap / rolling digits** — per-digit columns translated by `translateY(-n × 1em)`, or two half-cards flipped with `rotateX` ([[animated-numbers]]).
- **SVG path morph or mesh deformation** — for crumple and tear, morph between hand-drawn keyframes, or deform a canvas-drawn mesh.
- **Motion / spring integrators** — for draggable toys (slingshot, coin flick, wheel) that need velocity and detents.

## Starting points

- Bencho — registered in LIBRARIES.md. Its Crumpled receipt, Dice, Coin, Ticket, Folding bill, Slingshot, Flap board, and Jelly tabs blocks are reference implementations of this register. Check whether a block is free or Pro.
- designspells.com and 60fps.design — registered in LIBRARIES.md; galleries of "delight" details

## Search queries

- `split flap display css animation`
- `crumple paper animation svg`
- `satisfying micro interactions web`
- `coin flip css 3d animation`
- `web audio ui click sound synthesis`

## Related

[[fluid-native]] (the physics it borrows), [[squash-and-stretch]],
[[interaction-feel]], [[skeuomorphism]] (realism, not play),
[[paper-ephemera]] (its favourite materials), [[cute-naive]],
[[animated-numbers]], [[continuous-controls]], [[live-feedback]],
[[dissolve-disintegration]] (the other way to animate a delete).
