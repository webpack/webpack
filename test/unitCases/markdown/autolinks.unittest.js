"use strict";

const { markdown } = require("webpack");
const fs = require("fs");
const path = require("path");
const { execFileSync } = require("child_process");
const { pathToFileURL } = require("url");
const { fixture } = require("../../helpers/fixture");
const { parseCommonmark } = require("../../helpers/markdownCommonmark");
const { SourceProcessor, parser } = markdown.syntax;
const { A, NodeType, Part, parseMarkdown } = parser;

/** @import { DefaultTreeAdapterTypes } from "parse5" */

describe("Markdown autolink printing", () => {
	for (const mode of /** @type {const} */ (["beautify", "minify"])) {
		it.each(/** @type {const} */ (["commonmark", "gfm"]))(
			`preserves opaque autolink spelling in ${mode} with %s`,
			(dialect) => {
				const source = fixture(
					"markdown",
					"review-autolink-entities"
				).trimEnd();
				const code = new SourceProcessor().process(source, {
					mode,
					dialect
				}).code;
				expect(code).toBe(source);
				expect(parseCommonmark(code)).toEqual(parseCommonmark(source));
			}
		);

		it(`keeps each original autolink kind in ${mode}`, () => {
			const source = fixture("markdown", "review-autolink-kinds").trimEnd();
			expect(
				new SourceProcessor().process(source, { mode, dialect: "gfm" }).code
			).toBe(source);
		});

		it(`retains destination prefix edits for each autolink kind in ${mode}`, () => {
			for (const source of fixture("markdown", "review-autolink-kinds")
				.trimEnd()
				.split("\n\n")) {
				const original = A.child(
					0,
					A.child(0, parseMarkdown(source, 0, { dialect: "gfm" }))
				);
				const label = source.startsWith("<") ? source.slice(1, -1) : source;
				const href = A.textOf(Part.url, original);
				const destination = href === label ? `http://${label}` : label;
				const { code } = new SourceProcessor()
					.use({
						[NodeType.Link]: (node) => node.setText(Part.url, destination)
					})
					.process(source, { mode, dialect: "gfm" });
				const link = A.child(
					0,
					A.child(0, parseMarkdown(code, 0, { dialect: "gfm" }))
				);
				expect(A.textOf(Part.url, link)).toBe(destination);
			}
		});

		it.each([
			"title",
			"empty title",
			"destination",
			"prefixed destination",
			"text"
		])(`retains an entity autolink's edited %s in ${mode}`, (edit) => {
			const source = fixture(
				"markdown",
				"reference-entity-named-autolink"
			).trimEnd();
			const original = source.slice(1, -1);
			const destination =
				edit === "prefixed destination" ? `mailto:${original}` : "/next";
			const { code } = new SourceProcessor()
				.use({
					[NodeType.Link]: (node) => {
						if (edit === "title" || edit === "empty title")
							node.setText(Part.title, edit === "title" ? "title" : "");
						else if (edit === "destination" || edit === "prefixed destination")
							node.setText(Part.url, destination);
					},
					[NodeType.Text]: (node) => {
						if (edit === "text" && node.within(NodeType.Link))
							node.setValue("changed");
					}
				})
				.process(source, { mode });
			const link = A.child(0, A.child(0, parseMarkdown(code)));
			expect(A.type(link)).toBe(NodeType.Link);
			expect(A.textOf(Part.url, link)).toBe(
				edit === "destination" || edit === "prefixed destination"
					? destination
					: original
			);
			expect(A.textOf(Part.title, link)).toBe(
				edit === "title" ? "title" : edit === "empty title" ? "" : null
			);
			let label = "";
			for (const child of A.children(link)) {
				expect(A.type(child)).toBe(NodeType.Text);
				label += String(A.value(child));
			}
			expect(label).toBe(edit === "text" ? "changed" : original);
		});

		it.each(["title", "text", "destination"])(
			`retains an email autolink's edited %s in ${mode}`,
			(edit) => {
				const source = fixture("markdown", "review-autolink-kinds")
					.trimEnd()
					.split("\n\n")[1];
				const { code } = new SourceProcessor()
					.use({
						[NodeType.Link]: (node) => {
							if (edit === "title") node.setText(Part.title, "title");
							else if (edit === "destination") node.setText(Part.url, "/next");
						},
						[NodeType.Text]: (node) => {
							if (edit === "text" && node.within(NodeType.Link))
								node.setValue("changed");
						}
					})
					.process(source, { mode });
				const link = A.child(0, A.child(0, parseMarkdown(code)));
				expect(A.textOf(Part.url, link)).toBe(
					edit === "destination" ? "/next" : "mailto:a@example.com"
				);
				expect(A.textOf(Part.title, link)).toBe(
					edit === "title" ? "title" : null
				);
			}
		);

		it(`retains parsed label edits with an unchanged destination in ${mode}`, () => {
			const source = fixture(
				"markdown",
				"review-autolink-label-collision"
			).trimEnd();
			const body = fixture(
				"markdown",
				"review-autolink-label-collision-body"
			).trimEnd();
			const { code } = new SourceProcessor()
				.use({
					[NodeType.Text]: (node) => {
						if (node.within(NodeType.Link) && node.value() === body)
							node.replaceWith(body);
					}
				})
				.process(source, { mode });
			const link = A.child(0, A.child(0, parseMarkdown(code)));
			expect(A.type(link)).toBe(NodeType.Link);
			expect(A.textOf(Part.url, link)).toBe(body);
			expect(
				A.children(link).some((child) => A.type(child) === NodeType.Emphasis)
			).toBe(true);
		});
	}
});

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
				const code = new SourceProcessor().process(source, { mode }).code;
				for (const render of Object.values(renderers)) {
					expect(linkValues(render(code))).toEqual(linkValues(render(source)));
				}
			}
		);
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
	visit(require("parse5").parseFragment(html));
	return links;
};
