---
title: Expression Language
---

<!-- AUTO-GENERATED FROM PhiZone/playless via `cargo xtask gen-pzc-docs`. DO NOT EDIT. -->

# Expression Language Reference

PZC expressions are pure, statically typed, cycle-checked, loop-free expressions with no host I/O or mutation.

## Value Types

`number` · `vec2` · `vec3` *(shader only)* · `vec4` *(shader only)* · `color` · `int` · `bool` · `text` · `asset` · `region` · `ratio` · `ratios` · `grade` *(mode judgement enum)*

## Built-in Namespaces

| Path | Scope | Description |
| :--- | :--- | :--- |
| `beat`, `second` | Global | Current musical beat (float view) and song time in seconds |
| `deltaBeat`, `distance`, `index`, `progress` | Target / Animator | Target-bound note or cluster sampling variables |
| `vars.<id>` | Global | Named reusable typed variable declared in root `vars` |
| `asset.<id>` | Global | Declared package asset handle |
| `shapes.<id>` | Global | Declared local-space shape definition |
| `node.<id>.<prop>` | Global | Public or derived transform/channel property of another node |
| `self.<prop>`, `parent.<prop>` | Node | Current node and direct parent coordinate space |
| `base.<prop>`, `value` | Animator | Pre-animator member snapshot and pre-op channel value |
| `prev`, `layer.<id>.result` | Property Layer | Value entering current layer and result of an earlier layer |
| `stage.width`, `stage.height` | Post-Stage | Resolved logical stage dimensions in design units (`du`) |
| `viewport.aspect` | Global | Frozen physical output aspect ratio (`Wo / Ho`) |
| `state.<id>`, `baseScore`, `chartScore` | Rules / Visual | Rule state snapshot and scoring metrics |
| `event.grade` | Hook (`judged`) | Final judgement grade enum of the triggering note |
| `signal.<name>.seen / age / count` | Visual Only | Read-only visual signal snapshot (forbidden in rule closure) |
| `mode.<var>` | Mode-Defined | Read-only variables registered by the active `PzcModeSchema` |
| `autoProgress` | Media Playback | Pre-integrated normalized playback progress in `[0, 1]` |

## Addressable Node Properties

| Property Path | `.x` / `.y` Swizzle |
| :--- | :---: |
| `world` | No |
| `worldPivot` | Yes |
| `worldRotation` | No |
| `zIndex` | No |
| `visible` | No |
| `opacity` | No |
| `tint` | No |
| `transform.position` | Yes |
| `transform.rotation` | No |
| `transform.scale` | Yes |
| `transform.anchor` | Yes |
| `transform.skewX` | No |
| `look.offset` | Yes |
| `look.rotation` | No |
| `look.scale` | Yes |

## Built-in Functions

| Function | Arity | Signature | Notes |
| :--- | :---: | :--- | :--- |
| `if` | 3 | `if(cond: bool, a: T, b: T) -> T` | Short-circuiting conditional; both branches type- and dependency-checked |
| `vec2` | 2 | `vec2(x: number, y: number) -> vec2` | Constructs a 2D vector |
| `ratio` | 2 | `ratio(w: number, h: number) -> ratio` | Constructs a positive aspect ratio `w / h` |
| `ratios` | 0..=64 | `ratios(r1, r2, ...) -> ratios` | Constructs a discrete strict aspect list (up to 64 entries) |
| `abs` | 1 | `abs(x: number \| int) -> number \| int` | Absolute value |
| `min` | 2 | `min(a, b) -> number \| int` | Minimum of two numeric values |
| `max` | 2 | `max(a, b) -> number \| int` | Maximum of two numeric values |
| `clamp` | 3 | `clamp(x: number, lo: number, hi: number) -> number` | Requires `lo <= hi` |
| `lerp` | 3 | `lerp(a: T, b: T, u: number) -> T` | Linear interpolation (extrapolation permitted) |
| `smoothstep` | 3 | `smoothstep(lo: number, hi: number, x: number) -> number` | Requires `lo < hi`; Hermite `u^2(3 - 2u)` |
| `sinTurns` | 1 | `sinTurns(turns: number) -> number` | Sine in full turns (`1.0 = 360 deg`) |
| `cosTurns` | 1 | `cosTurns(turns: number) -> number` | Cosine in full turns (`1.0 = 360 deg`) |
| `tanTurns` | 1 | `tanTurns(turns: number) -> number` | Tangent in full turns (`1.0 = 360 deg`; rejects odd quarter-turns) |
| `formatInt` | 1 | `formatInt(n: int) -> text` | Decimal integer string without grouping separators |
| `formatFixed` | 2 | `formatFixed(x: number, digits: int) -> text` | Fixed-precision decimal formatting (`digits` in `[0, 6]`) |
| `sliceChars` | 3 | `sliceChars(s: text, start: int, end: int) -> text` | Unicode scalar slice |
| `place` | 2 | `place(shape, mat2d) -> region` | Places a local shape into stage space |
| `contains` | 2 | `contains(region, pt: vec2) -> bool` | Point-in-region query |
| `union` | 2 | `union(a: region, b: region) -> region` | Boolean union of two stage-space regions |
| `intersect` | 2 | `intersect(a: region, b: region) -> region` | Boolean intersection of two stage-space regions |
| `subtract` | 2 | `subtract(a: region, b: region) -> region` | Boolean difference `a \ b` of two stage-space regions |
| `xor` | 2 | `xor(a: region, b: region) -> region` | Boolean symmetric difference of two stage-space regions |
| `pointAt` | 2 | `pointAt(path, u: number) -> vec2` | Parametric point query on `shapes.<id>` path |
| `pointAtLength` | 2 | `pointAtLength(path, s: number) -> vec2` | Arc-length point query on `shapes.<id>` path |
| `tangentAtLength` | 2 | `tangentAtLength(path, s: number) -> vec2` | Arc-length unit tangent query on `shapes.<id>` path |
| `length` | 1 | `length(path) -> number` | Total arc length of `shapes.<id>` path |
