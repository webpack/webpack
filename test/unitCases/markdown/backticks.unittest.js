"use strict";

const path = require("path");
const { markdown } = require("webpack");
const { fixture, fixtures } = require("../../helpers/fixture");
const {
	blockCounter,
	scalingRelation
} = require("../../helpers/syntaxInvariants/relations");
const { SourceProcessor } = require("webpack");
const markdownLanguage = markdown.language;
const { parser } = markdown.syntax;

/** @type {[string, { value: string, source: string }[]][]} */
const spanCases = [
	[
		"review-backtick-shared-siblings",
		[
			{ value: "a", source: "`a`" },
			{ value: "b", source: "`b`" },
			{ value: "c", source: "`c`" },
			{ value: "tail", source: "`tail`" }
		]
	],
	["review-backtick-escaped-opening", [{ value: "x", source: "`x`" }]],
	["review-backtick-child-boundary", [{ value: "wide", source: "``wide``" }]],
	[
		"review-backtick-table-shared",
		[
			{ value: "a|b", source: "`a\\|b`" },
			{ value: "c", source: "`c`" },
			{ value: "d", source: "`d`" }
		]
	]
];

describe("Markdown shared backtick indexes", () => {
	it.each(spanCases)(
		"keeps code spans and source ranges in %s",
		(name, expected) => {
			const source = fixture("markdown", name);
			/** @type {{ value: string, source: string }[]} */
			const spans = [];
			const { code } = new SourceProcessor(markdownLanguage)
				.use({
					[parser.NodeType.InlineCode]: (node) => {
						spans.push({ value: String(node.value()), source: node.source() });
						expect(source.slice(node.start(), node.end())).toBe(node.source());
					}
				})
				.processSync(source, { mode: "copy", dialect: "gfm" });
			expect(spans).toEqual(expected);
			expect(code).toBe(source);
		}
	);

	it("scales a public print with nested emphasis without backticks", () => {
		const entry = fixtures("markdown").find(
			(one) => one.name === "review-emphasis-backtick-scaling"
		);
		if (entry === undefined || entry.sized === undefined) {
			throw new Error("Missing sized emphasis fixture");
		}
		const build = entry.sized;
		const counter = blockCounter(path.resolve(__dirname, "../../../lib"));
		if (counter === null) return;
		try {
			jest.isolateModules(() => {
				/** @type {typeof import("webpack")} */
				const isolated = require("webpack");
				const syntax = isolated.markdown.syntax;
				/**
				 * @param {number=} size strong nesting depth
				 * @returns {void}
				 */
				const print = (size) => {
					const source = build(size);
					const expected = size === undefined ? 32 : size;
					let depth = 0;
					let deepest = 0;
					let strong = 0;
					/** @type {string[]} */
					const text = [];
					const { code } = new isolated.SourceProcessor(
						isolated.markdown.language
					)
						.use({
							[syntax.parser.NodeType.Strong]: {
								enter: () => {
									depth++;
									strong++;
									deepest = Math.max(deepest, depth);
								},
								exit: () => {
									depth--;
								}
							},
							[syntax.parser.NodeType.Text]: (node) => {
								text.push(String(node.value()));
							}
						})
						.processSync(source, { mode: "beautify" });
					expect(strong).toBe(expected);
					expect(deepest).toBe(expected);
					expect(depth).toBe(0);
					expect(text.join("")).toBe("x\nx");
					expect(code).toBe(source.trimEnd());
				};
				print();
				const reports = scalingRelation(
					(size) => counter.count(() => print(size)),
					64
				);
				expect(reports).toEqual([]);
			});
		} finally {
			counter.stop();
		}
	});
});
