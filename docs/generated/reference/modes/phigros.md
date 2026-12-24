---
title: Mode `phigros`
---

<!-- AUTO-GENERATED FROM PhiZone/playless via `cargo xtask gen-pzc-docs`. DO NOT EDIT. -->

# Mode Specification: `phigros`

- **Supported `mode` specifiers**: `phigros/1`
- **Base `format`**: `pzc/1`

## Opt-In Capabilities (`requires`)

| Capability ID | Description |
| :--- | :--- |
| `phigros.customHitRegion` | Custom geometric hit regions or per-phase hit overrides on playable notes. |
| `phigros.dynamicAspect` | Animated or expression-driven stage aspect ratio policies. |
| `phigros.rulesHooks` | Custom rule state, input gates, hooks, or custom score formulas. |
| `phigros.customShader` | Package-bundled WGSL post-processing shaders. |

## Note Types

| Type | Requires `until` | Description |
| :--- | :---: | :--- |
| `tap` | No | Single press note judged against Tap timing windows. |
| `hold` | Yes | Sustained note with required `until` tail time and 50 ms lift grace. |
| `drag` | No | Continuous-sweep contact note judged across the ±100 ms Drag window. |
| `flick` | No | Directional velocity gesture note judged on valid flick endpoints. |

## HUD Slots (`kind: "hud"`)

`pause` · `combo` · `comboNumber` · `score` · `accuracy` · `bar` · `name` · `level`

## Hit Actions (`rules.gates[].deny`, `hit.phases`)

`press` · `flick` · `drag` · `sustain` · `release`

## Judgement Grades (`event.grade`)

`Perfect` · `Good` · `Bad` · `Miss`

## Read-Only Mode Variables (`mode.*`)

| Variable | Type | Visual Only | Description |
| :--- | :--- | :---: | :--- |
| `mode.comboTint` | `color` | Yes | Current FC/AP indicator tint color exposed to visual expressions. |
