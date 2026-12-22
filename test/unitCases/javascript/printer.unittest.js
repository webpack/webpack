"use strict";

const { fixture } = require("../../helpers/fixture");

const vm = require("vm");
const { estree } = require("../../helpers/javascriptParse");
const { createUnicode } = require("../../../lib/javascript/syntax").printer;
/** @typedef {import("../../../lib/javascript/syntax-parser").JavascriptProcessOptions} ProcessOptions */
/** @typedef {import("../../../lib/javascript/syntax-parser").EstreeInput} EstreeInput */

/**
 * The one-pass minify: one JavaScript `SourceProcessor` run.
 * @param {string} source the source
 * @param {ProcessOptions & { mode?: "minify" | "beautify" } & Partial<import("../../../lib/util/SourceProcessor").SourceMapOptions>} options its process options and optional source map input
 * @returns {{ code: string }} the minified code
 */
const minifyOnePass = (source, options) => {
	const { SourceProcessor } = require("../../../lib/javascript/syntax");
	return /** @type {{ code: string }} */ (
		new SourceProcessor().process(source, { mode: "minify", ...options })
	);
};

/**
 * @param {string} code a program
 * @returns {string} what it prints, or the error it throws
 */
const runProgram = (code) => {
	/** @type {string[]} */
	const lines = [];
	try {
		vm.runInNewContext(code, {
			console: {
				log: /** @type {<T>(...values: T[]) => number} */ (
					(...values) =>
						lines.push(values.map((value) => String(value)).join(" "))
				)
			}
		});
	} catch (err) {
		lines.push(`throws ${/** @type {Error} */ (err).name}`);
	}
	return lines.join("\n");
};

describe("syntax-printer", () => {
	it("should preserve numeric spellings after many distinct literals", () => {
		const {
			distinct
		} = require("../../fixtures/javascript/minify-number-spelling-reuse/fixture");
		const options = { compress: false, mangle: false };
		const source = fixture("javascript", "minify-number-spelling-reuse");
		const before = minifyOnePass(source, options).code;
		const large = distinct(17000);
		const printed = minifyOnePass(large, options).code;
		expect(runProgram(printed)).toBe(runProgram(large));
		expect(minifyOnePass(source, options).code).toBe(before);
	});

	it("should read characters as terser's unicode helpers do", async () => {
		const terserUnicode = await import(
			require
				.resolve("terser")
				.replace(/dist[\\/]bundle\.min\.js$/, "lib/unicode.js")
		);
		const ours = createUnicode();
		/** @type {string[]} */
		const disagreements = [];
		for (let code = 0; code <= 0x10ffff; code++) {
			const character = String.fromCodePoint(code);
			for (const [mine, theirs] of [
				[ours.isIdentifierStart, terserUnicode.is_identifier_start],
				[ours.isIdentifierChar, terserUnicode.is_identifier_char],
				[ours.isIdentifierStartBroad, terserUnicode.is_identifier_start_broad],
				[ours.isIdentifierCharBroad, terserUnicode.is_identifier_char_broad]
			]) {
				if (mine(character) !== theirs(character)) {
					disagreements.push(`${theirs.name} U+${code.toString(16)}`);
				}
			}
		}
		expect(disagreements).toEqual([]);
		for (const text of ["a\u{1F600}b", "\uD83D", "\uDE00x", "x\uD83D\uDE00"]) {
			for (let i = 0; i < text.length; i++) {
				expect(ours.getFullChar(text, i)).toBe(
					terserUnicode.get_full_char(text, i)
				);
				expect(ours.getFullCharCode(text, i)).toBe(
					terserUnicode.get_full_char_code(text, i)
				);
			}
		}
		for (const name of ["a", "$_9", "9a", "a-b", "é", ""]) {
			expect(ours.isBasicIdentifier(name)).toBe(
				terserUnicode.is_basic_identifier_string(name)
			);
		}
		// What the printer asks of a name: any engine's, or Unicode 8's alone.
		expect(
			["a", "$", "\u200c", "é", "-", "\u{1E900}", "😀"].map(
				ours.isIdentifierCharacter
			)
		).toEqual([true, true, true, true, false, true, false]);
		expect(
			[
				["a", false],
				["", false],
				["9a", false],
				["a\uD800", false],
				["a\uD800", true],
				["\u{1E900}x", true],
				["é\u{1D7CE}", true],
				["\u{10000}\u{1E900}", true],
				["a-b", true]
			].map(([name, allowSurrogates]) =>
				ours.isIdentifierString(
					/** @type {string} */ (name),
					/** @type {boolean} */ (allowSurrogates)
				)
			)
		).toEqual([true, false, false, false, false, false, true, false, false]);
	});
});

