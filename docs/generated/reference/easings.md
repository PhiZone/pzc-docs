---
title: Easing Curves
---

<!-- AUTO-GENERATED FROM PhiZone/playless via `cargo xtask gen-pzc-docs`. DO NOT EDIT. -->

# Easing Curves Reference

Continuous keyframes (`number`, `vec2`, `color`, `ratio`) accept any named preset below or a cubic Bezier tuple `[x1, y1, x2, y2]` with `x1, x2 ∈ [0, 1]`.

## Named Presets

| Index | Name | Category |
| ---: | :--- | :--- |
| 0 | `step` | Discrete |
| 1 | `linear` | Linear |
| 2 | `easeInSine` | easings.net Standard |
| 3 | `easeOutSine` | easings.net Standard |
| 4 | `easeInOutSine` | easings.net Standard |
| 5 | `easeInQuad` | easings.net Standard |
| 6 | `easeOutQuad` | easings.net Standard |
| 7 | `easeInOutQuad` | easings.net Standard |
| 8 | `easeInCubic` | easings.net Standard |
| 9 | `easeOutCubic` | easings.net Standard |
| 10 | `easeInOutCubic` | easings.net Standard |
| 11 | `easeInQuart` | easings.net Standard |
| 12 | `easeOutQuart` | easings.net Standard |
| 13 | `easeInOutQuart` | easings.net Standard |
| 14 | `easeInQuint` | easings.net Standard |
| 15 | `easeOutQuint` | easings.net Standard |
| 16 | `easeInOutQuint` | easings.net Standard |
| 17 | `easeInExpo` | easings.net Standard |
| 18 | `easeOutExpo` | easings.net Standard |
| 19 | `easeInOutExpo` | easings.net Standard |
| 20 | `easeInCirc` | easings.net Standard |
| 21 | `easeOutCirc` | easings.net Standard |
| 22 | `easeInOutCirc` | easings.net Standard |
| 23 | `easeInBack` | easings.net Standard |
| 24 | `easeOutBack` | easings.net Standard |
| 25 | `easeInOutBack` | easings.net Standard |
| 26 | `easeInElastic` | easings.net Standard |
| 27 | `easeOutElastic` | easings.net Standard |
| 28 | `easeInOutElastic` | easings.net Standard |
| 29 | `easeInBounce` | easings.net Standard |
| 30 | `easeOutBounce` | easings.net Standard |
| 31 | `easeInOutBounce` | easings.net Standard |

## Sub-Range Clipping (`easeRange`)

Any non-step easing may specify `easeRange: [l, r]` with `0 <= l < r <= 1`. The clipped value is evaluated as:

```text
E_clip(u) = (E(l + (r - l) * u) - E(l)) / (E(r) - E(l))
```

Segments where `E(r) - E(l) == 0` are rejected at compile time.
