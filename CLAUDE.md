# Visual Attribute Dictionary

This repo is a dictionary of visual attributes and interaction behaviors —
the named looks, effects, and qualities of UI and graphics, and the
mechanisms that make interfaces act (undo windows, drag-and-drop, hover
intent, inline commands) — structured so an agent can translate a human
description of a look *or a behavior* into the right technique and library.
Looks and behaviors are one subject: a toast is a surface and a commit
delay, a drop zone is a highlight and a contract. **Its domain is
UX/UI design**: graphic-design entries (movements, editorial registers,
wardrobes) serve as aesthetic and structural vocabulary *for product
interfaces*, not as a standalone print/poster/branding toolkit. Its fundamental
composition model: every page is two independent picks — **structure**
(layout/editorial entries) × **wardrobe** (aesthetic registers) — resolved
separately and composed (see the doctrine under the layout section).

## How to use this dictionary (agent protocol)

When the user describes a visual quality they want ("frosted", "the colors
split at the edges", "old-print texture", "soft light leaking off the button"):

0. **Frame the moment** — new screens and products only; skip for a fix, a
   named effect, or a brief that already settles these. Answer in a line each:
   - **Who**, and in what **moment** (walking outdoors, anxious, overseeing)?
   - **Core value:** what does this product uniquely deliver?
   - **Stage:** what must be understood or decided *now*? It is the default
     claim on the hero slot; say why if something else takes it.
   - **Context of use:** glance distance, light, free hands, attention.
     Does the scale (type, contrast, reach) actually follow from these?
   - **Domain:** for a domain tool (DAW, video editor, IDE), what do its
     tools already agree on? Look at two or three before picking a look;
     a right answer about the material can miss what the tools feel like.

   Then ask, before building:
   - **Directions.** Mood words with no structure or register ("fun,
     colorful", "modern") are an unframed brief: offer 2-3 directions, each
     structure × wardrobe × signature idea, and let the designer pick.
   - **Signature idea.** Does it amplify the core value, or literalize a
     tagline or metaphor? Where does the metaphor stop, and what can't it
     express (footage has no future)?
   - **Scenario.** Is the demo content what a typical user meets, or what
     flatters the concept? Say so when it's deliberately dramatic.
   - **Systems that act or spend for the user.** Can they see what's
     projected, and progress and cost against a limit?

   These are questions, not rules: an answer that breaks the pattern for a
   stated reason is fine. Fit to the moment is the constant.

1. **Resolve the term.** For a new screen, send at least one query phrased
   as the **job** ("see what's waiting on whom") as well as the look; a
   query that names a solution ("map with bottom sheet") only confirms
   it. A **weak match** is a likely gap: say so, don't adopt the top
   result. Use the MCP `resolve()` tool (or grep `entries/`
   for the user's words) — every entry lists `aliases` and *perceptual
   cues* precisely so vague descriptions land on the canonical name, and
   `resolve()` flags a **close call** when candidates are within 2 points.
   If nothing matches, `browse()` / `INDEX.md` by category.

   **"Looks AI-made", generic, templated, or slop** is checked against
   `generic-ai-look` first: count the tells, ask whether any were chosen
   on purpose (several are real wardrobes), and settle a direction with
   the designer before stripping anything. It is an anti-wardrobe:
   diagnose with it, never compose with it.

   **Vague critique with no nameable look** ("feels off", "too busy",
   "looks cheap", "needs polish") is diagnosed, not grepped: audit the
   actual UI against the foundation entries — `visual-hierarchy` (squint
   test, accent budget), `spacing-density` (count the regions, then within-vs-between),
   `text-block-grammar` (proximity/attachment), `color-roles` (surface
   saturation, one stated accent meaning), `elevation`/`light-on-flat` (shadow coherence),
   `motion-ceremony` (budget) — report the attribute-level findings, then
   fix them. **UI-building with no aesthetic language at all** ("build the
   settings page") still routes through the dictionary: layout coordinate
   and surface contracts first, foundation entries as the quality floor.
2. **Read the entry.** It gives you the canonical terminology, the *dials*
   (named parameters of the effect), and implementation techniques ordered by
   medium (CSS → SVG → Canvas 2D → WebGL/GLSL).
3. **Pick the medium first, then the technique.** The cheapest medium that
   achieves the look wins — cheapest to *run*. What is quick to author (or
   to script in a design tool) never decides the design. Don't reach
   for a shader when `backdrop-filter` does it; don't fight CSS when the
   look is fundamentally a fragment shader. When scripting Figma, check
   `BUILD-NOTES/figma.md` (unverified reports).
4. **Find the library.** Entries list *starting points* (known libraries and
   reference implementations) but these go stale. Also check `LIBRARIES.md` —
   the registry of cross-cutting libraries that implement many entries at
   once (e.g. Canvas UI's HTML-in-canvas effect components); the MCP
   `libraries_for(entry)` tool returns the registry rows that cover
   one entry *with each source's Terms* (install model, stack-rule class,
   licence, paywall, cautions) and any knowledge sources from
   `REFERENCES.md` (`references(entry)` returns those alone). Apply the
   Terms before installing or drawing from a source: a licence that
   forbids redistribution means link, never copy; a ship-time paywall is
   surfaced to the user before they build on it. Run the entry's
   **search queries** against current sources (npm, GitHub, Shadertoy) and
   verify the library is maintained and fits the project's stack before
   recommending it.

   **Stack rule — before adding any dependency:**
   - *Inventory first.* Read package.json (and the build setup). Prefer the
     entry's technique variant that matches what's already installed — the
     techniques are ordered by medium precisely so you can meet the stack
     where it is (project has framer-motion → use it, don't add GSAP;
     no three.js → the CSS/SVG technique beats proposing WebGL).
   - *Classify the addition.* **Trivial** (micro-library, no new paradigm:
     canvas-confetti, split-type): install, mention it. **Moderate** (a
     capability library: GSAP, embla, Floating UI): install only if nothing
     already present covers it, and say what it replaces. **Structural**
     (a new rendering or runtime paradigm: three.js/R3F, maplibre,
     xterm.js, a physics engine): stop and confirm with the user before
     installing — these shape the project far beyond the effect, and the
     tradeoff (quality ceiling vs. weight) is theirs to make. Offer the
     best no-new-stack alternative alongside.
   - *Prefer platform-native* when quality is comparable — many entries
     mark "no library needed"; that marking wins ties.
5. **Report in dial vocabulary.** When you implement or propose the effect,
   describe it using the entry's dials ("threshold at 0.8, two blur passes,
   intensity 0.4") so iteration feedback stays precise.

**The judgment split.** The dictionary resolves and presents; the
designer decides. When a description plausibly matches several entries
(wet → reflections vs liquid; premium → any of a dozen registers),
present the top 2-3 candidates with a one-line distinction each and let
the designer pick — never silently commit to one reading of an
ambiguous brief. Same for taste-level dials: propose a setting, but
frame it as the starting point of the iteration loop, not the verdict.


For **behavior requests** ("undo should be forgiving", "the submenu
closes when I move to it", "drag feels broken", "add slash commands"),
resolve the same way: `behavior` entries carry *What it does*, *When to
use*, and *When not to use* before the dials, so check the when-not list
against the user's situation before building. Most behaviors have a
visible face in another category (the undo window is a
[[toast-notification]]; drop feedback is [[elevation]] plus a highlight),
so read both halves. Diagnosing a behavior complaint with no named
mechanism ("it feels clunky", "users keep making mistakes") goes through
[[interaction-principles]] the way vague visual critique goes through
the foundations. For behavior with no entry, consult `REFERENCES.md`:
Interface Lineage may be read and cited, never copied.

For **layout requests** ("bento this", "make it a dashboard", "more
organic arrangement"), read `LAYOUT.md` first: resolve the request to a
coordinate across its seven variables (from the named archetype or from
content intent), check the tension table for content/layout mismatches,
then read the matching `layout`-category entry. Layout entries carry three
extra sections — ASCII diagram, content contract, collapse behavior — and
the content contract is the first thing to check against the actual
content. **Surface requests** ("add a bottom sheet", "make this a modal")
work the same way through LAYOUT.md's surface contract table; the
surfaces themselves are `components` entries with the same content
contract and collapse sections.

**The structure × wardrobe doctrine.** Page composition is two
independent picks: **structure** (a layout or editorial entry — how
content is organized: deck systems, two-zone contracts, chapter
ceremony, panel grids) and **wardrobe** (an aesthetic register — how
it's dressed: art-deco, soft-aesthetics, historical-ornate, brutalism…).
Resolve them separately and compose — any structure can wear any
wardrobe (the MCP `compose(structure, wardrobe)` tool assembles the
pair). Editorial entries are the default structural baseline. Two
cautions: some entries are both (newspaper-editorial carries its own
costume — strip it to the deck system when only structure is wanted),
and some wardrobes carry structural pressure (fashion-editorial implies
sparse density; `LAYOUT.md` keeps the structure × wardrobe tension
table) — name the tension when the picks fight, and let the designer
resolve it.

**When no wardrobe matches — the custom wardrobe.** Original work
usually matches no named register, and that is the expected case, not a
failure. A wardrobe entry is only a *preset bundle of dial settings*
across the `foundations` entries (`color-roles`, `typographic-voice`,
`shape-language`, `elevation`, `spacing-density`, `border-stroke`,
`iconography-style`, `image-treatment`, `illustration-style`,
`motion-ceremony`…) plus the effect/material entries it habitually
reaches for. So when nothing fits:
1. Resolve each of the designer's phrases to *attribute* entries
   individually ("frosted panels" → `frosted-glass`; "warm paper" →
   `material-texture`).
2. Set every foundation entry's dials explicitly for this project — that
   dial sheet *is* the wardrobe. `compose()` with a comma-separated
   list of entries returns the sheet and names the foundations still
   unset.
3. Cite the nearest named wardrobes as **calibration references**, not
   constraints ("closest to `soft-aesthetics`, with
   `engineering-datasheet`'s data type"). Never force the nearest
   costume onto a brief that didn't ask for it.
4. Vague critique on a custom wardrobe is diagnosed the same way as
   always — against the foundation dials, which the sheet has now made
   explicit.

## Structure

- `INDEX.md` — all entries grouped by category. Keep it updated when adding entries.
- `TEMPLATE.md` — the entry format. New entries must follow it.
- `LAYOUT.md` — the layout matrix (structure) and the interaction-surface contracts (the surfaces themselves are `components` entries).
- `LIBRARIES.md` — registry of cross-cutting libraries spanning many entries.
- `REFERENCES.md` — knowledge sources consulted and cited, with their usage terms.
- `BUILD-NOTES/` — per-tool authoring traps, each marked reported or reproduced.
- `entries/` — one file per attribute, flat; category lives in frontmatter
  (`foundations`, `components`, `behavior`, `editorial`, `wardrobe`,
  `layout`, and the effect/material categories).
- `lib/resolve.mjs` — the one resolver (parsing + scoring + synonym rules)
  shared by the MCP server, the audit, and the static site.
- `tools/` — `lint.mjs` (structure, links, counts, registry staleness),
  `findability-audit.mjs` (routing regression), `e2e-test.mjs` (MCP
  smoke test), `build-site.mjs` (human-readable site with live resolve).

## Adding entries

When the user names a look that has no entry, offer to add one. Research the
canonical terminology first (the graphics-programming name, not just the
design-trend name — e.g. "glassmorphism" is the trend, `backdrop blur` +
`refraction` are the techniques). Follow `TEMPLATE.md` (including the
one-line `summary:`), then add a line to `INDEX.md`. After a batch of new
entries run `npm test`, i.e. `node tools/lint.mjs` and
`node tools/findability-audit.mjs` — the findability harness scores ~120
realistic vague phrasings (including adversarial one-word and
foundation-shaped ones) through the same resolver the server uses; add
each new entry's expected phrasings to its CASES list, and fix misses by
adding aliases or a synonym rule in `lib/resolve.mjs`, not by weakening
the phrase. Aliases match as whole words, so include the variants people
actually type.
