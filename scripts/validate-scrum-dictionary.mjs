import { createHash } from "node:crypto";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { join, resolve } from "node:path";
import {
	aliasTerms,
	canonicalTerms,
	dictionaryIndexEntries,
	scrumDictionaryEntries,
	scrumDictionaryMetadata,
} from "../src/data/scrum-dictionary.mjs";
import { canonicalUrl, pageSeo } from "../src/seo/registry.mjs";

const args = new Map(process.argv.slice(2).flatMap((arg, index, values) => arg.startsWith("--") ? [[arg, values[index + 1]]] : []));
const environment = args.get("--environment");
const dist = resolve(args.get("--dist") ?? "dist");
if (!new Set(["production", "test"]).has(environment)) {
	console.error("Usage: node scripts/validate-scrum-dictionary.mjs --environment production|test [--dist dist]");
	process.exit(1);
}

const errors = [];
const expect = (condition, message) => { if (!condition) errors.push(message); };
const normalize = (path) => path === "/" ? "/" : path.replace(/\/+$/, "");
const sha256 = (path) => createHash("sha256").update(readFileSync(path)).digest("hex");
const htmlPath = (path) => join(dist, normalize(path).slice(1), "index.html");
const hrefs = (markup) => [...markup.matchAll(/\shref=["']([^"']+)["']/g)].map((match) => match[1]);

expect(existsSync(dist), `Built output does not exist: ${dist}`);
expect(scrumDictionaryEntries.length === 309, `Expected 309 source records, found ${scrumDictionaryEntries.length}.`);
expect(canonicalTerms.length === 263, `Expected 263 canonical terms, found ${canonicalTerms.length}.`);
expect(aliasTerms.length === 46, `Expected 46 aliases, found ${aliasTerms.length}.`);
expect(dictionaryIndexEntries.length === 309, `Expected 309 index entries, found ${dictionaryIndexEntries.length}.`);
expect(scrumDictionaryMetadata.sha256 === "bfb627848fe5e387f1136e8d720b7aec6f91451f20c6c24d4903fd5ea4608678", "Dataset source hash changed.");

const sourcePdf = resolve("docs/publishing/packages/scrum-dictionary/assets/Glossary _211026(1).pdf");
const publicPdf = resolve("public/downloads/3back-scrum-dictionary-source.pdf");
expect(sha256(sourcePdf) === scrumDictionaryMetadata.sha256, "Immutable source PDF does not match the approved hash.");
expect(sha256(publicPdf) === scrumDictionaryMetadata.sha256, "Public PDF is not byte-identical to the approved source.");

const ids = new Set();
const slugs = new Set();
const byId = new Map(scrumDictionaryEntries.map((entry) => [entry.id, entry]));
const incoming = new Map(canonicalTerms.map((entry) => [entry.id, new Set()]));

for (const entry of scrumDictionaryEntries) {
	expect(!ids.has(entry.id), `Duplicate source ID: ${entry.id}`);
	ids.add(entry.id);
	expect(!slugs.has(entry.slug), `Duplicate source slug: ${entry.slug}`);
	slugs.add(entry.slug);
	expect(entry.source_lines.map(({ text }) => text).join(" ") === entry.original_definition, `${entry.id}: source lines do not reproduce original_definition.`);
	expect(entry.source_pages.includes(entry.source_page), `${entry.id}: primary source page is absent from source_pages.`);
	expect(entry.status === "canonical" || entry.status === "alias", `${entry.id}: unexpected status ${entry.status}.`);
	if (entry.status === "canonical") {
		expect(entry.is_synonym_of === null, `${entry.id}: canonical entry has an alias target.`);
		expect(normalize(entry.canonical_path) === `/scrum-dictionary/${entry.slug}`, `${entry.id}: canonical path does not match slug.`);
	} else {
		const target = byId.get(entry.is_synonym_of);
		expect(target?.status === "canonical", `${entry.id}: alias target is missing or is not canonical.`);
		expect(normalize(entry.canonical_path) === normalize(target?.canonical_path ?? ""), `${entry.id}: alias canonical_path does not match its target.`);
		expect(entry.is_synonym_of !== entry.id, `${entry.id}: self-referential alias.`);
	}
	for (const reference of [...entry.see_also, ...entry.compare_to]) {
		if (reference.status === "resolved") {
			const target = byId.get(reference.target_id);
			expect(target?.status === "canonical", `${entry.id}: resolved reference ${reference.raw} lacks a canonical target.`);
			if (entry.status === "canonical" && target?.status === "canonical") incoming.get(target.id).add(entry.id);
		} else {
			expect(reference.status === "unlinked" && reference.target_id === null, `${entry.id}: unresolved reference ${reference.raw} is not safely unlinked.`);
		}
	}
}

