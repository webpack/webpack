"use strict";

// cspell:words emph softbreak

const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { markdown } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const { toMdast } = require("../../helpers/markdownMdast");
const { scalingFindings } = require("../../helpers/syntaxInvariants");
const {
	semanticTree,
	independentTree,
	parseCommonmark
} = require("../../helpers/markdownCommonmark");

/** @import { MdastNode } from "../../helpers/markdownMdast.js" */
/** @import { Node as CommonmarkNode } from "commonmark" */
/** @import { DefaultTreeAdapterTypes } from "parse5" */
/** @typedef {{ issue: number, name: string, fixture?: string, verifiedPrints?: string[], commonmarkTree: MdastNode, commonmarkHtml: string, difference?: string, webpackTree?: MdastNode, markdownItHtml?: string, additionalHtml: Record<string, string>, textlintTree: MdastNode }} IssueCase */

/** @type {{ references: Record<string, string>, cases: IssueCase[] }} */
const audit = require("../../fixtures/markdown/_shared/micromark-issues.json");
const PREFIX = "_shared/micromark-issues/";

/**
 * @param {MdastNode} node an independent semantic tree
 * @returns {string[]} inline code values in source order
 */
const inlineCodeValues = (node) =>
	node.type === "inlineCode"
		? [node.value || ""]
		: (node.children || []).flatMap(inlineCodeValues);

/**
 * Read code text exactly, excluding fenced and indented code blocks.
 * @param {string} html one renderer's output
 * @returns {string[]} inline code values without changing whitespace
 */
const htmlCodeValues = (html) => {
	/** @type {string[]} */
	const values = [];
	/**
	 * @param {DefaultTreeAdapterTypes.Node} node an HTML node
	 * @returns {string} its text content
	 */
	const text = (node) =>
		"value" in node
			? node.value
			: "childNodes" in node
				? node.childNodes.map(text).join("")
				: "";
	/**
	 * @param {DefaultTreeAdapterTypes.Node} node an HTML node
	 * @param {string} parentTag its parent's tag name
	 * @returns {void}
	 */
	const visit = (node, parentTag) => {
		const tag = "tagName" in node ? node.tagName : "";
		if (tag === "code" && parentTag !== "pre") {
			values.push(text(node));
			return;
		}
		if ("childNodes" in node) {
			for (const child of node.childNodes) visit(child, tag);
		}
	};
	visit(require("parse5").parseFragment(html), "");
	return values;
};

/**
 * Other engines can misread the original multiline span. Its formatted forms
 * must carry the independently established value even through those engines.
 * @param {string} source a regression input
 * @param {MdastNode} expected its independent semantic tree
 * @param {(source: string) => string} render one independent HTML renderer
 * @returns {void}
 */
const verifyCodePrints = (source, expected, render) => {
	for (const mode of /** @type {const} */ (["beautify", "minify"])) {
		const code = new markdown.syntax.SourceProcessor().process(source, {
			mode
		}).code;
		expect(htmlCodeValues(render(code))).toEqual(inlineCodeValues(expected));
	}
};

describe("micromark open issue audit", () => {
	it.each(
		audit.cases.filter(
			(entry) => entry.issue === 241 && entry.fixture === undefined
		)
	)("#$issue $name: keeps lazy HTML inline in tokens", (entry) => {
		const source = fixture("markdown", entry.fixture || PREFIX + entry.name);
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
		"#$issue $name: checks the recorded disposition",
		(entry) => {
			if (entry.difference === undefined) {
				expect(entry.webpackTree).toBeUndefined();
			} else {
				expect(entry.difference).not.toBe("");
				expect(entry.webpackTree).not.toEqual(entry.commonmarkTree);
			}
		}
	);

	for (const dialect of /** @type {const} */ (["commonmark", "gfm"])) {
		describe(dialect, () => {
			it.each(audit.cases)("#$issue $name: checks native parsing", (entry) => {
				const source = fixture(
					"markdown",
					entry.fixture || PREFIX + entry.name
				);
				const actual = semanticTree(toMdast(source, { dialect }));
				expect(actual).toEqual(entry.webpackTree || entry.commonmarkTree);
				if ([162, 241, 245, 266].includes(entry.issue))
					expect(actual).toEqual(parseCommonmark(source));
			});

			it.each(audit.cases)(
				"#$issue $name: preserves the native tree when printing",
				(entry) => {
					const source = fixture(
						"markdown",
						entry.fixture || PREFIX + entry.name
					);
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
							entry.webpackTree || entry.commonmarkTree
						);
						if ([162, 241, 245, 266].includes(entry.issue))
							expect(parseCommonmark(code)).toEqual(entry.commonmarkTree);
					}
				}
			);
		});
	}

	it.each([
		"246-quotes",
		"246-lists",
		"246-setext",
		"263-closed-containers",
		"265-lazy-list",
		"265-lazy-quote",
		"274-comments",
		"275-attention",
		"245-titles"
	])("bounds counted parse and print work for %s", (name) => {
		/** @type {{ source: (size?: number) => string }} */
		const shape = require(`../../fixtures/markdown/${PREFIX}${name}/fixture`);
		const build = shape.source;
		const findings = scalingFindings(() => {
			/** @type {typeof import("../../helpers/syntaxInvariants/markdown").invariantsFor | undefined} */
			let fresh;
			jest.isolateModules(() => {
				fresh =
					require("../../helpers/syntaxInvariants/markdown").invariantsFor;
			});
			if (fresh === undefined)
				throw new Error("Markdown invariants were not loaded");
			return fresh();
		}, [[name, build]]);
		// Some runtimes cannot answer synchronous V8 coverage requests.
		if (findings !== null) expect(findings).toEqual([]);
	});
});

