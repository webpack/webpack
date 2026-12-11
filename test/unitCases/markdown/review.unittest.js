"use strict";

const path = require("path");
const { markdown } = require("webpack");
const { fixture, fixtures } = require("../../helpers/fixture");
const {
	blockCounter,
	scalingRelation
} = require("../../helpers/syntaxInvariants/relations");
const { SourceProcessor, parser } = markdown.syntax;
const { A, NodeType, Part, parseMarkdown } = parser;

describe("Markdown review regressions", () => {
	it.each(["\n", "\r\n", "\r"])(
		"keeps soft-break copy edits inside the ending %j",
		(ending) => {
			const source = fixture("markdown", "review-soft-break").replace(
				/\n/g,
				ending
			);
			let breaks = 0;
			const { code } = new SourceProcessor()
				.use({
					[NodeType.Text]: (node) => {
						if (node.value() !== "\n") return;
						breaks++;
						expect(node.source()).toBe(ending);
						node.replaceText(ending);
					}
				})
				.process(source, { mode: "copy" });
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
		const { code } = new SourceProcessor().process(source, {
			mode: "beautify"
		});
		expect(code).toBe(source.trimEnd());
	});

	it("keeps mapped table links in original coordinates", () => {
		const source = fixture("markdown", "review-table-mapped-ranges");
		const { code } = new SourceProcessor()
			.use({
				[NodeType.Link]: (node) => {
					expect(node.source()).toMatch(/^\[(one|two)\]\(/);
					node.replaceText("[changed](/next)");
				}
			})
			.process(source, { mode: "copy", dialect: "gfm" });
		expect(code).toBe(
			source
				.replace('[one](/first "title")', "[changed](/next)")
				.replace("[two](/second)", "[changed](/next)")
		);
	});

	it("decodes edited autolink parts while preserving original entity spelling", () => {
		const url = "https://example.test/?a=1&b=2";
		const { code } = new SourceProcessor()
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
			.process(fixture("markdown", "review-edited-autolink"), {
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

	it("scales table parsing with the number of cells", () => {
		const entry = fixtures("markdown").find(
			(one) => one.name === "review-wide-table"
		);
		if (entry === undefined || entry.sized === undefined)
			throw new Error("Missing sized table fixture");
		const build = entry.sized;
		const counter = blockCounter(path.resolve(__dirname, "../../../lib"));
		if (counter === null) return;
		try {
			jest.isolateModules(() => {
				const syntax = require("webpack").markdown.syntax.parser;
				syntax.parseMarkdown(build(), 0, { dialect: "gfm" });
				const reports = scalingRelation(
					(size) =>
						counter.count(() => {
							const root = syntax.parseMarkdown(build(size), 0, {
								dialect: "gfm"
							});
							const row = syntax.A.child(0, syntax.A.child(0, root));
							expect(syntax.A.fieldCount(syntax.Field.children, row)).toBe(
								size
							);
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
