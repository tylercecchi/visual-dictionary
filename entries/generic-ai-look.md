---
name: generic-ai-look
title: Generic AI Look (The Anti-Wardrobe)
summary: "the unchosen default an agent ships: purple glow, icon tiles, card grids; diagnose, don't wear"
category: wardrobe
aliases: [ai slop, slop, ai look, ai generated look, looks ai generated, looks like ai made it, ai made this page, ai made this design, vibe coded, vibe coded look, generic ai, generic ai look, generic, templated, looks templated, template look, default look, looks like every ai app, looks like every startup, chatgpt made this, anti wardrobe, anti-wardrobe, unchosen defaults, purple gradient, purple gradients, ai purple, gradient text, soulless, cookie cutter, boilerplate look]
media: [css]
compose: false
---

# Generic AI Look

The look a page gets when nobody chose one. An agent, or a hurried
designer, takes the most probable value for every dial at once: a purple
to cyan gradient, a glow behind the hero, Inter at every size, an icon
tile above every heading, three equal cards in a row. Each default is
fine on its own. Taken together they read as "nobody decided this."

This is an **anti-wardrobe**. Nobody wears it on purpose. Its job is to
be resolved *to* when someone says "it looks AI-generated," so the agent
can name the tells and replace each one with a deliberate setting on a
foundation dial. The fix is never "add more style." The fix is to make a
real choice for each tell.

## You know it when you see

- A dark page with a soft purple or blue glow behind a centred headline, and the headline's key word in gradient text
- A small pill badge above the headline ("✨ Now with AI"), then a big headline, a grey subline, and two buttons side by side
- Three or four identical cards in a row, each with a rounded square icon tile, a bold title, and two lines of grey text
- Everything in Inter or Geist at regular and semibold, the same radius on everything, and the same 24px gap between every element
- Copy that says "seamless," "supercharge," "world-class," "Not just X. Y." with em dashes in every other sentence
- Glass cards, a radial spotlight, a pulsing status dot, a marquee of logos, and bouncy easing on a settings dialog, all on the same page

## Dials

Every tell maps to a foundation dial that was left at its most probable
value. Diagnose by naming the tell, then set the dial on purpose.

