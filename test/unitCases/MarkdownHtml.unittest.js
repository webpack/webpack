"use strict";

const { css, html, javascript, markdown } = require("webpack");
const { fixture } = require("../helpers/fixture");
const { loadMarkdownCorpus } = require("../helpers/markdownCorpus");

const { SourceProcessor, htmlPlugin, parser, sanitizePlugin } = markdown.syntax;
const { NodeType, Part } = parser;

/** @import { MarkdownProcessOptions } from "../../lib/markdown/syntax-parser.js" */

/** @typedef {MarkdownProcessOptions & { mode?: "beautify" | "minify" }} PrintSettings */

/** @type {MarkdownProcessOptions} */
const GFM = { dialect: "gfm", frontmatter: "yaml" };

/**
 * @param {string} source Markdown
 * @param {PrintSettings=} options process options
 * @returns {string} its HTML
 */
const toHtml = (source, options) =>
	new SourceProcessor()
		.use(htmlPlugin)
		.process(source, { mode: "beautify", ...options }).code;

/**
 * @param {string} source Markdown
 * @param {PrintSettings=} options process options
 * @returns {string} its sanitized HTML
 */
const toSafeHtml = (source, options) =>
	new SourceProcessor()
		.use([sanitizePlugin, htmlPlugin])
		.process(source, { mode: "beautify", ...options }).code;

/** @type {(node: { remove: () => void }) => void} */
const remove = (node) => node.remove();

