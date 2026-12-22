"use strict";

const { fixture } = require("../../helpers/fixture");
const supportsOptionalChaining = require("../../helpers/supportsOptionalChaining");
const supportsClassFields = require("../../helpers/supportsClassFields");

// cspell:ignore binop, fnames, propmangle, fargs, domprops, argnames, nondeferred, loopcontrol, Defun, defun, NOINLINE, Funarg, unmangleable, Unmangleable, thedef, funs
// cspell:ignore fnames effectful microfront bazbaz unshadowed
// cspell:ignore argnames, bcatch, bfinally, argname, truenull
// cspell:ignore AAAWA MAAH EAAI EAAIA EAAGC ACAA IAAYC EAAWC IAAIC CAAI IAAK EAAE
// cspell:ignore endline, endcol, endpos, nlb, thedef, ymgsid, dgimsy, elta

const vm = require("vm");
const acorn = require("acorn");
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

/**
 * Holds code to a gzip budget measured by Node.js zlib. Bun and Deno build zlib
 * differently, so the same bytes compress to another length there.
 * @param {string} code the minified code
 * @param {number} limit the most gzip bytes allowed
 * @returns {void}
 */
const expectGzipAtMost = (code, limit) => {
	if (
		process.versions.bun !== undefined ||
		process.versions.deno !== undefined
	) {
		return;
	}
	expect(
		require("zlib").gzipSync(code, { level: 9 }).length
	).toBeLessThanOrEqual(limit);
};

/**
 * Decodes the first generated line of a source map's mappings.
 * @param {string} mappings the map's `mappings`
 * @returns {Map<number, [number, number]>} by generated column, the zero-based source line and column it maps to
 */
const decodeLine = (mappings) => {
	/** @type {Map<number, [number, number]>} */
	const segments = new Map();
	const fields = [0, 0, 0, 0, 0];
	for (const segment of mappings.split(";")[0].split(",")) {
		let field = 0;
		let value = 0;
		let shift = 0;
		for (const character of segment) {
			const digit = BASE64.indexOf(character);
			value |= (digit & 31) << shift;
			if ((digit & 32) !== 0) {
				shift += 5;
				continue;
			}
			fields[field++] += (value & 1) !== 0 ? -(value >> 1) : value >> 1;
			value = 0;
			shift = 0;
		}
		if (field >= 4) segments.set(fields[0], [fields[2], fields[3]]);
	}
	return segments;
};


