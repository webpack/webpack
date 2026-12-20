"use strict";

const { answerOf, fixture, fixtures } = require("../helpers/fixture");
const webpack = require("../..");
const { SourceProcessor } = require("../../lib/util/SourceProcessor");

/** @typedef {import("../helpers/fixture").FixtureLanguage} FixtureLanguage */
/** @typedef {import("../helpers/fixture").PrintOptionSet} PrintOptionSet */
/** @typedef {import("../../lib/util/SourceProcessor").KeptTree} KeptTree */
/** @typedef {import("../../lib/util/SourceProcessor").SourceMap} SourceMap */
/** @typedef {import("../../lib/util/SourceProcessor").NodePath<number, string>} TestPath */
/** @typedef {{ code: string, map: SourceMap | undefined }} Printed */

const BIG_CSS = fixture(
	"css",
	"kept-tree-a-block-past-the-stream-threshold-prints-again-and-again"
);
const PRIOR_STREAMED_CSS = fixture(
	"css",
	"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-18"
);
const RAW_STREAMED_CSS = fixture(
	"css",
	"css-syntax-minify-input-around-a-block-big-enough-to-stream-prints-5"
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
 * One language's processor, read the same way in every language.
 * @typedef {object} Processor
 * @property {(input: string | KeptTree, options: PrintOptionSet) => Printed} print prints a source or a kept tree
 * @property {(input: string, options: PrintOptionSet) => KeptTree} keep keeps a source's tree for these print options
 */

/**
 * @param {{ process: (input: string | KeptTree, options: PrintOptionSet) => Printed }} printer a language's processor, read for its prints
 * @param {{ process: (input: string, options: PrintOptionSet & { tree: true }) => { tree: KeptTree } }} keeper the same processor, read for its keeps
 * @returns {Processor} the processor, read the same way in every language
 */
const processorOf = (printer, keeper) => ({
	print: (input, options) => printer.process(input, options),
	keep: (input, options) =>
		keeper.process(input, { ...options, tree: true }).tree
});

/** @type {Record<"css" | "html" | "xml" | "javascript", () => Processor>} */
const PROCESSORS = {
	css: () => {
		const processor = new webpack.css.syntax.SourceProcessor();
		return processorOf(processor, processor);
	},
	html: () => {
		const processor = new webpack.html.syntax.SourceProcessor().use(
			webpack.html.syntax.compressionPlugin
		);
		return processorOf(processor, processor);
	},
	xml: () => {
		const processor = new webpack.html.syntax.SourceProcessor().use(
			webpack.html.syntax.compressionPlugin
		);
		return processorOf(processor, processor);
	},
	javascript: () => {
		const processor = new webpack.javascript.syntax.SourceProcessor();
		return processorOf(processor, processor);
	}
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
						textOf(PROCESSORS[lang]().print(source, { ...copy(set), ...xml }))
					);
					const kept = answerOf(() => {
						const processor = PROCESSORS[lang]();
						const tree = processor.keep(source, { ...copy(set), ...xml });
						try {
							return textOf(processor.print(tree, { ...copy(set), ...xml }));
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
	it("does not replay a raw CSS node's reused body slot", () => {
		const processor = PROCESSORS.css();
		const modes = /** @type {const} */ (["beautify", "minify"]);
		for (const mode of modes) {
			const tree = processor.keep(PRIOR_STREAMED_CSS, { mode });
			try {
				processor.print(tree, { mode });
			} finally {
				tree.release();
			}
		}
		/** @type {string[]} */
		const differ = [];
		for (const mode of modes) {
			const direct = textOf(processor.print(RAW_STREAMED_CSS, { mode }));
			const tree = processor.keep(RAW_STREAMED_CSS, { mode });
			try {
				if (textOf(processor.print(tree, { mode })) !== direct)
					differ.push(mode);
			} finally {
				tree.release();
			}
		}
		expect(differ).toEqual([]);
	});

	it("prints a CSS block it streams again and again", () => {
		for (const set of /** @type {PrintOptionSet[]} */ ([
			{ mode: "minify" },
			{ mode: "beautify" }
		])) {
			const processor = PROCESSORS.css();
			const { code } = processor.print(BIG_CSS, copy(set));
			const tree = processor.keep(BIG_CSS, copy(set));
			expect(processor.print(tree, copy(set)).code).toBe(code);
			expect(processor.print(tree, copy(set)).code).toBe(code);
			tree.release();
		}
	});

	it.each([
		"beautify-stylesheet-blank-lines",
		"beautify-stylesheet-streamed-blank-lines"
	])("maps and preserves document gaps in %s", (name) => {
		const source = fixture("css", name);
		const processor = new webpack.css.syntax.SourceProcessor();
		const options = {
			mode: /** @type {const} */ ("beautify"),
			source: "input.css"
		};
		const direct = processor.process(source, options);
		const { tree } = processor.process(source, { tree: true });
		try {
			expect(processor.process(tree, options)).toEqual(direct);
			expect(processor.process(tree, options)).toEqual(direct);
		} finally {
			tree.release();
		}
	});

	it("preserves source gaps when a rule is rewritten by a visitor", () => {
		// cspell:ignore stylefmt
		const source = fixture(
			"css",
			"prettier-tests-format-css-stylefmt-repo-attr-selector-attr-selector-css-7d5df02fdb5c"
		);
		const options = { mode: /** @type {const} */ ("beautify") };
		const ordinary = new webpack.css.syntax.SourceProcessor().process(
			source,
			options
		).code;
		const { NodeType } = webpack.css.syntax.parser;
		const processor = new webpack.css.syntax.SourceProcessor().use({
			[NodeType.Ident]: (path) => {
				if (path.value() === "pink") path.setValue("red");
			}
		});
		expect(processor.process(source, options).code).toBe(
			ordinary.replace("pink", "red")
		);
	});

	it.each([
		"beautify-declaration-fill",
		"beautify-declaration-fill-streamed",
		"beautify-declaration-comma-lists",
		"beautify-declaration-comma-lists-streamed",
		"beautify-declaration-empty-comma-items",
		"beautify-escaped-url-layout",
		"beautify-escaped-url-layout-streamed",
		"beautify-escaped-url-comment-gap",
		"beautify-escaped-url-printed-repair",
		"beautify-declaration-source-gaps",
		"beautify-declaration-source-gaps-streamed",
		"beautify-url-padding-escapes",
		"beautify-grid-source-rows",
		"beautify-grid-source-rows-opaque",
		"beautify-grid-source-rows-streamed",
		"beautify-number-spelling",
		"beautify-number-spelling-opaque",
		"beautify-string-quotes",
		"beautify-string-quotes-opaque",
		"beautify-string-quotes-unfinished",
		"beautify-string-quotes-continuations"
	])("keeps value fill and maps identical for direct and kept %s", (name) => {
		const source = fixture("css", name);
		const processor = new webpack.css.syntax.SourceProcessor();
		for (const printWidth of [40, 80, 120]) {
			const options = {
				mode: /** @type {const} */ ("beautify"),
				printWidth,
				source: "input.css"
			};
			const direct = processor.process(source, options);
			const { tree } = processor.process(source, { tree: true });
			try {
				expect(processor.process(tree, options)).toEqual(direct);
				expect(processor.process(tree, options)).toEqual(direct);
				expect(processor.process(direct.code, options).code).toBe(direct.code);
			} finally {
				tree.release();
			}
		}
	});

	it("keeps stylesheet line breaks before an unfinished CSS value", () => {
		const source = fixture("css", "beautify-stylesheet-lines-unfinished-value");
		for (const mode of /** @type {const} */ (["beautify", "minify"])) {
			for (const closeAtEnd of [false, true]) {
				const processor = new webpack.css.syntax.SourceProcessor();
				const options = { mode, closeAtEnd };
				const direct = processor.process(source, options);
				const { tree } = processor.process(source, { tree: true });
				try {
					expect(processor.process(tree, options).code).toBe(direct.code);
					expect(direct.code.endsWith("\n")).toBe(mode === "beautify");
				} finally {
					tree.release();
				}
			}
		}
	});

	it.each([
		"beautify-stylesheet-open-comment",
		"beautify-stylesheet-discarded-open-comment"
	])("keeps the comment tail stable for %s", (name) => {
		const source = fixture("css", name);
		const processor = new webpack.css.syntax.SourceProcessor();
		const options = { mode: /** @type {const} */ ("beautify") };
		const direct = processor.process(source, options).code;
		expect(processor.process(direct, options).code).toBe(direct);
		const { tree } = processor.process(source, { tree: true });
		try {
			expect(processor.process(tree, options).code).toBe(direct);
		} finally {
			tree.release();
		}
	});

	it("refuses a released tree", () => {
		for (const lang of /** @type {const} */ (["css", "html", "javascript"])) {
			const processor = PROCESSORS[lang]();
			const tree = processor.keep(SMALL[lang], { mode: "minify" });
			tree.release();
			expect(() => processor.print(tree, { mode: "minify" })).toThrow(
				lang === "javascript" ? /did not keep/ : /released tree/
			);
		}
	});

	it("refuses an HTML tree or a compressed JavaScript tree a print consumed", () => {
		const html = PROCESSORS.html();
		const htmlTree = html.keep(SMALL.html, { mode: "minify" });
		html.print(htmlTree, { mode: "minify" });
		expect(() => html.print(htmlTree, { mode: "minify" })).toThrow(
			/a print consumed/
		);
		htmlTree.release();
		const javascript = new webpack.javascript.syntax.SourceProcessor();
		const { tree } = javascript.process(SMALL.javascript, {
			mode: "minify",
			compress: {},
			tree: true
		});
		javascript.process(tree, { mode: "minify", compress: {} });
		expect(() =>
			javascript.process(tree, { mode: "minify", compress: {} })
		).toThrow(/a print consumed/);
		tree.release();
	});

	it("refuses a JavaScript tree printed as another print", () => {
		const processor = new webpack.javascript.syntax.SourceProcessor();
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
		const tree = processor.keep(BOM_CSS, { mode: "minify" });
		expect(() => processor.print(tree, { mode: "beautify" })).toThrow(
			/BOM handling/
		);
		tree.release();
	});

	it("refuses to keep a tree a grammar cannot keep", () => {
		/** @type {SourceProcessor<TestPath, number, string>} */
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

	it("edits a JavaScript tree only in a print, which consumes it", () => {
		const { javascript } = webpack;
		let calls = 0;
		const processor = new javascript.syntax.SourceProcessor().use({
			[javascript.syntax.parser.NodeType.CallExpression]: (path) => {
				if (calls++ === 0) path.replaceWith("bar()");
			}
		});
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			tree: true
		});
		expect(() => processor.process(tree, {})).toThrow(/only during a print/);
		calls = 0;
		expect(processor.process(tree, { mode: "minify" }).code).toContain("bar()");
		expect(() => processor.process(tree, { mode: "minify" })).toThrow(
			/a print consumed/
		);
		tree.release();
	});

	it("refuses a released handle once its tree is kept again", () => {
		for (const lang of /** @type {const} */ (["css", "html", "javascript"])) {
			const processor = PROCESSORS[lang]();
			const released = processor.keep(SMALL[lang], { mode: "minify" });
			released.release();
			const tree = processor.keep(SMALL[lang], { mode: "minify" });
			expect(() => processor.print(released, { mode: "minify" })).toThrow(
				lang === "javascript" ? /did not keep/ : /released tree/
			);
			tree.release();
		}
	});

	it("keeps a CSS tree for the next print when an edit is refused", () => {
		const { css } = webpack;
		const processor = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.Ident]: (path) => {
				expect(() => path.setValue("")).toThrow(/holds no/);
			}
		});
		const { tree } = processor.process(SMALL.css, {
			mode: "minify",
			tree: true
		});
		expect(processor.process(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		expect(processor.process(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		tree.release();
	});

	it("walks a CSS tree's comments again and again", () => {
		const { css } = webpack;
		const { code } = new css.syntax.SourceProcessor().process(COMMENTED_CSS, {
			mode: "beautify"
		});
		/** @type {string[]} */
		const comments = [];
		const processor = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.Comment]: (path) => {
				comments.push(path.source());
			}
		});
		const { tree } = processor.process(COMMENTED_CSS, {
			mode: "beautify",
			tree: true
		});
		const columns =
			/** @type {NonNullable<ReturnType<typeof import("../../lib/css/syntax-parser").takeParsedTree>>} */ (
				tree
			);
		const nodeCount = columns._nodeCount;
		processor.process(tree, {});
		expect(columns._nodeCount).toBe(nodeCount);
		processor.process(tree, {});
		expect(columns._nodeCount).toBe(nodeCount);
		expect(comments).toEqual(["/*x*/", "/*x*/"]);
		expect(processor.process(tree, { mode: "beautify" }).code).toBe(code);
		tree.release();
	});

	it("refuses a run of a kept tree inside a run of it", () => {
		const { css, html } = webpack;
		/** @type {KeptTree | undefined} */
		let cssTree;
		const cssInner = new css.syntax.SourceProcessor();
		const cssOuter = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.Ident]: () => {
				cssInner.process(/** @type {KeptTree} */ (cssTree), {});
			}
		});
		cssTree = cssOuter.process(SMALL.css, { tree: true }).tree;
		expect(() => cssOuter.process(cssTree, {})).toThrow(/still reading/);
		cssTree.release();
		/** @type {KeptTree | undefined} */
		let htmlTree;
		const htmlInner = new html.syntax.SourceProcessor();
		const htmlOuter = new html.syntax.SourceProcessor().use({
			[html.syntax.parser.NodeType.Element]: () => {
				htmlInner.process(/** @type {KeptTree} */ (htmlTree), {});
			}
		});
		htmlTree = htmlOuter.process(SMALL.html, { tree: true }).tree;
		expect(() => htmlOuter.process(htmlTree, {})).toThrow(/still reading/);
		htmlTree.release();
	});

	it("refuses an HTML tree printed as other markup than it was kept as", () => {
		const processor = PROCESSORS.html();
		const { code } = processor.print(SMALL.html, { mode: "minify", xml: true });
		const tree = processor.keep(SMALL.html, { mode: "minify", xml: true });
		expect(() => processor.print(tree, { mode: "minify" })).toThrow(
			/`xml` and `fragmentContext` it was kept with/
		);
		expect(processor.print(tree, { mode: "minify", xml: true }).code).toBe(
			code
		);
		tree.release();
	});

	it("prints a JavaScript tree kept with options a print reads or changes", () => {
		// Each run reads fresh options: a print fills the caches it is given.
		/** @type {(() => import("../../lib/javascript/syntax-parser").JavascriptProcessOptions & { mode: "minify" })[]} */
		const sets = [
			() => ({ mode: "minify", compress: { global_defs: { X: BigInt(1) } } }),
			() => ({ mode: "minify", mangle: { properties: { keepQuoted: true } } }),
			() => ({
				mode: "minify",
				mangle: { properties: { cache: { props: { $a: "x" } } } }
			})
		];
		for (const set of sets) {
			const processor = new webpack.javascript.syntax.SourceProcessor();
			const { code } = processor.process(SMALL.javascript, set());
			const kept = set();
			const { tree } = processor.process(SMALL.javascript, {
				...kept,
				tree: true
			});
			expect(processor.process(tree, kept).code).toBe(code);
			tree.release();
		}
	});

	it("refuses a JavaScript tree printed with a BigInt option written as a string", () => {
		const processor = new webpack.javascript.syntax.SourceProcessor();
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			compress: { global_defs: { X: BigInt(1) } },
			tree: true
		});
		expect(() =>
			processor.process(tree, {
				mode: "minify",
				compress: { global_defs: { X: "1n" } }
			})
		).toThrow(/only as the print it was kept for/);
		tree.release();
	});

	it("refuses to release a tree a run is still reading", () => {
		const { css, html, javascript } = webpack;
		/** @type {KeptTree[]} */
		const trees = [];
		/** @type {string[]} */
		const refused = [];
		const release = () => {
			try {
				trees[trees.length - 1].release();
			} catch (err) {
				refused.push(/** @type {Error} */ (err).message);
			}
		};
		/**
		 * @param {Processor} processor a processor whose visitors release the tree
		 * @param {string} source the source it keeps
		 */
		const walk = (processor, source) => {
			trees.push(processor.keep(source, { mode: "minify" }));
			processor.print(trees[trees.length - 1], { mode: "minify" });
			trees[trees.length - 1].release();
		};
		const cssProcessor = new css.syntax.SourceProcessor().use({
			[css.syntax.parser.NodeType.Ident]: release
		});
		walk(processorOf(cssProcessor, cssProcessor), SMALL.css);
		const htmlProcessor = new html.syntax.SourceProcessor().use({
			[html.syntax.parser.NodeType.Document]: release
		});
		walk(processorOf(htmlProcessor, htmlProcessor), SMALL.html);
		const javascriptProcessor = new javascript.syntax.SourceProcessor().use({
			[javascript.syntax.parser.NodeType.Program]: release
		});
		walk(
			processorOf(javascriptProcessor, javascriptProcessor),
			SMALL.javascript
		);
		expect(refused).toEqual([
			"css syntax: release() was called on a tree a run is still reading",
			"html syntax: release() was called on a tree a run is still reading",
			"javascript syntax: release() was called on a tree a run is still reading"
		]);
	});

	it("keeps a CSS tree's list storage when an insert is refused", () => {
		const { css } = webpack;
		const { Field, NodeType } = css.syntax.parser;
		const processor = new css.syntax.SourceProcessor().use({
			[NodeType.Declaration]: (path) => {
				expect(() => path.insert(Field.value, ["f(x)", 0])).toThrow(
					/hold no hole/
				);
			}
		});
		const { tree } = processor.process(SMALL.css, {
			mode: "minify",
			tree: true
		});
		const columns =
			/** @type {NonNullable<ReturnType<typeof import("../../lib/css/syntax-parser").takeParsedTree>>} */ (
				tree
			);
		const listItemTop = columns._listItemTop;
		expect(processor.process(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		expect(processor.process(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		expect(columns._listItemTop).toBe(listItemTop);
		tree.release();
	});

	it("refuses to insert a JavaScript node beside itself, leaving the tree", () => {
		const { javascript } = webpack;
		const processor = new javascript.syntax.SourceProcessor().use({
			[javascript.syntax.parser.NodeType.ClassDeclaration]: (path) => {
				expect(() => path.insert("after", path.node)).toThrow(
					/cannot be inserted after itself/
				);
			}
		});
		const { code } = new javascript.syntax.SourceProcessor().process(
			SMALL.javascript,
			{ mode: "minify" }
		);
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			tree: true
		});
		expect(processor.process(tree, { mode: "minify" }).code).toBe(code);
		expect(processor.process(tree, { mode: "minify" }).code).toBe(code);
		tree.release();
	});

	it("refuses a JavaScript tree printed with a BigInt option written as an object", () => {
		const processor = new webpack.javascript.syntax.SourceProcessor();
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			compress: { global_defs: { X: BigInt(1) } },
			tree: true
		});
		expect(() =>
			processor.process(tree, {
				mode: "minify",
				compress: { global_defs: { X: { bigint: "1" } } }
			})
		).toThrow(/only as the print it was kept for/);
		tree.release();
	});

	it("refuses a JavaScript tree printed with another global named cache", () => {
		const processor = new webpack.javascript.syntax.SourceProcessor();
		const { tree } = processor.process(SMALL.javascript, {
			mode: "minify",
			compress: { global_defs: { cache: true } },
			tree: true
		});
		expect(() =>
			processor.process(tree, {
				mode: "minify",
				compress: { global_defs: { cache: false } }
			})
		).toThrow(/only as the print it was kept for/);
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