const {
	analyzeMinifierTree
} = require("../../../lib/javascript/ScopeAnalyzer");
const {
	Field,
	NodeType,
	SyntaxTree,
	readParsedTree
} = require("../../../lib/javascript/syntax-parser");

describe("JavaScript minifier printing a SyntaxTree", () => {
	/**
	 * @param {string} source a regexp's source
	 * @returns {boolean} whether this engine compiles it, which decides what the minifier folds
	 */
	const reads = (source) => {
		try {
			return new RegExp(source) !== null;
		} catch (_err) {
			return false;
		}
	};
	const duplicated = "(?<a>x)|(?<a>y)";
	const groups = "()".repeat(32768);

	// No snapshot holds both answers: an older engine rejects duplicate group
	// names, and V8, unlike JavaScriptCore, more than 32767 groups.
	it.each([
		[
			"a source with duplicate group names",
			"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-706",
			reads(duplicated) ? `"${duplicated}"` : `/${duplicated}/.source`
		],
		[
			"a regexp with duplicate group names",
			"javascript-minifier-printing-a-syntax-tree-should-fold-literals-26",
			reads(duplicated) ? `"/${duplicated}/"` : `""+/${duplicated}/`
		],
		[
			"a source with 32768 groups",
			"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-748",
			reads(groups)
				? `"${groups}/${groups}/"`
				: `/${groups}/.source+/${groups}/`
		]
	])("folds %s only where this engine reads it", (_, name, folded) => {
		const { code } = minifyOnePass(fixture("javascript", name), {
			compress: { toplevel: false },
			mangle: { toplevel: false }
		});
		expect(code).toBe(`function f(){return${folded}}`);
	});

	it("should forget what the last one-pass print found", () => {
		const source = fixture(
			"javascript",
			"javascript-minifier-printing-a-syntax-tree-should-forget-what-the-last-one-pass"
		);
		const unmangled = () =>
			minifyOnePass(source, { compress: {}, mangle: false }).code;
		const first = unmangled();
		minifyOnePass(source, {
			compress: { side_effects: false },
			mangle: {}
		});
		expect(unmangled()).toBe(first);
		expect(first).toMatchSnapshot();
	});

	it("should forget the labels the last one-pass print dropped", () => {
		const options = {
			compress: {},
			mangle: false,
			format: { comments: "some" }
		};
		minifyOnePass(
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-should-forget-the-labels-the-last-print-dropped"
			),
			options
		);
		// The same nodes again, the comment keeping the inner label this time.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-forget-the-labels-the-last-print-dropped-2"
				),
				options
			).code
		).toBe("a();/*! keep */inner:b();");
	});
});

describe("JavaScript SourceProcessor printing", () => {
	const { SourceProcessor } = require("../../../lib/javascript/syntax");

	it("should refuse a walk a visitor starts while another runs", () => {
		const {
			parsedTree,
			walkSyntaxTree
		} = require("../../../lib/javascript/syntax-parser");
		expect(() =>
			new SourceProcessor()
				.use({
					[NodeType.CallExpression]: (path) => {
						walkSyntaxTree(
							/** @type {import("../../../lib/javascript/syntax-parser").SyntaxTree} */ (
								parsedTree()
							),
							path.node,
							fixture(
								"javascript",
								"javascript-source-processor-printing-should-refuse-a-walk-a-visitor-starts"
							),
							[],
							undefined
						);
					}
				})
				.process(
					fixture(
						"javascript",
						"javascript-source-processor-printing-should-refuse-a-walk-a-visitor-starts"
					),
					{}
				)
		).toThrow("process() is already running");
	});

	it("should print one source after another, and a source anew after a parse error", () => {
		const processor = new SourceProcessor();
		expect(
			processor.process(
				fixture(
					"javascript",
					"javascript-source-processor-printing-should-print-one-source-after-another-and"
				),
				{ mode: "minify" }
			).code
		).toMatchSnapshot();
		expect(() =>
			processor.process(
				fixture(
					"javascript",
					"javascript-source-processor-printing-should-print-one-source-after-another-and-a"
				),
				{ mode: "minify" }
			)
		).toThrow(/Unexpected token/);
		expect(
			processor.process(
				fixture(
					"javascript",
					"javascript-source-processor-printing-should-print-one-source-after-another-and-2"
				),
				{ mode: "minify" }
			).code
		).toMatchSnapshot();
	});
});

