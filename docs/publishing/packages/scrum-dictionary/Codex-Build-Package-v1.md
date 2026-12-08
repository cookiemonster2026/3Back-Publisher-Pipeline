# 3Back Scrum Dictionary: Codex build package v1

**Stage 5 final package v1.1.** Date: December 8, 2026. Builder: Codex. Governing direction: `Meta-Specification-v0.6.md` and `Approval-Record.md`. Permanent task ID: `c5457cd5-b8d1-534b-a2ae-41388d33e807`. Suite ID: assign once at actual suite creation using current America/Chicago minute rule, verify uniqueness and reuse. Staff approved source, alias disposition policy, nonblocking unresolved references and Stage 4 SEO. Douglas supplying the ZIP and included prompt authorizes Codex to stage the verified package and execute this local build only; no release authority. Source-fidelity work is part of the same implementation.

## 1. Purpose and outcome

Recover and publish the historical Scrum Dictionary as a durable first-party reference, with clear domain-of-practice boundary, permanent definitions, meaningful cross-links and restrained commercial pathways. Preserve the existing site's Team Execution Company positioning. Page-specific audience: leaders and practitioners consulting or exploring the reference. Primary action is Browse the Dictionary; secondary continuation is training and Recognized Scrum Guide. Explicitly not an official Scrum Guide, a new framework or a separate site.

## 2. Repository, routes and environment

`cookiemonster2026/3Back-Publisher-Pipeline`, existing Astro static frontend and Cloudflare from GitHub `origin/main`. Review the current checkout before any implementation. Home `/scrum-dictionary/`, index `/scrum-dictionary/index/`, one page at `/scrum-dictionary/{approved-slug}/` per approved canonical term; original PDF `/downloads/3back-scrum-dictionary-source.pdf`; approved legacy hub and alias redirects. Add one Scrum Dictionary link under footer Learn. No modifications to main header or Ideas. Canonical URLs and redirects must be coherent with existing registry, Astro/Cloudflare behavior, and verified historic mapping. Preserve trailing-slash canonicals for these new pages only.

## 3. Approved visible content and source-fidelity work

Use `Homepage-Content.md` with the approved v0.6 opening and domain boundary and initial historical narrative. Do not display internal instructions. The authoritative glossary PDF is already editorially approved. `recovery/publication-data.json` is the technical publication baseline, generated from the candidate extraction using `recovery/finalize.py`. Initial accounting: 309 source records, 263 canonical term pages, 46 pure alias redirects; 265 HTML pages including home and index. Confirm every source entry, page span, formatting and attribution against the original PDF, using repository PDF tooling or a reproducible extraction and visual inspection. Correct extraction fidelity, not substantive content. Reproduce or verify the manifest and log corrections. Preserve all 309 source records; retain independent pages if additional meaning or ambiguous references would be lost. Leave unresolved references as plain text and return the final improvement register. Do not stop for these unresolved relationships or another editorial review. Historical references may be plain bibliographic text if a URL cannot be verified; maintain the distinction between firsthand history and documented evidence. No invented facts or attributions. Both CTAs exactly as specified on every term page. Do not change the existing program page or characterize the program as forthcoming.

## 4. Visual and asset direction

Use actual brand visual tile, established Source Sans 3, tokens, shared SiteLayout, typographic page hierarchy. Home: H1, thesis/short editorial paragraphs, prominent Browse link, provenance timeline as plain editorial sections, contributors, bibliography, secondary PDF link. Index: H1, local nav, accessible A-Z anchors, simple grouped linked terms, compact secondary search/filter, progressively enhanced; prefer no summaries cluttering the list. No JS dependency to access the list; letter nav works via ordinary anchors. Mobile wrap and keyboard/focus states. Term: local nav, H1, readable source definition, attribution, related/compare/backlinks, return nav, restrained CTA band (training primary existing button style, program secondary existing style). No custom logos, images, graph visualization, FAQ, popups, motion or new visual identity; graph data retained. Use simple term-only index lists; use the established layout and tokens, not a separate design system. Staff reviews rendered result; no additional conceptual design gate. Staff reviews rendered desktop/mobile. Do not claim visual pass from code inspection.

## 5. Approved search, social and machine discovery

Read `Stage-4-SEO-Proposal.md` (approval recorded December 8). `recovery/route-metadata-manifest.json` supplies initial per-route values and alias targets; regenerate consistently after any verified extraction correction. The approved SEO policy, canonical, indexing, title and description templates, JSON-LD and Open Graph rules govern implementation. No further staff approval of mechanically derived metadata required. Register canonical pages as complete/index, follow in existing centralized registry; noindex, nofollow and no production JSON-LD/sitemap in test/development/raw builds. No separate SPEC.md, robots policy, SEO service or sitemap. Use DefinedTermSet, DefinedTerm, WebPage/CollectionPage, existing Organization/WebSite and appropriate verified CreativeWork/Person relationships. No invented dates, sameAs, ratings or offerings. Use summary social card without custom image if accepted by validator. Verify metadata matches visible copy. Stop only for genuine repository/approved-policy conflict, not unresolved dictionary cross-references.

