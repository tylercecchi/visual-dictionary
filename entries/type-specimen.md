---
name: type-specimen
title: Type Specimen
summary: "a typeface as the content: weight ladders, glyph showings, live testers, axis controls"
category: editorial
aliases: [type specimen, font specimen, specimen sheet, specimen poster, font page, font website, typeface page, type foundry site, foundry page, type tester, font tester, font preview, weight ladder, glyph grid, glyph table, character set, pangram, font showcase, variable font axes, axis sliders]
jobs: [show the weights and forms of a font, try out a typeface before choosing, make posters that promote a typeface]
media: [css, svg]
---

# Type Specimen

A structure whose subject is a typeface. Everything else (color, image,
copy) exists to let letterforms be looked at, compared and tried.

## You know it when you see

- One enormous letter or word, then the same word in every weight, stacked light to black
- A grid of every character; hover one and it fills the side
- A line you can type into, with size and weight sliders beside it
- Small numbered captions: style, size, language
- The failures: body text set in another font, lorem ipsum, sliders with no numbers, effects that hide the letterforms

## Dials

- **showing set** — which of: hero glyph or word, weight ladder, size waterfall, text paragraphs, glyph table, alternates and features, languages. Pick by what's distinctive about this face
- **hero scale** — a word at 15–30vw, or one glyph cropped for form; crop only where the form survives
- **weight ladder** — same word per step, named with its numeric value; equal leading so color change reads
- **sample voice** — words chosen for the letters and the brand: diagnostic pairs (`Rag 136`), real headlines over pangrams. Template and style names are voice too
- **numbering** — plate or series numbers, style names and sizes as quiet captions in the same face
- **tester controls** — size, weight, leading, alignment, features; live numeric value beside each, reset, and the sample stays editable
- **axis truth** — show each axis's real min/max from the font. Registered: `wght` (1–1000 valid), `wdth`, `slnt`, `ital` (0–1), `opsz`; custom tags are uppercase (`GRAD`)
- **chrome volume** — neutral page and controls so the letters carry the voice; color per plate, not per control
- **dimensional hero** — if the face is meant to be an object, show it as one ([[inflatable]], [[relief-emboss]], [[rubber-soft-touch]]) and keep a plain showing beside it
- **metadata** — designer, year, styles, languages, licence, formats

## Structural pressure

Reads as plates in sequence ([[stories-format]], [[magazine-spread]]) or
one long showing. In a maker tool the live poster is the stage and the
specimen material moves to a gallery. Brand taglines belong in the copy;
making them the layout is usually the literal reading.

## Techniques

- **High-level CSS first** — `font-weight`, `font-stretch`, `font-style: oblique 10deg`, `font-optical-sizing`; use `font-variation-settings` only for axes without a property, since it overrides them and every axis must be redeclared. Drive it from custom properties.
- **`font-synthesis: none`** — prevents faux bold or italic lying about the family.
- **Fluid hero** — `clamp()` with `vw`, or measure and fit with `ResizeObserver`.
- **Tester** — `contenteditable="plaintext-only"` or a textarea, `<input type="range">` bound to custom properties with `<output>`.
- **Glyph table** — from the font's cmap: opentype.js reads OTF/TTF/WOFF (WOFF2 must be decompressed first, and its feature support is limited to ligatures).
- **Animating axes** — `wght`/`wdth` reflow text; `GRAD` doesn't change layout. Honour reduced motion.
- **Accessible** — decorative giant glyphs `aria-hidden`; testers labelled; text stays text.

## Starting points

- opentype.js — https://github.com/opentypejs/opentype.js (MIT; 2.0.0 latest seen 2026-12)
- Wakamai Fondue engine, "what can my font do?" — https://github.com/Wakamai-Fondue/wakamai-fondue-engine (Apache-2.0)
- Fontsource, self-hosted open fonts — https://github.com/fontsource/fontsource (MIT repo; each font has its own licence)
- Catalogue with axis ranges and licence types — https://v-fonts.com
- **Licence:** web-showing, subsetting and exporting posters or converted outlines can be separate rights. Read the font's own licence before building a maker or download

## Search queries

- `type specimen website design`
- `variable font axis slider tester css`
- `opentype.js glyph grid`
- `font foundry website type tester`

## Related

[[typographic-voice]] (using a face), [[type-composition]],
[[experimental-type]], [[kinetic-type]], [[knockout-typography]],
[[inflatable]], [[bauhaus-swiss]] (a common wardrobe), [[magazine-spread]],
[[product-detail]] (the selling half), [[continuous-controls]] (axis
sliders), [[collage-scatter]] (galleries, not the editing stage).
