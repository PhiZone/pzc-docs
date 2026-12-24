---
title: WGSL Post-FX Interface
---

<!-- AUTO-GENERATED FROM PhiZone/playless via `cargo xtask gen-pzc-docs`. DO NOT EDIT. -->

# WGSL Post-FX Interface

All post-processing effects are provided as package-bundled `.wgsl` fragment modules. No implementation-defined built-in filters exist in PZC.

## Resource Bindings

| Group | Binding | Declaration | Layout |
| ---: | ---: | :--- | :--- |
| 0 | 0 | `var<uniform> globals: Globals` | 16 bytes: `resolution: vec2<f32>` (0), `music_time_secs: f32` (8), `beat: f32` (12) |
| 1 | 0 | `src_tex: texture_2d<f32>` | Previous stage linear premultiplied RGBA texture |
| 1 | 1 | `src_sampler: sampler` | Linear filter, `ClampToEdge`, LOD 0 |
| 2 | 0 | `var<uniform> fx: EffectParams` | 256 bytes: `params: array<vec4<f32>, 16>` (64 `f32` scalars) |

## Uniform Parameter Scalar Packing

| Type | Scalar Width | Packing Convention |
| :--- | ---: | :--- |
| `number` | 1 | Finite `f32` |
| `vec2` | 2 | `[x, y]` |
| `vec3` | 3 | `[x, y, z]` |
| `vec4` | 4 | `[x, y, z, w]` (no sRGB conversion) |
| `color` | 4 | Unpremultiplied linear `[r, g, b, a]` decoded from sRGB `#RRGGBBAA` |
| `int` | 1 | Safe exact integer `[-16777216, 16777216]` converted to `f32` |
| `bool` | 1 | `0.0` (false) or `1.0` (true) |

## Default Static Validation Budgets

| Limit | Default Value |
| :--- | ---: |
| Max WGSL source size | 262144 bytes |
| Max static expression cost | 24576 |
| Max texture samples | 300 |
| Max helper call depth | 16 |
| Max bounded loop iterations | 256 |
