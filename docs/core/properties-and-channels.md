---
title: Properties & Channels
---

# Properties & Channels

Nearly every visual and spatial attribute in PZC uses a unified polymorphic property model `P<T>`. A property can be authored as a static constant, an expression, a keyframe track, a split-axis vector, or a multi-layer stack.

## Property Forms

1. **Constant**: A direct literal matching type `T` (for example `0.5`, `[120, -40]`, `"#38BDF8FF"`).
2. **Expression**: `{ "expr": "clamp(1 - 4 * signal.flash.age, 0, 1)" }`.
3. **Keyframe Track**: `{ "over": "beat", "keys": [ ... ] }` sampled over `beat`, `second`, `deltaBeat`, `distance`, `index`, or `progress`.
4. **Split-Axis (`vec2`)**: Separate `x` and `y` tracks when horizontal and vertical motion use independent keyframes or easing curves.
5. **Layered Property**: `{ "base": ..., "layers": [ { "id": "...", "op": "add", "value": ... } ] }` enabling non-destructive motion composition (such as camera shake, beat bounce, or parent-relative offsets).

## Keyframes, Discontinuities & Easing

Each keyframe specifies:

- `at`: Sample coordinate (exact rational beat when `over` is `"beat"` or `"deltaBeat"`, finite number otherwise).
- `value`: Outgoing value at `at`.
- `incoming` _(optional)_: Value immediately approaching `at` from the left, enabling exact instantaneous jumps without zero-length keyframe hacks.
- `ease` _(optional)_: Any named preset or a cubic Bezier tuple `[x1, y1, x2, y2]` with `x1, x2 ∈ [0, 1]`.
- `easeRange` _(optional)_: Sub-range `[l, r]` with `0 <= l < r <= 1` that normalizes a slice of the curve to `[0, 1]`.

See the auto-generated [Easing Curves Reference](/generated/reference/easings) for the complete list of named presets.

## Scroll Channels (`scrolls`)

Root `scrolls` declare named integral scroll-speed tracks (in design units per second or per beat). Playable notes and target-bound animators can query remaining scroll distance deterministically, including negative or zero speed segments.
