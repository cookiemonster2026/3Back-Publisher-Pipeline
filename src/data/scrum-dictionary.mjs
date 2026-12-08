import dataset from "./scrum-dictionary.json" with { type: "json" };

const TERMSET_PATH = "/scrum-dictionary";
const INDEX_PATH = "/scrum-dictionary/index";
const SOURCE_PDF_PATH = "/downloads/3back-scrum-dictionary-source.pdf";

export const scrumDictionaryMetadata = Object.freeze(dataset.metadata);
export const scrumDictionaryEntries = Object.freeze(dataset.entries);
export const canonicalTerms = Object.freeze(scrumDictionaryEntries.filter((entry) => entry.status === "canonical"));
export const aliasTerms = Object.freeze(scrumDictionaryEntries.filter((entry) => entry.status === "alias"));

const byId = new Map(scrumDictionaryEntries.map((entry) => [entry.id, entry]));
const bySlug = new Map(canonicalTerms.map((entry) => [entry.slug, entry]));

const normalizePath = (path) => path === "/" ? "/" : path.replace(/\/+$/, "");
const canonicalPathFor = (entry) => normalizePath(entry.canonical_path);

export const dictionaryIndexEntries = Object.freeze(
	scrumDictionaryEntries
		.map((entry) => {
			const canonical = entry.status === "alias" ? byId.get(entry.is_synonym_of) : entry;
			if (!canonical) throw new Error(`Missing canonical dictionary target for ${entry.id}`);
			return Object.freeze({
				id: entry.id,
				label: entry.term,
				href: canonicalPathFor(canonical) + "/",
				canonicalLabel: canonical.term,
				isAlias: entry.status === "alias",
			});
		})
		.sort((left, right) => left.label.localeCompare(right.label, "en", { sensitivity: "base" })),
);

export const dictionaryGroups = Object.freeze(
	Object.entries(Object.groupBy(dictionaryIndexEntries, (entry) => entry.label.match(/[A-Za-z]/)?.[0].toUpperCase() ?? "#"))
		.sort(([left], [right]) => left.localeCompare(right))
		.map(([letter, entries]) => Object.freeze({ letter, entries: Object.freeze(entries ?? []) })),
);

export const dictionaryLetters = Object.freeze(dictionaryGroups.map(({ letter }) => letter));

export function getDictionaryTerm(slug) {
	return bySlug.get(slug);
}

export function getDictionaryEntry(id) {
	return byId.get(id);
}

export function resolvedReferences(entry, field) {
	return entry[field]
		.filter((reference) => reference.status === "resolved" && reference.target_id)
		.map((reference) => ({ ...reference, target: byId.get(reference.target_id) }))
		.filter((reference) => reference.target?.status === "canonical");
}

export function referencedIn(entry) {
	return entry.referenced_in
		.map((id) => byId.get(id))
		.filter((candidate) => candidate?.status === "canonical")
		.sort((left, right) => left.term.localeCompare(right.term, "en", { sensitivity: "base" }));
}

export function definitionPresentation(entry) {
	const clause = entry.source_reference_clause?.trim() ?? "";
	const definition = clause && entry.published_definition.endsWith(clause)
		? entry.published_definition.slice(0, -clause.length).trim()
		: entry.published_definition;
	const numbered = definition.match(/^1\)\s/)
		? definition.split(/\s+(?=\d+\)\s)/).map((item) => item.replace(/^\d+\)\s*/, ""))
		: null;
	return { definition, clause, numbered };
}

function dictionaryStructuredData(siteOrigin, entry) {
	const path = canonicalPathFor(entry);
	const url = `${siteOrigin}${path}/`;
	return {
		"@context": "https://schema.org",
		"@graph": [
			{
				"@type": "WebPage",
				"@id": `${url}#webpage`,
				url,
				name: entry.term,
				description: entry.summary,
				inLanguage: "en-US",
				isPartOf: { "@id": `${siteOrigin}/#website` },
				publisher: { "@id": `${siteOrigin}/#organization` },
				mainEntity: { "@id": `${url}#term` },
				isBasedOn: { "@id": `${siteOrigin}${SOURCE_PDF_PATH}#source` },
			},
			{
				"@type": "DefinedTerm",
				"@id": `${url}#term`,
				name: entry.term,
				url,
				termCode: entry.id,
				description: entry.summary,
				inDefinedTermSet: { "@id": `${siteOrigin}${TERMSET_PATH}/#termset` },
			},
			{
				"@type": "CreativeWork",
				"@id": `${siteOrigin}${SOURCE_PDF_PATH}#source`,
				name: "3Back Scrum Dictionary source glossary",
				url: `${siteOrigin}${SOURCE_PDF_PATH}`,
				publisher: { "@id": `${siteOrigin}/#organization` },
			},
		],
	};
}

