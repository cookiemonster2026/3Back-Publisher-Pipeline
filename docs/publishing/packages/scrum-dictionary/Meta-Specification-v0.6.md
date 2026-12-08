# 3Back Scrum Dictionary
## Meta Specification v0.6

**Date:** 2026-12-08  
**Publisher:** 3Back LLC  
**Status:** Approved direction with implementation dispositions recorded December 8, 2026. Supersedes v0.1-v0.5. See `Approval-Record.md`. Not release authorization.  
**Target:** 3Back.com | Existing Astro, GitHub and Cloudflare publishing system.

### 1. Purpose and positioning

Reestablish the Scrum Dictionary as a permanent, public, cross-referenced reference work inside 3Back.com, preserving and extending the intellectual work of Dan Rawsthorne, Doug Shimp and their colleagues. Provide stable term URLs, accurate attribution, discoverability by people and machines, and restrained commercial pathways to 3Back's existing offerings.

3Back remains The Team Execution Company. Operational Grip remains the operating lens. Scrum Dictionary is the established identity; do not rename it to Scrum Glossary or Agile Glossary. Its scope includes Scrum, agility, effective collaboration, product development and team execution, rather than merely official Scrum Guide terminology. It is not the official Scrum Guide, a replacement for professional judgment or a prescribed framework.

**Editorial boundary (approved v0.6):** The dictionary provides a vocabulary for thinking, not a prescription for practice. Whether a distinction matters, and how it applies, must be established in a domain of practice. Domain-specific language and application remain ongoing intellectual work. Challenge distinctions without operational significance while preserving distinctions that materially affect execution. Do not present accumulated experience as universal law.

Primary site positioning and executive/operational audience remain governed by the brand brief. The dictionary's specific audience is leaders and practitioners consulting or exploring the reference. The primary continuation is browsing terms; the secondary continuation is training and the Recognized Scrum Guide program.

### 2. Routes and navigation

| Route | Purpose |
|---|---|
| `/scrum-dictionary/` | Home, thesis, history, authorship, provenance |
| `/scrum-dictionary/index/` | A-Z index |
| `/scrum-dictionary/<term-slug>/` | One static page for each approved substantive definition |
| `/scrumdictionary/` | 301 to home |
| `/the-scrum-dictionary/` | Proposed historical hub redirect, verify no conflict |

Use stable trailing-slash canonicals for dictionary routes; the centralized registry uses normalized lookup keys. Verify canonical helper, redirect behavior, link consistency, and generated sitemap rather than imposing sitewide changes. Reserve `index` and other route segments. Keep old canonical URLs when a display name changes. Redirect verified old term URLs to their corresponding canonical entries, not indiscriminately to the hub. Recover ScrumDictionary.com only if ownership and mappings can be established; no external domain work in initial implementation.

All dictionary pages share local navigation: Scrum Dictionary, Dictionary Index, About the Dictionary (home provenance anchor `#about-the-dictionary`). Include an ungated, unchanged source PDF as a secondary reference, proposed public URL `/downloads/3back-scrum-dictionary-source.pdf`. Add Scrum Dictionary under Learn in the existing global footer in the initial release. Preserve all other shared navigation and the Product Ownership III On-Demand exclusion. No additional Ideas or header modifications in this increment.

### 3. Home and provenance

See `Homepage-Content.md` for the complete visible copy, including the approved opening and v0.6 domain boundary. Lead with the intellectual position, primary Browse the Dictionary link, followed by history and provenance. Establish the lineage: early 1997-2002 software patterns, use cases, validation-centric development, C2 Wiki and Alistair Cockburn's community; 2003-2009 accumulation of vocabulary through practice and teaching; 2010-2011 emergence of structured dictionary and *Exploring Scrum: The Fundamentals*; later handbooks and ScrumDictionary.com; republication in 2026. Publish the initial narrative with explicitly identified firsthand accounts and corroborated sources, not invented dates or claims. Doug and Dan will strengthen provenance as ongoing work. Do not make completion of all historical research a release prerequisite. Keep historical contributions, influence, attribution, and earliest verified publication dates distinct. No global authorship claim for third-party definitions.

### 4. Source recovery and data

Authoritative working corpus: `assets/Glossary _211026(1).pdf`. No special significance to the date encoded in its filename; no substitution of Dr. Dan v15. Preserve original bytes and source page references. Reproducible extraction, reconciliation and editorial register required. The supplied recovery dataset contains 309 mechanically extracted source entries (including candidate aliases); canonical count is not yet established. The source definitions were editorially verified before delivery. The extracted dataset requires technical fidelity validation, not renewed editorial approval. The publication baseline and route/metadata manifest are included under `recovery/`. Compare all entries to source, retain original text and attribution, remove only confirmed layout artifacts and previously approved unambiguous typographical corrections from public text, never silently modernize or paraphrase. Keep a durable editorial correction log; leave unknown attribution and dates unspecified. Source passages with prescriptive language should remain accurately identified as source definitions, not universal 3Back advice; any material revision requires approval.

Use one version-controlled JSON dataset in the repository for publication. Required fields: immutable ID, source term and display term, stable slug, original_definition, published_definition, summary, aliases, is_synonym_of, see_also, compare_to, source_document, source_page(s), authors, original_publication_date, external_attribution, editorial_note, last_revised, status, and reviewed link relationships. Preserve exact source clauses and record disposition for every source record. Use stable IDs for graph references. Preserve source formatting or meaning-bearing emphasis where verified. Record source and all review decisions separately from public data; do not expose internal notes, proposed targets, or approval fields in public HTML.