describe("JavaScript minifier mangling a SyntaxTree", () => {
	it("should read its own tree after a name counter starts another parse", () => {
		const { parseProgram } = require("../../../lib/javascript/syntax").parser;
		const letters = "abcdefghij";
		let resets = 0;
		const { code } = minifyOnePass(
			fixture(
				"javascript",
				"javascript-minifier-mangling-a-syntax-tree-should-read-its-own-tree-after-a-name"
			),
			{
				sourceType: "script",
				mangle: {
					nthIdentifier: {
						get: (n) => letters[n],
						reset: () => {
							resets++;
							parseProgram(
								fixture(
									"javascript",
									"javascript-minifier-mangling-a-syntax-tree-should-read-its-own-tree-after-a-name-2"
								),
								0,
								{}
							);
						},
						consider: () => {},
						sort: () => {}
					}
				}
			}
		);
		expect(resets).toBe(1);
		expect(code).toMatchSnapshot();
	});

	it("should name every private name after a name source starts another parse", () => {
		const {
			isWalkingSyntaxTree
		} = require("../../../lib/javascript/syntax-parser");
		const { parseProgram } = require("../../../lib/javascript/syntax").parser;
		const letters = "abcdefghij";
		const { code } = minifyOnePass(
			fixture(
				"javascript",
				"javascript-minifier-mangling-a-syntax-tree-should-read-its-own-tree-after-a-name"
			),
			{
				sourceType: "script",
				mangle: {
					nthIdentifier: {
						get: (n) => {
							if (!isWalkingSyntaxTree()) {
								parseProgram(
									fixture(
										"javascript",
										"javascript-minifier-mangling-a-syntax-tree-should-read-its-own-tree-after-a-name-2"
									),
									0,
									{}
								);
							}
							return letters[n];
						}
					}
				}
			}
		);
		expect(code).toMatchSnapshot();
	});

	it("should refuse a node its scope analysis cannot read", () => {
		const tree = new SyntaxTree();
		const program = tree.addEstree(
			/** @type {EstreeInput} */ (
				estree(
					fixture(
						"javascript",
						"javascript-minifier-mangling-a-syntax-tree-should-refuse-a-node-its-scope"
					)
				)
			)
		);
		const types = Uint8Array.from(tree._types);
		types[tree.field(0, Field.body, program)] = 255;
		readParsedTree(
			tree,
			fixture(
				"javascript",
				"javascript-minifier-mangling-a-syntax-tree-should-refuse-a-node-its-scope"
			)
		);
		expect(() =>
			analyzeMinifierTree(program, types, {}, () => {
				throw new Error("unreachable");
			})
		).toThrow("The minifier's scope analysis cannot read a node of type 255");
	});

	it("should read a `with`, a loop and a catch where no option asks for more", () => {
		const tree = new SyntaxTree();
		const source = fixture(
			"javascript",
			"javascript-minifier-mangling-a-syntax-tree-should-read-a-with-a-loop-and-a"
		);
		const program = tree.addEstree(/** @type {EstreeInput} */ (estree(source)));
		readParsedTree(tree, source);
		const analysis = analyzeMinifierTree(
			program,
			Uint8Array.from(tree._types),
			{},
			() => {
				throw new Error("unreachable");
			}
		);
		expect(analysis.aliases).toBeNull();
		expect(analysis.spelledNames).toBeNull();
		expect([...analysis.globals.keys()]).toEqual(["o", "a"]);
	});
});

const jsMinify = require("../../../lib/javascript/js-minify");

/** @typedef {typeof import("../../../lib/javascript/js-minify")} JsMinify */

const INPUT_MAP = {
	version: 3,
	sources: ["input.js"],
	names: [],
	mappings: ""
};

