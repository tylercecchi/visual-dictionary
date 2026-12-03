# Layout Matrix

Any layout is a coordinate across eight variables. For layout requests:
resolve the coordinate first (from the named archetype, or from content
intent), check the tension table, then read the matching entry in
`entries/`. Layout entries carry three extra sections: an ASCII diagram, a
**content contract** (what the layout demands of its content), and
**collapse behavior** (how it degrades at narrow widths). Interaction surfaces
(card, modal, sheet, popover, toast…) are `components` entries; their
four-variable surface contracts live in this file, below.

## The eight variables

1. **Flow** — the primary direction content runs
   `vertical` (scroll narrative) · `horizontal` (panes, filmstrip) · `2d` (field)

2. **Placement system** — what decides where things go. THE key axis.
   "Off-grid" means swapping the grid for another organizing system, never
   removing organization.
   - `grid` — cells on shared tracks
   - `flow` — items pour and wrap (masonry is flow, not grid)
   - `anchored` — elements positioned relative to each other (callouts, satellites)
   - `scattered` — freeform coordinates with deliberate randomness, held together by [[visual-composition]] balance
   - `radial` — positions on arcs/orbits around a center
   - `semantic` — position IS meaning (canvas apps, node graphs); moving an item changes what it says

3. **Overlap** — `tiled` (never touch) · `touching` (shared edges; collapse
   double borders) · `layered` (deliberate overlap with z-order doing
   compositional work)

4. **Hierarchy shape** — `hero` (one dominant + supporters) · `tiered`
   (clear 1st/2nd/3rd bands) · `egalitarian` (peers)

5. **Reading contract** — `linear` (an order exists; layout must honor it) ·
   `scannable` (enter anywhere, compare) · `browse` (no order; grazing)

6. **Pane persistence** — `single-surface` (one scroll) · `framed` (fixed
   chrome panes, independent scroll regions)

