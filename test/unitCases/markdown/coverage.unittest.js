"use strict";

const webpack = require("../../../");
const { fixture } = require("../../helpers/fixture");
const {
	decodeMarkdownEntities,
	decodeMarkdownEscapes,
	readCharacterReference
} = require("../../../lib/markdown/decode-entities");
const {
	SourceProcessor,
	parser,
	printer
} = require("../../../lib/markdown/syntax");
const { A, NodeType, parseMarkdown, readParsedTree, takeParsedTree } = parser;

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
		const gfm = fixture("markdown", "gfm-strikethrough-task-table");
		expect(A.type(A.child(0, A.child(0, parseMarkdown(gfm))))).toBe(
			NodeType.Text
		);
		const gfmRoot = parseMarkdown(gfm, 0, { dialect: "gfm" });
		expect(A.type(A.child(0, A.child(0, gfmRoot)))).toBe(NodeType.Delete);

		const yaml = fixture("markdown", "frontmatter-yaml");
		const toml = fixture("markdown", "frontmatter-toml");
		const yamlRoot = parseMarkdown(yaml, 0, { frontmatter: true });
		const yamlNode = A.child(0, yamlRoot);
		expect(A.type(yamlNode)).toBe(NodeType.Frontmatter);
		expect(A.name(yamlNode)).toBe("yaml");
		const tomlRoot = parseMarkdown(toml, 0, { frontmatter: "toml" });
		const tomlNode = A.child(0, tomlRoot);
		expect(A.type(tomlNode)).toBe(NodeType.Frontmatter);
		expect(A.name(tomlNode)).toBe("toml");
		for (const source of [yaml, toml]) {
			const root = parseMarkdown(source, 0, {
				frontmatter: ["yaml", "toml", "yaml"]
			});
			expect(A.type(A.child(0, root))).toBe(NodeType.Frontmatter);
		}
		const unknownRoot = parseMarkdown(yaml, 0, {
			frontmatter: /** @type {never[]} */ (["nope"])
		});
		expect(A.type(A.child(0, unknownRoot))).not.toBe(NodeType.Frontmatter);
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
		new SourceProcessor()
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
			.process(fixture("markdown", "coverage-emphasis-strong"));
		expect(seen.length).toBe(1);
		expect(seen[0].within).toBe(true);
		expect(seen[0].parent).not.toBeNull();
	});

	it("prints destinations, titles, fences and footnotes", () => {
		const dest = new SourceProcessor().process(
			fixture("markdown", "coverage-dest-title"),
			{ mode: "minify" }
		);
		expect(dest.code).toContain("https://ex.com/a b");

		const angles = new SourceProcessor().process(
			fixture("markdown", "coverage-dest-angles"),
			{ mode: "minify" }
		);
		expect(angles.code).toContain("\\>");

		const fence = new SourceProcessor().process(
			fixture("markdown", "coverage-fence-ticks"),
			{ mode: "minify" }
		);
		expect(fence.code.includes("``")).toBe(true);

		const tilde = new SourceProcessor().process(
			fixture("markdown", "coverage-fence-tilde"),
			{ mode: "minify" }
		);
		expect(tilde.code.includes("```")).toBe(true);

		const empty = new SourceProcessor().process(
			fixture("markdown", "coverage-empty-footnote"),
			{ mode: "minify", dialect: "gfm" }
		);
		expect(empty.code).toBe("[^1]:");

		const multi = new SourceProcessor().process(
			fixture("markdown", "gfm-footnote-multiline"),
			{ mode: "minify", dialect: "gfm" }
		);
		expect(multi.code).toContain("[^1]:");
		expect(multi.code).toContain("second");
	});
});
