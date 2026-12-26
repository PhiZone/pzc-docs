---
title: Media, Masks & Post-FX
---

# Media, Masks & Post-FX

## Assets & Media Playback (`assets`)

All external files are declared under root `assets` with an explicit `kind` (`audio`, `image`, `video`, `font`, `shader`). Image headers are validated against file extensions during packaging, and animated `.gif`/`.apng` textures decode into deterministic frame atlases.

Video nodes expose `playback.progress`, defaulting to `autoProgress` (normalized time over the clip duration) and supporting arbitrary keyframed or expression-driven scrubbing.

## Clipping & Layer Masks

Nodes may attach `masks` entries (`clip`, `mask`, `alpha`, `luma`) referencing vector regions or source nodes to clip or modulate rendering without altering underlying gameplay judgement geometry.

## Sandboxed WGSL Post-Processing (`effects`)

PZC contains **no implementation-defined built-in filters**. Every post-processing pass is bundled explicitly in the package as a `.wgsl` fragment shader so playback looks identical across every conforming runtime and GPU backend.

Before compilation, every shader module is statically validated against the WGSL Post-FX ABI:

- Single `@fragment fn fs_main(@location(0) uv: vec2<f32>) -> @location(0) vec4<f32>` entry point.
- Exact 4 bindings across `@group(0)`–`@group(2)` (`globals`, `src_tex`, `src_sampler`, `fx`).
- No `discard`, no storage buffers, no push constants, no overrides, no unbounded loops, and bounded static expression/texture-sample budgets.
- Uniform inputs declared in `assets.<id>.inputs` pack deterministically into `fx.params: array<vec4<f32>, 16>` (64 `f32` scalars).

For the exact binding layout, scalar packing rules, and default validation budgets, see the auto-generated [WGSL Post-FX Interface Reference](/generated/reference/post-fx-abi).
