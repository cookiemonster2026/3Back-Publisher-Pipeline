# 3Back Two Papers: Codex Build Package v1

**Stage 5 implementation package. Staff authorization to execute is the explicit local-build handoff; release remains separately authorized.** Prepared December 3, 2026. Builder: Codex. Permanent task ID: `f892e3c3-eb84-567d-b718-5b9a84757f84`. Suite ID: `2026-12-03-two-papers`. Repository snapshot inspected: `0ba7d15bc9936faf924e5468b85c366eff5d4edb` on `main`. Recheck the live checkout before implementation. This package does not authorize commit, push, release, or acceptance.

## 1. Purpose and outcome

Extend the established Ideas written-work hub with two papers. Readers, particularly executives and operational leaders accountable for product development and team execution, can follow a title to a first-party 3Back page and download the complete paper immediately. Build durable search discoverability on 3Back; use Substack and LinkedIn separately for distribution. No registration, lead capture, subscriptions, redirects to Substack, or additional calls to action inside the paper article.

## 2. Repository, routes, and environment

`github.com/cookiemonster2026/3Back-Publisher-Pipeline`. Astro static site; Cloudflare production from GitHub `origin/main`. Current Site Intent Map v1.13 identifies `/ideas` as the indexable written-work hub. New routes extend its existing Papers list, following `/papers/how-3back-approaches-learning` for direct PDF downloads and the existing shared paper layout conventions. Work locally; do not create or switch branches as a package requirement. Follow `AGENTS.md` and the current builder lifecycle; stop on a conflicting checkout or unexpected unrelated changes.

- `/ideas`: preserve its existing framing, ordering outside Papers, visual design, metadata, and indexability. Insert the following two titles at the top of the Papers list, in order, with ordinary crawlable anchor links.
- `/papers/be-brief-be-bright-begone`
- `/papers/the-new-new-product-bottleneck-is-control`

## 3. Approved visible content

### Be Brief. Be Bright. Begone.

- Eyebrow: Paper
- H1: Be Brief. Be Bright. Begone.
- Subtitle: Without Losing Operational Grip
- Byline: By Douglas Shimp
- Introduction: Engaging executives, sponsors, and senior stakeholders in decision-making within complex product development without losing Operational Grip.
- Primary action: Download paper (PDF). Direct link to `/downloads/be-brief-be-bright-begone-v0.11.pdf` (6 pages).
- Supporting image: approved historical-style reconstruction used in v0.11. Use the supplied image only. Retain the approved caption from the paper: An imagined reconstruction of the London guild entrance described by Roy Dickinson in 1942, depicted in the photographic style of the 1930s. AI-generated. Present as a small figure caption so it is not mistaken for documentary evidence.

### The New New Product Bottleneck Is Control

- Eyebrow: Paper
- H1: The New New Product Bottleneck Is Control
- Subtitle/description: How AI shifts the constraint in product development from generating solutions to making decisions about them.
- Byline: By Douglas Shimp
- Primary action: Download paper (PDF). Direct link to `/downloads/the-new-new-product-bottleneck-is-control-v0.18.pdf` (9 pages).
- Supporting image: user-selected sepia illustration of a person observing the behavior of interconnected transparent vessels. Use the supplied image unchanged in composition, without any text overlay. Do not invent historical attribution or technical claims.

The byline on the second PDF is Douglas E. Shimp, as in the source manuscript; the approved website byline is Douglas Shimp. No substantive copy changes to the manuscripts are authorized. The second PDF is a native Google Docs export, with the selected image after the opening thesis. All body text is identical to the v0.17 source after whitespace and page-header normalization. The first PDF is v0.11, with identical text, links and rendered page content; both distribution PDFs have title, author, subject and keywords in PDF Info and matching XMP metadata.

## 4. Visual and asset direction

Reuse `SiteLayout`, current design tokens, Source Sans 3, warm paper, charcoal, restrained amber and the existing reading-column/paper-download conventions. Simple editorial page: title, deck, byline, prominent direct PDF download, supporting illustration; retain comfortable reading width. Existing Ideas list is linked text, not image cards. Use responsive Astro `Image` or `Picture` for page-owned source assets in `src/assets/papers/`; reserve intrinsic dimensions, keep aspect ratio, optimize as supported by the current project. Keep images legible and proportional at mobile, tablet and desktop. No composite promotional artwork, title baked into an image, custom logo, new navigation, shared-style redesign, animation, FAQ or email request. Use the existing download control treatment, semantic anchor and `download` attribute; allow keyboard and pointer activation. No external link dependency.

The separate stable public social image files are intentionally the same approved visual assets, not new creative treatments. Copy the exact supplied WebP files to `public/social/` for stable crawler access; keep page-owned copies in `src/assets/papers/` for Astro processing. The approved direction is to use each paper's supporting image in its social metadata. No crop or new composite without explicit approval.

