# Source recovery report v1

**Status:** Mechanical extraction completed. The supplied source is editorially approved; validate the extracted text and layout for fidelity during the single build task. No renewed editorial review required.

Source: `assets/Glossary _211026(1).pdf`, SHA-256 `bfb627848fe5e387f1136e8d720b7aec6f91451f20c6c24d4903fd5ea4608678`.

- 32 PDF pages; 31 content pages; page 32 has running header/footer only.
- 309 pipe-delimited bold heading starts, reproduced by PyMuPDF 1.26.7 and independently checked by Poppler `pdftotext -layout` per page. No missing delimiter count. Nine entries span page boundaries. Original source unchanged.
- 50 simple alias candidates; these are candidates, not 50 approved redirects. Two additional nontrivial alias cases flagged. The approved policy yields an initial baseline of 263 canonical terms and 46 pure-alias redirects. Four candidates remain independent; verify these dispositions against the source during implementation.
- 459 explicit reference occurrences (442 See Also, 17 Compare To); alias-target candidates are counted separately, yielding 509 combined reference/alias resolution attempts. 475 exact normalized candidates, 6 title variants, 2 possible layout variants, 26 unresolved occurrences (25 explicit references, 1 alias target). Duplicate occurrences are counted; these are not necessarily distinct missing terms.
- 61 editorial exception records: unresolved or variant references, alias questions, possible layout hyphenation, typographical/malformed reference issues. The register is mechanical and not a comprehensive semantic or copyediting audit. The deterministic disposition has been generated in `publication-data.json`, `route-metadata-manifest.json` and `unresolved-cross-references.tsv`. Inline mentions are not inferred; link only clear, meaningful matches to verified source relationships.
- No detected duplicate normalized headings or candidate slug collisions. Verify reserved segments and existing routes before final URL approval.

## Reproduce

From package root, Python 3 with PyMuPDF 1.26.7: `python recovery/extract.py`. For independent heading count: `pdftotext -layout 'assets/Glossary _211026(1).pdf' output.txt`, count `|` per form-feed-separated page. Compare `starts_by_page` in `reconciliation.json`; the last page has zero. SHA-256 is recorded in reconciliation and package manifest. The extractor preserves trimmed per-line source text and page numbers plus joined original_definition. It normalizes extraction whitespace only; no published-definition corrections are applied. The source PDF is the authoritative evidence of typographic emphasis and punctuation. Review extraction against rendered source, especially cross-page boundaries, hyphenation, external quotations, compound names, dates, and text formatting. The visual review in this preparation checked the full-page contact sheet and examined extracted samples, not every definition at publication quality.

## Approved disposition policy

1. Preserve all 309 source records. Redirect only pure synonyms and acronyms with an unambiguous target and no additional or unresolved relationship that would be lost. Retain other entries independently. No cycles, self-redirects, broken targets or omissions.
2. Link exact source cross-references and clearly evidenced acronym/title and line-wrap variants. Leave remaining ambiguous references readable and unlinked. No inferred conceptual equivalence. Generate a final improvement register for Doug; do not delay publication.
3. Preserve original definition and source pages. Technical corrections to extraction or verified layout artifacts must be traceable. Do not rewrite or reapprove the original glossary. Preserve external attributions and meaning-bearing formatting.
4. `python recovery/finalize.py` deterministically generates the included publication baseline from the extracted source data, with explicit nonsemantic variant mappings. Four alias candidates remain independent (Actionable Story, Definition of Ready (DoR), Flow Management Team and Swarm), avoiding loss of unresolved/additional relationships. The supplied baseline has 27 unlinked reference occurrences; the final build may resolve only mechanically verified cases. Keep a log of changes.

5. Verify the final generated data and route manifest reconcile all 309 source entries to canonical pages or redirects, report exact counts and all remaining unlinked references, and retain the improvement register. No approval gate for faithful technical derivation. Historical provenance improvement remains ongoing.