Pure synonyms/abbreviations may redirect to approved canonical terms only if there is no substantive extra information and the target is unambiguous. Aliases searchable and alphabetically discoverable; preserve distinctions and ambiguous cases as independent entries; do not omit source records. No alias cycles, collisions, self-references, chains, or dangling links. Keep unresolvable source references readable as plain text rather than fabricate a definition or a link. Provide complete exception register with source term/page, raw reference, issue, proposed resolution, decision, status. Doug resolves substantive ambiguities as ongoing improvement; they do not block publication. Unambiguous mechanical link and alias disposition policy is approved. No new substantive editorial changes are authorized.

### 5. Dictionary index

Conventional alphabetical book index, A-Z primary; all approved terms and alias labels in initial HTML. Use accessible letter anchor links to grouped headings, clear focus indication, empty letters disabled or omitted honestly, mobile wrap, top/index return. Alphabetical order case-insensitive with meaningful spelling preserved. Simple list, not a card gallery. Compact search/filter secondary; include minimal progressively enhanced native search without hiding the unfiltered index when JS is disabled; match term and alias. Direct links to canonical term pages. Short approved summaries may support scanning, but avoid clutter; default to term-only list as in approved visual concept. No runtime search service.

### 6. Definition template and cross-references

Use one shared template, term as H1, definition immediately below, clear attribution/source location, approved editorial notes where appropriate. Explicit Related Terms and Compare To, auto-generated Referenced In backlinks, and selectively linked first meaningful inline mentions when approved. Preserve reference distinction, not just keyword co-occurrence. Link to home/provenance and index. No decorative graph requirement: the graph is the data architecture, ordinary crawlable links are the initial interface. Future visualization remains optional.

Every substantive definition page ends with both existing offerings, separated from reference content: primary **Get training with 3Back** -> `/training/`; secondary **Explore the Scrum Guide program** -> `/training/recognized-scrum-guide/`. Use established button/link styles. No promotions interposed within definition. No rotating ads or analytics changes. The target program exists; do not characterize it as forthcoming in dictionary copy. Any inconsistency on the existing program page is a separate correction outside scope.

### 7. SEO and machine-readable architecture

Existing registry is sole SEO authority. Integrate generated entries into it with existing normalized path conventions; no parallel SPEC.md, separate sitemap, database, or service. Static HTML for home, index and approved canonical terms; production `index, follow`, non-production fail-closed `noindex, nofollow`, production-only structured data and existing production sitemap. Aliases and nonpublic drafts excluded. Stable title templates: `Scrum Dictionary | 3Back`, `Scrum Dictionary Index | 3Back`, `<Term> | 3Back Scrum Dictionary`; H1 is the term. Stage 4 metadata and social/JSON-LD policy explicitly approved. Generate and verify the route manifest under that policy; no additional per-entry approval required. Descriptions must be accurate, meaningful, not arbitrary truncations, unsupported claims or keyword stuffing. No guaranteed indexing or AI attribution claims.

Use DefinedTermSet with stable identifier, each DefinedTerm inDefinedTermSet link, WebPage mainEntity, publisher Organization, verified Person identities and source CreativeWork/Book. Use author, isBasedOn, citation, publication dates only on appropriate entities and where verified. Distinguish source definition vs publication; do not mark all definitions as originating in 2011. Reuse existing Organization/WebSite IDs. Never add unverifiable dates, blanket sameAs, speculative provenance or unsupported social media metadata. No custom robots rules, independent sitemap, or llms.txt in initial increment.

### 8. Visual and technical direction

Serious reference work, existing Source Sans 3, warm paper, charcoal, muted slate, restrained signal amber. Existing production tokens and visual tile govern exact values. Typographic hierarchy, generous reading space, readable navigation, desktop/mobile and keyboard accessibility. No separate identity, stock imagery, novel logo, new animation or large interactive visualization. Reuse SiteLayout, SeoHead and footer. Astro build-time routing from dataset; no runtime DB/CMS/API, no new dependencies unless explicitly approved. All terms reachable with ordinary HTML links.

Repo: `cookiemonster2026/3Back-Publisher-Pipeline`. Normal publishing main -> GitHub origin/main -> Cloudflare. Use current AGENTS.md, Publisher Role, Site Intent Map, brand Markdown brief and visual tile, Technical Manifest, Website Acceptance Checklist, SEO registry/types and validator. Resolve conflicts through staff; do not change governing sources during build. Site Intent Map updated/versioned at closeout after acceptance, not before. Staff approval gates precede implementation and release. Use one permanent task ID, one suite ID assigned at suite creation in America/Chicago, preserve acceptance history. No commits, pushes or deploys without explicit authorization.

### 9. Implementation and acceptance

One bounded initial implementation: technically verify the approved source extraction, preserve all 309 entries as canonical pages or safe alias redirects, generate the website and SEO, perform local validation, then obtain separate release authorization and independent live review. Source recovery is a technical step inside this task, not a separate approval increment. Follow-up improvement: unresolved references, continued historical provenance with Doug and Dan, refined definitions and new domain-specific concepts. These are not prerequisites to publication.

Acceptance requires complete accounting of source entries and dispositions, exact approved definitions and attribution, stable unique canonical routes, functional index and alias navigation, accurate graph/reverse links, both CTAs and provenance on each term, PDF fidelity, correct production/test heads and sitemap, accessible and responsive design, no regression in shared footer/site. Use current numbered standing checks and distinct new increment tests with click-first URLs and exact alternatives where no URL exists. Automated corpus checks cover every entry; human and independent live review remain distinct. Do not mark standing or new live verdicts based on local testing. No deployment or acceptance authorization in this specification.
