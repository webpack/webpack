"use strict";

const webpack = require("../../../");
const { fixture } = require("../../helpers/fixture");
const {
	decodeMarkdownEntities,
	decodeMarkdownEscapes,
	readCharacterReference
} = require("../../../lib/markdown/decode-entities");
const {
	normalizeMarkdownOptions
} = require("../../../lib/markdown/parse-options");
const SourceProcessor = require("../../../lib/util/SourceProcessor");
const markdownLanguage = require("../../../lib/markdown/language");
const { parser, printer } = require("../../../lib/markdown/syntax");
const {
	NodeType,
	parseMarkdown,
	readParsedTree,
	takeParsedTree
} = require("../../../lib/markdown/syntax-parser");

/** @typedef {NonNullable<ReturnType<typeof takeParsedTree>>} MarkdownTree */

describe("markdown coverage edges", () => {
	it("loads the public markdown.syntax facade", () => {
		expect(webpack.markdown.syntax).toBe(
			require("../../../lib/markdown/syntax")
		);
		expect(parser.NodeType.FootnoteReference).toBe(26);
		expect(typeof printer.printer).toBe("function");
	});

	it("normalizes dialect and frontmatter option shapes", () => {
		expect(normalizeMarkdownOptions().dialect).toBe("commonmark");
		expect(normalizeMarkdownOptions({ dialect: "gfm" }).dialect).toBe("gfm");
		expect(normalizeMarkdownOptions({ frontmatter: true }).frontmatter).toEqual(
			[{ type: "yaml", marker: "-" }]
		);
		expect(
			normalizeMarkdownOptions({ frontmatter: "toml" }).frontmatter
		).toEqual([{ type: "toml", marker: "+" }]);
		expect(
			normalizeMarkdownOptions({ frontmatter: ["yaml", "toml", "yaml"] })
				.frontmatter
		).toEqual([
			{ type: "yaml", marker: "-" },
			{ type: "toml", marker: "+" }
		]);
		expect(
			normalizeMarkdownOptions({
				frontmatter: /** @type {never[]} */ (["nope"])
			}).frontmatter
		).toEqual([]);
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
		const firstRoot = parseMarkdown(fixture("markdown", "setext-heading"));
		expect(parser.A.type(firstRoot)).toBe(NodeType.Root);
		const first = /** @type {MarkdownTree} */ (takeParsedTree());
		parseMarkdown(fixture("markdown", "thematic-break-and-list"));
		const second = /** @type {MarkdownTree} */ (takeParsedTree());
		readParsedTree(first);
		expect(parser.A.type(1)).toBe(NodeType.Root);
		first.release();
		second.release();
		second.release();
		expect(() => readParsedTree(first)).toThrow(/released tree/);
	});

	it("exposes path helpers during a process walk", () => {
		/** @type {{ node: number, parent: number | null, index: number, within: boolean }[]} */
		const seen = [];
		new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Emphasis](path) {
					seen.push({
						node: path.node,
						parent: path.parent,
						index: path.index,
						within: path.within(NodeType.Paragraph)
					});
					path.skipChildren();
				},
				[NodeType.Strong](path) {
					path.stop();
				}
			})
			.processSync(fixture("markdown", "coverage-emphasis-strong"));
		expect(seen.length).toBe(1);
		expect(seen[0].within).toBe(true);
		expect(seen[0].parent).not.toBeNull();
	});

	it("prints destinations, titles, fences and footnotes", () => {
		const dest = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "coverage-dest-title"),
			{ mode: "minify" }
		);
		expect(dest.code).toContain("https://ex.com/a b");

		const angles = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "coverage-dest-angles"),
			{ mode: "minify" }
		);
		expect(angles.code).toContain("\\>");

		const fence = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "coverage-fence-ticks"),
			{ mode: "minify" }
		);
		expect(fence.code.includes("``")).toBe(true);

		const tilde = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "coverage-fence-tilde"),
			{ mode: "minify" }
		);
		expect(tilde.code.includes("```")).toBe(true);

		const empty = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "coverage-empty-footnote"),
			{ mode: "minify", dialect: "gfm" }
		);
		expect(empty.code).toBe("[^1]:");

		const multi = new SourceProcessor(markdownLanguage).processSync(
			fixture("markdown", "gfm-footnote-multiline"),
			{ mode: "minify", dialect: "gfm" }
		);
		expect(multi.code).toContain("[^1]:");
		expect(multi.code).toContain("second");
	});
});
