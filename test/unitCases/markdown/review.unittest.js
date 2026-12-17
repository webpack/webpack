"use strict";

const path = require("path");
const { markdown } = require("webpack");
const { fixture, fixtures } = require("../../helpers/fixture");
const {
	blockCounter,
	scalingRelation
} = require("../../helpers/syntaxInvariants/relations");
const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;
const { A, NodeType, Part, parseMarkdown } = parser;

describe("Markdown review regressions", () => {
	it("keeps literal code markers scoped to their inline block and print", () => {
		const source = fixture("markdown", "spec-code-fence-scopes");
		const processor = new SourceProcessor(markdownLanguage);
		expect(processor.processSync(source, { mode: "beautify" }).code).toBe(
			source
		);
		const code = fixture("markdown", "spec-code-fence-fragment");
		expect(processor.processSync(code, { mode: "beautify" }).code).toBe(code);
	});

	/** @type {[string, number][]} */
	const nestedTabInputs = [
		[
			"prettier-tests-format-markdown-list-parser-regression-issue-19146-md-2fa0bd6bb65e",
			0
		],
		["spec-nested-tab-offset", 7]
	];
	it.each(nestedTabInputs)("keeps partial tabs in %s from %s", (name, from) => {
		const input = fixture("markdown", name);
		/** @type {number[]} */
		const levels = [];
		let depth = 0;
		parser.tokenize(input, from, {
			enter: (original, type, start, end) => {
				expect(original).toBe(input);
				expect(start).toBeGreaterThanOrEqual(from);
				expect(end).toBeLessThanOrEqual(input.length);
				if (type === parser.TokenType.listUnordered) levels.push(depth++);
			},
			exit: (_original, type) => {
				if (type === parser.TokenType.listUnordered) depth--;
			}
		});
		expect(levels).toEqual([0, 1, 2]);
		expect(depth).toBe(0);
	});

	it.each(["\n", "\r\n", "\r"])(
		"keeps soft-break copy edits inside the ending %j",
		(ending) => {
			const source = fixture("markdown", "review-soft-break").replace(
				/\n/g,
				ending
			);
			let breaks = 0;
			const { code } = new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Text]: (node) => {
						if (node.value() !== "\n") return;
						breaks++;
						expect(node.source()).toBe(ending);
						node.replaceText(ending);
					}
				})
				.processSync(source, { mode: "copy" });
			expect(breaks).toBe(1);
			expect(code).toBe(source);
		}
	);

	it.each([
		"review-soft-break",
		"review-soft-break-crlf",
		"review-list-soft-break"
	])("preserves physical soft breaks in %s", (name) => {
		const source = fixture("markdown", name);
		const { code } = new SourceProcessor(markdownLanguage).processSync(source, {
			mode: "beautify"
		});
		expect(code).toBe(source.trimEnd());
	});

	it("keeps mapped table links in original coordinates", () => {
		const source = fixture("markdown", "review-table-mapped-ranges");
		const { code } = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Link]: (node) => {
					expect(node.source()).toMatch(/^\[(one|two)\]\(/);
					node.replaceText("[changed](/next)");
				}
			})
			.processSync(source, { mode: "copy", dialect: "gfm" });
		expect(code).toBe(
			source
				.replace('[one](/first "title")', "[changed](/next)")
				.replace("[two](/second)", "[changed](/next)")
		);
	});

	it("maps tabbed footnote bodies and lazy continuations to source", () => {
		const source = fixture("markdown", "review-footnote-tab-ranges");
		/** @type {string[]} */
		const values = [];
		let definitions = 0;
		const { code } = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.FootnoteDefinition]: (node) => {
					definitions++;
					expect(node.source().startsWith("[^a]:")).toBe(true);
				},
				[NodeType.Text]: (node) => {
					const value = String(node.value());
					if (value === "\n") return;
					values.push(value);
					expect(node.source()).toBe(value);
					node.replaceText("z");
				}
			})
			.processSync(source, { mode: "copy", dialect: "gfm" });
		expect(definitions).toBe(1);
		expect(values).toEqual(["x", "y"]);
		expect(code).toBe(source.replace("x", "z").replace("y", "z"));
	});

	it("decodes edited autolink parts while preserving original entity spelling", () => {
		const url = "https://example.test/?a=1&b=2";
		const { code } = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Link]: (node) => {
					if (node.source().includes("/old")) {
						node.setText(Part.url, url);
						expect(node.textOf(Part.url)).toBe(url);
					} else {
						node.setText(Part.title, "title");
						expect(node.textOf(Part.url)).toBe(
							"https://example.test/?a=&copy;"
						);
					}
				}
			})
			.processSync(fixture("markdown", "review-edited-autolink"), {
				mode: "beautify"
			});
		const root = parseMarkdown(code);
		expect(A.textOf(Part.url, A.child(0, A.child(0, root)))).toBe(url);
		expect(A.textOf(Part.url, A.child(0, A.child(1, root)))).toBe(
			"https://example.test/?a=&copy;"
		);
	});

	it("uses CommonMark space separators for emphasis", () => {
		const root = parseMarkdown(fixture("markdown", "review-bom-emphasis"));
		expect(A.type(A.child(0, A.child(0, root)))).toBe(NodeType.Emphasis);
	});

	it("classifies complete Unicode characters around delimiter runs", () => {
		const source = fixture("markdown", "review-unicode-delimiters");
		const root = parseMarkdown(source);
		/** @type {number[][]} */
		const spans = [];
		expect(A.fieldCount(parser.Field.children, root)).toBe(8);
		for (let i = 0; i < A.fieldCount(parser.Field.children, root); i++) {
			const paragraph = A.child(i, root);
			let emphasis = 0;
			for (let j = 0; j < A.fieldCount(parser.Field.children, paragraph); j++) {
				const child = A.child(j, paragraph);
				if (A.type(child) === NodeType.Emphasis) {
					emphasis++;
					spans.push([A.start(child), A.end(child)]);
				}
			}
			expect(emphasis).toBe(i < 6 ? 1 : 0);
		}
		expect(spans).toEqual([
			[2, 6],
			[9, 13],
			[15, 19],
			[23, 27],
			[32, 36],
			[38, 42]
		]);
		/** @type {number[][]} */
		const tokens = [];
		parser.tokenize(source, 0, {
			enter: (_input, type, start, end) => {
				if (type === parser.TokenType.emphasis) tokens.push([start, end]);
			}
		});
		expect(tokens).toEqual(spans);
	});

	it.each(["review-tokenizer-start-star", "review-tokenizer-start-underscore"])(
		"treats the requested tokenizer start as a boundary in %s",
		(name) => {
			const source = fixture("markdown", name);
			/** @type {number[][]} */
			const spans = [];
			parser.tokenize(source, 1, {
				enter: (_input, type, start, end) => {
					if (type === parser.TokenType.emphasis) spans.push([start, end]);
				}
			});
			expect(spans).toEqual([[1, source.length]]);
		}
	);

	it("emits nested formatting tokens for triple delimiter runs", () => {
		/** @type {number[][]} */
		const events = [];
		parser.tokenize(fixture("markdown", "review-tokenizer-triples"), 0, {
			enter: (_input, type, start, end) => {
				if (
					type === parser.TokenType.emphasis ||
					type === parser.TokenType.strong
				) {
					events.push([1, type, start, end]);
				}
			},
			exit: (_input, type, start, end) => {
				if (
					type === parser.TokenType.emphasis ||
					type === parser.TokenType.strong
				) {
					events.push([-1, type, start, end]);
				}
			}
		});
		expect(events).toEqual([
			[1, parser.TokenType.emphasis, 0, 9],
			[1, parser.TokenType.strong, 1, 8],
			[-1, parser.TokenType.strong, 1, 8],
			[-1, parser.TokenType.emphasis, 0, 9],
			[1, parser.TokenType.emphasis, 14, 23],
			[1, parser.TokenType.strong, 15, 22],
			[-1, parser.TokenType.strong, 15, 22],
			[-1, parser.TokenType.emphasis, 14, 23]
		]);
	});

	it.each([
		[0, 0, 1, 1, parser.TokenType.strong],
		[0, 0, 2, 2, parser.TokenType.emphasis],
		[0, 1, 2, 1, parser.TokenType.emphasis],
		[1, 0, 1, 1, parser.TokenType.strong],
		[1, 0, 2, 2, parser.TokenType.emphasis],
		[1, 1, 2, 1, parser.TokenType.emphasis]
	])(
		"retries narrower delimiter runs %#",
		(segment, openerCut, closerCut, expectedStart, type) => {
			const triple = fixture("markdown", "review-tokenizer-triples")
				.trimEnd()
				.split(" and ")[segment];
			const source = triple.slice(openerCut, triple.length - closerCut);
			/** @type {number[][]} */
			const spans = [];
			parser.tokenize(source, 0, {
				enter: (_input, token, start, end) => {
					if (
						token === parser.TokenType.strong ||
						token === parser.TokenType.emphasis
					) {
						spans.push([token, start, end]);
					}
				}
			});
			expect(spans).toEqual([[type, expectedStart, source.length]]);
		}
	);

	it("leaves underscores inside words literal at position zero", () => {
		let emphasis = 0;
		parser.tokenize(
			fixture("markdown", "review-tokenizer-start-underscore"),
			0,
			{
				enter: (_input, type) => {
					if (type === parser.TokenType.emphasis) emphasis++;
				}
			}
		);
		expect(emphasis).toBe(0);
	});

	it.each([
		"review-wide-table",
		"review-incomplete-html",
		"review-incomplete-comment",
		"review-incomplete-html-joined"
	])("scales parsing for %s", (name) => {
		const entry = fixtures("markdown").find((one) => one.name === name);
		if (entry === undefined || entry.sized === undefined)
			throw new Error("Missing sized fixture");
		const build = entry.sized;
		const counter = blockCounter(path.resolve(__dirname, "../../../lib"));
		if (counter === null) return;
		try {
			jest.isolateModules(() => {
				/** @type {typeof parser} */
				const syntax = require("webpack").markdown.syntax.parser;
				syntax.parseMarkdown(build(), 0, { dialect: "gfm" });
				const reports = scalingRelation(
					(size) =>
						counter.count(() => {
							const root = syntax.parseMarkdown(build(size), 0, {
								dialect: "gfm"
							});
							const first = syntax.A.child(0, syntax.A.child(0, root));
							if (name === "review-wide-table") {
								expect(syntax.A.fieldCount(syntax.Field.children, first)).toBe(
									size
								);
							} else {
								expect(syntax.A.type(first)).toBe(syntax.NodeType.Emphasis);
							}
						}),
					64
				);
				expect(reports).toEqual([]);
			});
		} finally {
			counter.stop();
		}
	});

	it.each([
		["review-unmatched-delimiters", "parse"],
		["review-unmatched-delimiters", "tokenize"],
		["review-unclosed-delimiter-stack", "parse"],
		["review-unclosed-delimiter-stack", "tokenize"],
		["review-invalid-underscore-stack", "parse"],
		["review-invalid-underscore-stack", "tokenize"],
		["review-wider-delimiter-runs", "parse"],
		["review-wider-delimiter-runs", "tokenize"]
	])("scales failed delimiter searches for %s with %s", (name, mode) => {
		const entry = fixtures("markdown").find((one) => one.name === name);
		if (entry === undefined || entry.sized === undefined)
			throw new Error("Missing sized fixture");
		const build = entry.sized;
		const counter = blockCounter(path.resolve(__dirname, "../../../lib"));
		if (counter === null) return;
		try {
			jest.isolateModules(() => {
				/** @type {typeof parser} */
				const syntax = require("webpack").markdown.syntax.parser;
				syntax.parseMarkdown(build());
				syntax.tokenize(build(), 0);
				const reports = scalingRelation(
					(size) =>
						counter.count(() => {
							if (mode === "parse") {
								const root = syntax.parseMarkdown(build(size));
								expect(syntax.A.fieldCount(syntax.Field.children, root)).toBe(
									name === "review-wider-delimiter-runs" ? 6 : 1
								);
								const paragraph = syntax.A.child(0, root);
								const count = syntax.A.fieldCount(
									syntax.Field.children,
									paragraph
								);
								expect(count).toBe(
									name === "review-unclosed-delimiter-stack" ? 2 : 1
								);
							} else {
								let formatting = 0;
								syntax.tokenize(build(size), 0, {
									enter: (_input, type) => {
										if (
											type === syntax.TokenType.emphasis ||
											type === syntax.TokenType.strong
										) {
											formatting++;
										}
									}
								});
								expect(formatting).toBe(
									name === "review-unclosed-delimiter-stack" ? 1 : 0
								);
							}
						}),
					64
				);
				expect(reports).toEqual([]);
			});
		} finally {
			counter.stop();
		}
	});
});