7. **Density** — `airy` · `comfortable` · `dense` (continuous; this is
   [[spacing-density]]'s register imported)

8. **Concurrency** — regions on screen at once that the user reads or works
   in (not app bars): `1` · `2–3` · `4+`. It separates "dense because
   packed" from "dense because everything is open". Calibration: two calm
   reference tools (an agent studio, an AI music workspace) each showed
   about four regions and still read as airy, because each did one job and
   switched contents by tabs or selection. Count is a prompt to ask, not a limit.

## Archetype coordinates

| Entry | Flow | Placement | Overlap | Hierarchy | Reading | Panes | Concurrency |
|---|---|---|---|---|---|---|---|
| [[app-shell]] | — | grid | tiled | — | — | framed (wraps another coordinate) | 2–3 default; set it |
| [[bento-grid]] | 2d | grid | tiled | tiered | scannable | single | 1 |
| [[masonry]] | 2d | flow | tiled | egalitarian | browse | single | 1 |
| [[dashboard-tiles]] | 2d | grid | tiled/touching | tiered | scannable | framed | 4+ |
| [[split-screen]] | horizontal | grid | tiled | hero or 50/50 | linear | single | 2–3 |
| [[magazine-spread]] | 2d | grid | layered | hero | linear | single | 1 |
| [[centered-stack]] | vertical | grid | tiled | tiered | linear | single | 1 |
| [[alternating-rows]] | vertical | grid | tiled | egalitarian | linear | single | 1 |
| [[timeline-feed]] | vertical | flow | tiled | egalitarian | linear | single | 1 |
| [[carousel-filmstrip]] | horizontal | flow | tiled | egalitarian | linear/browse | single | 1 |
| [[collage-scatter]] | 2d | scattered | layered | hero or browse-field | browse | single | 1 |
| [[radial-orbital]] | 2d | radial | tiled/layered | hero (center wins) | scannable | single | 1 |
| [[spatial-canvas]] | 2d | semantic | layered | egalitarian | browse | framed | 2–3 |
| [[type-composition]] | 2d | anchored/scattered | layered | hero | linear-entry | single | 1 |
| [[board-kanban]] | horizontal×vertical | grid + semantic (column=status) | tiled | egalitarian | scannable | single/framed | 1 |
| [[calendar-timegrid]] | 2d | semantic (position=time) | tiled/layered | egalitarian | scannable | single/framed | 1 |
| [[comparison-columns]] | horizontal | grid | tiled | hero (recommended) | scannable | single | 1 |
| [[focus-page]] | vertical (one card) | grid | tiled | hero (the task) | linear | single (chrome removed) | 1 |
| [[conversation-layout]] | vertical | flow | tiled | egalitarian | linear | single (framed host) | 1 (host adds more) |
| [[stories-format]] | full-viewport sequential | flow | layered chrome | egalitarian | linear-with-skipping | single (immersive) | 1 |
| [[faceted-browse]] | framed rail + field | grid | tiled | egalitarian | scannable-browse | framed | 2–3 |
| [[product-detail]] | horizontal top, vertical tail | grid | tiled | hero (the decision) | linear-then-scannable | single | 1 |
| [[profile-header]] | vertical, layered band | grid + layered | layered (avatar overlap) | hero (identity) | scannable | single | 1 |
| [[map-list-sync]] | framed list + map | grid + semantic (position=geography) | tiled | egalitarian | scannable-browse | framed | 2–3 |
| [[comics-panels]] | 2d rows | grid (narratively broken) | tiled-to-layered | egalitarian + splash heroes | linear (strictest) | single | 1 |
| [[workspace-modes]] | — | grid | tiled | hero (the stage) | — | framed (wraps other coordinates) | 2–3, up to 4 |
| [[process-graph]] | horizontal | semantic (position=dependency) | tiled | hero (active task) | linear | framed host | 1 |

Coordinates that match no named archetype are still valid layouts — derive
from content intent and build from the nearest entry's techniques.

## Interaction surfaces

Containers content lives in — cards, panels, modals, sheets, popovers,
toasts. Each is defined by a four-variable **surface contract**:

1. **Attachment** — `inline` (in the layout flow) · `anchored` (positioned
   to a trigger element) · `edge` (slides from a viewport edge) ·
   `centered` (floats free, viewport-centered)
2. **Blocking** — `blocking` (scrim + focus trap; the page waits) ·
   `non-blocking` (the page stays live)
3. **Persistence** — `persistent` (part of the layout) · `dismissed`
   (stays until explicitly closed) · `ephemeral` (until outside-click/
   escape) · `transient` (auto-dismisses on a timer)
4. **Elevation tier** — the [[elevation]] level it occupies; higher tiers
   are rarer and more interruptive

| Entry | Attachment | Blocking | Persistence | Tier |
|---|---|---|---|---|
| [[card]] | inline | non-blocking | persistent | 0-1 |
| [[panel-well]] | inline | non-blocking | persistent | 0 (or sunken) |
| [[modal-dialog]] | centered | blocking | dismissed | top |
| [[sheet-drawer]] | edge | either | dismissed | high |
| [[popover-menu]] | anchored | non-blocking | ephemeral | mid |
| [[toast-notification]] | edge-corner | non-blocking | transient | high |
| [[disclosure]] | inline | non-blocking | persistent (revealed/concealed state) | 0 |
| [[command-palette]] | centered (top-third) | lightly blocking | ephemeral (query-driven, keyboard-first) | top |
| [[coach-marks]] | anchored + scrim cutout | semi-blocking | dismissed (once, remembered) | top |
| [[media-chrome]] | overlaid on media | non-blocking | auto-hide (present on interaction, gone during engagement) | above content |

Composite surfaces resolve as combinations: a radial menu is
[[popover-menu]]'s contract wearing [[radial-orbital]]'s placement system.

Contract law: interruption must be proportionate — `blocking` is reserved
for decisions that genuinely halt the task; tier tracks interruption, not
importance; only one surface above tier 1 at a time (stacked modals and
toast-storms are contract violations, not designs).

## Tension table — illegal and dishonest combos

- `linear` reading + `flow`/`scattered` placement — the masonry-for-articles
  mistake: order matters but the placement destroys it. Use only when order
  genuinely doesn't matter.
- `hero` hierarchy + `uniform` grid cells — the flagship buried in an equal
  grid. If content has a hero, the placement must give it area or position.
- `egalitarian` hierarchy + wildly mixed cell sizes — the inverse lie: size
  implies rank the content doesn't have.
- `framed` panes + `airy` density — dishonest when panes stand open and
  mostly empty. Fine when few regions are visible, each does one job, and
  the rest sit behind modes or a selection-driven slot ([[workspace-modes]]).
- `scattered` placement without [[visual-composition]] balance — not a
  layout, a mess. Scatter always needs the weight-balance system active.
- `semantic` placement + imposed reading order — canvas position already
  means something; forcing sequence contradicts it (unless sequence is
  the meaning: [[process-graph]]).
- `layered` overlap + `dense` — overlap needs breathing room to read as
  intentional; dense layering reads as broken rendering.

## Structure × wardrobe tensions

Wardrobes that carry structural pressure. `compose()` surfaces the row for
any named wardrobe; name the tension to the designer rather than silently
bending either pick. Absent from this table = no known pressure.

| Wardrobe | Structural pressure | Watch with |
|---|---|---|
| [[fashion-editorial]] | implies sparse density and large type; fights `dense` coordinates and [[dashboard-tiles]] | [[spacing-density]] |
| [[newspaper-editorial]] | carries its own deck system — as a *wardrobe* it drags column rules and nameplates into any structure | strip to costume only: type, rules, palette |
| [[brutalism]] | visible borders on everything collides with [[elevation]]-based surface separation and [[card]] hierarchies | [[border-stroke]] separation strategy: pick one |
| [[terminal-aesthetic]] | monospace character grid resists fluid/responsive tracks and proportional type scales | [[grid-systems]], collapse behavior |
| [[engineering-datasheet]] | dense + flat: rejects hero hierarchy and [[bento-grid]] size-as-importance | hierarchy shape must be `egalitarian`/`tiered` |
| [[civic-design]] | one-thing-per-page: rejects multi-column and layered surfaces above tier 1 | [[focus-page]], contract law |
| [[game-ui-registers]] | nine-slice frames add fixed chrome per panel; fights `airy` density and [[card]] elevation | frame weight dial, `framed` panes |
| [[broadcast-graphics]] | corner bugs and crawls reserve edge real estate permanently | safe-area margins, [[media-chrome]] |
| [[wayfinding-signage]] | viewing-distance type sizes blow up any dense coordinate | use for hero/signage bands only |
| [[paper-ephemera]] | object shapes (tickets, receipts) fix aspect ratios; resists fluid width | [[card]] anatomy, collapse |
| [[type-composition]] | (structure that behaves like a wardrobe) — type as material overrides the wardrobe's type voice | [[typographic-voice]] |
| [[soft-aesthetics]] | large radii and low contrast soften [[table-design]] and dense data | [[shape-language]] radius on data surfaces |
| [[calm-console]] | no stat-card grids and no hero; wants an app-shell list or list-detail with one h1 and a table; fights [[dashboard-tiles]] / [[bento-grid]] | stats strip instead of tiles |
| [[mono-infra]] | rules instead of boxes, zero radius, no elevation; turns [[card]] / [[bento-grid]] hierarchies into ruled frames, and any rounded borrowed component breaks it | [[border-stroke]], [[shape-language]] |
| [[warm-consumer]] | a narrow single column with a sticky bottom action and one primary per view; resists dense [[table-design]], [[dashboard-tiles]] and multi-action admin layouts | [[focus-page]], [[spacing-density]] |
| [[pressable-glass]] | small self-contained cards with the one action inline; no shadows, so it fights [[elevation]] layering, card-in-card and equal-tile [[bento-grid]] | glass budget dial, [[card]] anatomy |
| [[austurbane]] | sparse, one-idea-per-view; fights dense [[dashboard-tiles]] and [[table-design]] data walls | [[spacing-density]], [[color-roles]] accent budget |
| [[clean-girl-brutalism]] | wants a visible grid and oversized type; a soft centred layout ([[centered-stack]]) erases the brutalist half | [[grid-systems]], [[typographic-voice]] |
| [[asian-chic]] | asymmetric, space-heavy compositions; crowded [[bento-grid]] or symmetric card walls lose the ma | [[visual-composition]], [[spacing-density]] |
| [[neobrutalism]] | every surface outlined and shadowed, so dense layouts turn into a wall of boxes; wants fewer, bigger cards | [[border-stroke]], [[spacing-density]] |
| [[luxury-minimal]] | one image and idea per view; fights dense [[dashboard-tiles]], [[faceted-browse]] filter walls and [[table-design]] | [[spacing-density]], [[product-detail]] |
| [[kidcore]] | scatter and clutter compete with dense content; give reading zones calm, keep chaos at the edges | [[visual-hierarchy]], [[collage-scatter]] |
| [[historical-ornate]] / [[art-nouveau]] | ornament consumes the whitespace dense layouts need | ornament budget dial |
| [[creative-pro-tool]] | wants stages, lanes and inspectors; fights [[card]] grids, heroes and marketing spacing; on mobile it needs a different product | [[workspace-modes]], [[spacing-density]] |
| [[bauhaus-swiss]] | demands a visible grid; fights `scattered` placement | [[grid-systems]] |
| [[skeuomorphism]] | object-realism needs room per control; fights `dense` forms | [[control-language]] density |

## Couplings (not illegal, just linked)

- `radial` implies `hero` — the center always wins.
- `semantic` implies `browse` reading and usually `framed` (canvas tools),
  except where position encodes order ([[process-graph]] reads linearly).
- `hero` defaults to the protocol's *stage*: what must be understood or
  decided now. That may be a process or a next step, not the artifact.
- `broken grid` (see [[grid-systems]]) is NOT `scattered` — the grid stays
  the placement system, violated for tension. "More organic" usually means
  moving to `scattered`+balance, not loosening the grid; name which one is
  being asked for.
- Collapse pressure: at narrow widths most coordinates converge on
  `vertical`+`grid`+`linear` — the entry's collapse-behavior section says
  what survives.
