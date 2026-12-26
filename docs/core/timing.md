---
title: Timing & Rational Beats
---

# Timing & Rational Beats

Accurate musical timing is the foundation of PZC. All musical coordinates use exact rational beats to eliminate floating-point drift across tuplets, tempo ramps, and long songs.

## Rational Beat Representation

A beat value may be written in two equivalent forms:

- **Integer beat**: `4` (equivalent to `[4, 0, 1]`)
- **Mixed fraction tuple**: `[whole, num, den]` where `den >= 1` and `0 <= num < den` (for example `[2, 1, 3]` represents $2 + \frac{1}{3}$).

Floating-point numbers are rejected wherever an exact rational beat is required (such as note hit times, timing anchors, and beat-indexed keyframes).

## Timing Specification (`timing`)

`timing` supports constant tempo, piecewise tempo changes, smooth tempo ramps, and non-monotonic timeline events:

- **Constant tempo**: `"timing": { "tempo": 140 }`
- **Tempo segments**: Piecewise constant or linear tempo changes (interpolated over beat, over second, or in seconds-per-beat).
- **Audio offset & sample rate**: Optional chart sync offset and exact sample-frame anchors (`sampleFrame` at a declared sample rate).
- **Timeline events**:
  - `pauses` (`delayNs` / `stopNs`): Freezes musical beat progression for a real-time nanosecond duration while audio continues advancing.
  - `warps` (`from` → `to`): Advances musical beat instantaneously across a zero-duration audio interval while preserving internal tempo transitions.

## Time References (`TimeSpec`)

Timestamps on notes, events, and effect intervals can be expressed in musical beats (`{ "beat": [4, 1, 2] }`), integer audio nanoseconds (`{ "audioNs": 12500000000 }`), or exact audio sample frames (`{ "sampleFrame": 48000 }`). Exactly one coordinate domain must be specified per `TimeSpec`.
