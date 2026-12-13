"use strict";

const fs = require("fs");
const path = require("path");
const { markdown } = require("webpack");
const { fixture, fixtures, unexplained } = require("../../helpers/fixture");
const {
	toMdast,
	mdastEqual,
	mdastFirstDiff
} = require("../../helpers/markdownMdast");

const { loadMarkdownReference } = require("../../helpers/markdownReference");
const {
	loadMarkdownCorpus,
	checkMarkdownCorpus,
	updateMarkdownCorpus
} = require("../../helpers/markdownCorpus");

/** @typedef {import("../../../lib/markdown/syntax-parser").MarkdownParseOptions} MarkdownParseOptions */
/** @typedef {import("../../helpers/markdownCorpus").MarkdownCorpusCase} MarkdownCorpusCase */
/** @typedef {{ example: number, reason: string, provenance: string, publishedHtml: string, referenceHtml: string }} MarkdownCorpusPolicy */

/** @type {{ source: "gfm", revision: string, reference: string, cases: MarkdownCorpusPolicy[] }} */
const corpusPolicies = JSON.parse(
	fs.readFileSync(
		path.join(__dirname, "../../fixtures/markdown-corpus-policy.json"),
		"utf8"
	)
);

// The reference packages are ESM and require a modern Node VM module loader.
const testReference =
	Number(process.versions.node.split(".")[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined
		? describe
		: describe.skip;

testReference("Markdown reference fidelity", () => {
	/** @type {(source: string, options: MarkdownParseOptions) => import("mdast").Root} */
	let parseReference = () => {
		throw new Error("Reference parser was not loaded");
	};
	/** @type {(source: string, options: MarkdownParseOptions) => string} */
	let renderReference = () => {
		throw new Error("Reference renderer was not loaded");
	};
	/** @type {(testCase: MarkdownCorpusCase) => string} */
	let renderPublished = () => {
		throw new Error("Published renderer was not loaded");
	};
	/** @type {(html: string) => string} */
	let canonicalHtml = () => {
		throw new Error("HTML reference was not loaded");
	};

	beforeAll(async () => {
		const reference = await loadMarkdownReference();
		parseReference = reference.parse;
		renderReference = reference.render;
		renderPublished = reference.renderPublished;
		canonicalHtml = reference.canonicalHtml;
	});

	it("keeps code whitespace significant in the published HTML comparison", () => {
		const html = loadMarkdownCorpus().cases[0].html;
		expect(canonicalHtml(html)).not.toBe(
			canonicalHtml(html.replace("foo", "foo "))
		);
	});
	it("keeps URLs significant in the published HTML comparison", () => {
		const html = renderReference(
			fixture("markdown", "reference-entity-escaped-ampersand-url"),
			{}
		);
		expect(canonicalHtml(html)).not.toBe(
			canonicalHtml(html.replace('href="', 'href="changed'))
		);
	});
	it("ignores only table layout whitespace in the published HTML comparison", () => {
		const html = renderReference(
			fixture("markdown", "reference-gfm-table-inline-code-gap"),
			{ dialect: "gfm" }
		);
		expect(canonicalHtml(html)).toBe(
			canonicalHtml(html.replace("<tbody>", "<tbody>\n\t"))
		);
	});

	describe("CommonMark/GFM specification corpus", () => {
		const corpus =
			process.env.WEBPACK_UPDATE_MARKDOWN_CORPUS === "1"
				? updateMarkdownCorpus()
				: loadMarkdownCorpus();
		it("keeps every example from the pinned upstream sources", () => {
			checkMarkdownCorpus();
			expect(corpus.cases.length).toBe(1324);
		});
		it("keeps renderer policies tied to the pinned published examples", () => {
			const source = corpus.sources.find(
				(entry) => entry.id === corpusPolicies.source
			);
			expect(corpusPolicies.revision).toBe(source && source.revision);
			expect(corpusPolicies.reference).not.toBe("");
			/** @type {Set<number>} */
			const seen = new Set();
			for (const policy of corpusPolicies.cases) {
				const testCase = corpus.cases.find(
					(entry) =>
						entry.source === corpusPolicies.source &&
						entry.example === policy.example
				);
				expect(testCase).toBeDefined();
				expect(policy.publishedHtml).toBe(testCase && testCase.html);
				expect(policy.reason).not.toBe("");
				expect(policy.provenance).toContain(corpusPolicies.revision);
				expect(seen.has(policy.example)).toBe(false);
				seen.add(policy.example);
			}
		});
		for (const testCase of corpus.cases) {
			const label = `${testCase.source} example ${testCase.example}: ${testCase.section}`;
			const options = { dialect: testCase.source };
			it(`${label} matches the reference parser`, () => {
				expect(
					mdastFirstDiff(
						toMdast(testCase.markdown, options),
						parseReference(testCase.markdown, options)
					)
				).toBeNull();
			});
			it(`${label} agrees with the published HTML`, () => {
				const actual = renderPublished(testCase);
				const policy =
					testCase.source === corpusPolicies.source
						? corpusPolicies.cases.find(
								(entry) => entry.example === testCase.example
							)
						: undefined;
				if (policy === undefined) {
					expect(canonicalHtml(actual)).toBe(canonicalHtml(testCase.html));
					return;
				}
				expect(testCase.html).toBe(policy.publishedHtml);
				expect(actual).toBe(policy.referenceHtml);
				expect(canonicalHtml(actual)).not.toBe(canonicalHtml(testCase.html));
			});
			for (const mode of /** @type {const} */ ([
				"beautify",
				"minify",
				"copy"
			])) {
				it(`${label} preserves micromark HTML in ${mode} mode`, () => {
					const processor = new markdown.syntax.SourceProcessor();
					const { code } =
						mode === "copy"
							? processor.process(testCase.markdown, {
									...options,
									mode: "copy"
								})
							: processor.process(testCase.markdown, { ...options, mode });
					expect(renderReference(code, options)).toBe(
						renderReference(testCase.markdown, options)
					);
				});
			}
		}
	});

	for (const { name, dir, source, expected } of fixtures("markdown")) {
		const compare = path.join(dir, "compare.json");
		const options = /** @type {MarkdownParseOptions} */ (
			fs.existsSync(compare) ? JSON.parse(fs.readFileSync(compare, "utf8")) : {}
		);
		it(`${name} matches the reference parser`, () => {
			const actual = toMdast(source, options);
			const reference = parseReference(source, options);
			const diff = mdastFirstDiff(actual, reference);
			expect(
				unexplained(
					diff === null
						? []
						: [
								{
									preset: "reference",
									report: {
										relation: "reference",
										what: "parses otherwise",
										repro: diff
									}
								}
							],
					expected.filter((entry) => entry.relation === "reference"),
					source
				)
			).toEqual([]);
		});
		it(`${name} preserves the reference meaning when printed`, () => {
			const { code } = new markdown.syntax.SourceProcessor().process(source, {
				mode: "beautify",
				...options
			});
			expect(
				mdastEqual(
					parseReference(code, options),
					parseReference(source, options)
				)
			).toBe(true);
		});
		for (const mode of /** @type {const} */ (["beautify", "minify", "copy"])) {
			it(`${name} preserves micromark HTML in ${mode} mode`, () => {
				const processor = new markdown.syntax.SourceProcessor();
				// Copy has a separate overload from the language's print modes.
				const { code } =
					mode === "copy"
						? processor.process(source, { mode: "copy", ...options })
						: processor.process(source, { mode, ...options });
				expect(renderReference(code, options)).toBe(
					renderReference(source, options)
				);
			});
		}
	}
});