export function createScrumDictionarySeoEntries(siteOrigin) {
	const termSetId = `${siteOrigin}${TERMSET_PATH}/#termset`;
	const sourceId = `${siteOrigin}${SOURCE_PDF_PATH}#source`;
	const homeDescription = "Explore 3Back's Scrum Dictionary, its history and the distinctions collected through decades of professional practice.";
	const indexDescription = "Browse 3Back's Scrum Dictionary alphabetically, with direct links to definitions, related terms and synonyms.";
	const shared = (path, title, description, structuredData) => ({
		status: "complete",
		path,
		title,
		description,
		indexability: "index, follow",
		social: { title, description, type: "website" },
		structuredData,
	});
	const entries = {
		[TERMSET_PATH]: shared(TERMSET_PATH, "Scrum Dictionary | 3Back", homeDescription, {
			"@context": "https://schema.org",
			"@graph": [
				{
					"@type": "WebPage",
					"@id": `${siteOrigin}${TERMSET_PATH}/#webpage`,
					url: `${siteOrigin}${TERMSET_PATH}/`,
					name: "Scrum Dictionary",
					description: homeDescription,
					inLanguage: "en-US",
					isPartOf: { "@id": `${siteOrigin}/#website` },
					publisher: { "@id": `${siteOrigin}/#organization` },
					mainEntity: { "@id": termSetId },
				},
				{
					"@type": "DefinedTermSet",
					"@id": termSetId,
					name: "Scrum Dictionary",
					url: `${siteOrigin}${TERMSET_PATH}/`,
					description: homeDescription,
					publisher: { "@id": `${siteOrigin}/#organization` },
					contributor: [
						{ "@type": "Person", name: "Dan Rawsthorne" },
						{ "@type": "Person", name: "Doug Shimp" },
					],
					isBasedOn: { "@id": sourceId },
					hasDefinedTerm: canonicalTerms.map((entry) => ({ "@id": `${siteOrigin}${canonicalPathFor(entry)}/#term` })),
				},
				{
					"@type": "CreativeWork",
					"@id": sourceId,
					name: "3Back Scrum Dictionary source glossary",
					url: `${siteOrigin}${SOURCE_PDF_PATH}`,
					publisher: { "@id": `${siteOrigin}/#organization` },
				},
			],
		}),
		[INDEX_PATH]: shared(INDEX_PATH, "Scrum Dictionary Index | 3Back", indexDescription, {
			"@context": "https://schema.org",
			"@type": "CollectionPage",
			"@id": `${siteOrigin}${INDEX_PATH}/#webpage`,
			url: `${siteOrigin}${INDEX_PATH}/`,
			name: "Scrum Dictionary Index",
			description: indexDescription,
			inLanguage: "en-US",
			isPartOf: { "@id": `${siteOrigin}/#website` },
			publisher: { "@id": `${siteOrigin}/#organization` },
			mainEntity: {
				"@type": "ItemList",
				numberOfItems: dictionaryIndexEntries.length,
				itemListElement: dictionaryIndexEntries.map((entry, index) => ({
					"@type": "ListItem",
					position: index + 1,
					name: entry.label,
					url: `${siteOrigin}${normalizePath(entry.href)}/`,
				})),
			},
		}),
	};

	for (const entry of canonicalTerms) {
		const path = canonicalPathFor(entry);
		const title = `${entry.term} | 3Back Scrum Dictionary`;
		entries[path] = shared(path, title, entry.summary, dictionaryStructuredData(siteOrigin, entry));
	}
	return entries;
}

export const SCRUM_DICTIONARY_SOURCE_PDF = SOURCE_PDF_PATH;
