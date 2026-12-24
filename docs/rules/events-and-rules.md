---
title: Animators, Events & Rules
---

# Animators, Events & Rules

## Group Animators (`animators`)

Animators apply parametric transformations across collections of target nodes (for example all notes attached to a judge line or a tagged cluster) using target-bound variables (`deltaBeat`, `distance`, `index`, `progress`, `base.<prop>`, `value`). This expresses dense wave, fan, and scroll-curve choreography declaratively without duplicating keyframes per note.

## Static Events & Visual Signals (`events`)

Root `events` fire at fixed `TimeSpec` timestamps to emit named **visual signals** (`signal.<name>`). Visual properties and post-processing shaders can query:

- `signal.<name>.seen`: Whether the signal has been emitted by the current evaluation time.
- `signal.<name>.age`: Elapsed real-time seconds since the most recent emission.
- `signal.<name>.count`: Total emissions up to the current time.

## Deterministic Rules Engine (`rules`)

Charts may extend mode scoring and input handling through three structured rule primitives:

1. **Rule State (`rules.state`)**: Typed state variables (`int`, `number`, `bool`) mutated exclusively by rule hooks.
2. **Input Gates (`rules.gates`)**: Conditional regions and action masks (`deny: [...]`, validated against `PzcModeSchema::hit_actions()`) that suppress specific pointer actions while active, with configurable release semantics.
3. **Judgement Hooks (`rules.hooks`)**: Triggered on note judgement (`on: "judged"`) with optional `once` deduplication, `when` predicate (able to inspect `event.grade`), and deterministic commands (`set`, `add`, `emit`).
4. **Custom Chart Score (`rules.score`)**: Optional expression deriving `chartScore` from `baseScore` and `state.*`.

Because rule evaluation never reads visual-only signals, offline replay verification (`playless-gameplay`) reproduces identical scores and state snapshots regardless of display refresh rate or rendering backend.
