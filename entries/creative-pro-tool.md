---
name: creative-pro-tool
title: Creative Pro Tool
summary: "DAW, video and 3D software look: quiet neutral chrome, the work as the loudest thing"
category: wardrobe
aliases: [creative pro tool, pro tool look, professional creative software, creative software, daw, daw look, music production app, music software, audio workstation, video editor, video editing software, nle, 3d software look, photo editor, color grading, studio software, production tool, ableton style, davinci style, blender style, logic style, nonlinear editor]
jobs: [make music in a studio tool, edit video on a timeline, retouch photos for hours]
media: [css, svg]
---

# Creative Pro Tool

The register of software people make things in all day. Chrome steps back
so the work can be judged; state is marked precisely; tools are grouped
by stage of work; speed beats explanation.

## You know it when you see

- Even greys everywhere, and the only vivid thing is the photo, clip, track or model
- A timeline or stage in the middle, tool strips around it, small text, lots of values
- Named workspaces: edit, color, audio, deliver
- Clips tinted by kind, the selected one unmistakable
- The failures: saturated chrome beside color work, near-black UI that misleads exposure, decoration that looks pro but does nothing, marketing spacing on a tool used all day

## Dials

Evidence is marked: **[seen]** in tools' docs or theme files, **[judgment]** otherwise.

- **[[color-roles]] — neutrality** [seen]: Blender's default chrome is pure grey, `#1d1d1d`–`#545454`. Photo tools go further: darktable recommends *middle grey*, because dark surrounds make images look brighter and more saturated and lead to over-processing; GIMP and Krita offer mid or neutral themes. Choose by what's judged: middle grey for color, dark for screens in dark rooms, pale grey for audio and layout, where color isn't judged
- **signal hue** [seen]: state first. Blender uses blue `#4772b3` for set controls and orange for selected objects, so even two signals need separate territories. Stronger: one for *selected*, one for *record/live*, each in one place
- **category hue** [seen]: real tools do color categories. Blender gives each strip type a muted hue; Logic lets users color tracks. Keep them below the signal in saturation, and let users set them
- **focal display** [judgment]: one stage (viewer, arrangement, viewport) or one dark readout on pale chrome. Docs don't call it focal; the ranking is ours to choose
- **workspaces** [seen]: by stage of work. Resolve's pages (Media, Cut, Edit, Fusion, Color, Fairlight, Deliver), Kdenlive's layouts (Logging, Editing…), Krita's saved workspaces, Ableton's two views over the same tracks ([[workspace-modes]])
- **[[typographic-voice]]** [judgment]: one small sans, 11–13px, tabular figures, values brighter than labels. **Casing varies**: Ableton title case, Logic sentence case, darktable offers sentence case as an option for English. Pick one; lowercase is a voice, not a pro-tool rule
- **controls** [seen in part]: numeric fields and sliders are common; knobs belong where hardware set the habit (synths, mixers, grading). See [[instrument-controls]]
- **[[spacing-density]]** [judgment]: 4px steps, 20–28px rows, with subtraction through workspaces before shrinking further
- **[[shape-language]] / [[elevation]]** [judgment]: small radii, panels separated by value steps, shadows for floating only
- **[[iconography-style]]** [judgment]: a domain set people already know (scissors, magnet, razor); learned meanings beat novel ones
- **[[motion-ceremony]]** [judgment]: near zero; playback and meters are the motion
- **keyboard** [seen]: customizable commands in Ableton, Logic and Resolve; show shortcuts in menus and tooltips

## Structural pressure

Wants [[app-shell]] or [[workspace-modes]], [[panes-and-tiling]],
timelines and inspectors. Resists [[card]] grids, heroes and onboarding
that covers the work. Mobile needs a different product, not a smaller one.

## Blind spots

- Says little about *beginners*: density and learned icons exclude them
- Assumes a person at the controls. Agents, proposals and provenance need [[generative-suggestion-language]] and [[process-graph]]
- A single tool's taste (a glow, lowercase, rubber knobs) is easily mistaken for the register. Look at two or three tools in the domain first

## Techniques

- **Neutral ramp at zero chroma** — `oklch(L 0 0)`, 5–6 steps; about `L 0.6` approximates sRGB mid-grey. Ship mid and dark themes for color work.
- **Surround control** — a neutral border around the image; darktable's color-assessment mode zooms out and adds mid-grey with a white reference frame.
- **State tokens** — `--selected`, `--armed`, `--live`, `--automated`; components never pick hues.
- **Virtualized lanes and canvas timelines** — DOM for chrome, Canvas for dense tracks.
- **Contrast** — small grey text still needs 4.5:1.

## Starting points

- Blender default theme source — https://github.com/blender/blender/blob/main/release/datafiles/userdef/userdef_default_theme.c
- darktable on interface grey and color assessment — https://docs.darktable.org
- Ableton Live manual — https://www.ableton.com/en/manual/live-concepts/
- Kdenlive workspace layouts — https://docs.kdenlive.org/en/user_interface/workspace_layouts.html

## Search queries

- `neutral gray interface color grading perception surround`
- `daw ui design timeline tracks inspector`
- `video editor interface workspace layout design`
- `blender theme color roles selection`

## Related

[[instrument-controls]], [[workspace-modes]], [[panes-and-tiling]],
[[calm-console]] (the dev-tool cousin), [[tech-spec]],
[[engineering-datasheet]], [[rubber-soft-touch]] (a material it may use),
[[generative-suggestion-language]], [[time-travel-history]],
[[color-roles]], [[media-chrome]].