## 6. Source and asset locations

Codex performs archive location, safe temporary extraction, checksum verification and staging as instructed in `Codex-Build-Prompt.md`. The verified `scrum-dictionary/` folder goes into `docs/publishing/packages/` so the package is `docs/publishing/packages/scrum-dictionary/`. Staff do not stage it manually. Inputs are relative to that folder. Verify `SHA256SUMS` before editing; the PDF in `assets/` is immutable and must be copied exactly to the public download path. Use `recovery/publication-data.json`, `route-metadata-manifest.json`, `publication-counts.json`, original candidate data, reconciliation, both scripts and improvement registers. Final technical derivation changes, if needed, belong in the permitted website dataset and named build-evidence outputs; do not rewrite immutable package inputs. Do not substitute sources or search other directories. No font assets, images, new dependencies or runtime services. Only approved reference content and original PDF go public, not recovery notes or internal metadata.

## 7. Permitted repository files

| File | Change |
|---|---|
| `src/pages/scrum-dictionary/index.astro` | Home |
| `src/pages/scrum-dictionary/index/index.astro` | Dictionary index |
| `src/pages/scrum-dictionary/[slug].astro` | Static generated term route |
| `src/components/ScrumDictionaryNav.astro` | Local navigation |
| `src/components/ScrumDictionaryCTA.astro` | Consistent two-CTA band |
| `src/data/scrum-dictionary.json` | Technically verified publication dataset (all source records) |
| `src/data/scrum-dictionary.mjs` | Deterministic shared graph, route and metadata helpers |
| `src/components/SiteFooter.astro` | One Learn link; preserve exclusions |
| `src/seo/registry.mjs` | Merge generated approved metadata; localized canonical handling only as needed |
| `public/_redirects` | Approved direct redirects, preserving existing rules |
| `public/downloads/3back-scrum-dictionary-source.pdf` | Exact original source PDF |
| `scripts/validate-scrum-dictionary.mjs` | Corpus, route, link and built-output verification, no new dependencies |

In addition to the preceding exact filenames, the following task-specific files are permitted (replace `SUITE_ID` with the unique assigned suite ID at startup):

| File | Change |
|---|---|
| `src/data/acceptance-snapshots.js` | Append only this task's suite entry |
| `src/data/acceptance-snapshots/SUITE_ID.md` | New numbered suite with click-first release notes/tests |
| `src/data/acceptance-snapshots/SUITE_ID.json` | New suite evidence file |
| `src/data/acceptance-lifecycle/SUITE_ID.json` | New lifecycle for permanent task ID |
| `docs/publishing/packages/scrum-dictionary/build-evidence/Source-Fidelity-Report.md` | Final source reconciliation, counts and correction log |
| `docs/publishing/packages/scrum-dictionary/build-evidence/Final-Route-Metadata-Manifest.json` | Actual verified route and metadata manifest |
| `docs/publishing/packages/scrum-dictionary/build-evidence/Unresolved-Cross-References.tsv` | Final nonblocking improvement register for Douglas |

Codex-staged immutable package inputs are in scope but shall not be rewritten. The authorized staging operation may create the package directory and copy its verified inputs; it may not overwrite conflicting pre-existing files. Inspect current lifecycle layout, route conflicts and repository controls. Stop and identify any actual additional file required for authorization. Do not change baseline checklist, standing verdicts, Site Intent Map, global layout, shared styles, package.json, config, other site content, archive or dependencies. Standalone validator is invoked explicitly; no global build-script changes. Provide exact assigned lifecycle paths in builder report.

## 8. Increment acceptance conditions

Create the actual suite with current repository format after authorization, one permanent task UUID and suite ID. Current `AGENTS.md` uses `YYYY-MM-DD-HHMM` America/Chicago at creation; check collision and record actual timestamp. Reuse assigned suite throughout iteration. Do not assign a fake deployment timestamp, set Reviewed or Accepted, or self-pass 000. IDs below are increment row numbers, not standing checklist numbers. Use current click-first format with actual URLs, distinct outcomes and concise release notes. Automated audit covers all terms instead of manual repetition hundreds of times. Split distinct observations if needed; do not publish placeholder tests or change standing numbering.

