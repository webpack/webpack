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
		path.join(
			__dirname,
			"../../fixtures/markdown/_shared/markdown-corpus-policy.json"
		),
		"utf8"
	)
);
/** @type {{ revision: string, verification: string, cases: { fixture: string, cmarkHtml: string, micromarkHtml: string }[] }} */
const boundaryPolicies = JSON.parse(
	fs.readFileSync(
		path.join(
			__dirname,
			"../../fixtures/markdown/_shared/reference-boundary-policy.json"
		),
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
	/** @type {Awaited<ReturnType<typeof loadMarkdownReference>>["parserDifference"]} */
	let parserDifference = () => {
		throw new Error("Reference parser was not loaded");
	};
	/** @type {Awaited<ReturnType<typeof loadMarkdownReference>>["compare"]} */
	let compareReference = () => {
		throw new Error("Reference comparer was not loaded");
	};
	/** @type {(source: string, options: MarkdownParseOptions) => string} */
	let renderReference = () => {
		throw new Error("Reference renderer was not loaded");
	};
	/** @type {(source: string, options: MarkdownParseOptions) => string} */
	let renderProfile = () => {
		throw new Error("Profile renderer was not loaded");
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
		parserDifference = reference.parserDifference;
		compareReference = reference.compare;
		renderReference = reference.render;
		renderProfile = reference.renderProfile;
		renderPublished = reference.renderPublished;
		canonicalHtml = reference.canonicalHtml;
	});
	it.each([
		"review-rule-three-consumed-run",
		"review-definition-title-parentheses",
		"review-list-html-lazy-fence",
		"reference-inline-code-continuation-spaces"
	])(
		"rejects micromark's incorrect tree for the independent %s profile",
		(name) => {
			const source = fixture("markdown", name);
			const raw = parseReference(source, {});
			expect(parserDifference(source, raw, {})).not.toBeNull();
			expect(parserDifference(source, toMdast(source), {})).toBeNull();
			expect(renderProfile(source, {})).toBe(
				compareReference(source, toMdast(source), {}).html
			);
			expect(renderProfile(source, {})).not.toBe(renderReference(source, {}));
		}
	);

	it("keeps code whitespace significant in the published HTML comparison", () => {
		const html = loadMarkdownCorpus().cases[0].html;
		expect(canonicalHtml(html)).not.toBe(
			canonicalHtml(html.replace("foo", "foo "))
		);
	});
	it("keeps URLs significant in the published HTML comparison", () => {
		const source = fixture(
			"markdown",
			"reference-entity-escaped-ampersand-url"
		);
		expect(renderProfile(source, {})).toBe(renderReference(source, {}));
		const html = renderReference(source, {});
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
	it("verifies indented-code boundaries without changing the raw reference", () => {
		const source = fixture("markdown", "spec-gfm-nested-list-check-state");
		const options = /** @type {const} */ ({ dialect: "gfm" });
		const actual = toMdast(source, options);
		expect(
			mdastFirstDiff(actual, parseReference(source, options))
		).not.toBeNull();
		expect(parserDifference(source, actual, options)).toBeNull();
		expect(
			parserDifference(source, actual, { ...options, frontmatter: true })
		).not.toBeNull();
	});
	it("rejects a tree error across many CRLF blank lines", () => {
		const source = fixture("markdown", "spec-oracle-boundary-blank-lines");
		const actual = toMdast(source);
		if (actual.children === undefined) {
			throw new Error("Root children are missing");
		}
		const changed = {
			...actual,
			children: actual.children.map((node, index) =>
				index === 1
					? { ...node, children: [{ type: "text", value: "changed text" }] }
					: node
			)
		};
		expect(parserDifference(source, changed, {})).not.toBeNull();
	});
	it.each([0, 1])(
		"keeps the raw mismatch for a candidate with %s root children",
		(count) => {
			const source = fixture("markdown", "review-reference-short-candidate");
			const actual = toMdast(source);
			if (actual.children === undefined) {
				throw new Error("Root children are missing");
			}
			const candidate = {
				...actual,
				children: actual.children.slice(0, count)
			};
			const expected = parseReference(source, {});
			const difference = mdastFirstDiff(candidate, expected);
			expect(difference).not.toBeNull();
			const compared = compareReference(source, candidate, {});
			expect(compared.difference).toBe(difference);
			expect(compared.tree).toEqual(expected);
			expect(compared.html).toBe(renderReference(source, {}));
		}
	);
	it.each([
		"_shared/oracle-boundary-definition",
		"_shared/oracle-boundary-nested-definition",
		"_shared/oracle-boundary-later-definition",
		"_shared/oracle-boundary-html-prefix"
	])(
		"declines isolated parsing across global or HTML context in %s",
		(name) => {
			const source = fixture("markdown", name);
			const actual = toMdast(source);
			const raw = mdastFirstDiff(actual, parseReference(source, {}));
			expect(raw).not.toBeNull();
			expect(parserDifference(source, actual, {})).toBe(raw);
			expect(compareReference(source, actual, {}).html).toBe(
				renderReference(source, {})
			);
		}
	);
	it("keeps boundary HTML policies pinned to their independent renderer", () => {
		const source = loadMarkdownCorpus().sources.find(
			(entry) => entry.id === "gfm"
		);
		expect(boundaryPolicies.revision).toBe(source && source.revision);
		expect(boundaryPolicies.verification).not.toBe("");
	});
	it.each(boundaryPolicies.cases)(
		"matches pinned cmark HTML for $fixture",
		(policy) => {
			const source = fixture("markdown", policy.fixture);
			const options = /** @type {const} */ ({ dialect: "gfm" });
			const actual = toMdast(source, options);
			expect(renderReference(source, options)).toBe(policy.micromarkHtml);
			expect(policy.micromarkHtml).not.toBe(policy.cmarkHtml);
			expect(compareReference(source, actual, options).html).toBe(
				policy.cmarkHtml
			);
		}
	);
	it("keeps changed text significant in the boundary HTML profile", () => {
		const source = fixture(
			"markdown",
			"spec-paragraph-nested-list-interruption"
		);
		const changed = fixture("markdown", "_shared/oracle-boundary-changed-text");
		const actual = toMdast(source);
		expect(compareReference(changed, actual, {}).difference).not.toBeNull();
		expect(compareReference(changed, actual, {}).html).not.toBe(
			compareReference(source, actual, {}).html
		);
	});
	it("rejects an unresolved prefix when a fresh suffix exposes a definition", () => {
		const source = fixture(
			"markdown",
			"_shared/oracle-boundary-emergent-definition"
		);
		const actual = toMdast(source);
		if (actual.children === undefined) {
			throw new Error("Root children are missing");
		}
		expect(
			actual.children[0].children && actual.children[0].children[0].type
		).toBe("linkReference");
		const wrong = {
			...actual,
			children: [
				{
					type: "paragraph",
					children: [{ type: "text", value: "[text][id]" }]
				},
				...actual.children.slice(1)
			]
		};
		expect(parserDifference(source, wrong, {})).not.toBeNull();
		expect(compareReference(source, wrong, {}).html).toBe(
			renderReference(source, {})
		);
	});
	it("does not split a non-interrupting ordered marker from its paragraph", () => {
		const source = fixture(
			"markdown",
			"spec-paragraph-interruption-boundary-control"
		);
		const actual = toMdast(source);
		const wrong = {
			type: "root",
			children: [
				...(toMdast(fixture("markdown", "_shared/oracle-line-paragraph"))
					.children || []),
				...(toMdast(fixture("markdown", "_shared/oracle-line-ordered-two"))
					.children || []),
				...(toMdast(fixture("markdown", "_shared/oracle-line-nested-list"))
					.children || [])
			]
		};
		expect(parserDifference(source, actual, {})).toBeNull();
		expect(parserDifference(source, wrong, {})).not.toBeNull();
	});
	it.each(["code", "start", "text", "checked"])(
		"keeps %s differences significant at an indented-code boundary",
		(field) => {
			const source = fixture("markdown", "spec-gfm-nested-list-check-state");
			const options = /** @type {const} */ ({ dialect: "gfm" });
			/**
			 * @param {import("../../helpers/markdownMdast").MdastNode} node a native node
			 * @returns {import("../../helpers/markdownMdast").MdastNode} a tree with one deliberate semantic error
			 */
			const change = (node) => ({
				...node,
				...(field === "code" && node.type === "code"
					? { value: "changed code" }
					: {}),
				...(field === "start" && node.type === "list" && node.start === 2
					? { start: 3 }
					: {}),
				...(field === "text" && node.type === "text"
					? { value: "changed text" }
					: {}),
				...(field === "checked" && node.type === "listItem"
					? { checked: true }
					: {}),
				children:
					node.children === undefined ? undefined : node.children.map(change)
			});
			expect(
				parserDifference(source, change(toMdast(source, options)), options)
			).not.toBeNull();
		}
	);
	const boundaryCases = /** @type {const} */ ([
		["spec-paragraph-nested-list-interruption", 3, 2],
		["spec-gfm-nested-list-check-state", 3, 2],
		["spec-indented-code-ordered-two", 1, 0],
		["spec-indented-code-nested-two", 2, 1],
		["spec-indented-code-empty-marker", 2, 1]
	]);
	it.each(boundaryCases)(
		"keeps the pinned cmark list structure for %s",
		(name, nativeLists, referenceLists) => {
			const source = fixture("markdown", name);
			/**
			 * @param {import("mdast").Nodes | import("../../helpers/markdownMdast").MdastNode} node a semantic tree
			 * @returns {number} its list count
			 */
			const countLists = (node) => {
				let count = node.type === "list" ? 1 : 0;
				if ("children" in node && node.children !== undefined) {
					for (const child of node.children) count += countLists(child);
				}
				return count;
			};
			// cmark-gfm 7fe8904, CommonMark list items: only paragraphs restrict starts.
			expect(countLists(toMdast(source))).toBe(nativeLists);
			// A dependency fix makes this policy stale instead of silently retaining it.
			expect(countLists(parseReference(source, {}))).toBe(referenceLists);
		}
	);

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
			const diff = parserDifference(source, actual, options);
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
			const actual = toMdast(source, options);
			expect(
				mdastEqual(
					compareReference(code, actual, options).tree,
					compareReference(source, actual, options).tree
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
				const actual = toMdast(source, options);
				expect(compareReference(code, actual, options).html).toBe(
					compareReference(source, actual, options).html
				);
			});
		}
	}
});