if (process.env.WEBPACK_MARKDOWN_ISSUES_LIVE === "1") {
	const cache = path.resolve(
		__dirname,
		"../../../node_modules/.cache/markdown-tool-comparison"
	);
	describe("pinned independent Markdown parsers", () => {
		/** @type {{ Parser: new () => { parse: (source: string) => CommonmarkNode }, HtmlRenderer: new () => { render: (document: CommonmarkNode) => string } }} */
		const commonmark = require(
			require.resolve("commonmark", { paths: [cache] })
		);
		/** @type {(preset: string) => { render: (source: string) => string }} */
		const markdownIt = require(
			require.resolve("markdown-it", { paths: [cache] })
		);
		const parser = new commonmark.Parser();
		const renderer = new commonmark.HtmlRenderer();
		const other = markdownIt("commonmark");

		it.each([
			"commonmark",
			"markdown-it",
			"marked",
			"ironmark",
			"markdown-exit",
			"@markdoc/markdoc",
			"@textlint/markdown-to-ast",
			"micromark"
		])("uses the pinned %s version", (name) => {
			const file = path.join(cache, "node_modules", name, "package.json");
			/** @type {{ version: string }} */
			const manifest = JSON.parse(fs.readFileSync(file, "utf8"));
			expect(manifest.version).toBe(audit.references[name]);
		});
		it.each(audit.cases)(
			"#$issue $name: verifies independent HTML evidence",
			(entry) => {
				const source = fixture(
					"markdown",
					entry.fixture || PREFIX + entry.name
				);
				const document = parser.parse(source);
				expect(independentTree(document)).toEqual(entry.commonmarkTree);
				expect(renderer.render(document)).toBe(entry.commonmarkHtml);
				expect(other.render(source)).toBe(
					entry.markdownItHtml || entry.commonmarkHtml
				);
				if (entry.issue === 266) {
					verifyCodePrints(source, entry.commonmarkTree, (code) =>
						renderer.render(parser.parse(code))
					);
					verifyCodePrints(source, entry.commonmarkTree, (code) =>
						other.render(code)
					);
				}
			}
		);
	});

	describe("additional pinned JavaScript and WASM parsers", () => {
		/** @type {Record<string, (source: string) => string>} */
		const renderers = {};
		/** @type {((source: string) => MdastNode) | undefined} */
		let parseTextlint;
		beforeAll(async () => {
			/**
			 * @param {string} name a pinned package
			 * @returns {string} its ESM entry URL
			 */
			const entryUrl = (name) =>
				pathToFileURL(require.resolve(name, { paths: [cache] })).href;
			/** @type {{ parse: (source: string, options: { async: false, gfm: false, breaks: false }) => string }} */
			const marked = await import(entryUrl("marked"));
			/** @type {{ markdownToHtml: (source: string, options: { preset: string, disableRawHtml: boolean, enableTables: boolean, enableTaskLists: boolean }) => string }} */
			const ironmark = await import(entryUrl("ironmark/html"));
			/** @type {{ createMarkdownExit: (preset: string) => { render: (source: string) => string } }} */
			const markdownExit = await import(entryUrl("markdown-exit"));
			/** @type {{ parse: (source: string) => MdastNode }} */
			const textlint = await import(entryUrl("@textlint/markdown-to-ast"));
			/** @type {{ micromark: (source: string, options: { allowDangerousHtml: boolean, allowDangerousProtocol: boolean }) => string }} */
			const micromark = await import(entryUrl("micromark"));
			/** @type {{ parse: (source: string) => { type: string }, transform: (tree: { type: string }) => { name: string }, renderers: { html: (tree: { name: string }) => string } }} */
			const markdoc = require(
				require.resolve("@markdoc/markdoc", { paths: [cache] })
			);
			const exit = markdownExit.createMarkdownExit("commonmark");
			renderers.marked = (source) =>
				marked.parse(source, { async: false, gfm: false, breaks: false });
			renderers.ironmark = (source) =>
				ironmark.markdownToHtml(source, {
					preset: "strict",
					disableRawHtml: false,
					enableTables: false,
					enableTaskLists: false
				});
			renderers["markdown-exit"] = (source) => exit.render(source);
			renderers.markdoc = (source) =>
				markdoc.renderers.html(markdoc.transform(markdoc.parse(source)));
			renderers.micromark = (source) =>
				micromark.micromark(source, {
					allowDangerousHtml: true,
					allowDangerousProtocol: true
				});
			parseTextlint = textlint.parse;
		});

		/**
		 * Keep textlint's syntax values without applying HTML-rendering rules.
		 * @param {MdastNode} node a textlint AST node, whose type names stay uppercase
		 * @returns {MdastNode} its fields without source positions or raw spelling
		 */
		const textlintFields = (node) => ({
			type: node.type,
			value: node.value,
			depth: node.depth,
			ordered: node.ordered,
			start: node.start,
			spread: node.spread,
			checked: node.checked,
			url: node.url,
			title: node.title,
			lang: node.lang,
			meta: node.meta,
			identifier: node.identifier,
			label: node.label,
			referenceType: node.referenceType,
			children: node.children && node.children.map(textlintFields)
		});
		for (const name of [
			"marked",
			"ironmark",
			"markdown-exit",
			"markdoc",
			"micromark"
		]) {
			it.each(audit.cases)(
				`${name}: #$issue $name keeps its exact HTML evidence`,
				(entry) => {
					const source = fixture(
						"markdown",
						entry.fixture || PREFIX + entry.name
					);
					expect(renderers[name](source)).toBe(entry.additionalHtml[name]);
					if (entry.issue === 266)
						verifyCodePrints(source, entry.commonmarkTree, renderers[name]);
					if (
						entry.fixture === undefined &&
						[162, 241, 245].includes(entry.issue) &&
						(name === "marked" ||
							name === "markdown-exit" ||
							(name === "ironmark" && entry.issue === 245))
					) {
						for (const mode of /** @type {const} */ (["beautify", "minify"])) {
							const code = new markdown.syntax.SourceProcessor().process(
								source,
								{ mode }
							).code;
							expect(renderers[name](code)).toBe(entry.additionalHtml[name]);
						}
					}
				}
			);
		}
		it.each(audit.cases)(
			"textlint: #$issue $name keeps its AST evidence",
			(entry) => {
				if (parseTextlint === undefined)
					throw new Error("textlint was not loaded");
				const source = fixture(
					"markdown",
					entry.fixture || PREFIX + entry.name
				);
				expect(textlintFields(parseTextlint(source))).toEqual(
					entry.textlintTree
				);
			}
		);
	});
}

