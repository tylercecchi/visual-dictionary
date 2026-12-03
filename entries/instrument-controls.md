---
name: instrument-controls
title: Instrument Controls
summary: "the look of knobs, faders, meters, XY pads, waveforms, piano rolls and LCD readouts"
category: components
aliases: [instrument controls, synth knob, synth knobs, knob design, rotary control look, fader, faders, channel strip, level meter, vu meter, peak meter, led meter, meters, waveform display, waveform view, piano roll, midi notes, midi editor, lcd readout, segmented display, seven segment, 7 segment display, transport display, latent space map, tick marks, value arc, mixer strip]
jobs: [set a sound parameter by feel, read an audio level at a glance, see the notes and waveform of a clip]
media: [css, svg, canvas]
---

# Instrument Controls

The drawn anatomy of professional audio-style controls and displays. How
they *behave* (drag mapping, fine adjust, keyboard) is
[[continuous-controls]]; this is how they look and what they must show.

## You know it when you see

- Dark round knobs with a white line, ringed with little ticks, label and value under each
- Thin stacked bars bouncing beside each track, warmer at the top
- A black rectangle with a big time readout, the one dark thing on a pale screen
- Dashes at different heights for notes; a symmetrical spiky band for audio
- A round or square field of dots you drag a point through
- The failures: knobs with no readout, meters that flicker too fast to read, ticks that don't match the value, fake screws and chrome

## Dials

**Knob**
- **sweep** — where min and max sit. JUCE's default is 288° (216° → 504° clockwise from top), leaving a 72° gap at the bottom; 270–300° reads as a knob
- **ticks** — 11 (one per 10%) for coarse, 25–31 for fine; lit up to the value or uniform; heavier at min, centre, max
- **value arc** — unipolar from min, bipolar from centre (pan, detune); thickness is the loudness of the control
- **body** — flat disc / soft gradient with one light direction ([[light-on-flat]]) / matte rubber ([[rubber-soft-touch]]) / metal ([[specular-metallic]]). One body per product
- **indicator** — line, notch or dot; must read at the smallest size
- **size = importance** — two sizes, with the performance controls large
- **marks beyond the value** — modulation range (a second arc), automation (a dot), suggested value (accent ticks from current to target, [[generative-suggestion-language]]). Don't give two of these the same mark
- **label & readout** — name and value with units, always visible; value typeable

**Fader**
- **scale** — dB, so spacing is uneven; unity marked and given a detent
- **cap** — wide grip with a centre line; travel length is precision

**Meter**
- **ballistics** — what it answers. VU reaches 99% in 300 ms and falls the same (loudness feel); IEC PPM integrates over 5–10 ms and falls 20 dB in 1.7 s or 24 dB in 2.8 s (peaks). Fast up, slow down reads best
- **what's shown** — peak, RMS, or both (RMS body with a peak line)
- **hold & clip** — peak tick held then released; clip latches until clicked and is also a label or shape, not hue alone
- **segments** — LED blocks (characterful) vs continuous (precise); zones near the top only

**Displays**
- **waveform** — mirrored fill, bars or line; bars read better small; two channels or one; played vs unplayed by ink weight
- **piano roll** — pitch up, time right, key ruler at left; velocity as saturation and/or a lane below; off notes greyed; optional fold to used notes or to scale
- **XY / latent map** — named axis ends, the point plus a short trail, presets or neighbours as dots; unnamed axes make it decoration
- **segmented readout** — unlit segments faintly visible or hidden; tabular width; never the only copy of critical information, since segments can misread

## Techniques

- **SVG knob recipe** — for value `v` in 0–1, `θ = a0 + v·(a1−a0)` degrees clockwise from top, `x = cx + r·sinθ`, `y = cy − r·cosθ`. With `a0=216`, `a1=504`: arc path `M p(a0) A r r 0 large 1 p(θ)` where `large = θ−a0 > 180`; for ticks, `for i in 0..n` draw a line from radius `r1` to `r2` at `a0 + i/n·(a1−a0)`; the indicator is the same line inside the body. One function covers ticks, arc, indicator and suggestion. Draw the arc only when `v > 0`.
- **CSS-only knob** — `conic-gradient(from 216deg, …)` masked to a ring for the arc, `rotate: calc(216deg + var(--v) * 288deg)` on the indicator. No library.
- **Meter** — one Canvas 2D or a `scaleY` bar with ballistics in JS (`level = max(input, level − fall·dt)`); don't put it on a CSS transition, which fights the attack.
- **Segments** — SVG polygons a–g with a lookup, or a licensed segment font; expose real text.
- **Waveform** — precompute min/max peaks per pixel bucket; redraw from peaks, never samples.
- **Accessibility** — knobs and faders `role="slider"` with `aria-valuetext` ("1.2 kHz"); meters `role="meter"` with no keyboard interaction, and don't announce every change; progress is not a meter.
- **Reduced motion** — slow the meter update rather than hide the level.

## Starting points

- webaudio-controls — https://github.com/g200kg/webaudio-controls (Apache-2.0 web components; last commit seen 2025-10; sample images carry their own terms)
- wavesurfer.js — https://github.com/katspaugh/wavesurfer.js (BSD-3-Clause, no runtime deps declared, active 2026-12; decodes in the browser, so pass precomputed peaks for long files)
- JUCE Slider for reference defaults (drag distance 250 px, double-click reset off) — https://docs.juce.com/master/classSlider.html
- ARIA APG slider and meter patterns

## Search queries

- `svg rotary knob arc ticks component`
- `audio level meter ballistics peak hold canvas`
- `piano roll component react midi`
- `xy pad component accessible`
- `seven segment display svg css`

## Related

[[continuous-controls]] (behavior), [[control-language]] (ordinary
controls), [[skeuomorphism]] (realism as a system), [[creative-pro-tool]]
(the register they live in), [[generative-suggestion-language]],
[[audio-reactive]], [[media-chrome]] (playback), [[tech-spec]],
[[tactile-toy]] (play over precision), [[chart-voice]].