describe("Markdown htmlPlugin", () => {
	it("prints blocks and inlines", () => {
		const source = fixture("markdown", "html-plugin-blocks");
		expect(toHtml(source)).toMatchSnapshot("beautify");
		expect(toHtml(source, { mode: "minify" })).toMatchSnapshot("minify");
	});

	it("prints GFM and leaves the frontmatter out", () => {
		const source = fixture("markdown", "html-plugin-gfm");
		expect(toHtml(source, GFM)).toMatchSnapshot("beautify");
		expect(toHtml(source, { ...GFM, mode: "minify" })).toMatchSnapshot(
			"minify"
		);
	});

	it("prints footnotes on one line when minified", () => {
		const html = toHtml(fixture("markdown", "gfm-footnotes"), {
			dialect: "gfm",
			mode: "minify"
		});
		expect(html).toMatchSnapshot();
	});

	it("links back from whatever block a footnote ends with", () => {
		const source = fixture("markdown", "html-plugin-footnote-endings");
		expect(toHtml(source, GFM)).toMatchSnapshot("beautify");
		expect(toHtml(source, { ...GFM, mode: "minify" })).toMatchSnapshot(
			"minify"
		);
		expect(toSafeHtml(source, { ...GFM, mode: "minify" })).toMatchSnapshot(
			"sanitized"
		);
	});

	it("gives every footnote and every call an id of its own", () => {
		const html = toHtml(fixture("markdown", "html-plugin-footnote-ids"), GFM);
		const ids = (html.match(/ id="[^"]+"/g) || []).map((id) => id.slice(5, -1));
		const targets = (html.match(/ href="#[^"]+"/g) || []).map((href) =>
			href.slice(8, -1)
		);
		expect(ids).toEqual([
			"user-content-fnref-x",
			"user-content-fnref-x-3",
			"user-content-fnref-x-2",
			"user-content-fnref-x-4",
			"user-content-fnref-a%22b",
			"user-content-fnref-a%2522b",
			"footnote-label",
			"user-content-fn-x",
			"user-content-fn-x-2",
			"user-content-fn-a%22b",
			"user-content-fn-a%2522b"
		]);
		expect(new Set(ids).size).toBe(ids.length);
		expect(targets.filter((target) => !ids.includes(target))).toEqual([]);
		expect(new Set(targets).size).toBe(ids.length - 1);
	});

	it("tells a lone surrogate in a footnote's label from what a URL has for it", () => {
		const source = fixture("markdown", "html-plugin-footnote-surrogate");
		const ids = toHtml(source, GFM).match(/ id="[^"]+"/g) || [];
		expect(ids).toContain(' id="user-content-fn-a%ud800b"');
		expect(ids).toContain(' id="user-content-fn-a%EF%BF%BDb"');
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("replaces a lone surrogate in a URL, and encodes a pair", () => {
		/**
		 * @param {string} url a destination
		 * @returns {string} the printed document
		 */
		const withUrl = (url) =>
			new SourceProcessor()
				.use(htmlPlugin)
				.use({ [NodeType.Link]: (node) => node.setText(Part.url, url) })
				.process(fixture("markdown", "html-plugin-blocks"), {
					mode: "minify"
				}).code;
		expect(withUrl("/a\uD800b")).toContain('href="/a%EF%BF%BDb"');
		expect(withUrl("/a\uD83D\uDE00b")).toContain('href="/a%F0%9F%98%80b"');
	});

	it("prints every CommonMark example as published", () => {
		const cases = loadMarkdownCorpus().cases.filter(
			({ source }) => source === "commonmark"
		);
		expect(cases).toHaveLength(652);
		/** @type {number[]} */
		const different = [];
		for (const testCase of cases) {
			const html = toHtml(testCase.markdown);
			if (html.replace(/\n$/, "") !== testCase.html.replace(/\n$/, "")) {
				different.push(testCase.example);
			}
		}
		expect(different).toEqual([]);
	});

	it("prints what a visitor left", () => {
		const source = fixture("markdown", "html-plugin-gfm");
		const html = new SourceProcessor()
			.use(htmlPlugin)
			.use({ [NodeType.FootnoteDefinition]: remove })
			.process(source, { ...GFM, mode: "minify" }).code;
		expect(html).toContain(
			"First[^note], again[^note] and nested[^code], empty[^empty]."
		);
		expect(html).not.toContain("<section");

		const withoutDefinitions = new SourceProcessor()
			.use(htmlPlugin)
			.use({ [NodeType.Definition]: remove })
			.process(fixture("markdown", "html-plugin-blocks"), {
				mode: "minify"
			}).code;
		expect(withoutDefinitions).toContain("<p>Image reference and <a");
		expect(withoutDefinitions).toContain("a forward reference,\n<a");
	});

	it("ends edited code with a line break", () => {
		const html = new SourceProcessor()
			.use(htmlPlugin)
			.use({ [NodeType.Code]: (node) => node.setValue("edited") })
			.process(fixture("markdown", "indented-code"), { mode: "minify" }).code;
		expect(html).toContain("<pre><code>edited\n</code></pre>");
	});

	it("adds no scheme to an edited email address", () => {
		const html = new SourceProcessor()
			.use(htmlPlugin)
			.use({
				[NodeType.Link]: (node) => {
					if (node.textOf(Part.url) === "user@example.com") {
						node.setText(Part.url, "https://example.com/contact");
					}
				}
			})
			.process(fixture("markdown", "html-plugin-blocks"), {
				mode: "minify"
			}).code;
		expect(html).toContain('<a href="https://example.com/contact">');
		expect(html).not.toContain("mailto:");
	});

	it("prints a kept tree, and an async run alike", async () => {
		const source = fixture("markdown", "html-plugin-gfm");
		const processor = new SourceProcessor().use([sanitizePlugin, htmlPlugin]);
		const expected = toSafeHtml(source, GFM);
		const { tree } = new SourceProcessor().process(source, {
			...GFM,
			tree: true
		});
		try {
			expect(processor.process(tree, { ...GFM, mode: "beautify" }).code).toBe(
				expected
			);
		} finally {
			tree.release();
		}
		const run = await processor.processAsync(source, {
			...GFM,
			mode: "beautify"
		});
		expect(run.code).toBe(expected);
	});

	it("refuses a copy, which keeps the source", () => {
		const source = fixture("markdown", "html-plugin-unsafe");
		for (const plugin of [htmlPlugin, sanitizePlugin]) {
			expect(() =>
				new SourceProcessor().use([plugin]).process(source, { mode: "copy" })
			).toThrow(/applies no htmlPlugin or sanitizePlugin/);
		}
		const plain = new SourceProcessor();
		plain.process(source, { mode: "beautify" });
		expect(plain.process(source, { mode: "copy" }).code).toBe(source);
	});

	it("is refused by the languages that print with more than a node printer", () => {
		for (const refuse of [
			() => new css.syntax.SourceProcessor().use({ printer: () => "" }),
			() => new html.syntax.SourceProcessor().use({ printer: () => "" }),
			() => new javascript.syntax.SourceProcessor().use({ printer: () => "" })
		]) {
			expect(refuse).toThrow("this language applies no printer plugins");
		}
	});
});

describe("Markdown sanitizePlugin", () => {
	it("escapes raw HTML and empties unsafe URLs", () => {
		const source = fixture("markdown", "html-plugin-unsafe");
		expect(toSafeHtml(source)).toMatchSnapshot("HTML");
		expect(
			new SourceProcessor()
				.use(sanitizePlugin)
				.process(source, { mode: "beautify" }).code
		).toMatchSnapshot("Markdown");
	});

	it("runs whichever order the plugins are applied in", () => {
		const source = fixture("markdown", "html-plugin-unsafe");
		expect(
			new SourceProcessor()
				.use([htmlPlugin, sanitizePlugin])
				.process(source, { mode: "beautify" }).code
		).toBe(toSafeHtml(source));
	});

	it("leaves no text that reads as a link once its HTML is escaped", () => {
		const source = fixture("markdown", "html-plugin-text-beside-html");
		const safe = new SourceProcessor()
			.use(sanitizePlugin)
			.process(source, { mode: "minify" }).code;
		expect(toHtml(safe)).toBe(toSafeHtml(source));
		expect(toHtml(safe)).not.toContain("href");
	});

	const itModern =
		Number(process.versions.node.split(".")[0]) >= 22 &&
		process.versions.bun === undefined &&
		process.versions.deno === undefined
			? it
			: it.skip;

	itModern("sanitizes every example as micromark does", async () => {
		const { micromark } = await import("micromark");
		const { gfm, gfmHtml } = await import("micromark-extension-gfm");
		/** @type {string[]} */
		const different = [];
		for (const testCase of loadMarkdownCorpus().cases) {
			const isGfm = testCase.source === "gfm";
			const reference = micromark(testCase.markdown, {
				extensions: isGfm ? [gfm()] : [],
				htmlExtensions: isGfm ? [gfmHtml()] : []
			});
			const html = toSafeHtml(testCase.markdown, { dialect: testCase.source });
			if (html.replace(/\n$/, "") !== reference.replace(/\n$/, "")) {
				different.push(`${testCase.source} ${testCase.example}`);
			}
		}
		expect(different).toEqual([]);
	});
});
