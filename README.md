# PhiZone Chart (PZC) Documentation

Official documentation and specification site for the **PhiZone Chart (PZC)** format, powered by [VitePress](https://vitepress.dev/).

## Local Development

```bash
pnpm install
pnpm dev
```

## Build & Format

```bash
pnpm build
pnpm fmt
pnpm fmt:check
```

## Reference Synchronization

Files under `docs/generated/` are automatically generated from [`PhiZone/playless`](https://github.com/PhiZone/playless) via `cargo xtask gen-pzc-docs` and synchronized by GitHub Actions pull requests. Do not edit files in `docs/generated/` manually.

To refresh them locally alongside a sibling `playless` checkout:

```bash
cargo --manifest-path ../playless/Cargo.toml xtask gen-pzc-docs --out docs/generated
```

## License

Licensed under the [Mozilla Public License 2.0](https://www.mozilla.org/en-US/MPL/2.0/).