| Row | Acceptance condition | Test / evidence |
|---|---|---|
| 001 | Home opening and domain boundary match approved content. | [Home](https://3back.com/scrum-dictionary/): read opening through program link and compare approved copy. |
| 002 | Home provenance and authorship are presented accurately, with approved historical references. | [About](https://3back.com/scrum-dictionary/#about-the-dictionary): compare approved narrative and verify links. |
| 003 | A-Z index exposes every approved canonical term and alias label. | [Index](https://3back.com/scrum-dictionary/index/): inspect first/last letters and exercise A, D, S; compare automated manifest coverage. |
| 004 | Secondary search filters terms and aliases without obstructing non-JS browsing. | [Index](https://3back.com/scrum-dictionary/index/): search Well-Formed Team and an approved alias; clear filter; inspect non-JS. |
| 005 | Storyotype displays the approved definition and exact source location. | [Storyotype](https://3back.com/scrum-dictionary/storyotype/): compare PDF p.25 and approved record. |
| 006 | A substantive long definition retains readable formatting and external attribution. | [Done](https://3back.com/scrum-dictionary/done/): compare approved text and Ken Schwaber attribution against p.8. |
| 007 | Explicit related-term links resolve correctly. | [Story Agreement](https://3back.com/scrum-dictionary/story-agreement/): follow Acceptance Criteria and Standard of Care, compare approved graph. |
| 008 | Compare To distinguishes two concepts. | [Accountable/Accountability](https://3back.com/scrum-dictionary/accountable-accountability/): follow Responsible and compare approved relationship. |
| 009 | Reverse references accurately derive from reviewed forward links. | [Standard of Care](https://3back.com/scrum-dictionary/standard-of-care/): inspect links from approved Story Agreement/Storyotype records. |
| 010 | Term page returns to dictionary index and About provenance. | [Storyotype](https://3back.com/scrum-dictionary/storyotype/): activate both links. |
| 011 | Training CTA is primary, correct destination. | [Storyotype](https://3back.com/scrum-dictionary/storyotype/): activate Get training with 3Back and compare hierarchy. |
| 012 | Scrum Guide CTA is secondary, correct destination. | [Storyotype](https://3back.com/scrum-dictionary/storyotype/): activate Explore the Scrum Guide program. |
| 013 | Global footer adds the dictionary link while preserving existing items. | [3Back home](https://3back.com/): inspect Learn and follow Scrum Dictionary. |
| 014 | Source PDF is served unchanged and ungated. | [PDF](https://3back.com/downloads/3back-scrum-dictionary-source.pdf): open and compare SHA-256 and page count. |
| 015 | Compact historical hub redirect maps directly to approved canonical. | [Legacy route](https://3back.com/scrumdictionary/): inspect actual HTTP 301 and final 200. |
| 016 | Approved pure alias redirects directly to correct canonical. | [WFT](https://3back.com/scrum-dictionary/wft/): verify actual HTTP 301 directly to https://3back.com/scrum-dictionary/well-formed-team/. |
| 017 | Every source entry reconciles to canonical or pure alias redirect. | No single live URL; run `node scripts/validate-scrum-dictionary.mjs` and compare final reconciliation to 309 PDF starts. |
| 018 | Every generated canonical and graph link has a real intended target; no alias cycles, collisions, broken links or omissions; ambiguous references remain unlinked. | Automated exact route/graph audit with `node scripts/validate-scrum-dictionary.mjs` against production dist; sample live destinations from manifest. |
| 019 | Home SEO and structured data match approved manifest. | [Home](https://3back.com/scrum-dictionary/): inspect head, canonical, JSON-LD, social fields. |
| 020 | Index SEO and structured data match approved manifest. | [Index](https://3back.com/scrum-dictionary/index/): inspect head, canonical, JSON-LD. |
| 021 | Term SEO and DefinedTerm relationships match approved manifest. | [Storyotype](https://3back.com/scrum-dictionary/storyotype/): inspect canonical, title, description, `inDefinedTermSet`. |
| 022 | Sitemap has all and only approved indexable dictionary canonicals. | [Sitemap index](https://3back.com/sitemap-index.xml): follow referenced sitemap and compare exact manifest set. |
| 023 | Test/default outputs fail closed for dictionary routes. | No live URL; `pnpm build:test`, `pnpm validate:seo:test`, inspect test dist; inspect raw Astro output under existing rules. |
| 024 | Mobile dictionary index is readable and keyboard-operable. | [Index](https://3back.com/scrum-dictionary/index/): inspect 390px viewport and focus/anchor behavior. |
| 025 | Definition page visually conforms to brand with CTA placement after content. | [Storyotype](https://3back.com/scrum-dictionary/storyotype/): inspect desktop and mobile compared to visual tile. |

Specimens are grounded in the supplied baseline; URLs are intended production destinations, not verified live routes. If technical verification changes a specimen, preserve equivalent distinct acceptance coverage, use the actual route, and report the change. Include approved release notes with actual route, PDF and source file links directly on acceptance results. Separate machine evidence from independent live verdicts and staff judgment. Run all current Global checks and affected numbered checks (initial candidates 002-003, 104-109, 204-205, 305-307, affected accessibility, SEO, source/PDF, and human review items; determine precise current list before implementation, because shared footer affects every rendered page). Do not reuse/alter standing item numbers or auto-promote increment rows.

## 9. Required validation and localhost review

Before editing, read complete `AGENTS.md`, `docs/website-acceptance-checklist.md`, `docs/publishing/3Back-Publisher-Role-v0.3.md` (or successor), `docs/publishing/technical-manifest.md`, current Site Intent Map, complete brand Markdown brief and `docs/brand/source/3Back-Visual-Direction-Tile-v0.4.pdf` (inspect rendered visual evidence), current SEO registry/types, `scripts/validate-seo.mjs`, actual shared layout/footer, redirects, package scripts and lifecycle controls. Do not read the DOCX brand source. Confirm exact allowed files, source checksum, approved policy and no unexpected changes. Run `pnpm check`, `pnpm build`, `pnpm validate:seo`, then corpus validator against production output; run `pnpm build:test`, `pnpm validate:seo:test`, and corpus validator against test output using explicit production/test arguments or an equivalent documented CLI. Check raw/default Astro fail-closed behavior as applicable. Use current repo commands if changed; do not invent Playwright or Wrangler localhost workflow. Verify source fidelity and extraction accounting, every generated route/metadata/alias and graph edge, PDF byte match, crawlable links, no public internal draft leakage, accessible nav, mobile/desktop and shared-footer regression. Do not treat build success as visual evidence. Start/leave Astro localhost via `pnpm dev` / `astro dev --background` per repository. Report actual origin (not assumed port).

Staff localhost look-at list:
1. Dictionary home and history / domain boundary.
2. Index A-Z and search, keyboard and mobile.
3. Storyotype, Done and source attribution; cross-reference path to Standard of Care.
4. Definition CTAs and provenance return, actual routes.
5. Footer on a representative existing page and the dictionary page; PDF download.

Cloudflare HTTP redirect behavior, production delivery, external crawler behavior, independent live review and staff judgment cannot be established from local builds. Report pending accurately.

## 10. Explicit exclusions and deferred work

No additional domain hosting, DNS, old domain acquisition, unrelated program page copy correction, new images, graph UI, runtime service, analytics, new dependencies, SEO infrastructure, broader site redesign, new concepts or automatic modernization of terms. No exhaustive historic evidence prerequisite. No production deployment, source checkpoint, commit, push, acceptance or Done milestone without distinct authorization. No alteration of standing checks, acceptance ledger history, or Site Intent Map before authorized closeout. No direct Wrangler deploy unless specifically authorized as exceptional path.

## 11. Required builder report and lifecycle

At local authorized execution, use the permanent task ID in this package and assign the unique Chicago minute suite ID at actual creation if absent. Match by task ID, not latest date. Use existing lifecycle scripts and actual approved filenames. Do not reset standing greens or mark live results from localhost. Report exact `AGENTS.md` verification block: current counts, failed/unverified numbered checks and inspection required, human pending, result Ready for local review or Not ready. Include changed files, source/alias/canonical counts, exception dispositions, route/metadata manifests, PDF hash, localhost actual URLs, look-at list and evidence. Leave human review pending. Stop on real scope, source-integrity, or governing-instruction conflict. Unresolved dictionary references and incomplete historical evidence are not blockers.

Stage 7 after separate explicit release approval: validate remote/branch/HEAD/origin/main, follow current `prepare-release`/handoff lifecycle and only approved push main -> GitHub -> Cloudflare. Do not claim push equals publication. Provide exact production acceptance-results URL, changes link, verified/pending release status and required reviewer-only handoff prompt from current AGENTS. Independent reviewer reads `Reviewer Agents.md` and performs 000 initialization and live review, never self-pass by builder. At explicit human Accept, specifier recommends surviving increment rows, obtains Doug's agreement, marks + and authorizes proper checklist/lifecycle closeout; preserve evidence/history. Update Site Intent Map only at approved Stage 8 for new routes/footer, increment version. Follow current instructions if they supersede this description.

## 12. Self-contained implementation prompt

See `Codex-Build-Prompt.md`. Douglas supplies that prompt and the v1.1 ZIP to authorize Codex to perform staging and local implementation itself. No separate recovery prompt, manual staging by staff or editorial approval round is required. After separate release authorization, Codex performs the release steps and produces the complete independent reviewer handoff.
