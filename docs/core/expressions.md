---
title: Expression Language
---

# Expression Language

PZC expressions provide pure, deterministic computation inside properties, animators, hook conditions, and custom scoring formulas without requiring an embedded scripting VM.

## Language Properties

- **Pure and terminating**: No loops, no recursion, no mutable state, and no host I/O.
- **Statically checked**: Variable references, node properties, mode variables, judgement grades, function arities, and dependency cycles are validated at compile time.
- **Visual-only isolation**: Expressions inside the deterministic rule closure (`rules.hooks`, `rules.gates`, `rules.score`) are statically forbidden from reading visual-only signals (`signal.*`) or visual-only `mode.*` variables.

## Operators & Literals

- **Literals**: Integers (exact within safe 53-bit range), finite floating-point numbers, UTF-8 strings, booleans (`true`, `false`), and mode judgement grade identifiers (uppercase identifiers validated against `PzcModeSchema::judge_grades()`).
- **Arithmetic**: `+`, `-`, `*`, `/` (supports scalar, `vec2`, and linear `color` operations with finite-result enforcement).
- **Comparison & Logic**: `==`, `!=`, `<`, `<=`, `>`, `>=`, `!`, `&&`, `||` (short-circuiting; chained comparisons such as `a < b < c` are rejected).
- **Swizzling**: `.x` and `.y` component access on `vec2` expressions and vector node properties.

## Complete Symbol & Function Reference

For the authoritative, code-generated list of all value types, namespaces, addressable node properties, and built-in functions, consult the [Expression Symbols Reference](/generated/reference/expressions).