if (process.env.WEBPACK_MARKDOWN_ISSUES_EXTERNAL === "1") {
	describe("pinned C and Python Markdown parsers", () => {
		/** @type {Record<string, string | undefined>} */
		const paths = {
			cmark: process.env.WEBPACK_MARKDOWN_ISSUES_CMARK,
			md4c: process.env.WEBPACK_MARKDOWN_ISSUES_MD4C,
			mistune: process.env.WEBPACK_MARKDOWN_ISSUES_PYTHON
		};
		/** @type {Record<string, string[]>} */
		const options = {
			cmark: ["--unsafe"],
			md4c: ["--commonmark"],
			mistune: [
				"-c",
				"import sys,mistune; sys.stdout.write(mistune.create_markdown(escape=False, plugins=[])(sys.stdin.read()))"
			]
		};
		for (const name of ["cmark", "md4c", "mistune"]) {
			it(`uses the pinned ${name} version`, () => {
				const executable = paths[name];
				if (!executable) throw new Error(`Missing executable for ${name}`);
				const args =
					name === "mistune"
						? ["-c", "import mistune; print(mistune.__version__)"]
						: ["--version"];
				expect(
					execFileSync(executable, args, { encoding: "utf8" }).trim()
				).toBe(
					name === "cmark"
						? `cmark ${audit.references[name]} - CommonMark converter\n(C) 2014-2016 John MacFarlane`
						: audit.references[name]
				);
			});
			it.each(audit.cases)(
				`${name}: #$issue $name keeps its exact HTML evidence`,
				(entry) => {
					const executable = paths[name];
					if (!executable) throw new Error(`Missing executable for ${name}`);
					const source = fixture(
						"markdown",
						entry.fixture || PREFIX + entry.name
					);
					expect(
						execFileSync(executable, options[name], {
							input: source,
							encoding: "utf8",
							timeout: 10000
						})
					).toBe(entry.additionalHtml[name]);
					if (entry.issue === 266) {
						verifyCodePrints(source, entry.commonmarkTree, (code) =>
							execFileSync(executable, options[name], {
								input: code,
								encoding: "utf8",
								timeout: 10000
							})
						);
					}
					if (
						entry.fixture === undefined &&
						[162, 241, 245].includes(entry.issue)
					) {
						for (const mode of /** @type {const} */ (["beautify", "minify"])) {
							const code = new markdown.syntax.SourceProcessor().process(
								source,
								{ mode }
							).code;
							expect(
								execFileSync(executable, options[name], {
									input: code,
									encoding: "utf8",
									timeout: 10000
								})
							).toBe(entry.additionalHtml[name]);
						}
					}
				}
			);
		}
	});
}
