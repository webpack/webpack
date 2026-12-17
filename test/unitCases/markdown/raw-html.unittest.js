"use strict";

const { markdown } = require("webpack");
const { SourceProcessor } = require("webpack");
const { fixture } = require("../../helpers/fixture");
const { toMdast, mdastFirstDiff } = require("../../helpers/markdownMdast");

const testReference =
	Number(process.versions.node.split(".")[0]) >= 22 &&
	process.versions.bun === undefined &&
	process.versions.deno === undefined
		? describe
		: describe.skip;

testReference("Markdown raw HTML printing", () => {
	/** @type {typeof import("micromark").micromark} */
	let renderRaw = () => {
		throw new Error("Raw Markdown reference was not loaded");
	};
	/** @type {typeof import("parse5").parseFragment} */
	let parseFragment = () => {
		throw new Error("HTML reference was not loaded");
	};
	beforeAll(async () => {
		const [markdownReference, htmlReference] = await Promise.all([
			import("micromark"),
			import("parse5")
		]);
		renderRaw = markdownReference.micromark;
		parseFragment = htmlReference.parseFragment;
	});

	/**
	 * Read the unnormalized renderer output, including its final raw-text LF.
	 * @param {string} source Markdown
	 * @returns {string} raw reference HTML
	 */
	const rawHtml = (source) =>
		renderRaw(source, {
			allowDangerousHtml: true,
			allowDangerousProtocol: true,
			defaultLineEnding: "\n"
		});

	/**
	 * @param {string} html rendered HTML
	 * @param {string} tag the expected raw-text element
	 * @returns {string} its HTML text value
	 */
	const htmlValue = (html, tag) => {
		const pending = [...parseFragment(html).childNodes];
		for (let i = 0; i < pending.length; i++) {
			const element = pending[i];
			if ("tagName" in element && element.tagName === tag) {
				return element.childNodes
					.map((child) => {
						if (!("value" in child)) {
							throw new Error("Expected raw HTML text");
						}
						return child.value;
					})
					.join("");
			}
			if ("childNodes" in element) pending.push(...element.childNodes);
		}
		throw new Error(`Missing ${tag} element`);
	};

	/** @type {[string, string][]} */
	const cases = [
		["spec-html-raw-mixed-closer", "style"],
		["review-html-textarea-mixed-closer", "textarea"]
	];
	/** @type {[string, string, boolean][]} */
	const lifetimeCases = [
		["review-list-html-explicit-thematic", "script", true],
		["review-html-style-followed-paragraph", "style", true],
		["review-html-textarea-followed-paragraph", "textarea", true],
		["review-html-style-followed-list", "style", true],
		["review-html-textarea-followed-list", "textarea", true],
		["review-html-style-followed-paragraph-no-eof", "style", false]
	];
	/** @type {[string, boolean][]} */
	const lineEndingCases = [
		["_shared/review-html-style-followed-paragraph-crlf", false],
		["_shared/review-html-style-followed-paragraph-cr", false],
		["_shared/review-html-style-mixed-closer-cr", true]
	];
	const htmlEofCases = [
		"html-block-boundaries",
		"prettier-tests-format-markdown-html-html-multiline-md-341bb155fa77",
		"prettier-tests-format-markdown-html-html-problematic-1-md-d37b3ebff106",
		"reference-html-div-blank-control",
		"spec-crlf-html"
	];
	for (const mode of /** @type {const} */ (["beautify", "minify", "copy"])) {
		it.each(htmlEofCases)(
			`preserves document EOF around %s HTML in ${mode} mode`,
			(name) => {
				const source = fixture("markdown", name);
				const processor = new SourceProcessor(markdown.language);
				const { code } =
					mode === "copy"
						? processor.processSync(source, { mode: "copy" })
						: processor.processSync(source, { mode });
				expect(rawHtml(code).replace(/\r\n?/g, "\n")).toBe(
					rawHtml(source).replace(/\r\n?/g, "\n")
				);
			}
		);
		it.each(lineEndingCases)(
			`preserves raw HTML values with %s in ${mode} mode`,
			(name, unchanged) => {
				const source = fixture("markdown", name);
				const expectedHtml = rawHtml(source);
				const expectedValue = htmlValue(expectedHtml, "style");
				expect(expectedValue.endsWith("\n")).toBe(true);
				const processor = new SourceProcessor(markdown.language);
				const { code } =
					mode === "copy"
						? processor.processSync(source, { mode: "copy" })
						: processor.processSync(source, { mode });
				const actualHtml = rawHtml(code);
				expect(htmlValue(actualHtml, "style")).toBe(expectedValue);
				expect(actualHtml.replace(/\r\n?/g, "\n")).toBe(
					expectedHtml.replace(/\r\n?/g, "\n")
				);
				if (unchanged) expect(code).toBe(source);
			}
		);
		it.each(lifetimeCases)(
			`preserves document EOF after %s raw %s in ${mode} mode`,
			(name, tag, finalLineFeed) => {
				const source = fixture("markdown", name);
				expect(source.endsWith("\n")).toBe(finalLineFeed);
				const expectedHtml = rawHtml(source);
				const expectedValue = htmlValue(expectedHtml, tag);
				expect(expectedValue.endsWith("\n")).toBe(finalLineFeed);
				const processor = new SourceProcessor(markdown.language);
				const { code } =
					mode === "copy"
						? processor.processSync(source, { mode: "copy" })
						: processor.processSync(source, { mode });
				const actualHtml = rawHtml(code);
				expect(htmlValue(actualHtml, tag)).toBe(expectedValue);
				expect(actualHtml).toBe(expectedHtml);
			}
		);
		it.each(cases)(`preserves %s raw %s value in ${mode} mode`, (name, tag) => {
			const source = fixture("markdown", name);
			const expectedHtml = rawHtml(source);
			const expectedValue = htmlValue(expectedHtml, tag);
			expect(expectedValue.endsWith("\n")).toBe(true);
			const processor = new SourceProcessor(markdown.language);
			const { code } =
				mode === "copy"
					? processor.processSync(source, { mode: "copy" })
					: processor.processSync(source, { mode });
			const actualHtml = rawHtml(code);
			expect(htmlValue(actualHtml, tag)).toBe(expectedValue);
			expect(actualHtml).toBe(expectedHtml);
		});
	}
});

