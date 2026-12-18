---
"workkit": patch
---

fix(cli): `workkit init` scaffolds `wrangler` 4 and `@cloudflare/workers-types` 5

New projects were pinned to `wrangler ^3.0.0` and `@cloudflare/workers-types
^4.20250310.0`. Neither line receives releases any more: wrangler 4 has been
current since 2025 and the `workers-types` 4.x line ended with
`4.20260702.1`. Generated `package.json` files now pin `wrangler ^4.176.0` and
`@cloudflare/workers-types ^5.20261216.1`, matching what the monorepo itself
builds and tests against. Existing projects are not touched.