## 5. Search, social, and machine discovery

These SEO titles, descriptions, paths, indexability and Article classification were approved in Stage 4. The image selection is now resolved. The precise descriptive alt text below, PDF pagination and this package are submitted for approval through the staff handoff. Codex must retain the supplied image compositions and report the material PDF pagination change for explicit human review.

| Field | Be Brief | Bottleneck |
|---|---|---|
| Canonical | `https://3back.com/papers/be-brief-be-bright-begone` | `https://3back.com/papers/the-new-new-product-bottleneck-is-control` |
| Title | Be Brief. Be Bright. Begone. \| 3Back | The New New Product Bottleneck Is Control \| 3Back |
| Description | Engaging executives in decision-making within complex product development without losing Operational Grip. | How AI shifts the constraint in product development from generating solutions to making decisions about them. |
| Social title/description | Same as SEO title/description | Same as SEO title/description |
| Social type | article | article |
| Social image | `/social/be-brief-be-bright-begone.webp` (1600 x 1200, image/webp) | `/social/the-new-new-product-bottleneck-is-control.webp` (1536 x 1024, image/webp) |
| Alt text | Imagined London guild entrance with the words Be Brief, Be Bright, Begone carved above the doorway. | Person observing water moving through interconnected transparent vessels, with an open notebook on the workbench. |
| Structured data | Article | Article |

Register each route as `complete`, production `index, follow`, test and development `noindex, nofollow`. Include canonical page URLs in the production sitemap, excluded from test and raw/default Astro builds. Follow existing `SeoHead`, canonical helpers, registry type and validator conventions. Article JSON-LD: exact headline, description, canonical URL/mainEntityOfPage, author Person Douglas Shimp, publisher existing 3Back Organization ID, existing website ID, approved image URL. Do not add unapproved publication dates, FAQ, review, rating, breadcrumb, offers, invented entities or new schema architecture. Preserve `/ideas` approved SEO metadata. No Google Analytics, Tag Manager, domain or search-console changes.

## 6. Source and asset locations

Google Docs, for editorial provenance only (do not depend on these URLs at runtime):
- Be Brief v0.11: https://docs.google.com/document/d/1ryrq1fYcHZGCz8gXBlRAGJQpyy6v5D62Gbd82E0UV2Y/edit
- Bottleneck v0.18: https://docs.google.com/document/d/1ehuWZuC4gNYm9fEyy9sayCbiTt5wHo0R4yDbVzbu2zI/edit

The package folder is `docs/publishing/packages/two-papers/`. All `assets/` paths below are relative to that folder. The four source assets are immutable inputs. Do not search other directories, Google Drive, previous Codex sessions, or Downloads for substitutes. If a named asset is absent or fails its checksum, stop and report.

Use exact supplied distribution assets; no PDF regeneration, text edits, image generation, or guessed source paths. The publication PDFs are the metadata-enriched copies in this package; their page counts, extracted text, link targets/rectangles and rendered pixels match the corresponding standalone article PDFs. SHA-256 manifest:

| Asset | Size | SHA-256 |
|---|---:|---|
| `assets/be-brief-be-bright-begone-v0.11.pdf` | 2,028,828 bytes | `c57bdb2137d05b94ee8e1a417a1beaf4d3f2220acea392aed5a62a6300a9377b` |
| `assets/be-brief-be-bright-begone.webp` | 984,276 bytes | `cc0658046542d7f309bf95e33f909d8b36107d6c48ab74f9c82cb1f5f8e01d6e` |
| `assets/the-new-new-product-bottleneck-is-control-v0.18.pdf` | 359,836 bytes | `0c65e17cf2b78d50f3d8113d8a120651953da4e593dca349ace6df15966732dd` |
| `assets/the-new-new-product-bottleneck-is-control.webp` | 133,068 bytes | `6e4eeaa9e2c53f3d818d7c81788cc5bd28a507ed7c8a10f26c34de672c0f4c2b` |

## 7. Exact permitted repository files

