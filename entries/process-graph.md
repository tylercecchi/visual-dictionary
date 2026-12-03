---
name: process-graph
title: Process Graph
summary: "work as a dependency graph: inputs, the active task, what waits on it and when"
category: layout
aliases: [process graph, dependency graph, workflow graph, task graph, dag, pipeline view, pipeline graph, node graph status, agent graph, agent workflow, critical path, blocked by, handoff graph, upstream downstream]
jobs: [see what each agent is waiting on, see what is blocking what, follow work from inputs to outputs, see which tasks come next]
media: [css, svg, canvas]
---

# Process Graph

**Coordinate:** `horizontal` flow, `semantic` placement (position =
dependency order), `tiled`, `hero` (the active task), `linear` reading,
framed, concurrency `1` (one stage inside a host).

Work drawn as what it depends on: finished inputs on one side, the task
in progress at the centre and largest, and the work it unlocks on the
other side. It answers "what is happening, because of what, and what is
it holding up?"

```
┌ input A ┐──╮   ┌──────────────┐   ╭╌╌┌╌ next ╌┐
└─────────┘  ├──▶│ ACTIVE TASK  │╌╌╌┤  └╌ 10:30 ╌┘
┌ input B ┐──╯   │ ✓ step       │   ╰╌╌┌╌ next ╌┐
└─────────┘      │ ◌ step  now  │      └╌ 10:40 ╌┘
                 └──────────────┘
```

## You know it when you see

- Solid cards feeding by curved lines into one bigger card, then dashed, faded cards beyond it
- The middle card holds a plain-language goal, a checklist with times, and a running marker
- A faded card says who takes it next and when it arrives
- The failures: fifty equal boxes and no "you are here"; edges crossing everywhere; a graph drawn for a straight list

## Dials

- **window** — how much is drawn around the active task: one hop each way (calm, the default), the critical path, or the whole graph (an overview, not a stage)
- **active-node depth** — title only → goal + checklist → checklist with timestamps and the blocking sub-step
- **node states** — done (solid, full ink) / active (largest, one live mark) / upcoming (dashed, muted) / blocked (named reason) / failed. Say each in shape or words before hue ([[visible-accessibility]])
- **edge states** — carried (solid), selected path (heavier), not yet carried (dashed); an edge means "needs output from", nothing else
- **time on nodes** — finished-at, running-for, expected-at. Mark estimates as estimates; a range is more honest when variance is high
- **owner mark** — glyph + name on each node, not a hue per owner ([[color-roles]])
- **orientation** — left→right beside a timeline; top→bottom in narrow hosts
- **spend strip** — tasks, sources, versions, compute against budget, quietly above the graph; pair used with allowed, never a bare number
- **graph vs list** — use the graph only where work forks or joins; a chain is a checklist

## Content contract

Requires real dependencies with at least one fork or join, known states,
and a nameable active task or a small number of them. With many active
at once, cluster by goal or show a table and open one window at a time.
No estimate data: show order without times rather than invent them.

## Collapse behavior

Narrow widths become a vertical list: "Needs" (inputs) → active card →
"Unlocks" (next). Edges become section labels. Pan and zoom are dropped.

## Techniques

- **CSS Grid columns + SVG edges** — inputs / active / next as three columns, cubic paths from measured ports. Covers the one-hop window with no library.
- **Layered layout (dagre / ELK class)** — when the whole DAG is drawn; moderate dependency.
- **Node-canvas library (React Flow class)** — when users pan, zoom or edit; moderate, verify licence and currency.
- **Accessible twin** — the same data as nested lists in DOM order; the SVG edges are `aria-hidden`.
- **Reduced motion** — no travelling edge pulses; state changes are instant.

## Starting points

- dagre, ELK.js for layout; React Flow / Svelte Flow for canvases (verify currency and terms)

## Search queries

- `react dag workflow visualization layered layout`
- `agent workflow graph ui task dependencies`
- `elk js layered layout react flow`
- `pipeline view blocked by upstream status design`

## Related

[[spatial-canvas]] (free placement; here order fixes position),
[[board-kanban]] (status without dependency), [[timeline-feed]],
[[time-travel-history]] (scrubs this graph), [[status-signals]],
[[ai-interaction]], [[presence-collaboration]] (who is working),
[[calendar-timegrid]] (duration over dependency), [[loading-language]].
