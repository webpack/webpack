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
