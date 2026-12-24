"use strict";

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const { toMdast } = require("../../helpers/markdownMdast");
const {
	semanticTree,
	parseCommonmark
} = require("../../helpers/markdownCommonmark");
const { requireEsmPackage } = require("../../helpers/requireEsmPackage");

/** @import { MdastNode } from "../../helpers/markdownMdast.js" */
/** @import { DefaultTreeAdapterTypes } from "parse5" */
/** @typedef {{ issue: number, name: string, fixture?: string, difference?: string, webpackTree?: MdastNode }} IssueCase */

/** @type {{ cases: IssueCase[] }} */
const audit = require("../../fixtures/markdown/_shared/micromark-issues.json");
const PREFIX = "_shared/micromark-issues/";

/**
 * @param {IssueCase} entry a reported issue's input
 * @returns {string} its source
 */
const sourceOf = (entry) =>
	fixture("markdown", entry.fixture || PREFIX + entry.name);

describe("micromark open issue audit", () => {
	it.each(
		audit.cases.filter(
			(entry) => entry.issue === 241 && entry.fixture === undefined
		)
	)("#$issue $name: keeps lazy HTML inline in tokens", (entry) => {
		const source = sourceOf(entry);
		const { parser } = markdown.syntax;
		/** @type {number[]} */
		const kinds = [];
		/** @type {[number, number][]} */
		const quotes = [];
		parser.tokenize(source, 0, {
			enter: (_input, type, start, end) => {
				kinds.push(type);
				if (type === parser.TokenType.blockQuote) quotes.push([start, end]);
			}
		});
		expect(kinds).toContain(parser.TokenType.htmlText);
		expect(kinds).not.toContain(parser.TokenType.htmlFlow);
		if (source.startsWith(">")) expect(quotes[0]).toEqual([0, source.length]);
	});

	it.each(audit.cases)(
		"#$issue $name: differs from commonmark.js only where recorded",
		(entry) => {
			if (entry.difference === undefined) {
				expect(entry.webpackTree).toBeUndefined();
			} else {
				expect(entry.difference).not.toBe("");
				expect(entry.webpackTree).not.toEqual(parseCommonmark(sourceOf(entry)));
			}
		}
	);

	for (const dialect of /** @type {const} */ (["commonmark", "gfm"])) {
		describe(dialect, () => {
			it.each(audit.cases)("#$issue $name: checks native parsing", (entry) => {
				const source = sourceOf(entry);
				expect(semanticTree(toMdast(source, { dialect }))).toEqual(
					entry.webpackTree || parseCommonmark(source)
				);
			});

			it.each(audit.cases)(
				"#$issue $name: preserves the native tree when printing",
				(entry) => {
					const source = sourceOf(entry);
					const expected = parseCommonmark(source);
					for (const mode of /** @type {const} */ ([
						"copy",
						"beautify",
						"minify"
					])) {
						const processor = new markdown.syntax.SourceProcessor();
						// Copy has a separate overload; narrow the mode before calling it.
						const code =
							mode === "copy"
								? processor.process(source, { dialect, mode }).code
								: processor.process(source, { dialect, mode }).code;
						expect(semanticTree(toMdast(code, { dialect }))).toEqual(
							entry.webpackTree || expected
						);
						if ([162, 241, 245, 266].includes(entry.issue))
							expect(parseCommonmark(code)).toEqual(expected);
					}
				}
			);
		});
	}
});

/** @type {{ references: Record<string, string>, cases: { fixture: string, tree: MdastNode, html: string, md4cHtml: string }[] }} */
const controls = require("../../fixtures/markdown/_shared/gfm-delimiter-precedence.json");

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
				const code = new markdown.syntax.SourceProcessor().process(text, {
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
						: new markdown.syntax.SourceProcessor().process(text, {
								mode,
								dialect: "gfm"
							}).code;
				const html = execFileSync(binary, ["--github"], {
					input: code,
					encoding: "utf8"
				});
				expect(html.trimEnd()).toBe(entry.md4cHtml);
			}
		});
	});
}

