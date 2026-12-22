"use strict";

const fs = require("fs");
const path = require("path");
const { markdown } = require("webpack");
const {
	source: direct
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-direct/fixture");
const {
	source: joined
} = require("../../fixtures/markdown/_shared/review-deep-emphasis-joined/fixture");
const {
	source: buildLabelHtml
} = require("../../fixtures/markdown/review-label-html-bounded-search/fixture");
const {
	decodeMarkdownEntities,
	decodeMarkdownEscapes,
	readCharacterReference
} = require("../../../lib/markdown/decode-entities");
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

const { parser, SourceProcessor } = markdown.syntax;
const { NodeType } = parser;
// Source declarations include the internal state asserted by these tests.
const Parser =
	/** @type {typeof import("../../../lib/markdown/syntax-parser").Parser} */ (
		parser.Parser
	);
const Tokenizer =
	/** @type {typeof import("../../../lib/markdown/syntax-parser").Tokenizer} */ (
		parser.Tokenizer
	);

/** @typedef {import("../../../lib/markdown/syntax-parser").MarkdownProcessOptions} MarkdownProcessOptions */
/** @typedef {NonNullable<ReturnType<typeof parser.takeParsedTree>>} MarkdownTree */

/**
 * @returns {string} a fixture prefix ending inside an unclosed code fence
 */
const unclosedSource = () => {
	const source = fixture(
		"markdown",
		"atx-heading-paragraph-emphasis-and-fenced-code"
	);
	return source.slice(0, source.lastIndexOf("```"));
};

/**
 * @param {string} source Markdown source
 * @param {MarkdownProcessOptions["parseError"]=} parseError parse problem callback
 * @returns {string[]} parsed text values
 */
const readText = (source, parseError = () => {}) => {
	/** @type {string[]} */
	const values = [];
	new SourceProcessor()
		.use({
			[NodeType.Text](path) {
				const value = path.value();
				if (typeof value !== "string") {
					throw new Error("Expected a Markdown text value");
				}
				values.push(value);
			}
		})
		.process(source, { dialect: "gfm", parseError });
	return values;
};

describe("Markdown parser instance", () => {
	it.each([false, true])(
		"keeps deferred inlines across a nested error callback (throws: %s)",
		(throws) => {
			const source = unclosedSource();
			const nested = fixture("markdown", "nested-token-lists");
			const expected = readText(source);
			const failure = new Error("nested visitor failed");
			let callbacks = 0;
			const actual = readText(source, (_input, code) => {
				expect(code).toBe("unclosed-code-fence");
				callbacks++;
				const processor = new SourceProcessor().use({
					[NodeType.Text]() {
						if (throws) throw failure;
					}
				});
				if (throws) {
					expect(() => processor.process(nested)).toThrow(failure);
				} else {
					processor.process(nested);
				}
			});
			expect(callbacks).toBe(1);
			expect(expected.length).toBeGreaterThan(0);
			expect(actual).toEqual(expected);
		}
	);

	it("inherits the tokenizer and uses its reset for semantic parsing", () => {
		const source = unclosedSource();
		const nested = fixture("markdown", "nested-token-lists");
		const reset = Tokenizer.prototype.reset;
		/** @type {InstanceType<typeof Parser>[]} */
		const owners = [];
		const spy = jest.spyOn(Tokenizer.prototype, "reset").mockImplementation(
			/**
			 * @this {InstanceType<typeof Tokenizer>}
			 * @param {string} input source
			 * @param {number=} pos start offset
			 * @returns {InstanceType<typeof Tokenizer>} the reset tokenizer
			 */
			function resetForTest(input, pos) {
				const result = reset.call(this, input, pos);
				if (!(this instanceof Parser)) {
					throw new Error("Expected the active semantic parser");
				}
				owners.push(this);
				return result;
			}
		);
		try {
			expect(new Parser()).toBeInstanceOf(Tokenizer);
			let checked = false;
			parser.parseMarkdown(source, 7, {
				parseError: () => {
					const active = owners[owners.length - 1];
					expect(active).toBeInstanceOf(Parser);
					expect(active._source).toBe(source);
					expect(active._lines.length).toBeGreaterThan(0);
					expect(active._lineIndex).toBeGreaterThan(0);
					checked = true;
				}
			});
			expect(checked).toBe(true);
			expect(spy).toHaveBeenNthCalledWith(1, source, 7);
			readText(nested);
			expect(spy).toHaveBeenNthCalledWith(2, nested, 0);
			const failure = new Error("parse callback failed");
			expect(() =>
				parser.parseMarkdown(source, 0, {
					parseError: () => {
						throw failure;
					}
				})
			).toThrow(failure);
			for (const owner of owners) {
				expect(owner._source).toBe("");
				expect(owner._lines).toEqual([]);
				expect(owner._lineIndex).toBe(0);
				expect(owner._deferredInlines).toEqual([]);
			}
		} finally {
			spy.mockRestore();
		}
	});

	it("cleans up a failed parse and preserves direct callback entry guards", () => {
		const source = unclosedSource();
		const other = fixture("markdown", "nested-token-lists");
		const processor = new SourceProcessor();
		const { tree: kept } = processor.process(other, { tree: true });
		if (kept === undefined) throw new Error("Expected a kept tree");
		const failure = new Error("parse callback failed");
		let callbacks = 0;
		expect(() =>
			parser.parseMarkdown(source, 0, {
				parseError: () => {
					callbacks++;
					for (const call of [
						() => parser.parseMarkdown(other),
						() => parser.takeParsedTree(),
						() => parser.readParsedTree(kept),
						() => processor.process(other)
					]) {
						expect(call).toThrow(/parse's callback/);
					}
					throw failure;
				}
			})
		).toThrow(failure);
		expect(callbacks).toBe(1);
		parser.parseMarkdown(other);
		expect(readText(other).length).toBeGreaterThan(0);
		processor.process(kept);
	});

	it("decodes character references and escapes", () => {
		expect(decodeMarkdownEntities("a &amp; b")).toBe("a & b");
		expect(decodeMarkdownEntities("a & b")).toBe("a & b");
		expect(decodeMarkdownEntities("a &unknown; b")).toBe("a &unknown; b");
		expect(decodeMarkdownEntities("&#0;")).toBe("\uFFFD");
		expect(decodeMarkdownEntities("&#x110000;")).toBe("\uFFFD");
		expect(decodeMarkdownEntities("&#xD800;")).toBe("\uFFFD");
		expect(decodeMarkdownEntities("&#x1F4A9;")).toBe(
			String.fromCodePoint(0x1f4a9)
		);
		expect(readCharacterReference("&lt;", 0)).toEqual({
			value: "<",
			end: 4
		});
		expect(readCharacterReference("&;", 0)).toBe(null);
		expect(readCharacterReference("&#;", 0)).toBe(null);
		expect(readCharacterReference("&#x;", 0)).toBe(null);
		expect(decodeMarkdownEscapes("a\\*b")).toBe("a*b");
		expect(decodeMarkdownEscapes("a\\b")).toBe("a\\b");
	});

	it("takes, reads and releases parsed trees", () => {
		const firstRoot = parser.parseMarkdown(
			fixture("markdown", "setext-heading")
		);
		expect(parser.A.type(firstRoot)).toBe(NodeType.Root);
		const first = /** @type {MarkdownTree} */ (parser.takeParsedTree());
		parser.parseMarkdown(fixture("markdown", "thematic-break-and-list"));
		const second = /** @type {MarkdownTree} */ (parser.takeParsedTree());
		parser.readParsedTree(first);
		expect(parser.A.type(1)).toBe(NodeType.Root);
		first.release();
		second.release();
		second.release();
		expect(() => parser.readParsedTree(first)).toThrow(/released tree/);
	});

	/** @type {[string, (n?: number) => string, string][]} */
	const deepCases = [
		["direct", direct, "x"],
		["joined", joined, "x\nx"]
	];
	it.each(deepCases)(
		"constructs every nested Strong node for %s content",
		(_name, build, text) => {
			const depth = 50000;
			const source = build(depth);
			const root = parser.parseMarkdown(source);
			const paragraph = parser.A.child(0, root);
			expect(parser.A.type(paragraph)).toBe(parser.NodeType.Paragraph);
			let node = parser.A.child(0, paragraph);
			for (let index = 0; index < depth; index++) {
				if (
					parser.A.type(node) !== parser.NodeType.Strong ||
					parser.A.start(node) !== index * 2 ||
					parser.A.end(node) !== source.length - 1 - index * 2
				) {
					throw new Error(`Incorrect Strong node at depth ${index}`);
				}
				if (index + 1 < depth) {
					if (parser.A.fieldCount(parser.Field.children, node) !== 1) {
						throw new Error(`Strong chain branches at depth ${index}`);
					}
					node = parser.A.child(0, node);
				}
			}
			const children = parser.A.children(node);
			expect(children.map((child) => parser.A.type(child))).toEqual(
				Array.from(text, () => parser.NodeType.Text)
			);
			expect(children.map((child) => parser.A.value(child)).join("")).toBe(
				text
			);
			expect(
				children.map((child) => [parser.A.start(child), parser.A.end(child)])
			).toEqual(
				Array.from(text, (_character, index) => [
					depth * 2 + index,
					depth * 2 + index + 1
				])
			);
		}
	);

	it("bounds native HTML terminator searches inside label windows", () => {
		const source = buildLabelHtml(512);
		const original = String.prototype.indexOf;
		let calls = 0;
		let longWindows = 0;
		/**
		 * @this {string}
		 * @param {string} needle the searched string
		 * @param {number=} position first candidate offset
		 * @returns {number} the original search result
		 */
		function countIndexOf(needle, position) {
			if (needle === "?>") {
				calls++;
				if (this.length - Math.max(0, position || 0) > 999) longWindows++;
			}
			return original.call(this, needle, position);
		}
		String.prototype.indexOf = countIndexOf;
		try {
			new SourceProcessor().process(source, { mode: "beautify" });
		} finally {
			String.prototype.indexOf = original;
		}
		expect(calls).toBeGreaterThan(0);
		// The paragraph and the link texts in it each search it once, for all labels.
		expect(longWindows).toBeLessThanOrEqual(2);
	});
});
