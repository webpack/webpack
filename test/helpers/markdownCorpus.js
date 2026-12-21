"use strict";

const { createHash } = require("crypto");
const fs = require("fs");
const path = require("path");

/** @typedef {"commonmark" | "gfm"} MarkdownCorpusName */

/**
 * One immutable upstream specification and its license.
 * @typedef {object} MarkdownCorpusSource
 * @property {MarkdownCorpusName} id the specification's corpus name and dialect
 * @property {string} repository the upstream repository URL
 * @property {string} version the upstream release
 * @property {string} revision the release's commit
 * @property {string} file the specification's repository-relative path
 * @property {string} sha256 the specification's original byte digest
 * @property {number} count every example, including upstream-disabled examples
 * @property {string} attribution the specification's attribution
 * @property {string} license the specification's license identifier
 * @property {string} licenseUrl the specification's license URL
 * @property {string} licenseFile the license's repository-relative path
 * @property {string} licenseSha256 the license's original byte digest
 * @property {string} vendoredLicense the license's path relative to test/fixtures
 */

/**
 * One upstream example, retaining its input, published output and flags.
 * @typedef {object} MarkdownCorpusCase
 * @property {MarkdownCorpusName} source the specification it came from
 * @property {number} example the upstream example number
 * @property {string} section the upstream section title
 * @property {number} startLine the opening delimiter's one-based line
 * @property {number} endLine the closing delimiter's one-based line
 * @property {string[]} extensions upstream flags, including `disabled`
 * @property {string} markdown the example's Markdown input
 * @property {string} html the specification's expected HTML
 */

/**
 * The recorded specifications, extraction rule and examples.
 * @typedef {object} MarkdownCorpus
 * @property {MarkdownCorpusSource[]} sources the immutable upstream pins
 * @property {string} transform the extraction's changes to upstream content
 * @property {MarkdownCorpusCase[]} cases every example, in upstream order
 */

const ROOT = path.resolve(__dirname, "../..");
const FIXTURES = path.join(ROOT, "test/fixtures");
const CORPUS_FILE = path.join(
	FIXTURES,
	"markdown/_shared/markdown-corpus.json"
);
const TRANSFORM =
	"Extract examples; replace U+2192 with U+0009 in Markdown and HTML, as upstream's test collector does.";

/** @type {MarkdownCorpusSource[]} */
const SOURCES = [
	{
		id: "commonmark",
		repository: "https://github.com/commonmark/commonmark-spec",
		version: "0.31.2",
		revision: "9103e341a973013013bb1a80e13567007c5cef6f",
		file: "spec.txt",
		sha256: "257c41ad946f7a1414a499aca402a1aa8fdac3678532266611348c1cf54f4b80",
		count: 652,
		attribution: "CommonMark specification by John MacFarlane and contributors",
		license: "CC-BY-SA-4.0",
		licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
		licenseFile: "LICENSE",
		licenseSha256:
			"3e4806ba6f20073e8ce40da5a0c4b59f7f44287965f538e195a4d734d833557b",
		vendoredLicense: "markdown/_shared/commonmark-spec/LICENSE"
	},
	{
		id: "gfm",
		repository: "https://github.com/github/cmark-gfm",
		version: "0.29.0.gfm.14",
		revision: "7fe8904ee31fa24b772ae565c4908b1394850de6",
		file: "test/spec.txt",
		sha256: "7d8e5814befec287ac116786d81ff14e0adc9b13295b4494649e995408fd871c",
		count: 672,
		attribution:
			"GitHub Flavored Markdown specification by GitHub, based on John MacFarlane's CommonMark specification",
		license: "CC-BY-SA-4.0",
		licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0/",
		licenseFile: "COPYING",
		licenseSha256:
			"c22e885f33b821bddb24cf007145e5540655b6c0f403e49e6c76a93c28e6d9a9",
		vendoredLicense: "markdown/_shared/cmark-gfm/COPYING"
	}
];

/**
 * @param {MarkdownCorpusSource} source an upstream pin
 * @returns {string} its local checkout, named by its exact revision
 */
const checkoutFor = (source) =>
	path.join(
		ROOT,
		"node_modules/.cache",
		`${source.repository.slice(source.repository.lastIndexOf("/") + 1)}-${
			source.revision
		}`
	);

/**
 * Extract upstream's 32-backtick examples without executing upstream code.
 * @param {string} spec the original specification text
 * @param {MarkdownCorpusName} source the specification's corpus name
 * @returns {MarkdownCorpusCase[]} every example, including disabled ones
 */
