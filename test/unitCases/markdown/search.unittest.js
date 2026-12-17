"use strict";

const { markdown } = require("webpack");
const {
	source: buildLabelHtml
} = require("../../fixtures/markdown/review-label-html-bounded-search/fixture");
const { fixture } = require("../../helpers/fixture");

const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;
const { NodeType, TokenType } = parser;

/** @import { MarkdownPath } from "../../../lib/markdown/syntax-parser.js" */

describe("Markdown bounded inline searches", () => {
	/**
	 * @param {MarkdownPath} node the deletion visited through the public facade
	 * @returns {void}
	 */
	const checkDeletionRange = (node) => {
		const parent = node.parent;
		if (parent === null || node.type(parent) !== NodeType.Emphasis) return;
		expect(node.start()).toBeGreaterThanOrEqual(node.start(parent));
		expect(node.end()).toBeLessThanOrEqual(node.end(parent));
	};

	it.each(["source", "inline edit"])("bounds cached deletion in %s", (mode) => {
		const source = fixture(
			"markdown",
			"review-gfm-cached-deletion-boundary"
		).trimEnd();
		let deletions = 0;
		let emphasis = 0;
		const processor = new SourceProcessor(markdownLanguage).use({
			[NodeType.Delete]: (node) => {
				deletions++;
				checkDeletionRange(node);
			},
			[NodeType.Emphasis]: () => {
				emphasis++;
			},
			[NodeType.Text]: (node) => {
				if (mode === "inline edit" && node.value() === "old") {
					node.replaceWith(source);
				}
			}
		});
		const result = processor.processSync(
			mode === "source" ? source : fixture("markdown", "editor-old"),
			{
				mode: "beautify",
				dialect: "gfm"
			}
		);
		expect(deletions).toBe(1);
		expect(emphasis).toBe(0);
		expect(result.code).toBe(source);
	});

	/** @type {[string, number, number][]} */
	const registrationControls = [
		["review-gfm-cached-deletion-attention-first", 0, 1],
		["review-deletion-first", 1, 0],
		["review-deletion-after-emphasis", 0, 2]
	];

	it.each(registrationControls)(
		"preserves resolver registration in %s",
		(name, expectedDelete, expectedEmphasis) => {
			let deletions = 0;
			let emphasis = 0;
			new SourceProcessor(markdownLanguage)
				.use({
					[NodeType.Delete]: () => {
						deletions++;
					},
					[NodeType.Emphasis]: () => {
						emphasis++;
					}
				})
				.processSync(fixture("markdown", name), {
					mode: "beautify",
					dialect: "gfm"
				});
			expect(deletions).toBe(expectedDelete);
			expect(emphasis).toBe(expectedEmphasis);
		}
	);

	it("keeps a valid cached single-tilde deletion", () => {
		const source = fixture("markdown", "review-gfm-cached-deletion-control");
		/** @type {[number, number][]} */
		const ranges = [];
		const result = new SourceProcessor(markdownLanguage)
			.use({
				[NodeType.Delete]: (node) => ranges.push([node.start(), node.end()])
			})
			.processSync(source, { mode: "beautify", dialect: "gfm" });
		expect(ranges).toEqual([[0, 3]]);
		expect(result.code).toBe(source.trimEnd());
	});

	it("emits a processing instruction as one HTML token", () => {
		const source = fixture("markdown", "review-inline-html-instruction-tokens");
		/** @type {[number, number][]} */
		const html = [];
		/** @type {number[]} */
		const emphasis = [];
		parser.tokenize(source, 0, {
			enter: (_input, type, start, end) => {
				if (type === TokenType.htmlText) html.push([start, end]);
				if (type === TokenType.emphasis || type === TokenType.strong) {
					emphasis.push(start);
				}
			}
		});
		expect(html).toEqual([[2, 12]]);
		expect(emphasis).toEqual([]);
	});

	it("bounds native HTML terminator searches inside label windows", () => {
		const source = buildLabelHtml(512);
		const original = String.prototype.indexOf;
		let calls = 0;
		let longWindows = 0;
		/**
		 * @this {string}
		 * @param {string} needle the searched string
		 * @param {number=} position first candidate offset
		 * @returns {number} the original search result
		 */
		function countIndexOf(needle, position) {
			if (needle === "?>") {
				calls++;
				if (this.length - Math.max(0, position || 0) > 999) longWindows++;
			}
			return original.call(this, needle, position);
		}
		String.prototype.indexOf = countIndexOf;
		try {
			new SourceProcessor(markdownLanguage).processSync(source, {
				mode: "beautify"
			});
		} finally {
			String.prototype.indexOf = original;
		}
		expect(calls).toBeGreaterThan(0);
		// One uncached whole-paragraph HTML search may exceed a label's window.
		expect(longWindows).toBeLessThanOrEqual(1);
	});
});
