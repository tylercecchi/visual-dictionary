---
name: saas-neutral
title: SaaS Neutral (The shadcn Default)
summary: "zinc greys, 1px borders, 8px radius, Geist/Inter; the clean SaaS baseline, chosen or not"
category: wardrobe
aliases: [saas neutral, clean saas, saas look, saas style, modern saas, b2b saas, shadcn look, shadcn style, shadcn default, looks like shadcn, every shadcn app, vercel style, vercel look, geist look, zinc, zinc theme, neutral ui, clean neutral ui, startup dashboard look, default tailwind look, tailwind ui look, plain modern ui]
media: [css]
---

# SaaS Neutral

The neutral baseline that most React products built after 2023 share:
zinc or slate greys, 1px borders, an 8px radius, a near-black primary
button, Geist or Inter, and almost no colour. It is mostly the default
theme of shadcn/ui and the Vercel design language it grew from. It is
legitimate when chosen. It is quiet, legible, and fast to build, and it
puts the product's data and content first. When it isn't chosen it is a
milder form of [[generic-ai-look]]: correct, but anonymous.

Treat it as **two requests**. "Clean SaaS" asks for this register on
purpose. "Looks like every shadcn app" asks to keep the structure and
move two or three dials away from the default.

## You know it when you see

- White or near-black background, grey cards with a 1px border and an 8px corner, barely any shadow
- A black (or white, in dark mode) primary button, outlined secondary buttons, and grey muted text everywhere else
- Geist or Inter at 14px, semibold headings, small grey labels above inputs
- A left sidebar of grey text links with a light-grey highlight on the active item, and a data table with hairline rows
- No brand colour at all, or one blue that only shows up on links and focus rings

## Dials

The default settings, and the move away from each:

- **[[color-roles]]** — neutral ramp (zinc/slate, `oklch` chroma ≈ 0.005–0.015), primary = foreground colour, destructive red as the only hue. *Move:* tint the neutral ramp toward one hue (chroma 0.01–0.02), or give the primary a brand hue. That alone separates a product from the default.
- **[[typographic-voice]]** — one geometric-grotesque sans, 14px body, 600 headings, `tracking-tight` on display. *Move:* a characterful display face over the same body, or real numeric styles (tabular, slashed zero) for data-heavy products.
- **[[shape-language]]** — `--radius: 0.5rem` everywhere, with derived `sm/md/lg`. *Move:* 0–4px for tool-like precision ([[mono-infra]]), or 12px+ with pill buttons for consumer warmth ([[warm-consumer]]).
- **[[border-stroke]]** — 1px `border` token on every card, input, and table. Borders do the separating. *Move:* separate with grey fields instead ([[calm-console]]), or with spacing alone.
- **[[elevation]]** — `shadow-sm` on cards, `shadow-md` or `lg` on popovers, never more. *Move:* drop card shadows entirely and keep shadows for overlays only.
- **[[spacing-density]]** — 4px scale, 36–40px controls, 16–24px card padding. Comfortable-compact.
- **[[iconography-style]]** — Lucide at 16px, 1.5–2px stroke, next to labels. *Move:* use fewer icons, or a different set with a distinct stroke.
- **[[motion-ceremony]]** — 150–200ms fades and zooms on overlays (Radix data-state animations), otherwise static.

## Structural pressure

Fits [[app-shell]] (sidebar + header), settings pages, [[table-design]],
[[form-grammar]], and [[dashboard-tiles]]. On a marketing page it tends
to fall back to the [[generic-ai-look]] hero (the badge, the gradient
word, three cards), because there is no brand voice to carry the page.
Give a landing page its own wardrobe, even when the app behind it stays
neutral.

## Techniques

- **shadcn theme tokens** — set `--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--radius` in `:root` and `.dark`. The whole register lives in about 20 CSS variables, so moving away from it is a token edit, not a component rewrite.
- **Tinted neutrals** — regenerate the grey ramp in `oklch` at a fixed small chroma on one hue. Keep lightness steps identical so contrast doesn't move.
- **One signature dial** — the cheapest way to differentiate is to change one dial strongly (radius, primary hue, or display face) and leave the rest at default.

## Starting points

- shadcn/ui themes — https://ui.shadcn.com/themes (registered in LIBRARIES.md as the surface substrate)
- Vercel Geist design system — https://vercel.com/geist

## Search queries

- `shadcn theme generator`
- `shadcn ui custom theme oklch`
- `make shadcn app look unique`
- `tinted neutral gray palette oklch`

## Related

[[generic-ai-look]] (its unchosen extreme), [[calm-console]],
[[mono-infra]], [[warm-consumer]], [[pressable-glass]] (four named
wardrobes built on the same shadcn substrate, each moving different
dials), [[color-roles]], [[shape-language]], [[border-stroke]],
[[app-shell]], [[table-design]].
