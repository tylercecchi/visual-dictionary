---
name: generative-suggestion-language
title: Generative Suggestion Language
summary: "how AI output looks before and after you keep it: scope, ghosting, verbs, provenance"
category: behavior
aliases: [ai suggestion, ai suggestions, generative suggestion, generated content marking, ai provenance, content provenance, ai generated marker, ai generated label, ghost preview, proposal state, proposed change, keep vary discard, vary, variation, variations, suggestion pinned to control, ghost tick, human vs ai, ai attribution, made by ai]
jobs: [show which parts the ai suggested, tell generated content from human work, preview an ai change before keeping it, keep or throw away a suggestion, see where generated content came from]
media: [css, svg]
---

# Generative Suggestion Language

The visual and verbal grammar for material a model made: what it looks
like while it's only proposed, what remains once it's kept, and how a
person tells where it came from.

## You know it when you see

- A dashed, tinted block sitting exactly where the new section would go, not yet part of the work
- A small mark on a knob showing where the AI would turn it, beside where it is now
- Buttons that say keep / vary / discard, next to a play or preview
- A line per part saying what was used: "your motif, an octave up"
- The failures: proposals that look final, red/green code-review diffs on a song or painting, every agent with its own colour, no way to tell after keeping

## What it does

It gives generated material a lifecycle with a distinct look at each
stage: requested → proposed → kept (or varied, or discarded). The
proposal shows *in place* at its real scope, so it can be judged in
context. Keeping commits it reversibly, and provenance stays available
afterwards at the depth the domain needs.

## When to use

- Tools where people and models make the same artifact: music, image, layout, writing, plans
- Suggested parameter changes on existing controls
- Multi-part proposals accepted as a whole or in pieces
- Anywhere authorship matters later: review, rights, trust

## When not to use

- Text or code edits where line-level differences are the decision — use the diff in [[ai-interaction]]
- Small inline completions — ghost text, [[autocomplete-typeahead]]
- Actions with side effects (send, buy, delete) — use approval tiers in [[ai-interaction]]; "keep" is too soft a verb
- Products where everything is generated — marking every item marks nothing; mark the human edits instead

## Dials

**Meaning**
- **accent meaning** — choose one: *generated*, *live/now*, or *needs you*, and write it down. If the same hue also serves record or status, separate them by shape and place ([[color-roles]])
- **source identity** — which actor made it: glyph and name first; a hue per source only with ≤3 sources and no other use of colour

**Proposal**
- **scope** — single value / one element / a section across several lanes / whole artifact. Draw the boundary at that scope, and leave untouched lanes visibly untouched
- **unaccepted state** — dashed outline + tint (clear, works on blocks), ghost at 30–50% opacity (images, text), target tick (controls), glow (attention; tires quickly). Never distinguish by hue alone
- **pinning** — on the target control: current position solid, proposed position as a ghost tick and the span between marked; apply from there
- **request context** — a chip on the prompt naming what was in scope ("Chorus A, bars 25–32")
- **preview** — audition in context without committing; A/B against the current version

**Decision**
- **verbs** — *keep / vary / discard* for creative material (there's no correct answer; a variation is a normal outcome); *accept / reject* for corrections; *apply* for a single value. Same verbs product-wide
- **granularity** — keep all, or per part; per part needs the parts to make sense alone
- **weight** — keep is the primary, vary secondary, discard quiet text, separated so it isn't hit by accident. No confirm on discard; offer undo
- **expiry** — until decided / until the underlying region changes (then mark stale) / N days

**After**
- **kept state** — loses the dash; keeps a lasting mark (tint, corner glyph) or none. Decide whether authorship matters later
- **provenance depth** — none → "generated" mark → maker + time → prompt, inputs and parent version. Put the first level in place, the rest in details or history
- **edits by people** — keep the mark, drop it, or show "generated, edited"; state the rule
- **consent & undo copy** — plain: what was used, what will change, how to get back

## Techniques

- **`data-state` on the element** — `proposed | kept | stale | discarded` plus `data-origin`; CSS draws outline, tint and mark from tokens, so state never lives in component logic.
- **Proposal as a layer** — keep proposed items in a separate collection rendered over the base; keep merges, discard drops, the base is never mutated early.
- **SVG ghost tick** — draw the value arc, then ticks from current to proposed in the accent, with a dot at the target; expose as text ("410 ms, suggested 620 ms").
- **Reversible commit** — keep is one undo step ([[undo-recovery]]).
- **Accessibility** — announce "suggested" in the accessible name; dashes and labels carry state without colour ([[visible-accessibility]]).

## Starting points

- C2PA / Content Credentials for provenance that must leave the app (verify fit)
- Track-changes and comment conventions in document editors, for correction-style work

## Search queries

- `ai suggestion ui pattern preview accept variation`
- `generative ui provenance marking human vs ai content`
- `c2pa content credentials ui`
- `ghost value indicator slider suggested value`

## Related

[[ai-interaction]] (asking, streaming, diffs, approvals),
[[autocomplete-typeahead]] (ghost text), [[undo-recovery]],
[[time-travel-history]] (provenance over time), [[color-roles]] (accent
meaning), [[continuous-controls]] (where ghost ticks live),
[[presence-collaboration]] (who is working now), [[status-signals]],
[[live-feedback]], [[generic-ai-look]] (unrelated despite the name: a
page that looks machine-made).
