---
name: time-travel-history
title: Time Travel / Replay
summary: "scrub past states, know you're not live, and tell recorded time from projected time"
category: behavior
aliases: [time travel, replay, replay mode, session replay, scrub history, history scrubber, rewind, playhead, return to live, go live, live edge, history timeline, version timeline, past state, projected future, planned future, what changed]
jobs: [rewind the project to an earlier moment, see how it got here, catch up on what happened, look at the past without changing it, see what is planned next]
media: [css, svg, canvas]
---

# Time Travel / Replay

Moving a whole workspace to an earlier moment to understand it, while the
real thing keeps running.

## You know it when you see

- A playhead on a timeline; drag it and every panel shows that moment
- A "Return to live" button and a readout like "−39:25 to live"
- Two marks on one ruler: where you're looking, and where now is
- Bars right of the playhead faded, and beyond now hatched or dashed
- The failures: editing the past by accident, not knowing you're behind live, or planned work drawn like finished work

## What it does

It separates the *viewed* moment from the *live* moment and binds every
region to the viewed one. Work keeps running and recording at the live
edge. Returning to live is one action, and looking never changes
anything; restoring or branching from a past state is a separate,
explicit act.

## When to use

- Long-running or automated work people check in on: agents, builds, simulations, incidents
- Collaboration where "how did this end up here" matters
- Debugging or review where cause precedes effect by minutes or hours
- Anything with plans worth inspecting, where past and projected share one axis

## When not to use

- Reversing your own last action — use [[undo-recovery]]
- A handful of named saves — a version list with diffs is lighter than a scrubber
- Work that finishes in seconds — show the result and a log
- State that wasn't recorded or can't be shown faithfully — offer an event log ([[timeline-feed]]) rather than a reconstruction that may be wrong

## Dials

**Where am I**
- **mode weight** — how loudly "you are in the past" reads: offset readout only → a distinct replay readout plus a return button → tinted frame. Raise it with the cost of acting on stale state
- **viewed vs live marks** — two playheads, different in colour *and* label; the live accent is spent on live only
- **return to live** — always visible while behind, one click and a key
- **action policy in the past** — read-only (default), act-on-live with a warning, or branch from here; say which

**Three kinds of time**
- **before the playhead** — recorded and visible: full ink, filled markers
- **playhead → live** — recorded but after the viewed moment: muted, hollow markers. It already happened, so don't draw it as a forecast
- **beyond live** — projected: dashed bars, hatched ground, estimates labelled. Never share a style with the muted band; the two are easy to confuse

**Reading the axis**
- **overview** — an activity density strip that shows where things happened, also the coarse scrubber
- **lanes** — per actor, then artifacts, versions, output frames; 4–7 before grouping
- **markers** — versions and decisions as named stops; snap to them ([[snap-and-guides]])
- **zoom** — fit / hour / moment; keep the playhead fixed on zoom
- **idle time** — compress long gaps and mark that they were compressed
- **replay speed** — 1× rarely helps; step by event, or 10–60×

## Techniques

- **Snapshots + event log** — nearest snapshot then replay events; the state at *t* is a pure function, so every region just reads `viewAt`.
- **One time store** — `viewAt` and `liveAt`; `isLive` is an explicit flag, not `viewAt === liveAt`, so following live doesn't drift.
- **Scrubber** — `<input type="range">` or `role="slider"` with `aria-valuetext` as a clock time and offset; arrows step events, Home/End jump to start and live.
- **Side effects off** — replay renders state and never re-executes actions, sends or sounds.
- **Reduced motion** — jump between states; no animated playback by default.

## Starting points

- Redux DevTools time travel (the reference mechanism); event-sourcing write-ups
- rrweb for recorded DOM sessions (verify currency; captures user content, so check privacy)

## Search queries

- `time travel ui scrubber replay live edge`
- `event sourcing snapshot replay state javascript`
- `return to live button timeline design`
- `rrweb session replay`

## Related

[[undo-recovery]] (reversal, not review), [[timeline-feed]] (the list
form), [[media-chrome]] (scrubber anatomy; footage has no future, so
borrow its controls and not its limits), [[process-graph]],
[[calendar-timegrid]], [[carousel-filmstrip]] (output frames),
[[status-signals]], [[presence-collaboration]], [[continuous-controls]].
