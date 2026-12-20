"use strict";

const path = require("path");
const fs = require("fs");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const { toMdast } = require("../../helpers/markdownMdast");
const { parseCommonmark } = require("../../helpers/markdownCommonmark");
const { scalingFindings } = require("../../helpers/syntaxInvariants");
const {
	source,
	unmatched
} = require("../../fixtures/markdown/_shared/gfm-delimiter-work/fixture");
/** @import { MdastNode } from "../../helpers/markdownMdast.js" */
/** @type {{ references: Record<string, string>, cases: { fixture: string, tree: MdastNode, html: string, md4cHtml: string }[] }} */
const controls = require("../../fixtures/markdown/_shared/gfm-delimiter-precedence.json");
const { SourceProcessor, parser } = markdown.syntax;

describe("GFM delimiter precedence", () => {
	it("keeps tildes literal in the CommonMark dialect", () => {
		const text = fixture(
			"markdown",
			"reference-gfm-delimiter-precedence"
		).split("\n\n")[0];
		expect(toMdast(text)).toEqual(parseCommonmark(text));
	});

	it.each(controls.cases)(
		"matches the independent AST for $fixture",
		(entry) => {
			expect(
				toMdast(fixture("markdown", entry.fixture), { dialect: "gfm" })
			).toEqual(entry.tree);
		}
	);

	it.each(["source", "inline edit"])(
		"visits deletion instead of cached emphasis in %s",
		(mode) => {
			const text = fixture(
				"markdown",
				"reference-gfm-delimiter-precedence"
			).split("\n\n")[0];
			let deletions = 0;
			let emphasis = 0;
			const result = new SourceProcessor()
				.use({
					[parser.NodeType.Text]: (node) => {
						if (mode === "inline edit" && node.value() === "old")
							node.replaceWith(text);
					},
					[parser.NodeType.Delete]: () => {
						deletions++;
					},
					[parser.NodeType.Emphasis]: () => {
						emphasis++;
					}
				})
				.process(mode === "source" ? text : fixture("markdown", "editor-old"), {
					mode: "beautify",
					dialect: "gfm"
				});
			expect(deletions).toBe(1);
			expect(emphasis).toBe(0);
			expect(result.code).toBe(text);
		}
	);

	it("resolves repeated and unmatched runs without rebuilding suffixes", () => {
		const findings = scalingFindings(() => {
			/** @type {ReturnType<typeof import("../../helpers/syntaxInvariants/markdown").invariantsFor> | undefined} */
			let syntax;
			jest.isolateModules(() => {
				syntax =
					require("../../helpers/syntaxInvariants/markdown").invariantsFor({
						dialect: "gfm"
					});
			});
			if (syntax === undefined)
				throw new Error("Missing Markdown scaling syntax");
			return syntax;
		}, [
			["matched", source],
			["unmatched", unmatched]
		]);
		if (findings !== null) expect(findings).toEqual([]);
	});
});

if (process.env.WEBPACK_MARKDOWN_ISSUES_LIVE === "1") {
	describe("independent live GFM rendering", () => {
		const cache = path.resolve(
			__dirname,
			"../../../node_modules/.cache/markdown-tool-comparison"
		);
		/** @type {(source: string, options: { gfm: true, async: false }) => string} */
		let render;
		/** @type {(source: string) => MdastNode} */
		let parseTextlint;
		/** @type {Map<string, string>} */
		const names = new Map([
			["Document", "root"],
			["Paragraph", "paragraph"],
			["Str", "text"],
			["Emphasis", "emphasis"],
			["Strong", "strong"],
			["Delete", "delete"],
			["Code", "inlineCode"],
			["Link", "link"]
		]);
		/**
		 * @param {MdastNode} node textlint's independently parsed node
		 * @returns {MdastNode} the captured shared fields
		 */
		const project = (node) => ({
			type: names.get(node.type) || node.type,
			value: node.value,
			...(node.type === "Link"
				? { url: node.url, title: node.title || null }
				: {}),
			children: node.children && node.children.map(project)
		});
		beforeAll(async () => {
			/** @type {{ parse: (source: string, options: { gfm: true, async: false }) => string }} */
			const marked = await import(
				pathToFileURL(require.resolve("marked", { paths: [cache] })).href
			);
			render = marked.parse;
			/** @type {{ parse: (source: string) => MdastNode }} */
			const textlint = await import(
				pathToFileURL(
					require.resolve("@textlint/markdown-to-ast", { paths: [cache] })
				).href
			);
			parseTextlint = textlint.parse;
		});
		it.each(["marked", "@textlint/markdown-to-ast"])(
			"uses pinned %s",
			(name) => {
				/** @type {{ version: string }} */
				const manifest = JSON.parse(
					fs.readFileSync(
						path.join(cache, "node_modules", name, "package.json"),
						"utf8"
					)
				);
				expect(manifest.version).toBe(controls.references[name]);
			}
		);
		it.each(controls.cases)("verifies captured HTML for $fixture", (entry) => {
			const text = fixture("markdown", entry.fixture);
			expect(project(parseTextlint(text))).toEqual(entry.tree);
			expect(render(text, { gfm: true, async: false }).trimEnd()).toBe(
				entry.html
			);
			for (const mode of /** @type {const} */ (["beautify", "minify"])) {
				const code = new SourceProcessor().process(text, {
					mode,
					dialect: "gfm"
				}).code;
				expect(render(code, { gfm: true, async: false }).trimEnd()).toBe(
					entry.html
				);
			}
		});
	});
}

if (process.env.WEBPACK_MARKDOWN_ISSUES_EXTERNAL === "1") {
	describe("independent C GFM rendering", () => {
		it.each(controls.cases)("verifies MD4C evidence for $fixture", (entry) => {
			const binary = process.env.WEBPACK_MARKDOWN_ISSUES_MD4C;
			if (binary === undefined) throw new Error("Missing MD4C binary");
			for (const mode of /** @type {const} */ ([
				"copy",
				"beautify",
				"minify"
			])) {
				const text = fixture("markdown", entry.fixture);
				const code =
					mode === "copy"
						? text
						: new SourceProcessor().process(text, { mode, dialect: "gfm" })
								.code;
				const html = execFileSync(binary, ["--github"], {
					input: code,
					encoding: "utf8"
				});
				expect(html.trimEnd()).toBe(entry.md4cHtml);
			}
		});
	});
}
