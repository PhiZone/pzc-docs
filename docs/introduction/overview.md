---
title: Format Overview
---

# Format Overview

**PhiZone Chart (PZC)** is a declarative chart specification designed for multi-mode rhythm gameplay, rich visual choreography, deterministic replay verification, and strict static validation.

## Artifact Roles

The PhiZone ecosystem separates chart representation, distribution packaging, and replay verification into three well-defined artifacts:

| Format                   | Extension   | Responsibility                                                                                                                                                                                  |
| :----------------------- | :---------- | :---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Chart Document**       | `.pzc.json` | Canonical declarative JSON AST compiled by `playless-pzc`. Defines timing, assets, scene graph, property channels, animators, events, and rules.                                                |
| **Distribution Package** | `.pzp`      | Single-file ZIP64 container (`playless-package`) bundling `manifest.json` (stored uncompressed as entry #0), one or more `.pzc.json` charts, media/shader assets, and BLAKE3 integrity digests. |
| **Replay Record**        | `.pzr`      | Deterministic input and telemetry log (`playless-gameplay`) cryptographically bound to a chart content hash and runtime rule revision.                                                          |

## Design Principles

1. **Deterministic by construction**: Every timeline evaluation, property channel, expression, and rule hook executes deterministically without host I/O, randomness, or mutable global side effects.
2. **Strict static validation**: Duplicate JSON keys, invalid identifiers, non-finite numbers, cycle dependencies, and unsafe WGSL shaders are rejected at compile time with structured JSON-pointer diagnostics.
3. **Separation of gameplay and presentation**: Visual-only signals (`signal.*`) and read-only visual mode variables cannot influence the deterministic judgement or rule state closure.
4. **Mode-agnostic foundation**: The PZC core defines universal primitives while individual game modes register their own note types, HUD slots, hit actions, judgement grades, and optional mode configurations.
