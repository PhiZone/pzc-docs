---
layout: home

hero:
  name: PZC Specification
  text: PhiZone Chart Format
  tagline: A mode-extensible, declarative chart specification designed for deterministic rhythm gameplay, procedural animation, and live editor tooling.
  actions:
    - theme: brand
      text: Read the Specification
      link: /introduction/overview
    - theme: alt
      text: Quick Start
      link: /quick-start/minimal-chart
    - theme: alt
      text: Generated Reference
      link: /generated/reference/expressions

features:
  - title: Mode-Extensible Architecture
    details: Shared core semantics separated cleanly from mode-specific schemas with opt-in capability gates.
  - title: Deterministic Timing & Rules
    details: Exact rational beats, non-monotonic stops and warps, pure statically typed expressions, and replay-verifiable rule state transitions.
  - title: Sandboxed Visual Pipeline
    details: Layered property channels, 2D boolean geometry, arc-length path placement, and statically validated WebGPU-portable WGSL post-processing shaders.
  - title: Source-Synchronized Reference
    details: Easing curves, expression symbols, WGSL shader ABI, mode registries, and JSON Schema are generated directly from PhiZone/playless.
---
