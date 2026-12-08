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
const COMMENTED_CSS = fixture(
	"css",
	"kept-tree-a-walk-that-reads-nothing-leaves-the-tree-for-the-print"
);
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

	it("prints a CSS tree a walk that read nothing left alone", () => {
		const { css } = webpack;
		const processor = new css.syntax.SourceProcessor();
		const { code } = processor.process(COMMENTED_CSS, { mode: "beautify" });
		const { tree } = processor.process(COMMENTED_CSS, {
			mode: "beautify",
			tree: true
		});
		processor.process(tree, {});
		const commented = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.Comment]: () => {}
		});
		expect(commented.process(tree, { mode: "beautify" }).code).toBe(code);
		tree.release();
	});

	it("gives a CSS tree its streamed blocks back when a visitor throws", () => {
		const { css } = webpack;
		let calls = 0;
		const processor = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.AtRule]: () => {
				if (calls++ === 0) throw new Error("once");
			}
		});
		const { code } = new css.syntax.SourceProcessor().process(BIG_CSS, {
			mode: "minify"
		});
		const { tree } = processor.process(BIG_CSS, { mode: "minify", tree: true });
		expect(() => processor.process(tree, { mode: "minify" })).toThrow("once");
		expect(processor.process(tree, { mode: "minify" }).code).toBe(code);
		tree.release();
	});

	it("edits a CSS tree only in a print, which consumes it", () => {
		const { css } = webpack;
		const processor = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.Ident]: (path) => {
				if (path.value() === "a") path.setValue("b");
			}
		});
		const { tree } = processor.process(SMALL.css, {
			mode: "minify",
			tree: true
		});
		expect(() => processor.process(tree, {})).toThrow(/only during a print/);
		expect(processor.process(tree, { mode: "minify" }).code).toBe(
			"b{color:red}"
		);
		expect(() => processor.process(tree, { mode: "minify" })).toThrow(
			/a print consumed/
		);
		tree.release();
	});

	it("edits an HTML tree in the print after a walk, and only there", () => {
		const { html } = webpack;
		/**
		 * @returns {InstanceType<typeof html.syntax.SourceProcessor>} a processor replacing each `<p>`
		 */
		const replacing = () =>
			new html.syntax.SourceProcessor().use({
				[html.syntax.parser.NodeType.Element]: (path) => {
					if (path.name() === "p") path.replaceWith("<q>Q</q>");
				}
			});
		const { code } = replacing().process(SMALL.html, { mode: "minify" });
		const processor = replacing();
		const { tree } = processor.process(SMALL.html, {
			mode: "minify",
			tree: true
		});
		expect(() => processor.process(tree, {})).toThrow(/only during its print/);
		expect(processor.process(tree, { mode: "minify" }).code).toBe(code);
		expect(code).toContain("<q>Q</q>");
		tree.release();
	});

	it("leaves an HTML tree a print refused before reading it as it was", () => {
		const { html } = webpack;
		const processor = new html.syntax.SourceProcessor();
		const { code } = processor.process(SMALL.html, { mode: "minify" });
		const { tree } = processor.process(SMALL.html, {
			mode: "minify",
			tree: true
		});
		expect(() =>
			processor.process(tree, {
				mode: "minify",
				transforms: { comments: "[" }
			})
		).toThrow(/regular expression/);
		processor.process(SMALL.html, { mode: "beautify" });
		expect(processor.process(tree, { mode: "minify" }).code).toBe(code);
		tree.release();
	});

	it("refuses a JavaScript tree printed with other minify options", () => {
		const processor = new webpack.javascript.syntax.SourceProcessor();
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			compress: false,
			wrap: "First",
			tree: true
		});
		expect(() =>
			processor.process(tree, {
				mode: "minify",
				compress: false,
				wrap: "Other"
			})
		).toThrow(/only as the print it was kept for/);
		tree.release();
	});

	it("refuses edits to a JavaScript tree kept for a minify outside its print", () => {
		const { javascript } = webpack;
		const processor = new javascript.syntax.SourceProcessor().use({
			[javascript.syntax.parser.NodeType.CallExpression]: (path) => {
				path.replaceWith("bar()");
			}
		});
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			mangle: true,
			tree: true
		});
		expect(() => processor.process(tree, {})).toThrow(/only during its print/);
		tree.release();
	});

	it("refuses a released JavaScript handle once its tree is kept again", () => {
		const processor = PROCESSORS.javascript();
		const { tree: released } = processor.process(SMALL.javascript, {
			mode: "minify",
			tree: true
		});
		released.release();
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			tree: true
		});
		expect(() => processor.process(released, { mode: "minify" })).toThrow(
			/did not keep/
		);
		tree.release();
	});

	it("refuses to keep a tree from processAsync", async () => {
		await expect(
			new webpack.css.syntax.SourceProcessor().processAsync(SMALL.css, {
				mode: "minify",
				tree: true
			})
		).rejects.toThrow(/keep a tree with process/);
	});
});