- **[[color-roles]] — the default palette.** Tells: purple-to-cyan gradient, neon accent on near-black, a gradient on the key word, grey text on a coloured fill, cream or beige chosen only because it reads as "warm." Fix: choose one accent with a job, spend it on the single primary action ([[visual-hierarchy]]'s accent budget), and keep surfaces near neutral.
- **[[typographic-voice]] — the default font.** Tells: one sans for everything, a flat weight range (400 and 600 only), crushed negative tracking on the display size, an italic serif hero added for "character," all-caps labels tracked wide. Fix: pick a face for a reason, build hierarchy with size and space before weight, and keep tracking at the face's own defaults except at display sizes.
- **[[visual-hierarchy]] — the eyebrow stack.** Tells: badge, then eyebrow label, then icon tile, then heading, then subline. That is five signals competing for first place. Fix: one entry point per view, and cut any layer that repeats the one below it.
- **[[spacing-density]] — monotonous rhythm.** Tells: the same gap between label and field as between sections, and a heading sitting closer to the previous section than to its own content. Fix: keep within-group gaps tighter than between-group gaps, at a ratio of at least 1:2.
- **[[visual-composition]] — the identical grid.** Tells: three equal feature cards, a "hero metric" row of four stat cards, cards nested inside cards. Fix: let content shape the layout. Give the most important item more area, and use a list or table when the items really are equal.
- **[[elevation]] / [[border-stroke]] — decoration without a light model.** Tells: glass panels on a flat page, a hairline border plus a wide soft shadow, a 4px hard offset shadow added for "personality," a radial glow halo behind cards. Fix: one light model with one shadow ramp ([[light-on-flat]]). Use a border or a shadow, not both.
- **[[shape-language]] — one radius everywhere.** Tells: everything at 12–16px, so buttons, cards, and inputs blur together. Fix: nested radii (outer = inner + padding), with full rounding saved for things that mean "pill."
- **[[iconography-style]] — icon tiles.** Tells: a tinted rounded square holding a line icon above every card title. Fix: use an icon only where shape helps someone find an action. Otherwise drop it.
- **[[motion-ceremony]] — decorative loops.** Tells: pulsing dots, a blinking fake cursor, auto-scrolling logo marquees, spring overshoot on routine dialogs, fade-up-on-scroll on every block. Fix: spend motion on state changes. Routine surfaces get 150–250ms ease-out and no bounce.
- **[[illustration-style]] / [[image-treatment]] — placeholder imagery.** Tells: abstract 3D blobs, isometric "team" illustrations, a gradient mesh where a product screenshot belongs. Fix: show the real product or real content. If there is none yet, leave the space plain rather than decorated.
- **copy voice.** Tells: generic superlatives, forced contrasts ("Not a feature. A platform."), em-dash overuse, a three-adjective tagline. Fix: verb + object, concrete nouns, and one claim the product can prove.

## Diagnosis procedure

1. **Count the tells.** One or two is normal. Four or more across different dials means the page has no wardrobe, and that is the finding to report.
2. **Check intent first.** Several tells are real wardrobes when chosen: glass is [[frosted-glass]] and [[pressable-glass]], cream is [[soft-aesthetics]], hard offset shadows are [[neobrutalism]], the italic serif display is [[fashion-editorial]]. If the designer picked that register, the tell is not a defect. Ask before stripping.
3. **Pick a direction before fixing.** Removing the tells leaves [[saas-neutral]], which is only one notch better. Resolve a real wardrobe (or a custom dial sheet; see `compose()`), then set each flagged dial to that wardrobe's value.
4. **Report in dial vocabulary.** "Accent spent on 6 elements → 1; icon tiles removed; section gap 24 → 64px against a 12px within-group gap." Avoid "made it less generic."

## Techniques

- **Tell audit (no tooling)** — grep the stylesheet for `linear-gradient(` with violet/cyan stops, `background-clip: text`, `backdrop-filter`, `animation: pulse`, and one repeated `border-radius` value, then compare against the list above.
- **Deterministic detector** — Impeccable's slop detector scans source and the rendered page for most of these tells without an LLM. Run it as a lint pass, and read its findings against step 2 (intent) before acting.
- **Squint test** — blur the screenshot ([[visual-hierarchy]]). If the eye can't find one winner, the eyebrow stack and the accent budget are the cause.
- **Token constraint** — limit the theme to one accent token and a 3-step shadow ramp, and ban `background-clip: text` in lint. The tells can't come back if the tokens don't allow them.

## Starting points

- Impeccable's anti-pattern catalog and detector — https://impeccable.style/slop (Apache-2.0; registered in LIBRARIES.md under Craft Rules). Our tell list is written for this dictionary's dials; consult theirs as a second opinion.
- design.how's anti-slop foundations (e.g. Quartz `/foundations/anti-slop.md`), MIT, are the bans lists of four named wardrobes.

## Search queries

- `ai generated website design tells`
- `ai slop design anti patterns`
- `why do ai landing pages look the same`
- `impeccable slop detector`
- `avoid generic saas landing page design`

## Related

[[saas-neutral]] (what is left after stripping the tells; still a default),
[[visual-hierarchy]], [[spacing-density]], [[color-roles]],
[[typographic-voice]], [[elevation]], [[light-on-flat]], [[motion-ceremony]],
[[visual-composition]], [[iconography-style]], [[calm-console]] (a named
wardrobe built from the inverse of this list), [[frosted-glass]],
[[neobrutalism]], [[soft-aesthetics]], [[fashion-editorial]] (the
wardrobes some tells belong to when chosen).
