"use strict";

const { execFileSync } = require("child_process");
const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const documentTools = require("../../../lib/util/printDoc");
const {
	SourceProcessor: GenericSourceProcessor
} = require("../../../lib/util/SourceProcessor");

const { SourceProcessor, parser, printer } = markdown.syntax;

/** @import { MarkdownPath, MarkdownParseOptions, MarkdownPrintOptions } from "../../../lib/markdown/syntax-parser.js" */
/** @typedef {GenericSourceProcessor<MarkdownPath, number, string | number, MarkdownParseOptions, MarkdownPrintOptions>} TestProcessor */

describe("Markdown beautify documents", () => {
	it.each([
		"atx-heading-paragraph-emphasis-and-fenced-code",
		"setext-heading",
		"nested-token-lists",
		"list-loose",
		"review-quote-opaque-fenced-code",
		"review-list-html-lazy-leading-indent",
		"review-soft-break-crlf",
		"review-definition-title-trailing-text",
		"definition-continues-paragraph",
		"definition-continues-paragraph-gfm",
		"gfm-table-a-cell-ending-in-an-escaped-pipe",
		"frontmatter-yaml",
		"frontmatter-toml"
	])("renders %s without changing Markdown or source maps", (name) => {
		const source = fixture("markdown", name);
		const options = {
			dialect: /** @type {const} */ ("gfm"),
			frontmatter: /** @type {MarkdownParseOptions["frontmatter"]} */ ([
				"yaml",
				"toml"
			]),
			source: "input.md"
		};
		const expected = new SourceProcessor().process(source, {
			...options,
			mode: "minify"
		});
		const render = jest.spyOn(documentTools, "printDoc");
		try {
			const actual = new SourceProcessor().process(source, {
				...options,
				mode: "beautify"
			});
			expect(render).toHaveBeenCalledTimes(1);
			expect(actual.code).toBe(expected.code);
			expect(actual.map).toEqual(expected.map);
		} finally {
			render.mockRestore();
		}
	});

	it("lays out frontmatter after its payload is removed", () => {
		const source = fixture("markdown", "frontmatter-yaml");
		const outputs = /** @type {const} */ (["beautify", "minify"]).map(
			(mode) =>
				new SourceProcessor()
					.use({
						[parser.NodeType.Frontmatter]: (path) => path.setValue("")
					})
					.process(source, { frontmatter: true, mode }).code
		);
		expect(outputs[0]).toBe(outputs[1]);
	});

	it.each(/** @type {const} */ (["minify", "beautify"]))(
		"preserves link nodes and ranges when printing probed labels in %s mode",
		(mode) => {
			const source = fixture("markdown", "review-link-label-reuse");
			const { NodeType } = parser;
			/** @type {[number, [number, number], number[]][]} */
			const visits = [];
			const result = new SourceProcessor()
				.use([NodeType.Link, NodeType.LinkReference], (path) => {
					visits.push([
						path.ordinal(),
						path.range(),
						Array.from(path.children())
					]);
				})
				.process(source, { mode, source: "input.md" });
			expect(visits).toEqual([
				[8, [6, 44], [9]],
				[12, [51, 69], [13]],
				[19, [86, 101], [20]],
				[23, [119, 160], [24]]
			]);
			expect(result).toEqual({
				code: source.trimEnd(),
				map: {
					version: 3,
					file: "input.md",
					sources: ["input.md"],
					names: [],
					mappings: "AAAA"
				}
			});
		}
	);

	it("discards a child document when a printer replaces its text", () => {
		const source = fixture("markdown", "setext-heading");
		const processor = /** @type {TestProcessor} */ (
			new GenericSourceProcessor(parser.grammar, (path, writer) => {
				const text = printer.printer(path, writer);
				return path.type() === parser.NodeType.Heading
					? text.replace("Heading", "Updated")
					: text;
			})
		);
		const { code } = processor.process(source, { mode: "beautify" });
		expect(code.startsWith("Updated\n===\n\n")).toBe(true);
		expect(code).not.toContain("Heading");
	});

	it("prints with a custom path and the writer's dialect", () => {
		const { NodeType } = parser;
		/** @type {number} */
		let type = NodeType.ListItem;
		const unused = () => {
			throw new Error("unexpected access while printing");
		};
		/** @type {Parameters<typeof printer.printer>[0]} */
		const path = {
			checked: () => true,
			child: unused,
			childCount: unused,
			field: (i) => i + 101,
			fieldCount: () => (type === NodeType.Root ? 2 : 1),
			flag: unused,
			index: 0,
			loc: unused,
			name: unused,
			node: 100,
			parent: null,
			range: unused,
			referenceType: () => "collapsed",
			source: unused,
			textOf: unused,
			type: (n = 100) => (n === 100 ? type : NodeType.Definition),
			value: () => (type === NodeType.Root ? "^next" : "label")
		};
		/** @type {Parameters<typeof printer.printer>[1]} */
		const writer = {
			get: (n) => {
				if (type !== NodeType.Root) return "label";
				return n === 101 ? "[first]: /first" : "[^next]: /next";
			},
			getDocument: unused,
			options: { dialect: "gfm", mode: "minify" },
			printedAs: unused,
			printedDocument: unused
		};
		expect(printer.printer(path, writer)).toBe("[x] label");
		type = NodeType.LinkReference;
		expect(printer.printer(path, writer)).toBe("[label][]");
		type = NodeType.Root;
		expect(printer.printer(path, writer)).toBe(
			"[first]: /first\n    [^next]: /next"
		);
		writer.options.dialect = "commonmark";
		expect(printer.printer(path, writer)).toBe(
			"[first]: /first\n\n[^next]: /next"
		);
	});

	it.each(/** @type {const} */ (["minify", "beautify"]))(
		"keeps the tree's dialect when printing in %s mode",
		(mode) => {
			const source = fixture("markdown", "definition-continues-paragraph-gfm");
			const processor = new SourceProcessor();
			const expected = processor.process(source, { dialect: "gfm", mode });
			const { tree } = processor.process(source, {
				dialect: "gfm",
				tree: true
			});
			try {
				const options = Object.freeze({ dialect: "commonmark", mode });
				expect(processor.process(tree, options)).toEqual(expected);
			} finally {
				tree.release();
			}
		}
	);

	it.each([undefined, "copy", "minify"])(
		"keeps layout unloaded in %s mode",
		(mode) => {
			const source = fixture(
				"markdown",
				"atx-heading-paragraph-emphasis-and-fenced-code"
			);
			const script = `
			const fs = require("fs");
			const { SourceProcessor } = require("webpack").markdown.syntax;
			new SourceProcessor().process(fs.readFileSync(0, "utf8"), { mode: ${JSON.stringify(
				mode
			)} });
			console.log(Boolean(require.cache[require.resolve("../../../lib/util/printDoc")]));
		`;
			const loaded = execFileSync(process.execPath, ["-e", script], {
				cwd: __dirname,
				input: source,
				encoding: "utf8"
			});
			expect(loaded.trim()).toBe("false");
		}
	);
});
