---
title: Versioning & Compatibility
---

# Versioning & Compatibility

To support multiple rhythm game modes coexisting under PZC without coupling chart compatibility to library releases, the specification separates versioning into **three orthogonal chart fields** plus an external replay revision.

```json
{
  "format": "pzc/1",
  "mode": "phigros/1",
  "requires": ["phigros.customHitRegion"]
}
```

## Orthogonal Version Axes

| Axis                             | Location                    | Syntax                | Semantics                                                                                                                          |
| :------------------------------- | :-------------------------- | :-------------------- | :--------------------------------------------------------------------------------------------------------------------------------- |
| **Core format version**          | `.pzc.json` root `format`   | `"pzc/<major>"`       | Major revision of the shared PZC base specification. Updating a single game mode never changes `format`.                           |
| **Mode schema version**          | `.pzc.json` root `mode`     | `"<mode_id>/<major>"` | Major revision of the target game mode's chart schema (for example `phigros/1`). Independent of Rust crate SemVer and other modes. |
| **Opt-in capabilities**          | `.pzc.json` root `requires` | `string[]`            | Backwards-compatible feature identifiers required by this chart within the active mode major version.                              |
| **Rule implementation revision** | `.pzr` replay metadata      | `ruleRevision`        | Runtime-recorded identifier of the judgement implementation used during play; never authored in `.pzc.json`.                       |

## Compatibility Contract

- **No future version ranges in charts**: A chart declares only the specification it conforms to (`format`, `mode`, `requires`). Players and validators declare the set of `(format, mode, capability)` tuples they support.
- **Fail-fast capability gating**: When a mode introduces a backwards-compatible feature inside `<mode_id>/1`, charts that use the feature declare its capability ID in `requires`. Older runtimes that do not recognize that capability fail cleanly before playback with a clear diagnostic, while charts that do not use it remain universally playable.
- **Mode configuration extension**: Modes may accept an optional root `modeConfig` object validated exclusively by the active `PzcModeSchema`.
