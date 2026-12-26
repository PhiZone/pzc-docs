---
title: Nodes, Geometry & Paths
---

# Nodes, Geometry & Paths

Charts in PZC are structured as a hierarchical scene graph rooted in logical **design units (`du`)**, decoupled from physical display resolution.

## Stage & Aspect Policy (`stage`)

The logical stage defines design dimensions and an aspect ratio policy:

- **Default range**: Clamps the active stage within `[1:1, 16:9]` while allowing background layers to fill outer margins.
- **Continuous range**: Custom `minAspect` and `maxAspect` expressions or ratios.
- **Discrete ratios**: Strict set of permitted aspect ratios via `aspects`.

Expressions can read `viewport.aspect` globally and `stage.width` / `stage.height` in post-stage evaluations.

## Scene Graph Nodes (`nodes`)

Every node has a unique `id`, an optional `parent`, affine `transform` (`position`, `rotation`, `scale`, `anchor`, `skewX`), `zIndex`, `visible`, `opacity`, and `tint`:

| Node `kind`  | Role                                                                                           |
| :----------- | :--------------------------------------------------------------------------------------------- |
| `group`      | Spatial container and transform anchor (for example a judge line or camera rig)                |
| `note`       | Mode-defined playable or decorative note with `type`, `at`, optional `until`, and mode payload |
| `shape`      | Vector geometry node referencing a declared `shapes.<id>` with fill/stroke styling             |
| `image`      | Static or animated (`gif`/`apng`) image quad with `source`, `size`, and `fit`                  |
| `sprite`     | Frame-indexed sprite-sheet quad (`sheet.frames`) with `playback` control                       |
| `video`      | Synchronized video playback node with `playback.progress` (`autoProgress` or custom curve)     |
| `text`       | Rich typography node with font selection, alignment, runs, and optional path layout            |
| `hud`        | Mode-defined HUD slot (`slot` validated by `PzcModeSchema::hud_slots()`)                       |
| `adjustment` | Depth-ranged (`range: [minZ, maxZ]`) post-processing effect container                          |

## Shapes, Boolean Regions & Paths (`shapes`)

Reusable local-space primitives (`empty`, `plane`, `strip`, `halfPlane`, `rect`, `circle`, `polygon`, `path`, `strokePath`, `use`) and boolean combinators (`union`, `intersect`, `subtract`, `xor`) declared under root `shapes` serve three roles:

1. **Rendering**: Drawn directly by `shape` nodes or used as vector masks.
2. **2D Boolean Hit Regions**: Placed into stage space with `place(shape, node.<id>.world)` and combined via `union`, `intersect`, `subtract`, and `xor` for exact geometric hit testing (`contains(region, pt)`).
3. **Parametric & Arc-Length Paths**: Queried via `pointAt`, `pointAtLength`, `tangentAtLength`, and `length` for path-following motion and curved text layout.