testReference("Markdown lazy generic HTML in lists", () => {
	/** @type {typeof import("micromark").micromark} */
	let renderRaw = () => {
		throw new Error("Raw Markdown reference was not loaded");
	};
	/** @type {typeof import("mdast-util-from-markdown").fromMarkdown} */
	let parseRaw = () => {
		throw new Error("Raw Markdown reference was not loaded");
	};
	beforeAll(async () => {
		const [renderer, tree] = await Promise.all([
			import("micromark"),
			import("mdast-util-from-markdown")
		]);
		renderRaw = renderer.micromark;
		parseRaw = tree.fromMarkdown;
	});

	/**
	 * @param {string} source Markdown
	 * @returns {string} the exact reference HTML
	 */
	const html = (source) =>
		renderRaw(source, {
			allowDangerousHtml: true,
			allowDangerousProtocol: true,
			defaultLineEnding: "\n"
		});

	const cases = [
		"review-quote-list-html-lazy-fence",
		"review-list-html-lazy-fence",
		"review-list-html-lazy-leading-indent",
		"review-list-html-lazy-partial-indent",
		"review-list-html-lazy-nested",
		"review-list-html-proper-partial-tab"
	];
	it.each(cases)("matches the raw reference blocks in %s", (name) => {
		const source = fixture("markdown", name);
		expect(mdastFirstDiff(toMdast(source), parseRaw(source))).toBeNull();
	});
	for (const mode of /** @type {const} */ (["beautify", "minify", "copy"])) {
		it.each(cases)(`preserves exact raw HTML in %s, ${mode}`, (name) => {
			const source = fixture("markdown", name);
			const processor = new SourceProcessor(markdown.language);
			const { code } =
				mode === "copy"
					? processor.processSync(source, { mode: "copy" })
					: processor.processSync(source, { mode });
			expect(html(code)).toBe(html(source));
			expect(mdastFirstDiff(parseRaw(code), parseRaw(source))).toBeNull();
		});
	}

	for (const mode of /** @type {const} */ (["beautify", "minify"])) {
		it(`keeps an edited ordered list start with lazy HTML in ${mode}`, () => {
			const source = fixture("markdown", "review-generic-html-ordered-edit");
			const expected = fixture(
				"markdown",
				"review-generic-html-ordered-expected"
			);
			const processor = new SourceProcessor(markdown.language).use({
				[markdown.syntax.parser.NodeType.List]: (path) => path.setValue(17)
			});
			const { code } = processor.processSync(source, { mode });
			expect(html(code)).toBe(html(expected));
			expect(mdastFirstDiff(parseRaw(code), parseRaw(expected))).toBeNull();
		});
		it(`keeps replaced first paragraph with lazy HTML in ${mode}`, () => {
			const source = fixture("markdown", "review-list-html-lazy-fence");
			const expected = fixture("markdown", "review-generic-html-text-expected");
			const replacement = fixture(
				"markdown",
				"review-generic-html-text-replacement"
			);
			let replaced = false;
			const processor = new SourceProcessor(markdown.language).use({
				[markdown.syntax.parser.NodeType.Paragraph]: (path) => {
					if (!replaced) {
						replaced = true;
						path.replaceWith(replacement);
					}
				}
			});
			const { code } = processor.processSync(source, { mode });
			expect(html(code)).toBe(html(expected));
			expect(mdastFirstDiff(parseRaw(code), parseRaw(expected))).toBeNull();
		});
	}
});
