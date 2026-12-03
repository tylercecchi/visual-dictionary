---
name: fluted-glass
title: Fluted / Reeded Glass
summary: "ribbed glass that slices the view behind into repeated vertical strips"
category: surface-and-material
aliases: [fluted glass, reeded glass, ribbed glass, fluted, reeded, ribbed, cathedral glass, privacy glass, shower glass, glass strips, glass ridges, lenticular glass, striped glass, vertical glass blur, corrugated glass]
media: [css, svg, webgl]
---

# Fluted / Reeded Glass

A pane of parallel cylindrical ridges, like a shower screen or an
Art Deco cabinet door. Each ridge acts as its own small lens, so the
image behind is cut into repeated, offset, slightly magnified strips.
Shapes stay recognisable in colour and silhouette but lose their detail.
It is a 2020s interior-design trend that came onto the web through
gradient backgrounds and product heroes. Technically it is a periodic
[[refraction-displacement]] whose profile repeats on one axis.

## You know it when you see

- A background or photo looks like it's behind a ribbed shower door: same colours, cut into vertical stripes
- Each stripe shows a slightly shifted, stretched copy of what's behind it
- Thin bright and dark lines run along the edge of every ridge
- Things moving behind it jump from strip to strip rather than sliding smoothly

## Dials

- **ridge width** — the period of the flutes (8–40px on screen). Narrow ridges read as texture, wide ones as distinct lenses.
- **refraction strength** — how far each ridge shifts and magnifies the image inside it. Zero is plain stripes; high values fully scramble the image.
- **profile** — the shape of each ridge: round (cylindrical, smooth gradient inside), sawtooth (prismatic, hard offset), or flat-topped (reeded with gaps).
- **edge highlight** — brightness of the specular line on each ridge ([[specular-metallic]]). This is what sells it as glass and not as a stripe filter.
- **blur / frost** — added diffusion inside each strip ([[frosted-glass]]); textured privacy glass combines both.
- **angle** — vertical is canonical; diagonal and radial flutes are variants.
- **chromatic split** — a small RGB offset at ridge edges ([[chromatic-aberration]]) for a more optical, dispersive look.

## Techniques

- **CSS repeated gradient over a blurred background (cheapest)** — `backdrop-filter: blur()` plus a `repeating-linear-gradient` of light and dark bands for the ridge shading. This gives the striped, frosted read with no true slicing. Fine for small panels.
- **CSS duplicated strips** — split the image into N clipped copies, each scaled ~1.1–1.3 and offset horizontally. This gives true slicing on a static image with no shader, but costs a DOM node per strip.
- **SVG `feDisplacementMap`** — a horizontal sawtooth or sine map (made with `feImage` or a gradient) displaces the source per ridge. Works on images and inline content. Chromium and Safari performance varies with the area.
- **Fragment shader (best)** — `uv.x += f(fract(uv.x / period)) × strength`, where `f` is the ridge profile, plus a highlight term from the profile's derivative. One pass works for animated backgrounds and video. Paper Shaders ships it as the `fluted glass` image filter.

## Starting points

- Paper Shaders `fluted glass` — https://shaders.paper.design (Apache-2.0, npm; registered in LIBRARIES.md). Pin the version, since it's at 0.0.x.
- Canvas UI's Glass / Displacement components — registered in LIBRARIES.md, for the same refraction family over live HTML.

## Search queries

- `fluted glass shader`
- `reeded glass effect css`
- `ribbed glass displacement svg`
- `fluted glass background webgl`

## Related

[[refraction-displacement]] (the general mechanism), [[frosted-glass]]
(diffusion without ridges), [[lenticular]] (also periodic lenses, but
shows a different image per angle), [[specular-metallic]],
[[chromatic-aberration]], [[mesh-gradient]] (the usual thing behind it),
[[art-deco]] (its historic home), [[stained-glass]].
