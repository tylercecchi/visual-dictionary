---
name: workspace-modes
title: Workspace Modes
summary: "few regions on screen; the rest reached by modes or a slot that follows selection"
category: layout
aliases: [workspace modes, workspaces, mode switch, mode switcher, mode tabs, contextual region, contextual panel, selection driven panel, inspector follows selection, context sensitive panel, calm workspace, fewer panels, fewer panes, perspectives, task modes]
jobs: [have fewer panels open at once, see only the controls for what is selected, switch between kinds of work in one tool, make a pro tool feel less crowded]
media: [css]
---

# Workspace Modes

**Coordinate:** framed panes; `grid` placement, `tiled`, concurrency `2–3`
to `4`; each region hosts its own coordinate.

A workspace that keeps a few regions on screen and changes *what they
hold*, instead of giving every tool its own permanent pane. Two moves do
the work: **modes** (tabs or workspaces that swap a region's contents)
and the **selection-driven slot** (one region that always shows the
controls for whatever is selected).

```
┌────────────────────────────┬──────────┐
│ [Studio] Results  Files    │ context  │
├────────────────────────────┤ [Details]│
│                            │ Chat     │
│   stage (what matters now) │          │
│                            │          │
├────────────────────────────┤          │
│ slot: follows selection    │          │
└────────────────────────────┴──────────┘
```

## You know it when you see

- A serious tool that looks calm: one big stage, one or two supporting areas, small segmented switches on each
- Clicking a track, layer or node changes the bottom area to that thing's controls; nothing new opens
- Two or three words in a pill at the top (studio / agents / library) that swap the whole workspace
- The failures: every panel open because any might be needed; modes hiding something the user must monitor; a slot that empties when nothing is selected

## Dials

- **concurrency** — regions visible at once that a user reads or works in, not counting the bar of app controls. 1 is a focus page, 2–3 is calm, 4 is workable when each region does one job, 5+ needs dense professional use to justify it
- **residency test** — each region is *always-visible*, a *mode*, or the *slot*. Always-visible is for what must be watched or used continuously; everything else has to argue for it
- **mode scope** — whole workspace (top-level tabs) or inside one region (Details / Research / Chat). Two nested levels is usually the limit
- **mode-switch cost** — one click or key, no reload, and each mode restores scroll, zoom and selection
- **slot binding** — what drives the slot (selection, playhead, focus), and what it shows with nothing selected: last item, parent, or a default, never blank
- **pin** — lets the user freeze the slot on one item while selecting another, for comparison
- **separation** — surface steps and gaps before borders; few regions need few dividers ([[spacing-density]])
- **depth within a region** — simple / advanced switch so one control surface serves both

## Content contract

Requires a nameable stage (the one thing that must be understood or acted
on now) and work that divides into phases or object types. If users must
*compare or monitor* several things continuously, such as trading or an
incident console, use a dense [[app-shell]] or [[dashboard-tiles]].

## Collapse behavior

Already event-based, so it collapses well. Modes become a tab bar, the
slot becomes a [[sheet-drawer]] raised by selection, and the context
region becomes a pushed screen. The stage survives last.

## Techniques

- **CSS Grid with fixed areas** — regions keep their tracks while contents swap, so a mode change never reflows the stage.
- **Tabs semantics** — in-region modes use `role="tablist"`; top-level modes that change the URL are links in a `nav`.
- **Kept-alive views** — hide inactive modes with `hidden` or a framework keep-alive where state matters; otherwise store and restore scroll and selection.
- **Selection as one store value** — the slot renders from the selected id and type; it never opens itself.
- **Announced changes** — keep focus where the user selected, label the slot with the object's name, and give a shortcut to jump into it.

## Search queries

- `contextual inspector panel selection driven ui`
- `workspace switcher creative tool ui`
- `progressive disclosure pro tools simple advanced`
- `modes vs panels interface design`

## Related

[[app-shell]] (the always-visible alternative), [[panes-and-tiling]]
(user-arranged regions), [[focus-page]] (concurrency 1),
[[selection-model]] (what drives the slot), [[spacing-density]]
(subtraction as the second lever of airy), [[disclosure]],
[[navigation-language]], [[process-graph]], [[time-travel-history]].