for (const entry of canonicalTerms) {
	const actual = new Set(entry.referenced_in);
	const expected = incoming.get(entry.id);
	expect(actual.size === expected.size && [...actual].every((id) => expected.has(id)), `${entry.id}: referenced_in does not match reviewed forward links.`);
	expect(pageSeo[normalize(entry.canonical_path)]?.status === "complete", `${entry.id}: missing complete SEO registry entry.`);
}

const redirects = readFileSync(resolve("public/_redirects"), "utf8").split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
for (const alias of aliasTerms) {
	const expected = `/scrum-dictionary/${alias.slug}/ ${alias.canonical_path} 301`;
	expect(redirects.includes(expected), `${alias.id}: missing exact alias redirect ${expected}`);
}
for (const expected of ["/scrumdictionary/ /scrum-dictionary/ 301", "/the-scrum-dictionary/ /scrum-dictionary/ 301"]) {
	expect(redirects.includes(expected), `Missing legacy dictionary redirect: ${expected}`);
}

const builtRoutes = ["/scrum-dictionary", "/scrum-dictionary/index", ...canonicalTerms.map((entry) => normalize(entry.canonical_path))];
const builtRouteSet = new Set(builtRoutes);
for (const route of builtRoutes) {
	const file = htmlPath(route);
	expect(existsSync(file), `${route}: built HTML is missing.`);
	if (!existsSync(file)) continue;
	const markup = readFileSync(file, "utf8");
	const metadata = pageSeo[route];
	expect(Boolean(metadata), `${route}: SEO metadata is missing.`);
	expect(markup.includes(`<title>${metadata?.title}</title>`), `${route}: title does not match the registry.`);
	expect(markup.includes(`rel="canonical" href="${canonicalUrl(route)}"`), `${route}: canonical does not use the approved trailing slash.`);
	const expectedRobots = environment === "production" ? "index, follow" : "noindex, nofollow";
	expect(markup.includes(`name="robots" content="${expectedRobots}`), `${route}: robots is not ${expectedRobots} in ${environment}.`);
	expect(environment === "production" ? markup.includes("application/ld+json") : !markup.includes("application/ld+json"), `${route}: JSON-LD environment gate is wrong.`);
	for (const href of hrefs(markup)) {
		if (!href.startsWith("/scrum-dictionary/") || href.includes("#")) continue;
		const target = normalize(href);
		expect(builtRouteSet.has(target) || aliasTerms.some((alias) => `/scrum-dictionary/${alias.slug}` === target), `${route}: broken dictionary link ${href}`);
	}
}

for (const alias of aliasTerms) {
	expect(!existsSync(htmlPath(`/scrum-dictionary/${alias.slug}`)), `${alias.id}: alias unexpectedly generated an HTML page.`);
}

const indexMarkup = existsSync(htmlPath("/scrum-dictionary/index")) ? readFileSync(htmlPath("/scrum-dictionary/index"), "utf8") : "";
for (const entry of dictionaryIndexEntries) {
	expect(indexMarkup.includes(`href="${entry.href}"`), `Index omits ${entry.label} (${entry.id}).`);
}

const sitemapText = existsSync(dist)
	? readdirSync(dist).filter((name) => /^sitemap.*\.xml$/.test(name)).map((name) => readFileSync(join(dist, name), "utf8")).join("\n")
	: "";
for (const route of builtRoutes) {
	const url = canonicalUrl(route);
	expect(environment === "production" ? sitemapText.includes(`<loc>${url}</loc>`) : !sitemapText.includes(`<loc>${url}</loc>`), `${route}: sitemap inclusion is wrong for ${environment}.`);
}

for (const forbidden of ["Codex-Build-Package", "Meta-Specification", "Stage-4-SEO-Proposal", "Internal editorial instructions"]) {
	for (const route of builtRoutes) {
		const file = htmlPath(route);
		if (existsSync(file)) expect(!readFileSync(file, "utf8").includes(forbidden), `${route}: internal package text leaked (${forbidden}).`);
	}
}

if (errors.length) {
	console.error(`Scrum Dictionary validation failed with ${errors.length} error(s):`);
	for (const error of errors) console.error(`- ${error}`);
	process.exit(1);
}

console.log("Scrum Dictionary validation passed.");
console.log(`- Environment: ${environment}`);
console.log(`- Source records: ${scrumDictionaryEntries.length}`);
console.log(`- Canonical term pages: ${canonicalTerms.length}`);
console.log(`- Alias redirects: ${aliasTerms.length}`);
console.log(`- HTML routes: ${builtRoutes.length}`);
console.log(`- Source PDF SHA-256: ${scrumDictionaryMetadata.sha256}`);