| Package asset / change | Repository destination |
|---|---|
| Existing Ideas list | `src/pages/ideas/index.astro` |
| New Be Brief page | `src/pages/papers/be-brief-be-bright-begone.astro` |
| New Bottleneck page | `src/pages/papers/the-new-new-product-bottleneck-is-control.astro` |
| Registry entries | `src/seo/registry.mjs` |
| `assets/be-brief-be-bright-begone-v0.11.pdf` | `public/downloads/be-brief-be-bright-begone-v0.11.pdf` |
| `assets/the-new-new-product-bottleneck-is-control-v0.18.pdf` | `public/downloads/the-new-new-product-bottleneck-is-control-v0.18.pdf` |
| `assets/be-brief-be-bright-begone.webp` | `src/assets/papers/be-brief-be-bright-begone.webp` |
| Same approved image | `public/social/be-brief-be-bright-begone.webp` |
| `assets/the-new-new-product-bottleneck-is-control.webp` | `src/assets/papers/the-new-new-product-bottleneck-is-control.webp` |
| Same approved image | `public/social/the-new-new-product-bottleneck-is-control.webp` |
| New suite index entry only | `src/data/acceptance-snapshots.js` |
| New increment suite Markdown | `src/data/acceptance-snapshots/2026-12-03-two-papers.md` |
| New increment evidence | `src/data/acceptance-snapshots/2026-12-03-two-papers.json` |
| New lifecycle | `src/data/acceptance-lifecycle/2026-12-03-two-papers.json` |

The package input files staged by staff under `docs/publishing/packages/two-papers/` are part of this task, not unrelated dirty-tree changes. The builder must not rewrite them. No other file changes without explicit approval. Follow current lifecycle format and preserve history; builder may flag new increment R but not mark P, F, J or acceptance on its own implementation. Do not edit baseline checklist, standing live verdicts, Site Intent Map, milestone archive, shared layout, config, dependencies or scripts. If mandatory lifecycle work needs another file, stop and identify it for authorization rather than silently widening scope.

## 8. Increment acceptance criteria

Use one distinct inspectable outcome per row, with absolute live URLs and inline release notes in the suite. The following are proposed new increment conditions, not changes to standing acceptance numbers:

