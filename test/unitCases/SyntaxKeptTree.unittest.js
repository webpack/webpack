"use strict";

const { answerOf, fixture, fixtures } = require("../helpers/fixture");
const webpack = require("../..");
const SourceProcessor = require("../../lib/util/SourceProcessor");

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
 * @param {{ processSync: (input: string | KeptTree, options: PrintOptionSet) => Printed }} printer a language's processor, read for its prints
 * @param {{ processSync: (input: string, options: Omit<PrintOptionSet, "mode"> & { mode: "tree", print: PrintOptionSet["mode"] }) => { tree: KeptTree } }} keeper the same processor, read for its keeps
 * @returns {Processor} the processor, read the same way in every language
 */
const processorOf = (printer, keeper) => ({
	print: (input, options) => printer.processSync(input, options),
	keep: (input, options) =>
		keeper.processSync(input, { ...options, print: options.mode, mode: "tree" })
			.tree
});

/** @type {Record<"css" | "html" | "xml" | "javascript", () => Processor>} */
const PROCESSORS = {
	css: () => {
		const processor = new webpack.SourceProcessor(webpack.css.language);
		return processorOf(processor, processor);
	},
	html: () => {
		const processor = new webpack.SourceProcessor(webpack.html.language);
		return processorOf(processor, processor);
	},
	xml: () => {
		const processor = new webpack.SourceProcessor(webpack.html.language);
		return processorOf(processor, processor);
	},
	javascript: () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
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

	it("refuses a released tree", () => {
		for (const lang of /** @type {const} */ (["css", "html", "javascript"])) {
			const processor = PROCESSORS[lang]();
			const tree = processor.keep(SMALL[lang], { mode: "minify" });
			tree.release();
			expect(() => processor.print(tree, { mode: "minify" })).toThrow(
				`${lang} syntax: a run was given a released tree`
			);
		}
		const javascript = PROCESSORS.javascript();
		const foreign = PROCESSORS.css().keep(SMALL.css, { mode: "minify" });
		expect(() => javascript.print(foreign, { mode: "minify" })).toThrow(
			"javascript syntax: a run was given a tree it did not keep"
		);
		foreign.release();
	});

	it("refuses an HTML tree or a compressed JavaScript tree a print consumed", () => {
		const html = PROCESSORS.html();
		const htmlTree = html.keep(SMALL.html, { mode: "minify" });
		html.print(htmlTree, { mode: "minify" });
		expect(() => html.print(htmlTree, { mode: "minify" })).toThrow(
			/a print consumed/
		);
		htmlTree.release();
		const javascript = new webpack.SourceProcessor(webpack.javascript.language);
		const { tree } = javascript.processSync(SMALL.javascript, {
			print: "minify",
			compress: {},
			mode: "tree"
		});
		javascript.processSync(tree, { mode: "minify", compress: {} });
		expect(() =>
			javascript.processSync(tree, { mode: "minify", compress: {} })
		).toThrow(/a print consumed/);
		tree.release();
	});

	it("refuses a JavaScript tree printed as another print", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			compress: {},
			mode: "tree"
		});
		expect(() => processor.processSync(tree, { mode: "minify" })).toThrow(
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
		/** @type {import("../../lib/util/SourceProcessor").Language<TestPath, number, string>} */
		const language = {
			name: "test",
			NodeType: {},
			parser: () => {},
			path: /** @type {TestPath} */ ({})
		};
		const processor = new SourceProcessor(language);
		expect(() => processor.processSync(SMALL.css, { mode: "tree" })).toThrow(
			/keeps no tree/
		);
	});

	it("prints a CSS tree a walk that read nothing left alone", () => {
		const { css } = webpack;
		const processor = new SourceProcessor(css.language);
		const { code } = processor.processSync(COMMENTED_CSS, { mode: "beautify" });
		const { tree } = processor.processSync(COMMENTED_CSS, {
			print: "beautify",
			mode: "tree"
		});
		processor.processSync(tree, {});
		const commented = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.Comment]: () => {}
		});
		expect(commented.processSync(tree, { mode: "beautify" }).code).toBe(code);
		tree.release();
	});

	it("gives a CSS tree its streamed blocks back when a visitor throws", () => {
		const { css } = webpack;
		let calls = 0;
		const processor = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.AtRule]: () => {
				if (calls++ === 0) throw new Error("once");
			}
		});
		const { code } = new SourceProcessor(css.language).processSync(BIG_CSS, {
			mode: "minify"
		});
		const { tree } = processor.processSync(BIG_CSS, {
			print: "minify",
			mode: "tree"
		});
		expect(() => processor.processSync(tree, { mode: "minify" })).toThrow(
			"once"
		);
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(code);
		tree.release();
	});

	it("edits a CSS tree only in a print, which consumes it", () => {
		const { css } = webpack;
		const processor = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.Ident]: (path) => {
				if (path.value() === "a") path.setValue("b");
			}
		});
		const { tree } = processor.processSync(SMALL.css, {
			print: "minify",
			mode: "tree"
		});
		expect(() => processor.processSync(tree, {})).toThrow(
			/only during a print/
		);
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(
			"b{color:red}"
		);
		expect(() => processor.processSync(tree, { mode: "minify" })).toThrow(
			/a print consumed/
		);
		tree.release();
	});

	it("edits an HTML tree in the print after a walk, and only there", () => {
		const { html } = webpack;
		/**
		 * @returns {import("../../").SourceProcessor<typeof import("../../").html.language>} a processor replacing each `<p>`
		 */
		const replacing = () => {
			const processor = new SourceProcessor(html.language);
			processor.use({
				[html.syntax.parser.NodeType.Element]: (path) => {
					if (path.name() === "p") path.replaceWith("<q>Q</q>");
				}
			});
			return processor;
		};
		const { code } = replacing().processSync(SMALL.html, { mode: "minify" });
		const processor = replacing();
		const { tree } = processor.processSync(SMALL.html, {
			print: "minify",
			mode: "tree"
		});
		expect(() => processor.processSync(tree, {})).toThrow(
			/only during its print/
		);
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(code);
		expect(code).toContain("<q>Q</q>");
		tree.release();
	});

	it("leaves an HTML tree a print refused before reading it as it was", () => {
		const { html } = webpack;
		const processor = new SourceProcessor(html.language);
		const { code } = processor.processSync(SMALL.html, { mode: "minify" });
		const { tree } = processor.processSync(SMALL.html, {
			print: "minify",
			mode: "tree"
		});
		expect(() =>
			processor.processSync(tree, {
				mode: "minify",
				transforms: { comments: "[" }
			})
		).toThrow(/regular expression/);
		processor.processSync(SMALL.html, { mode: "beautify" });
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(code);
		tree.release();
	});

	it("refuses a JavaScript tree printed with other minify options", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			compress: false,
			wrap: "First",
			mode: "tree"
		});
		expect(() =>
			processor.processSync(tree, {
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
		const processor = new SourceProcessor(javascript.language).use({
			[javascript.syntax.parser.NodeType.CallExpression]: (path) => {
				if (calls++ === 0) path.replaceWith("bar()");
			}
		});
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			mode: "tree"
		});
		expect(() => processor.processSync(tree, {})).toThrow(
			/only during a print/
		);
		calls = 0;
		expect(processor.processSync(tree, { mode: "minify" }).code).toContain(
			"bar()"
		);
		expect(() => processor.processSync(tree, { mode: "minify" })).toThrow(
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
				`${lang} syntax: a run was given a released tree`
			);
			tree.release();
		}
	});

	it("keeps a CSS tree for the next print when an edit is refused", () => {
		const { css } = webpack;
		const processor = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.Ident]: (path) => {
				expect(() => path.setValue("")).toThrow(/holds no/);
			}
		});
		const { tree } = processor.processSync(SMALL.css, {
			print: "minify",
			mode: "tree"
		});
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		tree.release();
	});

	it("walks a CSS tree's comments again and again", () => {
		const { css } = webpack;
		const { code } = new SourceProcessor(css.language).processSync(
			COMMENTED_CSS,
			{
				mode: "beautify"
			}
		);
		/** @type {string[]} */
		const comments = [];
		const processor = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.Comment]: (path) => {
				comments.push(path.source());
			}
		});
		const { tree } = processor.processSync(COMMENTED_CSS, {
			print: "beautify",
			mode: "tree"
		});
		const columns =
			/** @type {NonNullable<ReturnType<typeof import("../../lib/css/syntax-parser").takeParsedTree>>} */ (
				tree
			);
		const nodeCount = columns._nodeCount;
		processor.processSync(tree, {});
		expect(columns._nodeCount).toBe(nodeCount);
		processor.processSync(tree, {});
		expect(columns._nodeCount).toBe(nodeCount);
		expect(comments).toEqual(["/*x*/", "/*x*/"]);
		expect(processor.processSync(tree, { mode: "beautify" }).code).toBe(code);
		tree.release();
	});

	it("refuses a run of a kept tree inside a run of it", () => {
		const { css, html, javascript } = webpack;
		/** @type {KeptTree | undefined} */
		let cssTree;
		const cssInner = new SourceProcessor(css.language);
		const cssOuter = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.Ident]: () => {
				cssInner.processSync(/** @type {KeptTree} */ (cssTree), {});
			}
		});
		cssTree = cssOuter.processSync(SMALL.css, { mode: "tree" }).tree;
		expect(() => cssOuter.processSync(cssTree, {})).toThrow(/still reading/);
		cssTree.release();
		/** @type {KeptTree | undefined} */
		let htmlTree;
		const htmlInner = new SourceProcessor(html.language);
		const htmlOuter = new SourceProcessor(html.language).use({
			[html.syntax.parser.NodeType.Element]: () => {
				htmlInner.processSync(/** @type {KeptTree} */ (htmlTree), {});
			}
		});
		htmlTree = htmlOuter.processSync(SMALL.html, { mode: "tree" }).tree;
		expect(() => htmlOuter.processSync(htmlTree, {})).toThrow(/still reading/);
		htmlTree.release();
		/** @type {KeptTree | undefined} */
		let javascriptTree;
		const javascriptInner = new SourceProcessor(javascript.language);
		const javascriptOuter = new SourceProcessor(javascript.language).use({
			[javascript.syntax.parser.NodeType.Identifier]: () => {
				javascriptInner.processSync(
					/** @type {KeptTree} */ (javascriptTree),
					{}
				);
			}
		});
		javascriptTree = javascriptOuter.processSync(SMALL.javascript, {
			mode: "tree"
		}).tree;
		// JavaScript refuses any walk inside one, kept tree or not.
		expect(() => javascriptOuter.processSync(javascriptTree, {})).toThrow(
			"javascript syntax: a run is in progress; a visitor cannot start another JavaScript walk"
		);
		javascriptTree.release();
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
			const processor = new webpack.SourceProcessor(
				webpack.javascript.language
			);
			const { code } = processor.processSync(SMALL.javascript, set());
			const kept = set();
			const { tree } = processor.processSync(SMALL.javascript, {
				...kept,
				print: kept.mode,
				mode: "tree"
			});
			expect(processor.processSync(tree, kept).code).toBe(code);
			tree.release();
		}
	});

	it("refuses a JavaScript tree printed with a BigInt option written as a string", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			compress: { global_defs: { X: BigInt(1) } },
			mode: "tree"
		});
		expect(() =>
			processor.processSync(tree, {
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
		const cssProcessor = new SourceProcessor(css.language).use({
			[css.syntax.parser.NodeType.Ident]: release
		});
		walk(processorOf(cssProcessor, cssProcessor), SMALL.css);
		const htmlProcessor = new SourceProcessor(html.language).use({
			[html.syntax.parser.NodeType.Document]: release
		});
		walk(processorOf(htmlProcessor, htmlProcessor), SMALL.html);
		const javascriptProcessor = new SourceProcessor(javascript.language).use({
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
		const processor = new SourceProcessor(css.language).use({
			[NodeType.Declaration]: (path) => {
				expect(() => path.insert(Field.value, ["f(x)", 0])).toThrow(
					/hold no hole/
				);
			}
		});
		const { tree } = processor.processSync(SMALL.css, {
			print: "minify",
			mode: "tree"
		});
		const columns =
			/** @type {NonNullable<ReturnType<typeof import("../../lib/css/syntax-parser").takeParsedTree>>} */ (
				tree
			);
		const listItemTop = columns._listItemTop;
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(
			"a{color:red}"
		);
		expect(columns._listItemTop).toBe(listItemTop);
		tree.release();
	});

	it("refuses to insert a JavaScript node beside itself, leaving the tree", () => {
		const { javascript } = webpack;
		const processor = new SourceProcessor(javascript.language).use({
			[javascript.syntax.parser.NodeType.ClassDeclaration]: (path) => {
				expect(() => path.insert("after", path.node)).toThrow(
					/cannot be inserted after itself/
				);
			}
		});
		const { code } = new SourceProcessor(javascript.language).processSync(
			SMALL.javascript,
			{ mode: "minify" }
		);
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			mode: "tree"
		});
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(code);
		expect(processor.processSync(tree, { mode: "minify" }).code).toBe(code);
		tree.release();
	});

	it("refuses a JavaScript tree printed with a BigInt option written as an object", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			compress: { global_defs: { X: BigInt(1) } },
			mode: "tree"
		});
		expect(() =>
			processor.processSync(tree, {
				mode: "minify",
				compress: { global_defs: { X: { bigint: "1" } } }
			})
		).toThrow(/only as the print it was kept for/);
		tree.release();
	});

	it("refuses a JavaScript tree printed with another global named cache", () => {
		const processor = new webpack.SourceProcessor(webpack.javascript.language);
		const { tree } = processor.processSync(SMALL.javascript, {
			print: "minify",
			compress: { global_defs: { cache: true } },
			mode: "tree"
		});
		expect(() =>
			processor.processSync(tree, {
				mode: "minify",
				compress: { global_defs: { cache: false } }
			})
		).toThrow(/only as the print it was kept for/);
		tree.release();
	});

	it("keeps a tree from processAsync, which it prints as processSync does", async () => {
		const processor = new webpack.SourceProcessor(webpack.css.language);
		const { tree } = await processor.processAsync(SMALL.css, {
			mode: "tree",
			print: "minify"
		});
		const { code } = await processor.processAsync(tree, { mode: "minify" });
		expect(code).toBe(
			processor.processSync(SMALL.css, { mode: "minify" }).code
		);
		tree.release();
	});
});