/**
 * Read exact decoded attributes and labels without renderer layout whitespace.
 * @param {string} html an independent renderer's HTML
 * @returns {{ url: string, text: string }[]} link destinations and labels
 */
const linkValues = (html) => {
	/** @type {{ url: string, text: string }[]} */
	const links = [];
	/**
	 * @param {DefaultTreeAdapterTypes.Node} node an HTML node
	 * @returns {string} its text
	 */
	const text = (node) =>
		"value" in node
			? node.value
			: "childNodes" in node
				? node.childNodes.map(text).join("")
				: "";
	/**
	 * @param {DefaultTreeAdapterTypes.Node} node an HTML node
	 * @returns {void}
	 */
	const visit = (node) => {
		if ("tagName" in node && node.tagName === "a")
			links.push({
				url:
					node.attrs.find((attribute) => attribute.name === "href")?.value ||
					"",
				text: text(node)
			});
		if ("childNodes" in node) node.childNodes.forEach(visit);
	};
	visit(requireEsmPackage("parse5").parseFragment(html));
	return links;
};

if (process.env.WEBPACK_MARKDOWN_ISSUES_LIVE === "1") {
	describe("independent autolink rendering", () => {
		const cache = path.resolve(
			__dirname,
			"../../../node_modules/.cache/markdown-tool-comparison"
		);
		/** @type {Record<string, (source: string) => string>} */
		const renderers = {};
		beforeAll(async () => {
			/** @type {{ parse: (source: string, options: { async: false, gfm: false }) => string }} */
			const marked = await import(
				pathToFileURL(require.resolve("marked", { paths: [cache] })).href
			);
			/** @type {{ markdownToHtml: (source: string, options: { preset: "strict", disableRawHtml: false }) => string }} */
			const ironmark = await import(
				pathToFileURL(require.resolve("ironmark/html", { paths: [cache] })).href
			);
			renderers.marked = (source) =>
				marked.parse(source, { async: false, gfm: false });
			renderers.ironmark = (source) =>
				ironmark.markdownToHtml(source, {
					preset: "strict",
					disableRawHtml: false
				});
			for (const [name, version] of [
				["marked", "18.4.1"],
				["ironmark", "3.4.1"]
			]) {
				/** @type {{ version: string }} */
				const manifest = JSON.parse(
					fs.readFileSync(
						path.join(cache, "node_modules", name, "package.json"),
						"utf8"
					)
				);
				expect(manifest.version).toBe(version);
			}
			if (process.env.WEBPACK_MARKDOWN_ISSUES_EXTERNAL === "1") {
				const cmark = process.env.WEBPACK_MARKDOWN_ISSUES_CMARK;
				const md4c = process.env.WEBPACK_MARKDOWN_ISSUES_MD4C;
				if (!cmark || !md4c)
					throw new Error("Missing independent C Markdown parsers");
				expect(
					execFileSync(cmark, ["--version"], { encoding: "utf8" })
				).toMatch(/^cmark 0\.31\.2 /);
				expect(
					execFileSync(md4c, ["--version"], { encoding: "utf8" }).trim()
				).toBe("0.5.2");
				renderers.cmark = (source) =>
					execFileSync(cmark, ["--unsafe"], {
						input: source,
						encoding: "utf8"
					});
				renderers.md4c = (source) =>
					execFileSync(md4c, ["--commonmark"], {
						input: source,
						encoding: "utf8"
					});
			}
		});

		it.each(/** @type {const} */ (["beautify", "minify"]))(
			"keeps each engine's destinations and labels in %s",
			(mode) => {
				const source = fixture("markdown", "review-autolink-entities");
				const code = new markdown.syntax.SourceProcessor().process(source, {
					mode
				}).code;
				for (const render of Object.values(renderers)) {
					expect(linkValues(render(code))).toEqual(linkValues(render(source)));
				}
			}
		);
	});
}