const collectMarkdownCases = (spec, source) => {
	/** @type {MarkdownCorpusCase[]} */
	const cases = [];
	const lines = spec.match(/[^\n]*\n|[^\n]+$/g) || [];
	const delimiter = "`".repeat(32);
	let state = 0;
	let section = "";
	let start = 0;
	/** @type {string[]} */
	let extensions = [];
	/** @type {string[]} */
	let markdown = [];
	/** @type {string[]} */
	let html = [];
	for (let index = 0; index < lines.length; index++) {
		const line = lines[index];
		const trimmed = line.trim();
		if (state === 0) {
			const opening = /^`{32} example(?:[ \t]+(.*))?$/.exec(trimmed);
			if (opening) {
				state = 1;
				start = index + 1;
				extensions = opening[1] ? opening[1].split(/\s+/) : [];
				markdown = [];
				html = [];
			} else if (/^#+ /.test(line)) {
				section = line.replace(/^#+ /, "").trim();
			}
		} else if (state === 1 && trimmed === ".") {
			state = 2;
		} else if (trimmed === delimiter) {
			if (state !== 2) {
				throw new Error(
					`${source}: example at line ${start} has no HTML separator`
				);
			}
			cases.push({
				source,
				example: cases.length + 1,
				section,
				startLine: start,
				endLine: index + 1,
				extensions,
				markdown: markdown.join("").replace(/\u2192/g, "\t"),
				html: html.join("").replace(/\u2192/g, "\t")
			});
			state = 0;
		} else {
			(state === 1 ? markdown : html).push(line);
		}
	}
	if (state !== 0) {
		throw new Error(`${source}: unterminated example at line ${start}`);
	}
	return cases;
};

/**
 * @param {string} file a pinned file
 * @param {string} expected its original byte digest
 * @returns {Buffer} its verified contents
 */
const readPinned = (file, expected) => {
	const contents = fs.readFileSync(file);
	if (createHash("sha256").update(contents).digest("hex") !== expected) {
		throw new Error(`Markdown corpus source digest differs: ${file}`);
	}
	return contents;
};

/**
 * @param {MarkdownCorpusSource} source an upstream pin
 * @returns {{ cases: MarkdownCorpusCase[], license: Buffer }} its verified examples and license
 */
const collectCheckout = (source) => {
	const checkout = checkoutFor(source);
	const spec = readPinned(path.join(checkout, source.file), source.sha256);
	const license = readPinned(
		path.join(checkout, source.licenseFile),
		source.licenseSha256
	);
	const cases = collectMarkdownCases(spec.toString("utf8"), source.id);
	if (cases.length !== source.count) {
		throw new Error(
			`${source.id}: expected ${source.count} examples, got ${cases.length}`
		);
	}
	return { cases, license };
};

/**
 * Keep each upstream example on one line, as the Acorn corpus does.
 * @param {MarkdownCorpus} corpus the recorded examples and provenance
 * @returns {string} deterministic JSON with a final newline
 */
const renderMarkdownCorpus = (corpus) =>
	[
		"{",
		'"sources": [',
		corpus.sources.map((source) => JSON.stringify(source)).join(",\n"),
		"],",
		`"transform": ${JSON.stringify(corpus.transform)},`,
		'"cases": [',
		corpus.cases.map((testCase) => JSON.stringify(testCase)).join(",\n"),
		"]",
		"}",
		""
	].join("\n");

/**
 * Read the vendored corpus offline and check its pins, numbering and licenses.
 * @returns {MarkdownCorpus} every recorded example and its provenance
 */
const loadMarkdownCorpus = () => {
	/** @type {MarkdownCorpus} */
	const corpus = JSON.parse(fs.readFileSync(CORPUS_FILE, "utf8"));
	if (
		JSON.stringify(corpus.sources) !== JSON.stringify(SOURCES) ||
		corpus.transform !== TRANSFORM ||
		corpus.cases.length !==
			SOURCES.reduce((sum, source) => sum + source.count, 0)
	) {
		throw new Error("Markdown corpus provenance differs from its pins");
	}
	for (const source of SOURCES) {
		const cases = corpus.cases.filter(
			(testCase) => testCase.source === source.id
		);
		if (
			cases.length !== source.count ||
			cases.some((testCase, index) => testCase.example !== index + 1)
		) {
			throw new Error(
				`${source.id}: Markdown corpus examples are missing or reordered`
			);
		}
		readPinned(
			path.join(FIXTURES, source.vendoredLicense),
			source.licenseSha256
		);
	}
	return corpus;
};

/**
 * Check every locally available pinned checkout against the vendored corpus.
 * @returns {void}
 */
const checkMarkdownCorpus = () => {
	const corpus = loadMarkdownCorpus();
	for (const source of SOURCES) {
		if (!fs.existsSync(checkoutFor(source))) continue;
		const { cases } = collectCheckout(source);
		const recorded = corpus.cases.filter(
			(testCase) => testCase.source === source.id
		);
		if (JSON.stringify(cases) !== JSON.stringify(recorded)) {
			throw new Error(
				`${source.id}: Markdown corpus differs from its pinned checkout`
			);
		}
	}
};

/**
 * Refresh only from local pinned checkouts, after explicit update opt-in.
 * @returns {MarkdownCorpus} the newly recorded corpus
 */
const updateMarkdownCorpus = () => {
	if (process.env.WEBPACK_UPDATE_MARKDOWN_CORPUS !== "1") {
		throw new Error(
			"Set WEBPACK_UPDATE_MARKDOWN_CORPUS=1 to update the Markdown corpus"
		);
	}
	const collected = SOURCES.map((source) => collectCheckout(source));
	/** @type {MarkdownCorpusCase[]} */
	const cases = [];
	for (const entry of collected) cases.push(...entry.cases);
	/** @type {MarkdownCorpus} */
	const corpus = {
		sources: SOURCES,
		transform: TRANSFORM,
		cases
	};
	for (let index = 0; index < SOURCES.length; index++) {
		const destination = path.join(FIXTURES, SOURCES[index].vendoredLicense);
		fs.mkdirSync(path.dirname(destination), { recursive: true });
		fs.writeFileSync(destination, collected[index].license);
	}
	fs.writeFileSync(CORPUS_FILE, renderMarkdownCorpus(corpus));
	return corpus;
};

module.exports = {
	CORPUS_FILE,
	SOURCES,
	checkMarkdownCorpus,
	checkoutFor,
	collectMarkdownCases,
	loadMarkdownCorpus,
	renderMarkdownCorpus,
	updateMarkdownCorpus
};
