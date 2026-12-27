# AGENTS.md

Documentation engineering rules and verification gates for `PhiZone/pzc-docs` (VitePress, pnpm, Node 24, MPL-2.0).

## 1. Single Source of Truth & Generated Boundaries

- Never manually edit files under `docs/generated/**` or `docs/public/schema/**`.
- `docs/generated/` is produced exclusively from `PhiZone/playless` via `cargo xtask gen-pzc-docs` and synchronized by automated pull requests.
- `scripts/sync-schema-public.mjs` recursively mirrors `docs/generated/schema/` into `docs/public/schema/` before dev and build so relative `$ref` links resolve cleanly on the deployed site.

## 2. Bilingual Parity & Site Structure

- Maintain strict parity between English root pages (`docs/<section>/*.md`) and Simplified Chinese pages (`docs/zh-CN/<section>/*.md`), keeping sidebars and routes in `docs/.vitepress/config.ts` aligned.
- Generated reference pages live once under `docs/generated/reference/` and are mirrored under `/zh-CN/generated/reference/` via `docs/zh-CN/generated/reference/[slug].paths.ts`.
- Keep navigation version labels human-readable (e.g. `v1`) in a single navbar location; reserve wire identifiers (`pzc/1`, `phigros/1`, `pzp/1`) for specification prose and JSON examples.

## 3. Specification Accuracy & Technical Prose

- Every JSON example, field name, enum value, and type rule in handwritten pages must match the authoritative `playless-pzc` parser and Draft 2020-12 JSON Schemas in `docs/generated/schema/`.
- Write concise, formal specification prose describing format semantics directly—avoid speculative caller workflows, internal milestone labels, retired tags, or colloquial phrasing.

## 4. Tooling, Dependencies & Git Discipline

- Use `pnpm` (`packageManager` pinned in `package.json`), Node 24+, and `oxfmt` (`pnpm fmt` / `pnpm fmt:check`). Preserve LF line endings (`.gitattributes`).
- Always query live registries (`npm`, GitHub Releases, and `action.yml` runtimes) before adding or upgrading packages or GitHub Actions; never rely on memorized versions, and prefer `node24` or `composite` actions.
- Format commit messages with **Conventional Commits**: `<type>[optional (<scope>)]: <concise imperative summary>` (omit `(<scope>)` when a commit spans multiple areas or a scope adds no meaningful signal).
- Never run `git commit` or `git push` without explicit user confirmation.

## 5. Verification Gates (Run from Repository Root)

```bash
# Format check (oxfmt)
pnpm fmt:check

# Sync schemas to public, build VitePress site, and verify links
pnpm build
```