describe("jsMinify", () => {
	it("refuses an invalid comment pattern once a comment is tested", async () => {
		const input = {
			"commented.js": fixture(
				"javascript",
				"js-minify-should-defer-invalid-comment-patterns-until-a-comment-is-tested-2"
			)
		};
		// Only the error's type: each engine words its message its own way.
		await expect(
			jsMinify(input, undefined, { format: { comments: "[" } }, false)
		).rejects.toThrow(SyntaxError);
		await expect(
			jsMinify(input, undefined, {}, { condition: "[" })
		).rejects.toThrow(SyntaxError);
	});

	it("takes the minimizer options as optional", async () => {
		const { code } = await jsMinify(
			{
				"a.js": fixture(
					"javascript",
					"js-minify-takes-the-minimizer-options-as-optional"
				)
			},
			undefined
		);
		expect(code).toMatchSnapshot();
	});

	it("should cache the names it hands out across assets", async () => {
		const nameCache = {};
		const result = await jsMinify(
			{
				"cached.js": fixture(
					"javascript",
					"js-minify-should-cache-the-names-it-hands-out-across-assets"
				)
			},
			INPUT_MAP,
			{ toplevel: true, nameCache },
			false
		);
		expect(result.code).toMatchSnapshot();
		expect(typeof result.map).toBe("object");
		expect(nameCache).toEqual({ vars: { props: {} } });
		const shared = {};
		const options = { compress: false, toplevel: true, nameCache: shared };
		const first = await jsMinify(
			{
				"first.js": fixture(
					"javascript",
					"js-minify-should-cache-the-names-it-hands-out-across-assets-2"
				)
			},
			undefined,
			{ ...options },
			false
		);
		const second = await jsMinify(
			{
				"second.js": fixture(
					"javascript",
					"js-minify-should-cache-the-names-it-hands-out-across-assets-3"
				)
			},
			undefined,
			{ ...options },
			false
		);
		expect([first.code, second.code]).toEqual([
			'var a="cached";sink(a);',
			"sink(a);"
		]);
		expect(shared).toEqual({ vars: { props: { $shared: "a" } } });
	});

	it("should claim JavaScript assets only", () => {
		expect(jsMinify.filter("app.js")).toBe(true);
		expect(jsMinify.filter("app.mjs?v=1")).toBe(true);
		expect(jsMinify.filter("app.cjs")).toBe(true);
		expect(jsMinify.filter("styles.css")).toBe(false);
		expect(jsMinify.getTypes()).toEqual(["javascript"]);
		expect(jsMinify.supportsWorkerThreads()).toBe(true);
	});

	it("should report webpack's version, so a cache entry follows it", () => {
		// The printer ships inside webpack, so webpack's own version is what an
		// upgrade of it moves.
		expect(jsMinify.getMinimizerVersion()).toBe(
			require("../../../package.json").version
		);
	});
});

describe("jsMinify source maps", () => {
	const SOURCE = fixture("javascript", "js-minify-source-maps");

	it("writes a map when the asset has one, the input named in it", async () => {
		const { map } = await jsMinify({ "a.js": SOURCE }, INPUT_MAP, {}, false);
		expect(map).toMatchObject({
			version: 3,
			file: "a.js",
			sources: ["a.js"],
			sourcesContent: [SOURCE]
		});
	});

	it("takes no `sourceMap` option, which the asset's map decides", async () => {
		const withoutMap = await jsMinify(
			{ "a.js": SOURCE },
			undefined,
			// @ts-expect-error a map comes from the asset, not from an option
			{ sourceMap: true },
			false
		);
		const withMap = await jsMinify(
			{ "a.js": SOURCE },
			INPUT_MAP,
			// @ts-expect-error a map comes from the asset, not from an option
			{ sourceMap: false },
			false
		);
		expect(withoutMap.map).toBeUndefined();
		expect(typeof withMap.map).toBe("object");
	});
});

it("should print anew after a print a name counter ended", () => {
	const source = fixture("javascript", "minify-committed-aggregate-calls");
	const { SourceProcessor } = require("../../../lib/javascript/syntax");
	const options = /** @type {const} */ ({
		mode: "minify",
		compress: { toplevel: true },
		mangle: false
	});
	const processor = new SourceProcessor();
	expect(() =>
		processor.process(
			fixture("javascript", "minify-committed-aggregate-calls-pending"),
			{
				...options,
				mangle: {
					nthIdentifier: {
						get() {
							throw new Error("pending trim counter failure");
						},
						reset() {},
						consider() {},
						sort() {}
					}
				}
			}
		)
	).toThrow("pending trim counter failure");
	expect(processor.process(source, options).code).toBe(
		new SourceProcessor().process(source, options).code
	);
});
