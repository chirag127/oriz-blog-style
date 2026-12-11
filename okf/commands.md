---
type: Reference
description: Everyday commands for developing, checking, building and deploying oriz-blog-style.
tags: [commands, ci, deploy, budget]
generated:
  by: claude
  at: 2026-12-11
---

# Commands

Run these from the repo root (`hubs/oriz-blog-style/` inside the `chirag127/oriz-guides` umbrella).

| Job | Command | Notes |
| --- | --- | --- |
| Install | `pnpm install` | Uses vendored kit tarballs in `vendor/` |
| Dev server | `pnpm dev` | `http://localhost:3000/blog/style/` |
| Type-check | `pnpm typecheck` | `tsc --noEmit` |
| Lint and format check | `pnpm lint` | `biome check .` |
| Format in place | `pnpm format` | `biome check --write .` |
| Unit tests | `pnpm test` | Validates every post, link, chart, FAQ and MDX compile |
| Static build | `pnpm build` | `next build --webpack && node scripts/postbuild.ts` |
| JS budget check | `pnpm check:budget` | Fails if any page exceeds 300 KB gzip first-load JS |
| File count check | `pnpm check:files` | Fails if `out/` has more than 19,000 files |
| Local preview | `pnpm preview` | Serves `out/` at `http://127.0.0.1:4323/blog/style/` |
| Deploy preview | `pnpm deploy:preview` | `wrangler deploy` to `workers.dev` (CI runs it on push to main) |

## Updating vendored kit packages

Pack the changed package in `chirag127/oriz-kit` (the `kit/` submodule of `chirag127/oriz-root`), copy the tarball into `vendor/`, update the `file:./vendor/...` version in `package.json`, then run `pnpm install`.

## Publishing a change

Commit and push in this repo first. Then bump the `hubs/oriz-blog-style` submodule pointer in `chirag127/oriz-guides` and push that.
