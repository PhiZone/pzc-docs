---
title: Phigros
---

# Phigros Mode Specification

The Phigros mode schema extends the PZC core with Phigros-style multi-line judgement, four standard note types, HUD slot bindings, and optional RPE migration compatibility.

## Mode Header

```json
{
  "format": "pzc/1",
  "mode": "phigros/1"
}
```

## Core Concepts

- **Judge Lines**: Modeled as standard `group` or `shape` nodes carrying child notes, optional custom textures, and scroll channels.
- **Note Types**: `tap`, `hold` (requires `until`), `drag` (continuous-sweep contact judgement), and `flick` (directional velocity gesture).
- **Custom Hit Regions**: Playable notes inherit standard judge-line hit geometry by default and may declare custom geometric hit regions or per-phase overrides (`hit.phases`) when opting into `phigros.customHitRegion`.
- **HUD Slots**: Standard Phigros HUD elements (`pause`, `combo`, `comboNumber`, `score`, `accuracy`, `bar`, `name`, `level`) can be transformed, faded, or parented to scene nodes using `kind: "hud"`.
- **Combo Indicator Tint**: Visual expressions can read `mode.comboTint` to synchronize custom line graphics with the live AP/FC status color.

## RPE Migration

Existing RPE `.pez` / `.zip` / `.json` charts (including `extra.json` built-in and custom GLSL shaders, videos, and multi-BPM tables) can be converted into canonical Phigros `.pzp` packages with `playless-cli migrate-rpe` and verified for timing and autoplay parity with `playless-cli diff-rpe`.

## Authoritative Mode Schema

For the complete, source-generated tables of supported capabilities, note types, HUD slots, hit actions, judgement grades, and `mode.*` variables, see [Mode Schema: `phigros`](/generated/reference/modes/phigros). The machine-verifiable Draft 2020-12 JSON Schema overlay is published at [`/schema/modes/phigros-v1.schema.json`](/schema/modes/phigros-v1.schema.json).
