# chris-granger-lo — repo-level Claude instructions

## Product maps: keep them current (Chris 2026-12-03)
This site (chrisgrangermortgage.com) is described feature by feature in the internal map in `../loan-pipeline` (`feature-maps/chris-granger-site/`; admins read it on the Product Map tab in Ops). It is not on the public map.

When a change here adds, removes, renames or visibly changes a user-facing feature, do this as part of the same work:

1. **Internal map** (in the `loan-pipeline` repo, whichever repo the feature was built in): add or update `feature-maps/<product>/<feature>.md` (one paragraph, then `Sub-features`, `How to get to it (user POV)`, `Driving it`, `Gotchas`), its line in that product's `README.md` index, and for a new feature its entry in a group in `feature-maps/map.meta.json`. Then run `node scripts/build-product-map.mjs` and commit `feature-maps/map.json` with it (a test fails when it is stale). Touch `PRODUCT-MAP.md` when a product, surface, integration or data flow changes. A removed feature gets its file and entries removed.
2. **Public map** (`realstack-web/src/featureMap.js`, the "What's inside" section on realstack.app): add the feature only when it is live for every customer and worth telling a visitor. One short name and one plain sentence about what the person gets. Never internal names, admin-only or beta features, anything limited to one book, or how it works underneath. A push to `main` there goes live, so ask Chris before pushing it.
3. **Say so.** The final message names which maps were updated, or says why a map needed no change.

Work that no user would notice (refactors, fixes that restore the described behavior, infra) needs no map change.