| Increment | Condition | Click-first test |
|---|---|---|
| 001 | Ideas Papers list includes the two approved linked titles in order and preserves existing entries. | [Ideas](https://3back.com/ideas): inspect first two titles and activate each. |
| 002 | Be Brief page renders the approved title, subtitle, byline, introduction, illustration, caption and direct PDF action without gating. | [Be Brief](https://3back.com/papers/be-brief-be-bright-begone): inspect the content and activate download. |
| 003 | Bottleneck page renders the approved title, subtitle, byline, selected illustration and direct PDF action without gating. | [Bottleneck](https://3back.com/papers/the-new-new-product-bottleneck-is-control): inspect content and activate download. |
| 004 | Be Brief serves exact approved six-page PDF v0.11 with complete metadata and intact links. | [PDF](https://3back.com/downloads/be-brief-be-bright-begone-v0.11.pdf): compare SHA-256 and PDF Info/XMP, open and inspect all pages. |
| 005 | Bottleneck serves exact approved nine-page PDF v0.18, including the selected opening image. | [PDF](https://3back.com/downloads/the-new-new-product-bottleneck-is-control-v0.18.pdf): compare SHA-256, metadata and all nine rendered pages. |
| 006 | Be Brief public head and structured data match approved Stage 4 metadata. | [Be Brief](https://3back.com/papers/be-brief-be-bright-begone): inspect production head, canonical, robots, Article JSON-LD, social asset, and sitemap. |
| 007 | Bottleneck public head and structured data match approved Stage 4 metadata. | [Bottleneck](https://3back.com/papers/the-new-new-product-bottleneck-is-control): inspect production head, canonical, robots, Article JSON-LD, social asset, and sitemap. |
| 008 | Be Brief page and its download control are usable at 320px, modern mobile and desktop. | [Be Brief](https://3back.com/papers/be-brief-be-bright-begone): inspect reflow, image proportions, focus and keyboard activation at representative widths. |
| 009 | Bottleneck page and its download control are usable at 320px, modern mobile and desktop. | [Bottleneck](https://3back.com/papers/the-new-new-product-bottleneck-is-control): inspect reflow, image proportions, focus and keyboard activation at representative widths. |

Use existing checklist semantics for local/production evidence. Standing affected candidates: 002–003, 104–108, 202 (if existing manuscript claims reviewed), 204–205, 305, 307–308, 322–323, 403–404, 503–505, 507–508, 603–605, 607–608, and any additional item actually affected by the final diff. Run every current Global item plus applicable human-review items. 601, live verification, independent review, real Google indexing and actual third-party social-card behavior cannot be established solely from localhost. Do not claim they passed locally. Report 608 human approval required for material pagination change from 8 to 9 pages; the image addition and margin/table reflow are the only layout changes of consequence. Be Brief layout unchanged.

## 9. Required validation and local review

Before editing, read `AGENTS.md`, `docs/website-acceptance-checklist.md`, `docs/publishing/technical-manifest.md`, current `docs/publishing/Site-Intent-Map-v*.md`, complete `docs/brand/source/3Back-Minimum-Viable-Brand-and-Design-Brief-v0.1.md`, `docs/brand/source/3Back-Visual-Direction-Tile-v0.4.pdf`, current SEO registry/types, `scripts/validate-seo.mjs`, and current repository controls. Inspect related paper and Ideas routes. Use current brand rules, no DOCX brand source. Identify numbered affected checks before editing. Run `pnpm check`, `pnpm build`, and `pnpm validate:seo` against the production output; then `pnpm build:test` and `pnpm validate:seo:test` against the test output. Confirm production and test heads, robots rules, sitemap and assets, and raw/default Astro fail-closed behavior as applicable. Do not confuse a local production-mode build with a live production release. Preserve existing PDF header rules; the two HTML routes, not their binary downloads, are the sitemap entries. No new PDF-specific robots directives are authorized. Verify asset hashes, PDF Info, XMP, text, links, pages, all rendered PDFs, desktop/mobile, keyboard access, resource loads and route direct access. Do not create a Playwright suite or use Wrangler as local review server.

Start/leave local Astro server running with `pnpm dev` / `astro dev --background` per repository instructions. Report actual localhost origin, not an assumed port. Staff look-at list:
1. `/ideas`: Papers ordering, links and preserved page layout.
2. `/papers/be-brief-be-bright-begone`: title, illustration, caption and immediate PDF action.
3. `/papers/the-new-new-product-bottleneck-is-control`: title, illustration and immediate PDF action.
4. Both download links: verify the full PDFs open or download, including the v0.18 opening image and nine-page pagination.
5. Both new routes at 320px and desktop: readable text, proportional image, accessible action.

## 10. Exclusions and deferred work

No deployment, commit, push, direct Cloudflare action, changes to Substack/LinkedIn, Google Search Console, analytics, email automation, forms, homepage cards, unrelated SEO, additional articles or full article-body HTML. No inferred publication dates or unaudited empirical claims. Independent live reviewer evidence and Google indexing are after release. Site Intent Map changes, if necessary, wait for Stage 8. No public claim of acceptance until explicit human acceptance.

## 11. Required builder report

Account for every changed path. Report actual build and browser evidence, direct local URLs, PDF hashes/metadata/page counts and scope/exclusions. Leave all human review pending. Use the exact `AGENTS.md` verification format:

```text
Verification: [passed]/[checks run] passed

Failed:
- Checklist item [number]: [requirement]
  Observed failure: [specific description]
  What to inspect: [page, component, viewport, or behavior]

Unverified:
- Checklist item [number]: [requirement]
  Reason: [why it could not be verified]

Human review: [number] pending
Result: Ready for local review or Not ready
```

Omit empty Failed/Unverified sections. Follow the current lifecycle startup rules for this permanent task, reuse the suite on iterations, and do not conflate local verification with live standing verdicts. Report if the mandatory verification format or lifecycle has evolved. Do not commit, push, deploy, hand off to independent reviewer, record a Done milestone, or accept without the corresponding explicit authorization. Local review does not establish live checklist 601 or independent acceptance; the human review of the 8-to-9-page material change remains pending until expressly passed.

## 12. Self-contained implementation prompt

See `3Back-Two-Papers-Codex-Build-Prompt.md` in this package folder. The prompt text follows for portability.

Act as Codex Builder for `cookiemonster2026/3Back-Publisher-Pipeline`. Read `docs/publishing/packages/two-papers/3Back-Two-Papers-Codex-Build-Package-v1.md` and the governing repository files identified in section 9 before changing anything. Inspect the current checkout, actual repository controls, Ideas page, existing paper pages, shared layout, and SEO registry. Use the permanent task and suite IDs in the package.

Implement only the approved package scope: add the two linked titles to the existing Ideas Papers list; create the two first-party paper pages with their exact visible copy, approved illustrations, and immediate ungated PDF downloads; register approved Article SEO/social metadata and indexing; initialize only the new task's acceptance suite and lifecycle. Use the supplied assets verbatim and validate all four SHA-256 hashes. The package assets are relative to its named folder. If any source is missing or inconsistent, stop and report; do not create replacement assets or PDFs.

Run `pnpm check`, `pnpm build`, `pnpm validate:seo`, `pnpm build:test`, and `pnpm validate:seo:test` in the appropriate build order, along with all global and affected checklist conditions. Leave the Astro local review server running (`astro dev --background`, per `AGENTS.md`). Report the exact verification block required by `AGENTS.md`, files changed, direct local URLs, the five-item look-at list, PDF checks and remaining human/live verification. Never treat local evidence as a live verdict. Stop and report conflicts with governing instructions or required scope changes.

Do not commit, push, deploy, change the Site Intent Map or standing checklist, mark acceptance, or alter unrelated content. Return Ready for local review only if the current repository's verification rules permit it; otherwise report Not ready with specific blockers.