describe("numeric results of retained helpers", () => {
	it("should shorten comparisons without removing the retained helper call", () => {
		const source = fixture(
			"javascript",
			"minify-numeric-helper-call-comparison"
		);
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			module: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 1034);
		expect(normalized).toContain("charat(value,14)==45");
		expect(
			minifyOnePass(source, {
				...options,
				source: "numeric.js",
				content: source
			}).code
		).toBe(code);
	});

	it.each([
		[
			"minify-number-return-call-coercion-order",
			"true get,convert,right\ntrue default,right\nTypeError bigint\nTypeError symbol"
		],
		[
			"minify-number-return-call-type-boundaries",
			"plus false\nbigint false\nfallthrough false\nread-nan\nread-nan\nnan false true\nread-zero\nread-zero\nzero true true\narrow true"
		],
		[
			"minify-number-return-call-callee-boundaries",
			"mutable false\neval false\ncallee\ncall\nmember false"
		],
		[
			"minify-number-return-call-frame-boundaries",
			"new false\nasync false\ngenerator false\nnumber true"
		]
	])("should preserve numeric return boundaries in %s", (name, expected) => {
		const source = fixture("javascript", name);
		expect(runProgram(source)).toBe(expected);
		for (const mangle of [false, true]) {
			const options = {
				compress: { inline: false, collapse_vars: false, reduce_funcs: false },
				mangle,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "numbers.js",
					content: source
				}).code
			).toBe(code);
		}
	});

	it("should respect comparison option boundaries for retained numeric calls", () => {
		const source = fixture(
			"javascript",
			"minify-number-return-call-frame-boundaries"
		);
		for (const compress of [
			{ defaults: false },
			{ defaults: false, comparisons: false },
			{ comparisons: false }
		]) {
			const { code } = minifyOnePass(source, {
				compress: {
					inline: false,
					reduce_funcs: false,
					collapse_vars: false,
					...compress
				},
				mangle: false,
				ecma: 2020
			});
			expect(code).toMatch(/numeric\(["`]0["`]\)===0/);
			expect(runProgram(code)).toBe(runProgram(source));
		}
	});

	it("should reset numeric return facts between identical call positions", () => {
		const fs = require("fs");
		const path = require("path");
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const processor = new SourceProcessor();
		for (const file of [
			"reuse-number.js",
			"reuse-string.js",
			"reuse-number.js"
		]) {
			const source = fs.readFileSync(
				path.join(
					__dirname,
					"../../fixtures/javascript/minify-number-return-call-callee-boundaries",
					file
				),
				"utf8"
			);
			const options = {
				mode: /** @type {const} */ ("minify"),
				compress: { inline: false, reduce_vars: false, reduce_funcs: false },
				mangle: false
			};
			const { code } = processor.process(source, options);
			/** @type {boolean[]} */
			const results = [];
			vm.runInNewContext(code, {
				input: () => "1",
				console: {
					log: /** @type {(value: boolean) => number} */ (
						(value) => results.push(value)
					)
				}
			});
			expect(results).toEqual([false]);
			expect(
				processor.process(source, { ...options, source: file, content: source })
					.code
			).toBe(code);
		}
	});

	it("should preserve externally replaceable script callees", () => {
		const source = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-number-return-call-callee-boundaries/public.js"
			),
			"utf8"
		);
		const { code } = minifyOnePass(source, {
			sourceType: "script",
			module: false,
			compress: { inline: false, reduce_funcs: false, toplevel: false },
			mangle: false
		});
		const replacement = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-number-return-call-callee-boundaries/external-replace.js"),
			"utf8"
		);
		/**
		 * @param {string} input a script
		 * @returns {boolean[]} its comparison results
		 */
		const execute = (input) => {
			/** @type {boolean[]} */
			const results = [];
			const context = vm.createContext({
				console: {
					/** @param {boolean} value the comparison result */
					log(value) {
						results.push(value);
					}
				}
			});
			// The replacement remains outside the program the minifier sees.
			vm.runInContext(replacement, context);
			vm.runInContext(input, context);
			return results;
		};
		expect(execute(source)).toEqual([false]);
		expect(execute(code)).toEqual([false]);
	});

	it("should preserve optional calls", () => {
		if (!supportsOptionalChaining()) return;
		const source = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-number-return-call-callee-boundaries/optional.js"
			),
			"utf8"
		);
		const { code } = minifyOnePass(source, {
			compress: { inline: false },
			mangle: false,
			ecma: 2020
		});
		expect(runProgram(code)).toBe("optional false");
	});

	it("should retain dynamic callee lookup in a with body", () => {
		const source = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-number-return-call-callee-boundaries/with.js"
			),
			"utf8"
		);
		const { code } = minifyOnePass(source, {
			sourceType: "script",
			module: false,
			compress: { inline: false, reduce_funcs: false },
			mangle: true
		});
		expect(runProgram(source)).toBe("false");
		expect(runProgram(code)).toBe("false");
	});

	it("should retain NaN and signed-zero comparisons across unknown arguments", () => {
		const source = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-number-return-call-callee-boundaries/nan.js"
			),
			"utf8"
		);
		const { code } = minifyOnePass(source, {
			compress: { inline: false, reduce_funcs: false, reduce_vars: false },
			mangle: false
		});
		for (const value of [NaN, -0, 0, Infinity]) {
			/** @type {boolean[]} */
			const results = [];
			vm.runInNewContext(code, {
				input: () => value,
				console: {
					log: /** @type {(...values: boolean[]) => number} */ (
						(...values) => results.push(...values)
					)
				}
			});
			expect(results).toEqual([value === 0, value !== 0]);
		}
	});

	it("should map the literal after a shortened numeric-call comparison", () => {
		const source = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-number-return-call-callee-boundaries/reuse-number.js"
			),
			"utf8"
		);
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const mapped = new SourceProcessor().process(source, {
			mode: "minify",
			compress: { inline: false, reduce_vars: false, reduce_funcs: false },
			mangle: false,
			source: "numeric.js",
			content: source
		});
		if (mapped.map === undefined) throw Error("missing numeric helper map");
		expect(mapped.code).toContain("==10");
		const before = source.slice(0, source.indexOf("10")).split("\n");
		expect(
			decodeLine(mapped.map.mappings).get(mapped.code.indexOf("==10") + 2)
		).toEqual([before.length - 1, before[before.length - 1].length]);
	});
});

describe("call prefixes in retained guards", () => {
	it("should join a call into the next call test without moving block functions", () => {
		const source = fixture("javascript", "minify-call-prefix-guard");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			module: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 99);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "calls.js", content: source })
				.code
		).toBe(code);
	});

	it("should preserve call order, abrupt completion and disabled sequences", () => {
		const source = fixture("javascript", "minify-call-prefix-guard-effects");
		for (const sourceType of /** @type {const} */ ([
			"script",
			"module",
			"commonjs",
			"event-handler"
		])) {
			for (const sequences of [false, true]) {
				const options = {
					sourceType,
					compress: { conditionals: false, sequences },
					mangle: false
				};
				const { code } = minifyOnePass(source, options);
				expect(code.startsWith("if(prefix(),")).toBe(
					sequences && (sourceType === "script" || sourceType === "module")
				);
				expect(
					minifyOnePass(source, {
						...options,
						source: "calls.js",
						content: source
					}).code
				).toBe(code);
				for (const branch of [false, true]) {
					for (const abrupt of [false, true]) {
						/** @type {string[]} */
						const calls = [];
						/** @returns {void} runs the callbacks in fresh globals */
						const execute = () => {
							vm.runInNewContext(code, {
								prefix: () => {
									calls.push("prefix");
									if (abrupt) throw Error("prefix");
								},
								test: () => {
									calls.push("test");
									return branch;
								},
								body: () => calls.push("body"),
								fallback: () => calls.push("fallback")
							});
						};
						if (abrupt) expect(execute).toThrow("prefix");
						else execute();
						expect(calls).toEqual(
							abrupt
								? ["prefix"]
								: ["prefix", "test", branch ? "body" : "fallback"]
						);
					}
				}
			}
		}
	});

	it("should map the prefix and each retained call", () => {
		const source = fixture("javascript", "minify-call-prefix-guard-effects");
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const mapped = new SourceProcessor().process(source, {
			mode: "minify",
			compress: { conditionals: false },
			mangle: false,
			source: "calls.js",
			content: source
		});
		if (mapped.map === undefined) throw Error("missing guard call map");
		const positions = decodeLine(mapped.map.mappings);
		for (const name of ["prefix", "test", "body", "fallback"]) {
			const original = source.slice(0, source.indexOf(name)).split("\n");
			expect(positions.get(mapped.code.indexOf(name))).toEqual([
				original.length - 1,
				original[original.length - 1].length
			]);
		}
	});
});

describe("legal-comment lexical joins", () => {
	it("should join declarations while retaining each legal notice", () => {
		const source = fixture("javascript", "minify-legal-comment-lexical-join");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			module: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 46);
		expect(code.split("//! A")).toHaveLength(2);
		expect(code.split("//! B")).toHaveLength(2);
		expect(code.indexOf("//! A")).toBeLessThan(code.indexOf("a="));
		expect(code.indexOf("a=")).toBeLessThan(code.indexOf("//! B"));
		expect(code.indexOf("//! B")).toBeLessThan(code.indexOf("b="));
		expect(
			minifyOnePass(source, {
				...options,
				source: "legal.js",
				content: source
			}).code
		).toBe(code);
	});

	it.each([
		["minify-legal-comment-lexical-effects", "a,b,c 2 5 9"],
		["minify-legal-comment-lexical-tdz", "throws ReferenceError"],
		["minify-legal-comment-lexical-inner", "a\n2 5"],
		["minify-legal-comment-lexical-boundaries", "second 1\n1"],
		["minify-legal-comment-lexical-let", "a\nb\nc\n1 2 3"]
	])(
		"should preserve initialization order and notices in %s",
		(name, expected) => {
			const source = fixture("javascript", name);
			expect(runProgram(source)).toBe(expected);
			for (const compress of [
				{ directives: false },
				{ join_vars: false },
				false
			]) {
				for (const mangle of [false, true]) {
					const options = { compress, mangle, module: false };
					const { code } = minifyOnePass(source, options);
					expect(runProgram(code)).toBe(expected);
					expect(
						minifyOnePass(source, {
							...options,
							source: "notices.js",
							content: source
						}).code
					).toBe(code);
					const notices = /\/\/![^\n]*|\/\*![\s\S]*?\*\//g;
					expect(code.match(notices)).toEqual(source.match(notices));
					if (
						name.endsWith("effects") &&
						typeof compress === "object" &&
						"directives" in compress
					) {
						expect(code).toMatch(/^"use strict";/);
					}
				}
			}
		}
	);

	it("should preserve custom comment callback counts and order", () => {
		const source = fixture("javascript", "minify-legal-comment-lexical-join");
		for (const keep of [false, true]) {
			/** @type {string[]} */
			const asked = [];
			const { code } = minifyOnePass(source, {
				compress: {},
				mangle: false,
				module: false,
				format: {
					comments: (_node, comment) => {
						asked.push(comment.value);
						return keep;
					}
				}
			});
			expect(asked).toEqual(
				keep
					? ["! A", "! B", "! B", "! B", "! A"]
					: ["! A", "! B", "! B", "! A"]
			);
			expect(code.split("//! B")).toHaveLength(keep ? 2 : 1);
		}
	});

	it("should retain the notice of a following dropped declaration", () => {
		const source = fixture(
			"javascript",
			"minify-legal-comment-lexical-dropped"
		);
		const { code } = minifyOnePass(source, {
			compress: {
				defaults: false,
				unused: true,
				toplevel: true,
				join_vars: true
			},
			mangle: false,
			module: false
		});
		expect(code.split("//! B")).toHaveLength(2);
		expect(code).toContain("source()");
		expect(code).toContain("consume(a)");
	});

	it("should preserve stateful regular expression comment filters", () => {
		const source = fixture("javascript", "minify-legal-comment-lexical-join");
		for (const flags of ["g", "y"]) {
			for (const literal of [false, true]) {
				for (const mapped of [false, true]) {
					const { code } = minifyOnePass(source, {
						compress: {},
						mangle: false,
						module: false,
						format: {
							comments: literal ? `/./${flags}` : new RegExp(".", flags)
						},
						...(mapped ? { source: "notices.js", content: source } : {})
					});
					expect(code.match(/\/\/![^\n]*/g)).toEqual(["//! A"]);
				}
			}
		}
	});

	it("should map each joined declarator after its notice and reset comment ownership", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const processor = new SourceProcessor();
		const options = {
			mode: /** @type {const} */ ("minify"),
			compress: {},
			mangle: false,
			module: false
		};
		for (const name of [
			"minify-legal-comment-lexical-join",
			"minify-legal-comment-lexical-let",
			"minify-legal-comment-lexical-join"
		]) {
			const source = fixture("javascript", name);
			const mapped = processor.process(source, {
				...options,
				source: "notices.js",
				content: source
			});
			expect(mapped.code).toBe(processor.process(source, options).code);
			if (mapped.map === undefined) throw Error("missing lexical notice map");
			const anchors = name.endsWith("join")
				? [
						["a=", "a ="],
						["b=", "b ="],
						['"x"', "'x'"],
						['"y"', "'y'"]
					]
				: [
						["a=", "a ="],
						["b=", "b ="],
						['console.log("b")', 'console.log("b")']
					];
			for (const [anchor, originalAnchor] of anchors) {
				const offset = mapped.code.indexOf(anchor);
				expect(offset).toBeGreaterThanOrEqual(0);
				const generated = mapped.code.slice(0, offset).split("\n");
				const originalOffset = source.indexOf(originalAnchor);
				const original = source.slice(0, originalOffset).split("\n");
				expect(
					originalPositionFor(new TraceMap(mapped.map), {
						line: generated.length,
						column: generated[generated.length - 1].length
					})
				).toMatchObject({
					source: "notices.js",
					line: original.length,
					column: original[original.length - 1].length
				});
			}
		}
	});
});

describe("by-design assignment choice gaps", () => {
	it.each([
		{
			name: "minify-guarded-assignment-choice-1",
			options: {
				compress: {
					passes: 2,
					ecma: 2020
				},
				mangle: true,
				module: true,
				ecma: 2020
			},
			printing: {
				compress: false,
				mangle: false,
				module: true,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 255,
			key: "oxc|swc minifier: fixture/next/30498/1/input.js"
		},
		{
			name: "minify-guarded-assignment-choice-1",
			options: {
				compress: {
					defaults: true,
					toplevel: true,
					passes: 10
				},
				mangle: {
					toplevel: true
				}
			},
			printing: {
				compress: false,
				mangle: false,
				module: true,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 255,
			key: "swc|swc minifier: full/next-30498/1/input.js"
		},
		{
			name: "minify-guarded-assignment-choice-1",
			options: {
				compress: {
					passes: 2,
					ecma: 2020
				},
				mangle: true,
				module: true,
				ecma: 2020
			},
			printing: {
				compress: false,
				mangle: false,
				module: true,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 255,
			key: "oxc|swc minifier: full/next-30498/1/input.js"
		}
	])("should close $name", ({ name, options, printing, maximum }) => {
		const source = fixture("javascript", name);
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(minifyOnePass(code, printing).code, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("by-design literal call gaps", () => {
	it.each([
		{
			name: "minify-noncallable-pure-arguments",
			options: {
				compress: {
					defaults: true,
					passes: 10
				},
				mangle: {
					toplevel: true
				}
			},
			printing: {
				compress: false,
				mangle: false,
				module: false,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 58
		},
		{
			name: "minify-known-conditional-callee",
			options: {
				compress: {
					passes: 2,
					ecma: 2020
				},
				mangle: true,
				module: false,
				ecma: 2020
			},
			printing: {
				compress: false,
				mangle: false,
				module: false,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 24
		}
	])("should close $name", ({ name, options, printing, maximum }) => {
		const source = fixture("javascript", name);
		const { code } = minifyOnePass(source, options);
		if (name === "minify-known-conditional-callee") expect(code).toBe("x();");
		if (name === "minify-noncallable-pure-arguments") {
			for (const compress of [{ unused: false }, { side_effects: false }]) {
				expect(minifyOnePass(source, { ...options, compress }).code).not.toBe(
					"[]();"
				);
			}
		}
		expectGzipAtMost(minifyOnePass(code, printing).code, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("by-design exact assigned return gaps", () => {
	it.each([
		{
			name: "minify-return-assigned-guard-1",
			options: {
				compress: {
					defaults: true,
					passes: 10
				},
				mangle: false
			},
			printing: {
				compress: false,
				mangle: false,
				module: false,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 169
		},
		{
			name: "minify-return-assigned-guard-2",
			options: {
				compress: {
					passes: 2,
					ecma: 2020
				},
				mangle: true,
				ecma: 2020
			},
			printing: {
				compress: false,
				mangle: false,
				module: false,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 122
		},
		{
			name: "minify-return-assigned-guard-3",
			options: {
				compress: {
					passes: 2,
					ecma: 2020
				},
				mangle: true,
				module: false,
				ecma: 2020
			},
			printing: {
				compress: false,
				mangle: false,
				module: false,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 122
		}
	])("should close $name", ({ name, options, printing, maximum }) => {
		const source = fixture("javascript", name);
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(minifyOnePass(code, printing).code, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("by-design folded template gaps", () => {
	it.each([
		{
			name: "minify-folded-template-string-1",
			options: {
				compress: {
					passes: 2,
					ecma: 2020
				},
				mangle: true,
				module: false,
				ecma: 2020
			},
			printing: {
				compress: false,
				mangle: false,
				module: false,
				format: {
					comments: false,
					shorthand: true
				}
			},
			maximum: 93
		}
	])("should close $name", ({ name, options, printing, maximum }) => {
		const source = fixture("javascript", name);
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(minifyOnePass(code, printing).code, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		expect(runProgram(code)).toBe(runProgram(source));
	});
});

describe("local fold behavior guards", () => {
	it.each([
		{},
		{ side_effects: false },
		{ unused: false, sequences: false },
		{ defaults: false, unused: true, side_effects: true }
	])("should preserve effects and thrown calls with %j", (compress) => {
		const source = fixture("javascript", "minify-local-fold-guards");
		const options = { compress, mangle: false, ecma: 2020, module: false };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("inferred names in single-property values", () => {
	it.each([
		["minify-inferred-single-property-function", 65],
		["minify-inferred-single-property-arrow", 57]
	])("should reduce the wrapper reads in %s", (name, maximum) => {
		const source = fixture("javascript", name);
		const options = {
			compress: {
				defaults: false,
				collapse_vars: true,
				hoist_props: true,
				reduce_vars: true,
				toplevel: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("repeated non-finite array spelling", () => {
	it("should reuse division spellings within a non-finite array", () => {
		const source = fixture("javascript", "minify-repeated-non-finite-array");
		const options = { compress: { defaults: true, passes: 2 }, mangle: false };
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			module: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 145);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("single-property and non-finite behavior guards", () => {
	it.each([
		"minify-inferred-single-property-guards",
		"minify-repeated-non-finite-array-guards",
		"minify-repeated-non-finite-array-behavior"
	])("should preserve behavior and mappings for %s", (name) => {
		const source = fixture("javascript", name);
		for (const compress of [
			{},
			{
				defaults: false,
				collapse_vars: true,
				hoist_props: true,
				reduce_vars: true,
				toplevel: true,
				unused: true
			},
			{ evaluate: false, hoist_props: false }
		]) {
			const options = { compress, mangle: false, module: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("non-finite array source placements", () => {
	it("should map replaced atoms without retaining their old operand offsets", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-repeated-non-finite-array-behavior"
		);
		const options = { compress: {}, mangle: false, module: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("[0/0,1/0,-1/0,-1/0,0/0]");
		expect(runProgram(plain)).toBe(runProgram(source));
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe(plain);
		const segments = decodeLine(mapped.map.mappings);
		expect(segments.get(plain.indexOf("0/0"))).toEqual([
			0,
			source.indexOf("NaN")
		]);
		const negative = plain.indexOf("-1/0", plain.indexOf("-1/0") + 1);
		expect(segments.get(negative)).toEqual([0, source.indexOf("1 / -0")]);
	});
});

describe("mangled single-property access spelling", () => {
	it("should bracket a generated property name containing a hyphen", () => {
		const source = fixture(
			"javascript",
			"minify-inferred-single-property-mangled"
		);
		const options = {
			compress: {
				defaults: false,
				collapse_vars: true,
				hoist_props: true,
				reduce_vars: true,
				toplevel: true,
				unused: true
			},
			mangle: {
				properties: { builtins: true, regex: /^_value$/, debug: "-x" }
			},
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe("function");
		expect(code).toContain("}[");
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("pattern shorthand spelling preferences", () => {
	it("should preserve bindings independently of literal shorthand output", () => {
		const source = fixture(
			"javascript",
			"minify-pattern-shorthand-preferences"
		);
		const options = {
			compress: { defaults: false },
			mangle: { toplevel: true }
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 209);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("templates beside strings requiring quotes", () => {
	it.each([["minify-template-beside-quoted-string", 259]])(
		"should use eligible value templates in %s",
		(name, maximum) => {
			const source = fixture("javascript", name);
			const options = {
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				module: false,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, maximum);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
});

describe("existing statement proofs in additional contexts", () => {
	it.each([
		[
			"minify-three-statement-call-block",
			{
				compress: { defaults: true, toplevel: true, passes: 10 },
				mangle: false
			},
			123
		]
	])(
		"should shorten %s using its existing scope proof",
		(name, options, maximum) => {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, maximum);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
});

describe("constructor declaration keywords", () => {
	it("should keep const beside repeated constructor declarations", () => {
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		for (const [name, cap] of /** @type {[string, number][]} */ ([
			["minify-constructor-const-default", 162],
			["minify-constructor-const-methods", 229],
			["minify-constructor-const-capture", 181]
		])) {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, cap);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
		const guards = fixture("javascript", "minify-constructor-const-guards");
		const guardedOptions = { ...options, ecma: 2020 };
		const guarded = minifyOnePass(guards, guardedOptions).code;
		expect(runProgram(guarded)).toBe(runProgram(guards));
		expect(
			minifyOnePass(guards, {
				...guardedOptions,
				source: "input.js",
				content: guards
			}).code
		).toBe(guarded);
	});
});

describe("power calls with stable parameters", () => {
	it("should coerce the base before a fixed exponent parameter", () => {
		const source = fixture("javascript", "minify-power-stable-parameter");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 597);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("power coercion order", () => {
	it("should preserve coercions, captured writes and parameter initialization", async () => {
		if (typeof vm.SourceTextModule !== "function") return;
		const source = fixture("javascript", "minify-power-import-coercion");
		const dependency = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-power-import-coercion/base.js"
			),
			"utf8"
		);
		const options = { compress: {}, mangle: false, module: true, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("(+base)**+exponent");
		/** @typedef {number | bigint | symbol | { valueOf(): number }} PowerValue */
		/** @param {string} text a module @returns {Promise<(number | string | boolean)[]>} its results */
		const execute = async (text) => {
			const context = vm.createContext({});
			const values = new vm.SourceTextModule(dependency, { context });
			const module = new vm.SourceTextModule(text, { context });
			await module.link(() => values);
			await module.evaluate();
			const exports =
				/** @type {{ power: (value: PowerValue) => number, captured: (value: number) => number, early: () => number, effectful: (getExponent: () => number) => number, asString: (value: PowerValue) => string }} */ (
					module.namespace
				);
			const setBase = /** @type {{ setBase: (value: PowerValue) => void }} */ (
				values.namespace
			).setBase;
			/** @type {string[]} */
			const events = [];
			const exponent = {
				factor: 3,
				valueOf() {
					events.push("exponent");
					return this.factor;
				}
			};
			setBase({
				valueOf() {
					events.push("base");
					exponent.factor = 4;
					return 2;
				}
			});
			/** @type {(number | string | boolean)[]} */
			const results = [exports.power(exponent), events.join(",")];
			for (const pair of [
				[BigInt(2), 3],
				[2, BigInt(3)],
				[Symbol("base"), 3],
				[2, Symbol("exponent")]
			]) {
				setBase(pair[0]);
				try {
					results.push(exports.power(pair[1]));
				} catch (error) {
					results.push(/** @type {Error} */ (error).name);
				}
			}
			results.push(exports.captured(3), exports.asString(3));
			setBase({
				valueOf() {
					events.push("wrong early conversion");
					return 2;
				}
			});
			try {
				exports.early();
			} catch (error) {
				results.push(/** @type {Error} */ (error).name);
			}
			let evaluated = false;
			setBase({
				valueOf() {
					results.push(evaluated);
					return 2;
				}
			});
			results.push(
				exports.effectful(() => {
					evaluated = true;
					return 3;
				})
			);
			results.push(events.join(","));
			return results;
		};
		expect(await execute(code)).toEqual(await execute(source));
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe(code);
		const segments = decodeLine(mapped.map.mappings);
		for (const [
			shown,
			original,
			offset
		] of /** @type {[string, string, number][]} */ ([
			["(+base)", "base, exponent", 2],
			["**+exponent", "exponent);", 3]
		])) {
			const index = source.indexOf(original);
			const start = source.lastIndexOf("\n", index) + 1;
			expect(segments.get(code.indexOf(shown) + offset)).toEqual([
				source.slice(0, start).split("\n").length - 1,
				index - start
			]);
		}
	});
});

describe("pattern and string spelling guards", () => {
	it("should preserve names and pattern collisions", () => {
		const source = fixture("javascript", "minify-pattern-spelling-guards");
		for (const mangle of [
			false,
			{ toplevel: true },
			{ toplevel: true, reserved: ["a", "b", "f"] }
		]) {
			const options = {
				compress: { defaults: false },
				mangle,
				keep_fnames: true
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it("should preserve string escapes and formatting controls", () => {
		const source = fixture("javascript", "minify-template-quote-guards");
		for (const format of [
			{},
			{ templateLiteral: false },
			{ quoteStyle: 1 },
			{ semicolons: false },
			{ asciiOnly: true, inlineScript: true }
		]) {
			const options = {
				compress: { defaults: false },
				mangle: false,
				ecma: 2020,
				format
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("sequenced return getter order", () => {
	it("should keep every global read after the preceding writes", () => {
		const source = fixture("javascript", "minify-sequenced-return-getters");
		for (const compress of [
			{},
			{ conditionals: false },
			{ if_return: false },
			{ sequences: false }
		]) {
			const options = { compress, mangle: false, module: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("conditional return sequence boundaries", () => {
	it.each([
		["minify-return-sequence-package-visitor", ";!1"],
		["minify-return-sequence-package-comparison", ";_equalObjects("]
	])(
		"should keep the return tail inside the conditional in %s",
		(name, escaped) => {
			const source = fixture("javascript", name);
			const options = { compress: {}, mangle: false, module: false };
			const { code } = minifyOnePass(source, options);
			expect(code).not.toContain(escaped);
			const context = vm.createContext({
				utils$1: { isReactNative: () => false },
				formData: { append: () => 123 },
				renderKey: () => "key",
				/** @template T @param {T} value a value @returns {T} the same value */
				convertValue(value) {
					return value;
				},
				isVisitable: () => false,
				dots: false,
				lodash_es_isArray: () => false,
				lodash_es_isBuffer: () => false,
				_getTag: () => "object",
				_baseIsEqualDeep_arrayTag: "array",
				_baseIsEqualDeep_argsTag: "arguments",
				_baseIsEqualDeep_objectTag: "object",
				_baseIsEqualDeep_COMPARE_PARTIAL_FLAG: 1,
				_Stack: class Stack {},
				_equalObjects: () => 17
			});
			vm.runInContext(source, context);
			const callbacks =
				/** @type {{ defaultVisitor: (value: number, key: string, path: string[]) => boolean, baseIsEqualDeep: (left: Record<string, never>, right: Record<string, never>, flags: number) => boolean | number }} */ (
					context
				);
			const invoke = () =>
				name.endsWith("visitor")
					? callbacks.defaultVisitor(1, "key", ["path"])
					: callbacks.baseIsEqualDeep({}, {}, 1);
			const expected = invoke();
			vm.runInContext(code, context);
			expect(invoke()).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
});

describe("complete argument records", () => {
	it("should compose primitive property projection with call inlining", () => {
		const source = fixture("javascript", "minify-complete-argument-record");
		const options = {
			compress: {
				defaults: false,
				collapse_vars: true,
				inline: true,
				pure_getters: /** @type {const} */ ("strict"),
				reduce_vars: true,
				toplevel: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("console.log({x:1,y:2});");
		expectGzipAtMost(code, 43);
		/** @type {{ x: number, y: number }[]} */
		const records = [];
		vm.runInNewContext(code, {
			console: {
				log: (/** @type {{ x: number, y: number }} */ value) =>
					records.push(value)
			}
		});
		expect(records).toEqual([{ x: 1, y: 2 }]);
		expect(
			minifyOnePass(source, {
				...options,
				source: "input.js",
				content: source
			}).code
		).toBe(code);
	});

	it("should keep argument evaluation, prototypes and escaping references", () => {
		const source = fixture(
			"javascript",
			"minify-complete-argument-record-guards"
		);
		for (const options of [
			{ compress: { toplevel: true }, mangle: true },
			{ compress: { toplevel: true, inline: false }, mangle: false },
			{ compress: { toplevel: true, unused: false }, mangle: false }
		]) {
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("implicit return tails", () => {
	it("should honor disabled conditional and return folding", () => {
		const source = fixture("javascript", "minify-implicit-return-tail");
		for (const compress of [
			{ defaults: false, if_return: true },
			{ defaults: false, conditionals: true },
			{ defaults: false, conditionals: false, if_return: true },
			{ defaults: false, conditionals: true, if_return: false }
		]) {
			const options = { compress, mangle: false };
			const { code } = minifyOnePass(source, options);
			expect(code).toContain("if(a)return b;if(c)return d");
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it("should keep sequence arms, discarded values and competing frames", () => {
		const source = fixture("javascript", "minify-implicit-return-guards");
		for (const options of [
			{
				compress: { defaults: false, conditionals: true, if_return: true },
				mangle: false
			},
			{ compress: { toplevel: true }, mangle: true },
			{
				compress: { defaults: false, conditionals: true, if_return: true },
				mangle: false,
				format: { comments: "all" }
			}
		]) {
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
			if (options.mangle === false) {
				expect(code).toContain('(mark("a"),first)?(mark("b"),1)');
				expect(code).toContain('(mark("c"),second)?(mark("d"),2):void 0');
			}
		}
	});
	it("should preserve the existing guarded IIFE reduction", () => {
		const source = fixture("javascript", "minify-implicit-return-call");
		const options = {
			compress: {
				defaults: false,
				conditionals: true,
				if_return: true,
				inline: true,
				unsafe: false,
				unused: true
			},
			mangle: {}
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("var a,c;console.log(a?b:c?d:void 0);");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should return real undefined after a chain of guarded returns", () => {
		const source = fixture("javascript", "minify-implicit-return-tail");
		const options = {
			compress: {
				defaults: false,
				conditionals: true,
				if_return: true,
				sequences: true,
				side_effects: true,
				unsafe_undefined: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("return a?b:c?d:void 0");
		expect(code).toContain("return a?b:c?d:void e()");
		expectGzipAtMost(code, 75);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		for (const first of [false, true]) {
			for (const second of [false, true]) {
				/**
				 * @param {string} program the function declarations
				 * @returns {{ trace: string[], values: (number | undefined)[] }} observed reads and returns
				 */
				const observe = (program) => {
					/** @type {string[]} */
					const trace = [];
					const context = vm.createContext({
						get a() {
							trace.push("a");
							return first;
						},
						get b() {
							trace.push("b");
							return 11;
						},
						get c() {
							trace.push("c");
							return second;
						},
						get d() {
							trace.push("d");
							return 22;
						},
						e() {
							trace.push("e");
							return {
								valueOf() {
									throw new Error("converted");
								}
							};
						}
					});
					vm.runInContext(program, context);
					const functions =
						/** @type {{ f: (value: number) => number | undefined, g: (value: Record<string, never>) => number | undefined }} */ (
							vm.runInContext("({f,g})", context)
						);
					return { trace, values: [functions.f(99), functions.g({})] };
				};
				expect(observe(code)).toEqual(observe(source));
			}
		}
	});
});

describe("unused redeclared catch bindings", () => {
	it("should retain reads, evaluation, patterns and older-edition bindings", () => {
		const source = fixture(
			"javascript",
			"minify-unused-redeclared-catch-guards"
		);
		for (const options of [
			{ compress: { ecma: 2020 }, mangle: false, ecma: 2020 },
			{ compress: { ecma: 2018 }, mangle: false, ecma: 2018 },
			{ compress: { ecma: 2020, unused: false }, mangle: false, ecma: 2020 },
			{ compress: { ecma: 2020, ie8: true }, mangle: false, ecma: 2020 },
			{
				compress: { ecma: 2020 },
				mangle: false,
				ecma: 2020,
				format: { comments: /** @type {const} */ ("all") }
			}
		]) {
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
		const plain = fixture("javascript", "minify-unused-redeclared-catch");
		for (const compress of [{ ecma: 2018 }, { ecma: 2020, unused: false }]) {
			expect(
				minifyOnePass(plain, { compress, mangle: false, ecma: compress.ecma })
					.code
			).toContain("catch(a)");
		}
	});
	it("should omit the binding after its initializer write has gone", () => {
		const source = fixture("javascript", "minify-unused-redeclared-catch");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("catch{2+x()}");
		expect(code.length).toBeLessThanOrEqual(65);
		expectGzipAtMost(code, 83);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		for (const throws of [false, true]) {
			/**
			 * @param {string} program the function and its calls
			 * @returns {{ trace: string[], values: number[] }} observed effects
			 */
			const observe = (program) => {
				/** @type {string[]} */
				const trace = [];
				/** @type {number[]} */
				const values = [];
				let reads = 0;
				vm.runInNewContext(program, {
					get console() {
						trace.push("console");
						if (++reads === 1 && throws) {
							throw new Error("caught");
						}
						return { log: (/** @type {number} */ value) => values.push(value) };
					},
					x() {
						trace.push("x");
						return {
							valueOf() {
								trace.push("convert");
								return 3;
							}
						};
					}
				});
				return { trace, values };
			};
			expect(observe(code)).toEqual(observe(source));
		}
	});
});

describe("paired decimal call results", () => {
	it("should repeat decimal literals already passed beside a pure call", () => {
		const source = fixture("javascript", "minify-paired-decimal-corpus");
		const options = {
			compress: {
				defaults: true,
				reduce_vars: false,
				reduce_funcs: false,
				unsafe: false
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("1..toFixed(17)");
		expect(code).not.toContain("1e-19.toFixed(20)");
		expectGzipAtMost(code, 1694);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve decimal values in either argument position", () => {
		const source = fixture("javascript", "minify-paired-decimal-results");
		const options = {
			compress: {
				defaults: true,
				reduce_vars: false,
				reduce_funcs: false,
				unsafe: false
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain(".toFixed(");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained numeric failures and repeated operands", () => {
	it("should keep BigInt numeric conversion failures compact", () => {
		const source = fixture("javascript", "minify-bigint-power-error");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("+2n;");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve replacement, evaluation order and failure contexts", () => {
		const source = fixture("javascript", "minify-bigint-power-error-guards");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should reuse NaN divisions after recognizing a protected script-global var", () => {
		const source = fixture("javascript", "minify-repeated-nan-operands");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("1/0,0/0,0/0");
		expectGzipAtMost(code, 77);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("numeric fold option and behavior controls", () => {
	it("should preserve failure precedence and throwing class heritage", () => {
		const source = fixture("javascript", "minify-bigint-power-error-contexts");
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("+2n");
		expect(code.includes("Math.pow(2n,3n)")).toBe(false);
		expect(code).toContain("extends");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should honor disabled evaluation and pristine-global assumptions", () => {
		const source = fixture("javascript", "minify-bigint-power-error");
		for (const compress of [
			false,
			{ evaluate: false },
			{ pristineGlobals: false },
			{ defaults: false }
		]) {
			const options = { compress, mangle: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(code).toContain("Math.pow(2n,3n)");
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it("should preserve replaced decimal methods and oversized repeated strings", () => {
		const source = fixture("javascript", "minify-paired-decimal-guards");
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain(".toFixed(17)");
		expect(code).toContain(".repeat(260)");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve repeated non-finite values with shadowing and nested calls", () => {
		const source = fixture("javascript", "minify-repeated-nan-operands-guards");
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("terminal guarded exit suffixes", () => {
	for (const kind of ["return", "throw"]) {
		it(`should merge a terminal ${kind} without skipping global reads`, () => {
			const source = fixture("javascript", `minify-guarded-${kind}-suffix`);
			const options = {
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(code).toBe(`function foo(){${kind} a=b,a?a:(b?c=b:0,c)}`);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
			for (const values of [
				[1, 2, 3, 4],
				[0, 0, 3, 4],
				[0, 2, 3, 4]
			]) {
				/**
				 * @param {string} program original or generated function
				 * @returns {{ trace: string[], outcome: string }} getter and setter observations
				 */
				const observe = (program) => {
					/** @type {string[]} */
					const trace = [];
					let index = 0;
					const context = vm.createContext({});
					for (const name of ["a", "b", "c"]) {
						Object.defineProperty(context, name, {
							configurable: true,
							get() {
								trace.push(`get ${name}`);
								return values[index++ % values.length];
							},
							set(/** @type {number} */ value) {
								trace.push(`set ${name} ${value}`);
							}
						});
					}
					vm.runInContext(program, context);
					let outcome;
					try {
						outcome = `return ${vm.runInContext("foo()", context)}`;
					} catch (error) {
						outcome = `throw ${String(error)}`;
					}
					return { trace, outcome };
				};
				expect(observe(code)).toEqual(observe(source));
			}
		});
	}
});

describe("literal BigInt typeof results", () => {
	it("should fold the type while keeping its global assignment", () => {
		const source = fixture("javascript", "minify-typeof-bigint-literal");
		const options = {
			compress: { defaults: false, evaluate: true, typeofs: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain('i="bigint"');
		expectGzipAtMost(code, 94);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const context = vm.createContext({});
		vm.runInContext(code, context);
		expect(/** @type {string} */ (vm.runInContext("i", context))).toBe(
			"bigint"
		);
	});

	it("should preserve disabled evaluation and avoid reading the BigInt global", () => {
		const source = fixture("javascript", "minify-typeof-bigint-options");
		for (const compress of [
			false,
			{ evaluate: false },
			{ defaults: false, evaluate: true }
		]) {
			const options = { compress, mangle: false };
			const { code } = minifyOnePass(source, options);
			if (typeof compress === "boolean" || compress.evaluate === false)
				expect(code).toContain("typeof 1n");
			const context = vm.createContext({
				console: {
					log: (/** @type {string[]} */ ...values) => values.join(" ")
				}
			});
			Object.defineProperty(context, "BigInt", {
				get() {
					throw new Error("BigInt global read");
				}
			});
			expect(/** @type {string} */ (vm.runInContext(code, context))).toBe(
				/** @type {string} */ (vm.runInContext(source, context))
			);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("retained declaration spelling", () => {
	it("should repeat settled undefined arguments of a retained immutable binding", () => {
		const source = fixture("javascript", "minify-kept-undefined-arguments");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("const foo=void 0;log(void 0),log(void 0);");
		expectGzipAtMost(code, 47);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const observe = (/** @type {string} */ program) => {
			/** @type {string[]} */
			const values = [];
			vm.runInNewContext(program, {
				log: (/** @type {undefined} */ value) => values.push(String(value))
			});
			return values;
		};
		expect(observe(code)).toEqual(observe(source));
	});
	it("should retain the exported assignment when its private value is undefined", () => {
		const source = fixture("javascript", "minify-module-unset-binding");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe(
			"let e;export let value;export function reset(){value=e}"
		);
		expectGzipAtMost(code, 64);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should keep two bare declarations sharing their printed prefix", () => {
		const source = fixture("javascript", "minify-shared-bare-var-prefix");
		const options = { compress: { defaults: false }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("var foo;var foobar;");
		expectGzipAtMost(code, 34);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained declaration and exit controls", () => {
	it("should keep existing local exit plans and discarded middle returns", () => {
		const source = fixture("javascript", "minify-exit-suffix-guards");
		for (const compress of [
			{ ecma: 2020 },
			{ ecma: 2020, if_return: false },
			{ ecma: 2020, conditionals: false },
			{ ecma: 2020, sequences: false }
		]) {
			const options = { compress, mangle: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(() => acorn.parse(code, { ecmaVersion: 2020 })).not.toThrow();
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it("should retain dead-zone and nested reads and mutable bindings", () => {
		const source = fixture(
			"javascript",
			"minify-kept-undefined-argument-guards"
		);
		for (const compress of [
			{ ecma: 2020 },
			{ ecma: 2020, reduce_vars: false },
			{ ecma: 2020, evaluate: false }
		]) {
			const options = { compress, mangle: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it("should preserve authored comma declarations and initialized declarations", () => {
		for (const name of [
			"minify-bare-var-authored-comma",
			"minify-bare-var-initialized",
			"minify-bare-var-function"
		]) {
			const source = fixture("javascript", name);
			const options = { compress: { defaults: false }, mangle: false };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
			if (name === "minify-bare-var-authored-comma") {
				expect(code).toBe(source.trim());
			}
		}
	});
});

describe("native URI conversion of BigInt literals", () => {
	it("should discard a native decoder that cannot throw on decimal digits", () => {
		const source = fixture("javascript", "minify-bigint-uri-conversion");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("native URI conversion controls", () => {
	it("should preserve malformed input, constructors, coercions and replacements", () => {
		const source = fixture("javascript", "minify-bigint-uri-conversion-guards");
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain externally replaced decoders without pristine globals", () => {
		const source = fixture("javascript", "minify-bigint-uri-conversion");
		const options = {
			compress: { pristineGlobals: false, ecma: 2020 },
			mangle: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("decodeURI(10n)");
		const observe = (/** @type {string} */ program) => {
			/** @type {string[]} */
			const values = [];
			vm.runInNewContext(program, {
				decodeURI: (/** @type {bigint} */ value) => values.push(String(value))
			});
			return values;
		};
		expect(observe(code)).toEqual(observe(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("URI conversion option controls", () => {
	it("should retain disabled side effects and replaced global definitions", () => {
		const source = fixture("javascript", "minify-bigint-uri-conversion");
		for (const compress of [
			false,
			{ side_effects: false },
			{ global_defs: { decodeURI: "replacement" } }
		]) {
			const options = { compress, mangle: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(code.length).toBeGreaterThan(0);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("URI conversion in throwing contexts", () => {
	it("should keep throwing heritage, array-selected heritage and constructors", () => {
		const source = fixture(
			"javascript",
			"minify-bigint-uri-conversion-contexts"
		);
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(runProgram(code)).toContain("TypeError\nTypeError\nTypeError");
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("early cache for a retained try argument", () => {
	it("should print the initializer before transitive substituted consumers", () => {
		const source = fixture("javascript", "minify-try-object-early-cache");
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code.includes("obj=")).toBe(false);
		expect(code).toContain('current_component={m(){console.log("call m()")}}');
		expectGzipAtMost(code, 113);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("early try argument guards", () => {
	it("should preserve captures, shared identity, loops and initialization effects", () => {
		const source = fixture(
			"javascript",
			"minify-try-object-early-cache-guards"
		);
		for (const mangle of [false, true]) {
			const options = {
				compress: { defaults: true, toplevel: true, passes: 2 },
				mangle
			};
			const { code } = minifyOnePass(source, options);
			expect(() => acorn.parse(code, { ecmaVersion: 2020 })).not.toThrow();
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("switch conditional option boundaries", () => {
	for (const suffix of ["2", "4", "6"]) {
		it(`should retain if spelling when conditionals is disabled: ${suffix}`, () => {
			const source = fixture(
				"javascript",
				`minify-switch-conditionals-option-${suffix}`
			);
			const options = {
				compress: {
					defaults: false,
					dead_code: true,
					switches: true,
					evaluate: suffix === "6"
				},
				mangle: false
			};
			const { code } = minifyOnePass(source, options);
			expect(code.startsWith("if(")).toBe(true);
			expectGzipAtMost(code, suffix === "6" ? 42 : 46);
			const observe = (
				/** @type {string} */ program,
				/** @type {boolean} */ matches,
				/** @type {boolean} */ throws
			) => {
				/** @type {string[]} */
				const calls = [];
				let reads = 0;
				try {
					vm.runInNewContext(program, {
						get foo() {
							calls.push("foo");
							if (throws) throw new Error();
							return matches ? "bar" : "other";
						},
						get bar() {
							calls.push("bar");
							if (throws) throw new Error();
							return suffix === "6" && reads++ === 0 && matches
								? 1
								: () => calls.push("called bar");
						},
						other: () => calls.push("other")
					});
				} catch (error) {
					calls.push(/** @type {Error} */ (error).name);
				}
				return calls;
			};
			for (const matches of [false, true])
				for (const throws of [false, true])
					expect(observe(code, matches, throws)).toEqual(
						observe(source, matches, throws)
					);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		});
	}
});

describe("paired unary product grouping", () => {
	it("should keep matching positive and negative product spellings", () => {
		const source = fixture("javascript", "minify-paired-signed-products");
		for (const mangle of [false, true]) {
			const options = {
				compress: mangle ? { passes: 2, ecma: 2020 } : { defaults: false },
				mangle,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect((code.match(/-\(/g) || []).length).toBe(3);
			expectGzipAtMost(code, mangle ? 134 : 137);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("retained repeated statement boundaries", () => {
	for (const [name, budget] of /** @type {[string, number][]} */ ([
		["minify-member-call-chain-boundary", 124],
		["minify-lowered-if-pair-boundary", 34],
		["minify-array-write-call-boundaries", 192]
	])) {
		it(`should retain the repeated boundary in ${name}`, () => {
			const source = fixture("javascript", name);
			const options = {
				compress: { defaults: true, passes: 10 },
				mangle: false
			};
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, budget);
			const observe = (
				/** @type {string} */ program,
				/** @type {boolean} */ truth
			) => {
				/** @type {string[]} */
				const calls = [];
				try {
					vm.runInNewContext(program, {
						bin: {},
						arr: [1, 2],
						console: {
							log: /** @type {<T>(...args: T[]) => number} */ (
								(...args) => calls.push(args.map(String).join(" "))
							)
						},
						expect: (/** @type {number} */ value) => ({
							toBe: (/** @type {number} */ expected) =>
								calls.push(String(value) + ":" + String(expected))
						}),
						x: () => {
							calls.push("x");
							return truth;
						},
						y: () => calls.push("y")
					});
				} catch (error) {
					calls.push(/** @type {Error} */ (error).name);
				}
				return calls;
			};
			for (const truth of [false, true])
				expect(observe(code, truth)).toEqual(observe(source, truth));
			expect(() => acorn.parse(code, { ecmaVersion: "latest" })).not.toThrow();
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		});
	}
});

describe("native function typeof producers", () => {
	it("should publish the selected native type to equality folding", () => {
		const source = fixture("javascript", "minify-native-function-typeof");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("==typeof Symbol&&");
		expectGzipAtMost(code, 689);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve shadows, eval, with, replacement and option refusals", () => {
		const guards = fixture(
			"javascript",
			"minify-native-function-typeof-guards"
		);
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(guards, options);
		expect(runProgram(code)).toBe(runProgram(guards));
		expect(
			minifyOnePass(guards, { ...options, source: "input.js", content: guards })
				.code
		).toBe(code);
		const source = fixture("javascript", "minify-native-function-typeof");
		for (const compress of [
			{ evaluate: false, ecma: 2020 },
			{ defaults: false, ecma: 2020 },
			{ pristineGlobals: false, ecma: 2020 },
			{ builtins_ecma: 5 }
		]) {
			const result = minifyOnePass(source, { compress, mangle: false });
			expect(result.code).toContain("typeof Symbol");
		}
	});
});

describe("paired unread update spelling", () => {
	it("should share postfix spelling while retaining readonly writes", () => {
		const source = fixture("javascript", "minify-paired-unread-updates");
		const options = { compress: { defaults: false }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("Infinity++;Infinity--");
		expectGzipAtMost(code, 91);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("returned one-or-two numeric values", () => {
	it("should use the Boolean value for an accepted returned pair", () => {
		const source = fixture("javascript", "minify-returned-one-two");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toMatch(/return![a-z]+\+1/);
		expectGzipAtMost(code, 113);
		const context = vm.createContext({});
		vm.runInContext(code, context);
		const f3 =
			/** @type {(value: number | null | undefined | Record<string, never> | symbol | bigint) => number} */ (
				context.f3
			);
		for (const value of [
			0,
			1,
			null,
			undefined,
			NaN,
			{},
			Symbol("test"),
			BigInt("1")
		])
			expect(f3(value)).toBe(value ? 1 : 2);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("conditional singleton array creation", () => {
	it("should factor the array without moving the destructuring target", () => {
		const source = fixture("javascript", "minify-conditional-singleton-array");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("?[1]:[2]");
		expectGzipAtMost(code, 195);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("unread typeof collapsed conditional effects", () => {
	it("should discard the pure alternate when an impossible typeof result is consumed", () => {
		const source = fixture(
			"javascript",
			"minify-unread-typeof-collapsed-conditional"
		);
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toMatch(/\?[a-z]\(\):[a-z],!1/);
		expectGzipAtMost(code, 146);
		const observe = (
			/** @type {string} */ program,
			/** @type {boolean} */ callable
		) => {
			/** @type {string[]} */ const calls = [];
			const context = vm.createContext({
				c: () => {
					calls.push("c");
					return callable
						? () => {
								calls.push("called");
								return 7;
							}
						: 9;
				},
				d: () => calls.push("d")
			});
			vm.runInContext(program, context);
			calls.push(String(context.f2(1)));
			return calls;
		};
		for (const callable of [false, true])
			expect(observe(code, callable)).toEqual(observe(source, callable));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("new native fold behavior guards", () => {
	for (const name of [
		"minify-unread-typeof-collapsed-guards",
		"minify-paired-unread-update-guards",
		"minify-conditional-singleton-array-guards"
	]) {
		it(`should preserve the runtime guards in ${name}`, () => {
			const source = fixture("javascript", name);
			const options = { compress: { ecma: 2020 }, mangle: true, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		});
	}
});

describe("further repeated member call boundaries", () => {
	for (const [name, budget] of /** @type {[string, number][]} */ ([
		["minify-array-index-call-run", 114],
		["minify-call-result-equality-boundaries", 207],
		["minify-nested-member-call-boundaries", 127],
		["minify-base-key-read-boundaries", 118]
	])) {
		it(`should retain the call boundaries in ${name}`, () => {
			const source = fixture("javascript", name);
			const options =
				name === "minify-base-key-read-boundaries"
					? {
							compress: { defaults: true, toplevel: true, passes: 10 },
							mangle: false
						}
					: {
							compress: { passes: 2, ecma: 2020 },
							mangle: true,
							module: false,
							ecma: 2020
						};
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, budget);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		});
	}
});

describe("retained layout regression controls", () => {
	it("should keep the folded native call run joined", () => {
		const source = fixture(
			"javascript",
			"minify-nested-call-boundary-native-guard"
		);
		const options = {
			compress: { defaults: true, toplevel: true, passes: 3 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 98);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve the conditional when conditionals is disabled", () => {
		const source = fixture(
			"javascript",
			"minify-unread-typeof-collapsed-conditional"
		);
		const options = {
			compress: {
				defaults: false,
				collapse_vars: true,
				sequences: true,
				side_effects: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("?b():b,!1");
		expectGzipAtMost(code, 146);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained public arrow lexical reads", () => {
	it("should retain the public functions while folding their argument calls", () => {
		const source = fixture("javascript", "minify-public-arrow-lexical-read");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("const g=()=>y,h=()=>z");
		expect(code).not.toContain("f(),g(),h()");
		expectGzipAtMost(code, 160);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain shadows, mutable reads, TDZ, arguments and constructor errors", () => {
		const source = fixture("javascript", "minify-public-arrow-lexical-guards");
		for (const mangle of [false, true]) {
			const options = {
				compress: { ecma: 2020 },
				mangle,
				module: false,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("independent unsafe symbol option", () => {
	it("should honor unsafe_symbols without enabling other unsafe folds", () => {
		const source = fixture("javascript", "minify-symbols-independent-option");
		const options = {
			compress: { defaults: false, unsafe_symbols: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("typeof Symbol()");
		expect(code).toContain('Symbol("shadowed")');
		expectGzipAtMost(code, 102);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const safe = minifyOnePass(source, {
			...options,
			compress: { defaults: false }
		}).code;
		expect(safe).toContain('Symbol("unshadowed")');
	});
	it("should preserve shadowed, coercing, constructing and extra arguments", () => {
		const source = fixture("javascript", "minify-symbols-independent-guards");
		const options = {
			compress: { defaults: false, unsafe_symbols: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("ready block function typeof tests", () => {
	it("should fold the in-block test while retaining the Annex B declaration", () => {
		const source = fixture("javascript", "minify-block-function-typeof-test");
		const options = {
			compress: { ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("typeof f");
		expect(code).toContain("break;function f()");
		expectGzipAtMost(code, 78);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve outer assignments, eval, shadows and parameter frames", () => {
		const source = fixture("javascript", "minify-block-function-typeof-guards");
		const options = {
			compress: { ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("consistent synthesized literal and empty function spelling", () => {
	it("should print a lowered proto shorthand key like other string values", () => {
		const source = fixture("javascript", "minify-proto-shorthand-template-key");
		const options = { compress: { ecma: 2020 }, mangle: true, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("[`__proto__`]:null");
		expectGzipAtMost(code, 139);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain parentheses for empty functions with parameter binding effects", () => {
		const source = fixture("javascript", "minify-empty-parameter-iife-layout");
		const options = { compress: { ecma: 2020 }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("!function");
		expectGzipAtMost(code, 189);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("unread async primitive returns", () => {
	it("should drop a pure primitive await while retaining effectful awaits", () => {
		const source = fixture("javascript", "minify-unread-async-primitive");
		const options = {
			compress: {
				defaults: false,
				inline: true,
				reduce_vars: true,
				unused: true,
				toplevel: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("await 1");
		expect(code).toContain("await console.log(2)");
		expectGzipAtMost(code, 54);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve thenable values, default effects, rejections and observed promises", async () => {
		const source = fixture("javascript", "minify-unread-async-guards");
		const options = { compress: { ecma: 2020 }, mangle: true, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		/** @param {string} input the program @returns {Promise<string>} its async trace */
		const execute = async (input) => {
			/** @type {string[]} */
			const trace = [];
			await vm.runInNewContext(input, {
				console: {
					log: /** @type {<T>(...values:T[])=>number} */ (
						(...values) => trace.push(values.map(String).join(" "))
					)
				}
			});
			return trace.join("\n");
		};
		expect(await execute(code)).toBe(await execute(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained authored boundaries and dead hoists", () => {
	it("minify-indirect-reference-iife", () => {
		const source = fixture("javascript", "minify-indirect-reference-iife");
		const options = {
			compress: { defaults: false, side_effects: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 94);
		/** @param {string} input the program @returns {string} its error kind and message */
		const message = (input) => {
			try {
				vm.runInNewContext(input);
			} catch (error) {
				const thrown = /** @type {Error} */ (error);
				// Some engines quote the authored spacing of this callee.
				return `${thrown.name}: ${thrown.message.replace(/\(0, foo\)/g, "(0,foo)")}`;
			}
			return "";
		};
		expect(message(code)).toBe(message(source));
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-direct-eval-iife", () => {
		const source = fixture("javascript", "minify-direct-eval-iife");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 152);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-mixed-arguments-iife", () => {
		const source = fixture("javascript", "minify-mixed-arguments-iife");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 116);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-helper-array-iife", () => {
		const source = fixture("javascript", "minify-helper-array-iife");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 108);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-numeric-redeclarations", () => {
		const source = fixture("javascript", "minify-numeric-redeclarations");
		const options = {
			compress: {
				defaults: false,
				collapse_vars: true,
				inline: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 86);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-hoisted-dead-vars-strict", () => {
		const source = fixture("javascript", "minify-hoisted-dead-vars-strict");
		const options = {
			compress: { defaults: false, dead_code: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 73);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-hoisted-dead-vars-sloppy", () => {
		const source = fixture("javascript", "minify-hoisted-dead-vars-sloppy");
		const options = {
			compress: { defaults: false, dead_code: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 66);
		/** @param {string} input the program @returns {string} its thrown message */
		const message = (input) => {
			try {
				vm.runInNewContext(input);
			} catch (error) {
				return /** @type {Error} */ (error).message;
			}
			return "";
		};
		expect(message(code)).toBe(message(source));
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-relational-var-boundaries", () => {
		const source = fixture("javascript", "minify-relational-var-boundaries");
		const options = {
			compress: { defaults: false, comparisons: true, unsafe_comps: false },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 114);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("minify-bare-declaration-assignment", () => {
		const source = fixture("javascript", "minify-bare-declaration-assignment");
		const options = {
			compress: { defaults: false, side_effects: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 42);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("reduced prefix assignments at their first read", () => {
	it("should retain the assignment and binding while folding its Boolean read", () => {
		const source = fixture("javascript", "minify-reduced-prefix-first-read");
		const options = { compress: { defaults: true, passes: 10 }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain(
			"!!((prototype=type.prototype)&&prototype.isReactComponent)"
		);
		expect(code).toContain("var prototype");
		expectGzipAtMost(code, 377);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve getters, exceptions, closure reads and repeated calls", () => {
		const source = fixture(
			"javascript",
			"minify-reduced-prefix-first-read-guards"
		);
		const options = { compress: { toplevel: true }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("repeated member comparison layout", () => {
	for (const name of [
		"minify-loop-member-comparisons-4",
		"minify-loop-member-comparisons-5"
	]) {
		it(name, () => {
			const source = fixture("javascript", name);
			for (const mangle of [false, true]) {
				const options = { compress: { toplevel: true }, mangle };
				const { code } = minifyOnePass(source, options);
				expect(code).toContain("for(;null===");
				expectGzipAtMost(code, 184);
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		});
	}
	it("should preserve repeated getter and proxy reads", () => {
		const source = fixture(
			"javascript",
			"minify-loop-member-comparison-guards"
		);
		const options = { compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("contiguous known string repetition", () => {
	it("should fold the complete repetition and remove its private binding", () => {
		const source = fixture("javascript", "minify-contiguous-string-repetition");
		const options = {
			compress: {
				defaults: false,
				evaluate: true,
				booleans: true,
				comparisons: true,
				dead_code: true,
				conditionals: true,
				side_effects: true,
				unused: true,
				hoist_funs: true,
				if_return: true,
				join_vars: true,
				sequences: false,
				collapse_vars: false,
				reduce_funcs: true,
				reduce_vars: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("let s=");
		expectGzipAtMost(code, 98);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain coercions, writes, captures, additional reads and eval", () => {
		const source = fixture(
			"javascript",
			"minify-contiguous-string-repetition-guards"
		);
		const options = { compress: {}, mangle: true };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("CI one-pass gzip regression controls", () => {
	it.each(
		/** @type {{ name: string, options: ProcessOptions, printing: ProcessOptions, raw: number, gzip: number, rivalGzip: number }[]} */ ([
			{
				name: "minify-guarded-return-gzip-number-call",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 46,
				gzip: 59,
				rivalGzip: 59
			},
			{
				name: "minify-guarded-return-gzip-calls-explicit",
				options: {
					compress: {
						defaults: false,
						conditionals: true,
						if_return: true,
						sequences: true,
						side_effects: true
					},
					mangle: false
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 268,
				gzip: 109,
				rivalGzip: 110
			},
			{
				name: "minify-guarded-return-gzip-calls-default",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 340,
				gzip: 108,
				rivalGzip: 109
			},
			{
				name: "minify-guarded-return-gzip-identifiers",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					module: false,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					module: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 41,
				gzip: 54,
				rivalGzip: 54
			},
			{
				name: "minify-private-unset-return",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					module: true,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					module: true,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 21,
				gzip: 41,
				rivalGzip: 41
			},
			{
				name: "minify-private-unset-comparison",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					module: true,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					module: true,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 29,
				gzip: 49,
				rivalGzip: 49
			},
			{
				name: "minify-guarded-return-gzip-objects",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					module: false,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					module: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 57,
				gzip: 71,
				rivalGzip: 71
			},
			{
				name: "minify-numeric-declaration-gzip-constants",
				options: {
					compress: {
						defaults: false
					},
					mangle: false
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 54,
				gzip: 50,
				rivalGzip: 53
			},
			{
				name: "minify-numeric-declaration-gzip-parentheses",
				options: {
					compress: {
						defaults: false
					},
					mangle: false
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 63,
				gzip: 56,
				rivalGzip: 60
			},
			{
				name: "minify-mangled-indirect-call-boundaries",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					ecma: 2020
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 135,
				gzip: 94,
				rivalGzip: 95
			},
			{
				name: "minify-switch-empty-arm-gzip",
				options: {
					compress: {
						defaults: false,
						dead_code: true,
						switches: true
					},
					mangle: false
				},
				printing: {
					compress: false,
					mangle: false,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 21,
				gzip: 41,
				rivalGzip: 41
			},
			{
				name: "minify-private-unset-multiple-sites",
				options: {
					compress: {
						defaults: true,
						toplevel: true,
						reduce_vars: true,
						unused: true,
						passes: 10
					},
					mangle: false
				},
				printing: {
					compress: false,
					mangle: false,
					module: true,
					format: {
						comments: false,
						shorthand: true
					}
				},
				raw: 441,
				gzip: 219,
				rivalGzip: 219
			}
		])
	)(
		"should preserve the compressed budget for $name",
		({ name, options, printing, raw, gzip, rivalGzip }) => {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			const normalized = minifyOnePass(code, printing).code;
			if (name === "minify-mangled-indirect-call-boundaries") {
				/** @param {string} text the program @returns {string} its thrown error type */
				const errorType = (text) => {
					try {
						vm.runInNewContext(text);
					} catch (error) {
						return /** @type {Error} */ (error).name;
					}
					return "";
				};
				expect(errorType(code)).toBe(errorType(source));
			}
			expectGzipAtMost(normalized, gzip);
			if (
				process.versions.bun === undefined &&
				process.versions.deno === undefined &&
				require("zlib").gzipSync(normalized, { level: 9 }).length === rivalGzip
			) {
				expect(Buffer.byteLength(normalized)).toBeLessThanOrEqual(raw);
			}
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
});

describe("one-use regular-expression literals", () => {
	it("should create an unread literal at its sole argument use", () => {
		const source = fixture("javascript", "minify-one-use-regexp-literal");
		const options = { compress: { defaults: true, passes: 10 }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("escapeRegex");
		expectGzipAtMost(code, 193);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve fresh state, closure state, loops, writes and eval", () => {
		const source = fixture(
			"javascript",
			"minify-one-use-regexp-literal-guards"
		);
		const options = { compress: true, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(code).toContain("expression=/a/g");
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("private unset export assignment", () => {
	it("should keep one short private source for an exported assignment", () => {
		const source = fixture(
			"javascript",
			"minify-private-unset-export-assignment"
		);
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("void 0");
		expectGzipAtMost(code, 64);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	(runsModules() ? it : it.skip)(
		"should keep module writes and distinct assignment sites",
		() => {
			const source = fixture(
				"javascript",
				"minify-private-unset-export-assignment-guards"
			);
			const expected = behaviorOf(source, true).transcript;
			for (const mangle of [false, true]) {
				const options = {
					compress: { passes: 2, ecma: 2020 },
					mangle,
					module: true,
					ecma: 2020
				};
				const { code } = minifyOnePass(source, options);
				expect(behaviorOf(code, true).transcript).toBe(expected);
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	);
});

describe("returned call own argument projection", () => {
	it("should project own primitive slots and a single fresh array", () => {
		const source = fixture("javascript", "minify-returned-call-own-arguments");
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("option.");
		expectGzipAtMost(code, 47);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve getters, fresh identity, inherited slots and receivers", () => {
		const source = fixture(
			"javascript",
			"minify-returned-call-own-arguments-guards"
		);
		const expected = runProgram(source);
		for (const mangle of [false, true]) {
			const options = { compress: true, mangle };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("paired string accumulator layout", () => {
	it("should join both guards with the existing explicit return", () => {
		const source = fixture(
			"javascript",
			"minify-returned-string-accumulator-guards"
		);
		const options = { compress: { defaults: true, passes: 10 }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 166);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain getter, call and string conversion order", () => {
		const source = fixture(
			"javascript",
			"minify-returned-string-accumulator-effects"
		);
		for (const mangle of [false, true]) {
			const options = { compress: true, mangle };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("conditional parameter setup guard", () => {
	it("should join adjacent setup into the assignment guard", () => {
		const source = fixture("javascript", "minify-conditional-parameter-guard");
		const options = { compress: { defaults: true, passes: 10 }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 199);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	(runsModules() ? it : it.skip)(
		"should preserve setup, receivers and failed preparation",
		() => {
			const source = fixture(
				"javascript",
				"minify-conditional-parameter-guard-effects"
			);
			const expected = behaviorOf(source, true).transcript;
			for (const mangle of [false, true]) {
				const options = { compress: true, mangle, module: true };
				const { code } = minifyOnePass(source, options);
				expect(behaviorOf(code, true).transcript).toBe(expected);
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	);
});

describe("private loop closure factory frames", () => {
	it.each(
		/** @type {[string, number][]} */ ([
			["1", 112],
			["3", 221]
		])
	)("should keep fresh ES5 call frames for factory %s", (suffix, maximum) => {
		const source = fixture(
			"javascript",
			"minify-private-loop-closure-factory-" + suffix
		);
		const options = {
			compress: {
				defaults: false,
				inline: true,
				reduce_vars: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, maximum);
		expect(code).not.toMatch(/\b(?:let|const)\b/);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain closure cells, names, key order and observed factory identity", () => {
		const source = fixture(
			"javascript",
			"minify-private-loop-closure-factory-guards"
		);
		const options = {
			compress: {
				defaults: false,
				inline: true,
				reduce_vars: true,
				unused: true
			},
			mangle: false,
			ecma: 2015
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("escaped surrogate concat boundaries", () => {
	it("should retain a repeated call boundary beside a lone surrogate escape", () => {
		const source = fixture("javascript", "minify-surrogate-concat-chain");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 48);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should preserve argument evaluation and string conversion boundaries", () => {
		const source = fixture(
			"javascript",
			"minify-surrogate-concat-chain-effects"
		);
		for (const mangle of [false, true]) {
			const options = { compress: { ecma: 2020 }, mangle, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("native naming source facts", () => {
	it.each(
		/** @type {[string, number][]} */ ([
			["minify-mangle-committed-const-keywords-1", 88],
			["minify-mangle-committed-const-keywords-2", 88],
			["minify-mangle-dead-capture-boundaries", 313],
			["minify-mangle-class-extends-prefix", 64]
		])
	)("should meet the gzip budget for %s", (name, maximum) => {
		const source = fixture("javascript", name);
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it.each([
		"minify-mangle-dead-capture-guards",
		"minify-mangle-keyword-frequency-guards",
		"minify-mangle-restored-capture-effects"
	])("should preserve scope behavior for %s", (name) => {
		const source = fixture("javascript", name);
		const options = { compress: true, mangle: true, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	(supportsClassFields() ? it : it.skip)(
		"should retain class prototypes, computed keys, TDZ and visible outer names",
		() => {
			const source = fixture(
				"javascript",
				"minify-mangle-class-extends-prefix-guards"
			);
			for (const mangle of [true, { reserved: ["e"] }]) {
				const options = { compress: true, mangle, ecma: 2020 };
				const { code } = minifyOnePass(source, options);
				expect(runProgram(code)).toBe(runProgram(source));
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	);
});

describe("retained private loop frames", () => {
	it.each([undefined, 3])(
		"should inline a loop predicate before retaining a frame, passes=%s",
		(passes) => {
			const source = fixture(
				"javascript",
				"minify-private-loop-traverse-frame"
			);
			const options = {
				compress: {
					defaults: false,
					collapse_vars: true,
					evaluate: true,
					inline: 3,
					join_vars: true,
					loops: true,
					reduce_vars: true,
					sequences: true,
					side_effects: true,
					unused: true,
					...(passes === undefined ? {} : { passes })
				},
				mangle: false
			};
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, 145);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
	it("should move an effect-only loop closure while retaining its frame", () => {
		const source = fixture("javascript", "minify-private-loop-effect-frame");
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("_loop_1=");
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
	it("should retain getter order, per-call cells, receivers and observed function identity", () => {
		const source = fixture(
			"javascript",
			"minify-private-loop-retained-frame-guards"
		);
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("sole parameter shorthand names", () => {
	it("should reuse the property spelling without shifting another local", () => {
		const source = fixture(
			"javascript",
			"minify-sole-parameter-zero-shorthand"
		);
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 110);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("uninitialized loop head assignments", () => {
	it.each(["minify-loop-head-tdz-for-of", "minify-loop-head-tdz-for-in"])(
		"should keep the throwing assignment and discard unreachable work in %s",
		(name) => {
			const source = fixture("javascript", name);
			const options = {
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				module: false,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, 54);
			expect(code).not.toContain("foo");
			expect(code).toMatch(/for\((?:let|const) [\w$]+ (?:of|in) [\w$]+=/);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
});

describe("loop head assignment effects", () => {
	it("should preserve value effects, exceptions, lexical scopes and hoisted bindings", () => {
		const source = fixture("javascript", "minify-loop-head-tdz-effects");
		const expected = runProgram(source);
		for (const mangle of [false, true]) {
			for (const flags of [{}, { dead_code: false }, { loops: false }]) {
				const options = {
					compress: { passes: 2, ecma: 2020, ...flags },
					mangle,
					module: false,
					ecma: 2020
				};
				const { code } = minifyOnePass(source, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	});
});

describe("strict direct IIFE receiver facts", () => {
	(supportsClassFields() ? it : it.skip)(
		"should know an anonymous class-context IIFE has no receiver",
		() => {
			const source = fixture(
				"javascript",
				"minify-strict-direct-iife-receiver"
			);
			const options = {
				compress: {
					defaults: true,
					unused: true,
					pure_getters: true,
					passes: 10
				},
				mangle: false,
				module: false
			};
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, 174);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	);
	it("should preserve escaped named functions, nested receivers and non-direct calls", () => {
		const source = fixture("javascript", "minify-strict-direct-iife-guards");
		for (const mangle of [false, true]) {
			const options = { compress: { passes: 10 }, mangle, module: false };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it("should reset receiver facts when the next program is a module", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const processor = new SourceProcessor();
		for (let i = 0; i < 2; i++) {
			const source = fixture(
				"javascript",
				"minify-strict-direct-iife-reuse-" + i
			);
			const { code } = processor.process(source, {
				mode: "minify",
				compress: { defaults: true, passes: 10 },
				mangle: false,
				module: i === 1
			});
			expect(runProgram(code)).toBe(runProgram(source));
		}
	});
});

describe("sole parameter shorthand boundaries", () => {
	it("should preserve collisions, other bindings, closures, eval and reserved words", () => {
		const source = fixture(
			"javascript",
			"minify-sole-parameter-shorthand-guards"
		);
		for (const mangle of [
			false,
			true,
			{ reserved: ["val"] },
			{ keep_fnames: true }
		]) {
			const options = {
				compress: { passes: 2, ecma: 2020 },
				mangle,
				module: false,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("strict IIFE class receiver boundaries", () => {
	(supportsClassFields() ? it : it.skip)(
		"should preserve the class receiver inside a strict direct call",
		() => {
			const source = fixture(
				"javascript",
				"minify-strict-direct-iife-class-receiver"
			);
			for (const mangle of [false, true]) {
				const options = { compress: { passes: 10 }, mangle, module: false };
				const { code } = minifyOnePass(source, options);
				expect(runProgram(code)).toBe(runProgram(source));
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	);
});

describe("pattern shorthand spelling hints", () => {
	it("should use the shorthand supported by a pattern with ordinary shorthand disabled", () => {
		const source = fixture("javascript", "minify-pattern-shorthand-hints");
		const options = {
			compress: { defaults: false },
			mangle: { toplevel: true }
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 208);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("pattern shorthand ownership boundaries", () => {
	it("should preserve ordinary objects, collisions, free names, defaults and eval", () => {
		const source = fixture("javascript", "minify-pattern-shorthand-guards");
		for (const format of [
			{ shorthand: false },
			{ shorthand: true },
			{ shorthand: false, quoteKeys: true },
			{ shorthand: false, keepQuotedProps: true }
		]) {
			const options = {
				compress: { defaults: false },
				mangle: { toplevel: true },
				format
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("retained implicit return endpoints", () => {
	it("should retain the frame and supply undefined after two guarded returns", () => {
		const source = fixture(
			"javascript",
			"minify-retained-implicit-return-pair"
		);
		const options = {
			compress: {
				defaults: false,
				conditionals: true,
				if_return: true,
				sequences: true,
				side_effects: true,
				unsafe_undefined: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 74);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained implicit return effects", () => {
	it("should preserve shadowed undefined, call order, tail exceptions and constructor results", () => {
		const source = fixture(
			"javascript",
			"minify-retained-implicit-return-effects"
		);
		const expected = runProgram(source);
		for (const mangle of [false, true]) {
			const options = {
				compress: {
					defaults: false,
					conditionals: true,
					if_return: true,
					sequences: true,
					side_effects: true,
					unsafe_undefined: true
				},
				mangle
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("private literal loop test writes", () => {
	it("should retain the literal loop and substitute its private constant write", () => {
		const source = fixture("javascript", "minify-empty-loop-literal-write");
		const options = {
			compress: {
				defaults: false,
				evaluate: true,
				reduce_funcs: true,
				reduce_vars: true,
				sequences: true,
				side_effects: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 41);
		expect(code).toContain("while(2)");
		expect(code).toContain("console.log(2)");
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("private literal loop write boundaries", () => {
	it("should preserve global setters, TDZ, constants, earlier reads and nonempty or false loops", () => {
		const source = fixture("javascript", "minify-empty-loop-write-guards");
		const expected = runProgram(source);
		for (const mangle of [false, true]) {
			for (const flags of [
				{},
				{ evaluate: false },
				{ reduce_vars: false },
				{ unused: false }
			]) {
				const options = {
					compress: {
						defaults: false,
						evaluate: true,
						reduce_funcs: true,
						reduce_vars: true,
						sequences: true,
						side_effects: true,
						unused: true,
						...flags
					},
					mangle,
					module: false
				};
				const { code } = minifyOnePass(source, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	});
});

describe("authored function slot handoffs", () => {
	it("should retain the authored function and replace its private single-slot record", () => {
		const source = fixture("javascript", "minify-own-function-slot-handoff");
		const options = {
			compress: { defaults: true, toplevel: true, inline: 2, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 449);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("function slot handoff boundaries", () => {
	it("should preserve identity, captures, shadowing, early calls, keywords and getters", () => {
		const source = fixture("javascript", "minify-own-function-slot-guards");
		const expected = runProgram(source);
		for (const mangle of [false, true]) {
			const options = {
				compress: { defaults: true, inline: 2, passes: 10 },
				mangle,
				module: false
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("retained declaration call joins", () => {
	it("should join calls across an ordinary retained function without changing receivers", () => {
		const source = fixture("javascript", "minify-retained-function-call-join");
		const options = {
			compress: {
				defaults: true,
				hoist_props: true,
				passes: 10,
				properties: true,
				reduce_funcs: false,
				reduce_vars: false,
				toplevel: true
			},
			mangle: false,
			module: false
		};
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 180);
	});
});

describe("retained declaration join boundaries", () => {
	it("should preserve strict directives, duplicate declarations and statement barriers", () => {
		const source = fixture(
			"javascript",
			"minify-retained-function-call-guards"
		);
		for (const mangle of [false, true]) {
			const options = {
				compress: {
					defaults: true,
					reduce_funcs: false,
					reduce_vars: false,
					toplevel: true
				},
				mangle,
				module: false,
				format: { comments: true }
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(code).toContain("retained function");
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("retained declaration directive prefix", () => {
	it("should keep the program strict before the relocated declaration", () => {
		const source = fixture(
			"javascript",
			"minify-retained-function-call-directive"
		);
		const options = {
			compress: {
				defaults: true,
				reduce_funcs: false,
				reduce_vars: false,
				toplevel: true
			},
			mangle: false,
			module: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code.startsWith('"use strict";function receiver')).toBe(true);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained declaration join option gates", () => {
	it("should honor explicitly disabled hoisting, sequences and inlining", () => {
		const source = fixture("javascript", "minify-retained-function-call-join");
		for (const disabled of [
			{ hoist_funs: false },
			{ sequences: false },
			{ inline: false }
		]) {
			const options = {
				compress: {
					defaults: true,
					hoist_props: true,
					properties: true,
					reduce_funcs: false,
					reduce_vars: false,
					toplevel: true,
					...disabled
				},
				mangle: false,
				module: false
			};
			const { code } = minifyOnePass(source, options);
			expect(code.indexOf("console.log")).toBeLessThan(
				code.indexOf("function readExplicit")
			);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("CI mangling gzip regressions", () => {
	it.each([
		{ name: "minify-ci-arrow-binding-pattern", limit: 204 },
		{ name: "minify-ci-destructuring-parameters-get-set", limit: 133 },
		{ name: "minify-ci-inline-identity-regression", limit: 85 },
		{ name: "minify-ci-inline-into-scope-conflict-enclosed-2", limit: 161 }
	])("should keep $name within its reference gzip size", ({ name, limit }) => {
		const source = fixture("javascript", name);
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, limit);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("computed pattern hint stability", () => {
	it("should not gain shorthand preferences after folding a computed key", () => {
		const {
			secondPassRelation
		} = require("../../helpers/syntaxInvariants/javascript");
		const source = fixture(
			"javascript",
			"minify-computed-pattern-hint-stability"
		);
		const options = { module: true, compress: {}, mangle: true };
		const { code } = minifyOnePass(source, options);
		expect(
			secondPassRelation(
				{},
				true
			)(code).filter(
				(report) =>
					report.relation === "idempotence" &&
					!report.what.startsWith("renames only")
			)
		).toEqual([]);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("module reflection during mangling alone", () => {
	it("should rename module locals without reserving script global properties", () => {
		const source = fixture(
			"javascript",
			"minify-module-reflection-mangle-only"
		);
		const options = { module: true, compress: false, mangle: true };
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("cache");
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const script = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-module-reflection-mangle-only/script.js"),
			"utf8"
		);
		expect(
			minifyOnePass(script, {
				sourceType: "module",
				compress: false,
				mangle: true
			}).code
		).not.toContain("cache");
		expect(
			minifyOnePass(script, {
				sourceType: "script",
				compress: false,
				mangle: { toplevel: true }
			}).code
		).toContain("cache");
	});
});

describe("disjoint string switch returns", () => {
	it("should join initializer effects into a retained switch comparison", () => {
		const source = fixture(
			"javascript",
			"minify-disjoint-string-switch-return"
		);
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 117);
		expect(code.match(/return g9/g)).toHaveLength(2);
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			minifyOnePass(source, { ...options, source: "input.js", content: source })
		);
		expect(mapped.code).toBe(code);
		const segments = decodeLine(mapped.map.mappings);
		for (const name of ["sideeffect", "g9"]) {
			for (const last of [false, true]) {
				const original = last ? source.lastIndexOf(name) : source.indexOf(name);
				const generated = last ? code.lastIndexOf(name) : code.indexOf(name);
				expect(segments.get(generated)).toEqual([
					source.slice(0, original).split("\n").length - 1,
					original - source.lastIndexOf("\n", original) - 1
				]);
			}
		}
		for (const name of ["g1", "g2"]) {
			const original = source.lastIndexOf(name);
			expect(segments.get(code.lastIndexOf(name))).toEqual([
				source.slice(0, original).split("\n").length - 1,
				original - source.lastIndexOf("\n", original) - 1
			]);
		}
	});

	it("should keep initializer and coercion order around retained declarators", () => {
		const source = fixture("javascript", "minify-var-effect-switch-prefix");
		const expected = "first effect,left,right\nsecond left,right,effect";
		expect(runProgram(source)).toBe(expected);
		for (const mangle of [false, true]) {
			const options = {
				compress: { inline: false, reduce_funcs: false },
				mangle,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "switch.js",
					content: source
				}).code
			).toBe(code);
		}
	});

	it("should preserve throws, lexical boundaries and dangling else ownership", () => {
		const source = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-var-effect-switch-prefix/boundaries.js"),
			"utf8"
		);
		const expected =
			"after:effect,convert\nTypeError:effect\nTypeError:effect\nelse:\nafter:effect\nelse:\nafter:effect\nlexical:effect\nmultiple:effect,effect";
		expect(runProgram(source)).toBe(expected);
		for (const mangle of [false, true]) {
			const options = {
				compress: { inline: false, reduce_funcs: false },
				mangle,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(code).toMatch(/function converted\([^)]*\)\{if\(effect\(\),/);
			expect(runProgram(code)).toBe(expected);
			expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "switch.js",
					content: source
				}).code
			).toBe(code);
		}
	});

	it("should reset initializer offsets before printing a live binding at the same position", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const processor = new SourceProcessor();
		const options = { compress: {}, mangle: false, ecma: 2020 };
		for (const file of [
			"reuse-unused.js",
			"reuse-live.js",
			"reuse-unused.js"
		]) {
			const source = require("fs").readFileSync(
				require.resolve(
					`../../fixtures/javascript/minify-var-effect-switch-prefix/${file}`
				),
				"utf8"
			);
			const { code } = processor.process(source, {
				mode: "minify",
				...options
			});
			expect(code).toBe(minifyOnePass(source, options).code);
			if (file === "reuse-unused.js") expect(code).toContain("if(effect(),");
		}
	});

	it("should preserve conversions, case tests, declarations and matching cases", () => {
		const source = fixture(
			"javascript",
			"minify-disjoint-string-switch-effects"
		);
		const expected =
			"after convert\nTypeError\nTypeError\nmatch\nconvert,test\ndefault\nundefined\nnumber\nlabel\ncomment";
		expect(runProgram(source)).toBe(expected);
		for (const mangle of [false, true]) {
			const options = {
				compress: { inline: false, reduce_funcs: false },
				mangle,
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(code).toContain("keep unreachable");
			expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "switch.js",
					content: source
				}).code
			).toBe(code);
		}
	});

	it("should respect dead-code option boundaries", () => {
		const source = fixture(
			"javascript",
			"minify-disjoint-string-switch-return"
		);
		for (const compress of [
			false,
			{ defaults: false },
			{ dead_code: false },
			{ deadCode: false },
			{ switches: false }
		]) {
			const { code } = minifyOnePass(source, { compress, mangle: false });
			expect(code).toContain("return g9");
		}
	});
});

describe("unread class names with retained frames", () => {
	it("should retain all class checks without spelling an unobservable declaration name", () => {
		const source = fixture("javascript", "minify-unused-class-retained-name");
		const options = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, 176);
		expect(code).toContain("#value in getObject()");
		expect(code).toContain("getObject().#value");
		for (const name of [
			"KeepThis",
			"KeepSuper",
			"KeepSelfValue",
			"KeepSelfBlock"
		]) {
			expect(code).toContain(name);
		}
		expect(
			minifyOnePass(source, { ...options, source: "class.js", content: source })
				.code
		).toBe(code);
	});

	it.each([
		false,
		{ defaults: false, toplevel: true },
		{ toplevel: true, keepClassnames: true },
		{ toplevel: true, unused: false },
		{ toplevel: false }
	])("should honor class name and unused-binding guards: %j", (compress) => {
		const source = fixture("javascript", "minify-unused-class-retained-name");
		const { code } = minifyOnePass(source, { compress, mangle: false });
		expect(code).toContain("class KeepPrivateInBlock");
		expect(code).toContain("class KeepPrivateAccessInBlock");
	});

	it("should retain a class holding a notice", () => {
		const source = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-unused-class-retained-name/notice.js"),
			"utf8"
		);
		const { code } = minifyOnePass(source, {
			compress: { toplevel: true },
			mangle: false,
			format: { comments: "all" }
		});
		expect(code).toContain("@license KeepClassNotice");
		expect(code).toContain("class KeepClassNotice");
	});

	it("should retain exported class declarations", () => {
		const source = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-unused-class-retained-name/exports.js"),
			"utf8"
		);
		const { code } = minifyOnePass(source, {
			compress: { toplevel: true },
			mangle: false,
			module: true
		});
		expect(code).toContain("export class NamedClass");
		expect(code).toContain("export default class DefaultClass");
	});

	(require("../../helpers/supportsClassStaticBlock")() ? it : it.skip)(
		"should separate an anonymous class from its following statement with either semicolon option",
		() => {
			const source = require("fs").readFileSync(
				require.resolve("../../fixtures/javascript/minify-unused-class-name-behavior/boundaries.js"),
				"utf8"
			);
			for (const semicolons of [true, false]) {
				const options = {
					compress: { toplevel: true },
					mangle: false,
					format: { semicolons }
				};
				const { code } = minifyOnePass(source, options);
				expect(code).toContain("!class{");
				expect(runProgram(code)).toBe("object");
				expect(
					minifyOnePass(source, {
						...options,
						source: "class.js",
						content: source
					}).code
				).toBe(code);
			}
		}
	);

	(require("../../helpers/supportsClassStaticBlock")() ? it : it.skip)(
		"should preserve private checks, observable names and throwing heritage on both parses",
		() => {
			const source = fixture("javascript", "minify-unused-class-name-behavior");
			const options = { compress: { toplevel: true }, mangle: false };
			const { code } = minifyOnePass(source, options);
			expect(code).toContain(
				"!class{static#value;static{#value in getObject()}}"
			);
			expect(code).toContain("getObject().#value");
			const expected = [
				"in:TypeError:read",
				"access:TypeError:read",
				"in:TypeError:read",
				"access:TypeError:read",
				"in:ok:read",
				"access:TypeError:read",
				"in:ok:read",
				"access:TypeError:read",
				"ThroughThis,ThroughSuper,ThroughName,ThroughClosure,ThroughEval,NestedName",
				"heritage:TypeError",
				"after"
			].join("\n");
			expect(runProgram(source)).toBe(expected);
			expect(runProgram(code)).toBe(expected);
			expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
			const mapped =
				/** @type {{ code: string, map: { mappings: string } }} */ (
					minifyOnePass(source, {
						...options,
						source: "class.js",
						content: source
					})
				);
			expect(mapped.code).toBe(code);
			const segments = decodeLine(mapped.map.mappings);
			const original = source.indexOf("#value in getObject()");
			const line = source.slice(0, original).split("\n").length - 1;
			const column = original - source.lastIndexOf("\n", original) - 1;
			expect(segments.get(code.indexOf("#value in getObject()"))).toEqual([
				line,
				column
			]);
		}
	);
});

describe("protected script-global var constants", () => {
	it("should retain customized collection constructors when pristine globals are disabled", () => {
		const source = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-protected-script-global-var-guards/constructors.js"),
			"utf8"
		);
		/**
		 * @param {string} code a script
		 * @returns {string[]} its constructor calls
		 */
		const execute = (code) => {
			/** @type {string[]} */
			const calls = [];
			vm.runInNewContext(code, {
				/** @param {undefined} value the supplied undefined value */
				Set: function CapturedSet(value) {
					calls.push(`Set:${arguments.length}:${String(value)}`);
				},
				/** @param {undefined} value the supplied undefined value */
				Map: function CapturedMap(value) {
					calls.push(`Map:${arguments.length}:${String(value)}`);
				}
			});
			return calls;
		};
		const options = {
			compress: { builtinsEcma: 2015, pristineGlobals: false },
			mangle: false,
			sourceType: /** @type {const} */ ("script"),
			module: false
		};
		const expected = ["Set:1:undefined", "Map:1:undefined"];
		expect(execute(source)).toEqual(expected);
		const { code } = minifyOnePass(source, options);
		expect(execute(code)).toEqual(expected);
		expect(execute(minifyOnePass(code, options).code)).toEqual(expected);
		expect(
			minifyOnePass(source, {
				...options,
				source: "global.js",
				content: source
			}).code
		).toBe(code);
	});
	it("should retain error labels for calls and overwritten methods", () => {
		const source = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-protected-script-global-var-guards/calls.js"),
			"utf8"
		);
		const options = {
			compress: { defaults: false, evaluate: true },
			mangle: false,
			sourceType: /** @type {const} */ ("script"),
			module: false
		};
		const expected = runProgram(source);
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(expected);
		expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
	});
	it("should preserve protected globals under script top-level mangling", () => {
		const source = fixture("javascript", "minify-protected-script-global-var");
		for (const mangle of [true, { toplevel: true }]) {
			const options = {
				compress: { toplevel: true },
				mangle,
				sourceType: /** @type {const} */ ("script"),
				module: false
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(runProgram(minifyOnePass(code, options).code)).toBe(
				runProgram(source)
			);
			expect(
				minifyOnePass(source, {
					...options,
					source: "global.js",
					content: source
				}).code
			).toBe(code);
		}
	});
	it.each([false, true])(
		"should recognize a var redeclaration of global NaN with beautify %s",
		(beautify) => {
			const source = fixture(
				"javascript",
				"minify-protected-script-global-var"
			);
			const options = {
				compress: { defaults: false, evaluate: true },
				mangle: false,
				format: { beautify }
			};
			const { code } = minifyOnePass(source, options);
			const normalized = minifyOnePass(code, {
				compress: false,
				mangle: false,
				format: { comments: false, shorthand: true }
			}).code;
			expectGzipAtMost(normalized, 77);
			expect(runProgram(code)).toBe(
				"null undefined Infinity NaN NaN Infinity NaN NaN"
			);
			expect(
				minifyOnePass(source, {
					...options,
					source: "global.js",
					content: source
				}).code
			).toBe(code);
		}
	);

	it.each([
		false,
		{ defaults: false },
		{ evaluate: false },
		{ pristineGlobals: false },
		{ ie8: true }
	])(
		"should honor disabled evaluation and pristine-global assumptions: %j",
		(compress) => {
			const source = fixture(
				"javascript",
				"minify-protected-script-global-var"
			);
			const options = { compress, mangle: false };
			const { code } = minifyOnePass(source, options);
			expect(code).toContain("NaN.toString()");
			expect(runProgram(code)).toBe(runProgram(source));
		}
	);

	it("should preserve parameter, local, lexical, eval and with bindings", () => {
		const source = fixture(
			"javascript",
			"minify-protected-script-global-var-guards"
		);
		const options = {
			compress: { defaults: false, evaluate: true },
			mangle: false,
			sourceType: /** @type {const} */ ("script"),
			module: false
		};
		const expected = [
			"true true true",
			"11 12 13",
			"21 22 23",
			"31 32 33",
			"41 42 43",
			"51 52 53",
			"61",
			"61 true"
		].join("\n");
		const { code } = minifyOnePass(source, options);
		expect(runProgram(source)).toBe(expected);
		expect(runProgram(code)).toBe(expected);
		expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
		expect(
			minifyOnePass(source, {
				...options,
				source: "global.js",
				content: source
			}).code
		).toBe(code);
	});

	it("should retain unknown conversions and throwing heritage on both parses", () => {
		const source = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-protected-script-global-var-guards/coercions.js"),
			"utf8"
		);
		const options = {
			compress: { toplevel: true },
			mangle: false,
			sourceType: /** @type {const} */ ("script"),
			module: false
		};
		const expected = runProgram(source);
		expect((expected.match(/^convert$/gm) || []).length).toBe(12);
		expect(expected).toContain(
			"nan:TypeError\ninfinity:TypeError\nundefined:TypeError"
		);
		let code = source;
		for (let pass = 0; pass < 2; pass++) {
			code = minifyOnePass(code, options).code;
			expect(runProgram(code)).toBe(expected);
			for (const operator of ["==", "!=", "<", "<=", ">", ">="]) {
				expect(
					code.includes(`operand${operator}NaN`) ||
						code.includes(`NaN${operator}operand`)
				).toBe(true);
			}
			expect((code.match(/\bextends\b/g) || []).length).toBe(3);
		}
		expect(
			minifyOnePass(source, {
				...options,
				source: "global.js",
				content: source
			}).code
		).toBe(minifyOnePass(source, options).code);
	});

	it.each(["strict", "function"])(
		"should retain the declaration failure in %s code",
		(name) => {
			const source = require("fs").readFileSync(
				require.resolve(
					`../../fixtures/javascript/minify-protected-script-global-var-guards/${name}.js`
				),
				"utf8"
			);
			const options = {
				compress: { toplevel: true },
				mangle: false,
				sourceType: /** @type {const} */ ("script"),
				module: false
			};
			const expected = runProgram(source);
			expect(expected).toContain("throws ");
			expect(expected).not.toContain("unreachable");
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
		}
	);

	(runsModules() ? it : it.skip)(
		"should retain module-local bindings when reusing a source processor",
		() => {
			const source = require("fs").readFileSync(
				require.resolve("../../fixtures/javascript/minify-protected-script-global-var-guards/module.js"),
				"utf8"
			);
			const options = {
				compress: { defaults: false, evaluate: true },
				mangle: false,
				sourceType: /** @type {const} */ ("module"),
				module: true
			};
			const { code } = minifyOnePass(source, options);
			const expected = behaviorOf(source, true).transcript;
			expect(expected).toBeDefined();
			expect(behaviorOf(code, true).transcript).toEqual(expected);
			expect(
				behaviorOf(minifyOnePass(code, options).code, true).transcript
			).toEqual(expected);
			const { SourceProcessor } = require("../../../lib/javascript/syntax");
			const processor = new SourceProcessor();
			const script = fixture(
				"javascript",
				"minify-protected-script-global-var"
			);
			const scriptOptions = {
				mode: /** @type {const} */ ("minify"),
				compress: { defaults: false, evaluate: true },
				mangle: false
			};
			const first = processor.process(script, scriptOptions).code;
			expect(
				processor.process(source, { ...options, mode: "minify" }).code
			).toBe(code);
			expect(processor.process(script, scriptOptions).code).toBe(first);
			expect(
				minifyOnePass(source, {
					...options,
					source: "module.js",
					content: source
				}).code
			).toBe(code);
		}
	);
});
