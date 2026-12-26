---
title: Minimal Valid Chart
---

# Minimal Valid Chart

This guide walks through the smallest valid PZC chart targeting Phigros, package directory rules, and CLI verification commands.

## Minimal `.pzc.json`

```json
{
  "format": "pzc/1",
  "mode": "phigros/1",
  "music": "song",
  "meta": {
    "title": "Example Track",
    "artist": "Composer",
    "authors": ["Charter"],
    "level": "IN Lv.12"
  },
  "assets": {
    "song": { "kind": "audio", "path": "audio/song.ogg" }
  },
  "timing": {
    "tempo": 120
  },
  "nodes": [
    {
      "id": "line_0",
      "kind": "group",
      "transform": { "position": [0, -200] }
    },
    {
      "id": "note_0",
      "kind": "note",
      "parent": "line_0",
      "type": "tap",
      "at": { "beat": 4 },
      "transform": { "position": [0, 0] }
    }
  ]
}
```

## Identifier & Asset Path Rules

- **Identifiers** (`id`, asset keys, variable names, state names): Must match `^[A-Za-z_][A-Za-z0-9_]*$`. Node IDs cannot use reserved roots (`self`, `stage`, `hit`).
- **Asset paths**: Must be package-root-relative POSIX paths using `/` separators, without leading/trailing slashes, empty segments, `..`, `.`, `\`, `:`, or control characters.
- **Strict JSON**: Duplicate object keys are rejected; integer fields reject floating-point numbers and out-of-range values outside `[-2^53 + 1, 2^53 - 1]`.

## Validation & Packaging with `playless-cli`

```bash
# Validate syntax, schema, expressions, and referenced asset files
playless-cli check-chart chart.pzc.json --require-assets

# Pack into a self-contained .pzp distribution archive
playless-cli pack --chart chart.pzc.json --out chart.pzp

# Inspect manifest budgets and verify BLAKE3 integrity
playless-cli inspect-package chart.pzp
playless-cli verify-package chart.pzp

# Migrate an existing RPE archive (.pez/.zip) to PZC (.pzp)
playless-cli migrate-rpe --chart legacy.pez --pzp migrated.pzp
```

## JSON Schemas (Draft 2020-12)

The full, source-generated Draft 2020-12 JSON Schemas are published alongside this site:

- Base chart schema (`pzc/1`): [`/schema/pzc-v1.schema.json`](/schema/pzc-v1.schema.json)
- Phigros mode schema (`phigros/1`): [`/schema/modes/phigros-v1.schema.json`](/schema/modes/phigros-v1.schema.json)
- Package manifest schema (`pzp/1`): [`/schema/pzp-manifest-v1.schema.json`](/schema/pzp-manifest-v1.schema.json)
- Package integrity schema (`blake3`): [`/schema/pzp-integrity-v1.schema.json`](/schema/pzp-integrity-v1.schema.json)
