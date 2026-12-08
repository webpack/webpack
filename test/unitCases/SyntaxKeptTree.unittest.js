"use strict";

const { answerOf, fixture, fixtures } = require("../helpers/fixture");
const webpack = require("../..");
const SourceProcessor = require("../../lib/util/SourceProcessor");

/** @typedef {import("../helpers/fixture").FixtureLanguage} FixtureLanguage */
/** @typedef {import("../helpers/fixture").PrintOptionSet} PrintOptionSet */
/** @typedef {import("../../lib/util/SourceProcessor").KeptTree} KeptTree */
/** @typedef {{ code: string, map?: unknown }} Printed */

const BIG_CSS = fixture(
	"css",
	"kept-tree-a-block-past-the-stream-threshold-prints-again-and-again"
);
const BOM_CSS = fixture("css", "postcss-parser-tests-bom");
/** @type {Record<"css" | "html" | "javascript", string>} */
const SMALL = {
	css: fixture(
		"css",
		"source-processor-mode-css-walks-without-printing-when-none-is-asked-for"
	),
	html: fixture(
		"html",
		"source-processor-mode-html-walks-without-printing-when-none-is-asked-for"
	),
	javascript: fixture(
		"javascript",
		"javascript-source-processor-printing-should-beautify-each-statement-member-and"
	)
};

/**
 * @typedef {object} Processor
 * @property {(input: string | KeptTree, options: PrintOptionSet & { tree?: true, compress?: Record<string, never> }) => { code: string, map?: unknown, tree: KeptTree }} process runs the language's grammar
 */

/** @type {Record<"css" | "html" | "xml" | "javascript", () => Processor>} */
const PROCESSORS = {
	css: () =>
		/** @type {Processor} */ (
			/** @type {unknown} */ (new webpack.css.syntax.SourceProcessor())
		),
	html: () =>
		/** @type {Processor} */ (
			/** @type {unknown} */ (new webpack.html.syntax.SourceProcessor())
		),
	xml: () =>
		/** @type {Processor} */ (
			/** @type {unknown} */ (new webpack.html.syntax.SourceProcessor())
		),
	javascript: () =>
		/** @type {Processor} */ (
			/** @type {unknown} */ (new webpack.javascript.syntax.SourceProcessor())
		)
};

/**
 * @param {PrintOptionSet} options a fixture's option set
 * @returns {PrintOptionSet} a copy a print may change freely
 */
const copy = (options) => JSON.parse(JSON.stringify(options));

/**
 * @param {Printed} printed a print's result
 * @returns {string} its code and source map, compared as one string
 */
const textOf = (printed) =>
	`${printed.code}\n${JSON.stringify(printed.map) || ""}`;

for (const lang of /** @type {(keyof typeof PROCESSORS)[]} */ (
	Object.keys(PROCESSORS)
)) {
	describe(`${lang} kept tree`, () => {
		it("prints a kept tree as the source prints", () => {
			/** @type {string[]} */
			const differ = [];
			for (const { name, source, options } of fixtures(lang)) {
				for (const set of options) {
					const xml = lang === "xml" ? { xml: true } : {};
					const direct = answerOf(() =>
						textOf(PROCESSORS[lang]().process(source, { ...copy(set), ...xml }))
					);
					const kept = answerOf(() => {
						const processor = PROCESSORS[lang]();
						const { tree } = processor.process(source, {
							...copy(set),
							...xml,
							tree: true
						});
						try {
							return textOf(processor.process(tree, { ...copy(set), ...xml }));
						} finally {
							tree.release();
						}
					});
					if (kept !== direct) differ.push(`${name} ${JSON.stringify(set)}`);
				}
			}
			expect(differ).toEqual([]);
		});
	});
}

describe("kept tree", () => {
	it("prints a CSS block it streams again and again", () => {
		for (const set of /** @type {PrintOptionSet[]} */ ([
			{ mode: "minify" },
			{ mode: "beautify" }
		])) {
			const processor = PROCESSORS.css();
			const { code } = processor.process(BIG_CSS, copy(set));
			const { tree } = processor.process(BIG_CSS, { ...copy(set), tree: true });
			expect(processor.process(tree, copy(set)).code).toBe(code);
			expect(processor.process(tree, copy(set)).code).toBe(code);
			tree.release();
		}
	});

	it("refuses a released tree", () => {
		for (const lang of /** @type {const} */ (["css", "html", "javascript"])) {
			const processor = PROCESSORS[lang]();
			const { tree } = processor.process(SMALL[lang], {
				mode: "minify",
				tree: true
			});
			tree.release();
			expect(() => processor.process(tree, { mode: "minify" })).toThrow(
				lang === "javascript" ? /did not keep/ : /released tree/
			);
		}
	});

	it("refuses an HTML tree or a compressed JavaScript tree a print consumed", () => {
		for (const lang of /** @type {const} */ (["html", "javascript"])) {
			const processor = PROCESSORS[lang]();
			const set =
				lang === "javascript"
					? { mode: /** @type {const} */ ("minify"), compress: {} }
					: { mode: /** @type {const} */ ("minify") };
			const { tree } = processor.process(SMALL[lang], { ...set, tree: true });
			processor.process(tree, set);
			expect(() => processor.process(tree, set)).toThrow(/a print consumed/);
			tree.release();
		}
	});

	it("refuses a JavaScript tree printed as another print", () => {
		const processor = PROCESSORS.javascript();
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			compress: {},
			tree: true
		});
		expect(() => processor.process(tree, { mode: "minify" })).toThrow(
			/only as the print it was kept for/
		);
		tree.release();
	});

	it("refuses a CSS tree printed with other BOM handling", () => {
		const processor = PROCESSORS.css();
		const { tree } = processor.process(BOM_CSS, { mode: "minify", tree: true });
		expect(() => processor.process(tree, { mode: "beautify" })).toThrow(
			/BOM handling/
		);
		tree.release();
	});

	it("refuses to keep a tree a grammar cannot keep", () => {
		const processor = new SourceProcessor(() => {});
		expect(() => processor.process(SMALL.css, { tree: true })).toThrow(
			/keeps no tree/
		);
	});
});
