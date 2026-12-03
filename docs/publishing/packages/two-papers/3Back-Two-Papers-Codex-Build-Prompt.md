# 3Back Two Papers: Codex Build Prompt

**Package:** `docs/publishing/packages/two-papers/3Back-Two-Papers-Codex-Build-Package-v1.md`  
**Routes:** `/ideas`, `/papers/be-brief-be-bright-begone`, `/papers/the-new-new-product-bottleneck-is-control`  
**Builder:** Codex  
**Target:** Local Astro review only. No commit, push, or deployment.

---

Act as Codex Builder for `cookiemonster2026/3Back-Publisher-Pipeline`. Read `docs/publishing/packages/two-papers/3Back-Two-Papers-Codex-Build-Package-v1.md` and the governing repository files identified in section 9 before changing anything. Inspect the current checkout, actual repository controls, Ideas page, existing paper pages, shared layout, and SEO registry. Use the permanent task and suite IDs in the package.

Implement only the approved package scope: add the two linked titles to the existing Ideas Papers list; create the two first-party paper pages with their exact visible copy, approved illustrations, and immediate ungated PDF downloads; register approved Article SEO/social metadata and indexing; initialize only the new task's acceptance suite and lifecycle. Use the supplied assets verbatim and validate all four SHA-256 hashes. The package assets are relative to its named folder. If any source is missing or inconsistent, stop and report; do not create replacement assets or PDFs.

Run `pnpm check`, `pnpm build`, `pnpm validate:seo`, `pnpm build:test`, and `pnpm validate:seo:test` in the appropriate build order, along with all global and affected checklist conditions. Leave the Astro local review server running (`astro dev --background`, per `AGENTS.md`). Report the exact verification block required by `AGENTS.md`, files changed, direct local URLs, the five-item look-at list, PDF checks and remaining human/live verification. Never treat local evidence as a live verdict. Stop and report conflicts with governing instructions or required scope changes.

Do not commit, push, deploy, change the Site Intent Map or standing checklist, mark acceptance, or alter unrelated content. Return Ready for local review only if the current repository's verification rules permit it; otherwise report Not ready with specific blockers.
