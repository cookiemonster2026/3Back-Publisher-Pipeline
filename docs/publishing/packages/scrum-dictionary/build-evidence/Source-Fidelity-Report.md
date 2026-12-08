# Scrum Dictionary source-fidelity report

- Task ID: `c5457cd5-b8d1-534b-a2ae-41388d33e807`
- Acceptance suite: `2026-12-08-1051`
- Verification date: December 8, 2026
- Source: `assets/Glossary _211026(1).pdf`
- Source SHA-256: `bfb627848fe5e387f1136e8d720b7aec6f91451f20c6c24d4903fd5ea4608678`
- Source pages: 32

## Result

The approved publication baseline was retained without editorial or technical-derivation changes. All 309 source entries are accounted for as 263 canonical term pages and 46 direct alias redirects. The dictionary home and index bring the generated HTML total to 265 routes.

The public download is a byte-for-byte copy of the immutable package PDF. Its SHA-256 matches the source and the approved checksum manifest.

## Verification performed

1. Verified every file listed in `SHA256SUMS` after safe archive extraction and again after staging the package in the repository.
2. Inspected PDF metadata and rendered all 32 pages. The source contains 309 entry starts across pages 1 through 31; page 32 contains only its running header/footer, as recorded in the reconciliation data.
3. Compared the publication dataset with the extracted source representation. Every record preserves its source page, source lines, original definition and published definition. Joining each record's source lines reproduces its original definition exactly.
4. Verified unique IDs, terms, slugs and canonical routes; all alias targets; both legacy hub redirects; every resolved relationship; and all generated reverse references.
5. Verified production, test and raw/default output rules against the built routes. Production contains the approved canonical metadata and sitemap entries. Non-production output fails closed under the repository's established rules.
6. Verified the public PDF hash independently after the copy.

## Final accounting

| Disposition | Count |
|---|---:|
| Source entries | 309 |
| Canonical term pages | 263 |
| Pure alias redirects | 46 |
| Dictionary HTML routes, including home and index | 265 |
| Retained alias candidates published as independent terms | 4 |
| Unlinked reference occurrences retained for later review | 27 |

The four retained alias candidates are Actionable Story, Definition of Ready (DoR), Flow Management Team and Swarm. They remain independent canonical terms because collapsing them would discard unresolved or additional source relationships.

The 27 unlinked reference occurrences remain visible source text and are recorded in `Unresolved-Cross-References.tsv`. No target was guessed. These are approved, nonblocking follow-up items.

## Correction log

No corrections were made to the supplied publication baseline, route metadata baseline or immutable recovery inputs. The final website dataset is an exact copy of `recovery/publication-data.json`; the final route metadata evidence is an exact copy of the approved route manifest.

## Exceptions

- Running page numbers and recurring headers/footers are excluded from dictionary entries as documented by the supplied reconciliation.
- Source preface text is represented on the dictionary home rather than as a term record.
- Source typographic, punctuation and historical terminology are preserved. The implementation does not silently modernize definitions.
- Unresolved cross-references do not create guessed links or backlinks.
