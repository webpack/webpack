"use strict";

const vm = require("vm");
const acorn = require("acorn");
const {
	analyzeMinifierTree
} = require("../../../lib/javascript/ScopeAnalyzer");
const jsMinify = require("../../../lib/javascript/js-minify");
const {
	SourceProcessor,
	printer: { createUnicode }
} = require("../../../lib/javascript/syntax");
const {
	Field,
	NodeType,
	SyntaxTree,
	isWalkingSyntaxTree,
	parseProgram,
	parsedTree,
	readParsedTree,
	walkSyntaxTree
} = require("../../../lib/javascript/syntax-parser");
const {
	distinct
} = require("../../fixtures/javascript/minify-number-spelling-reuse/fixture");
const { fixture } = require("../../helpers/fixture");
const { estree } = require("../../helpers/javascriptParse");
const supportsClassFields = require("../../helpers/supportsClassFields");
const supportsOptionalChaining = require("../../helpers/supportsOptionalChaining");
const { runsModules } = require("../../helpers/syntaxInvariants/javascript");

// cspell:ignore binop, fnames, propmangle, fargs, domprops, argnames, nondeferred, loopcontrol, Defun, defun, NOINLINE, Funarg, unmangleable, Unmangleable, thedef, funs
// cspell:ignore fnames effectful microfront bazbaz unshadowed
// cspell:ignore argnames, bcatch, bfinally, argname, truenull
// cspell:ignore AAAWA MAAH EAAI EAAIA EAAGC ACAA IAAYC EAAWC IAAIC CAAI IAAK EAAE
// cspell:ignore endline, endcol, endpos, nlb, thedef, ymgsid, dgimsy, elta

/** @import { EstreeInput, JavascriptProcessOptions, SyntaxTree as Tree } from "../../../lib/javascript/syntax-parser.js" */
/** @typedef {JavascriptProcessOptions} ProcessOptions */

const TREE = "javascript-minifier-printing-a-syntax-tree-should-";
const MANGLING = "javascript-minifier-mangling-a-syntax-tree-should-";
const PRINTING = "javascript-source-processor-printing-should-";

/**
 * @param {string} name a JavaScript fixture
 * @returns {string} its source
 */
const js = (name) => fixture("javascript", name);

/**
 * @param {string} source the source
 * @param {JavascriptProcessOptions=} options its process options
 * @param {InstanceType<typeof SourceProcessor>=} processor the processor printing it
 * @returns {string} the minified code
 */
const minify = (source, options, processor = new SourceProcessor()) =>
	/** @type {string} */ (
		processor.process(source, { ...options, mode: "minify" }).code
	);

/**
 * The one-pass minify: one JavaScript `SourceProcessor` run.
 * @param {string} source the source
 * @param {ProcessOptions & { mode?: "minify" | "beautify" } & Partial<import("../../../lib/util/SourceProcessor").SourceMapOptions>} options its process options and optional source map input
 * @returns {{ code: string }} the minified code
 */
const minifyOnePass = (source, options) =>
	/** @type {{ code: string }} */ (
		new SourceProcessor().process(source, { mode: "minify", ...options })
	);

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
	it("should take time in proportion to the length of a number list", () => {
		const {
			list
		} = require("../../fixtures/javascript/minify-long-list/fixture");
		/**
		 * @param {string} item what each item of the list reads
		 * @returns {number} the milliseconds minifying the list took
		 */
		const time = (item) => {
			const source = list(item, 160000);
			const start = Date.now();
			minifyOnePass(source, { compress: {}, mangle: {} });
			return Date.now() - start;
		};
		time("7");
		// Strings never read the printed list back per item, as numbers once did.
		expect(time("7")).toBeLessThan(10 * Math.max(time('"7"'), 50));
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
				expect([
					ours.getFullChar(text, i),
					ours.getFullCharCode(text, i)
				]).toEqual([
					terserUnicode.get_full_char(text, i),
					terserUnicode.get_full_char_code(text, i)
				]);
			}
		}
		for (const name of ["a", "$_9", "9a", "a-b", "é", ""]) {
			expect(ours.isBasicIdentifier(name)).toBe(
				terserUnicode.is_basic_identifier_string(name)
			);
		}
	});

	// What the printer asks of a name: any engine's, or Unicode 8's alone.
	it("should read a name as any engine's, or Unicode 8's alone", () => {
		const { isIdentifierCharacter, isIdentifierString } = createUnicode();
		const characters = ["a", "$", "\u200c", "é", "-", "\u{1E900}", "😀"];
		expect(
			characters.filter((character) => !isIdentifierCharacter(character))
		).toEqual(["-", "😀"]);
		for (const [
			name,
			allowSurrogates,
			expected
		] of /** @type {[string, boolean, boolean][]} */ ([
			["a", false, true],
			["", false, false],
			["9a", false, false],
			["a\uD800", false, false],
			["a\uD800", true, false],
			["\u{1E900}x", true, false],
			["é\u{1D7CE}", true, true],
			["\u{10000}\u{1E900}", true, false],
			["a-b", true, false]
		])) {
			expect([name, isIdentifierString(name, allowSurrogates)]).toEqual([
				name,
				expected
			]);
		}
	});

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
			"compress-in-the-one-pass-706",
			reads(duplicated) ? `"${duplicated}"` : `/${duplicated}/.source`
		],
		[
			"a regexp with duplicate group names",
			"fold-literals-26",
			reads(duplicated) ? `"/${duplicated}/"` : `""+/${duplicated}/`
		],
		[
			"a source with 32768 groups",
			"compress-in-the-one-pass-748",
			reads(groups)
				? `"${groups}/${groups}/"`
				: `/${groups}/.source+/${groups}/`
		]
	])("folds %s only where this engine reads it", (_, name, folded) => {
		expect(
			minify(js(TREE + name), {
				compress: { toplevel: false },
				mangle: { toplevel: false }
			})
		).toBe(`function f(){return${folded}}`);
	});
});

describe("a print after another", () => {
	it("should preserve numeric spellings after many distinct literals", () => {
		const options = { compress: false, mangle: false };
		const source = js("minify-number-spelling-reuse");
		const before = minify(source, options);
		const large = distinct(17000);
		expect(runProgram(minify(large, options))).toBe(runProgram(large));
		expect(minify(source, options)).toBe(before);
	});

	it("should forget what the last one found, and the labels it dropped", () => {
		const source = js(`${TREE}forget-what-the-last-one-pass`);
		const options = { compress: {}, mangle: false };
		const first = minify(source, options);
		minify(source, { compress: { side_effects: false }, mangle: {} });
		expect(minify(source, options)).toBe(first);

		const labels = `${TREE}forget-the-labels-the-last-print-dropped`;
		const commented = { ...options, format: { comments: "some" } };
		minify(js(labels), commented);
		// The same nodes again, the comment keeping the inner label this time.
		expect(minify(js(`${labels}-2`), commented)).toBe(
			"a();/*! keep */inner:b();"
		);
	});

	it("should print anew with a processor whose last source did not parse", () => {
		const name = `${PRINTING}print-one-source-after-another-and`;
		const processor = new SourceProcessor();
		expect(minify(js(name), {}, processor)).toBe("a(1);");
		expect(() => minify(js(`${name}-a`), {}, processor)).toThrow(
			/Unexpected token/
		);
		expect(minify(js(`${name}-2`), {}, processor)).toBe("let x=[1,2];");
	});

	it("should print anew after a print a name counter ended", () => {
		const source = js("minify-committed-aggregate-calls");
		const options = { compress: { toplevel: true }, mangle: false };
		const nthIdentifier = {
			get() {
				throw new Error("pending trim counter failure");
			},
			reset() {},
			consider() {},
			sort() {}
		};
		const pending = js("minify-committed-aggregate-calls-pending");
		// What the ended print found is reset by the next one, compressing or not.
		for (const next of [options, { compress: false, mangle: {} }]) {
			const expected = minify(source, next);
			const processor = new SourceProcessor();
			expect(() =>
				minify(pending, { ...options, mangle: { nthIdentifier } }, processor)
			).toThrow("pending trim counter failure");
			expect(minify(source, next, processor)).toBe(expected);
		}
	});
});

describe("a print something else reads", () => {
	it("should refuse a walk a visitor starts while another runs", () => {
		const source = js(`${PRINTING}refuse-a-walk-a-visitor-starts`);
		expect(() =>
			new SourceProcessor()
				.use([NodeType.CallExpression], (path) => {
					const tree = /** @type {Tree} */ (parsedTree());
					walkSyntaxTree(tree, path.node, source, [], undefined);
				})
				.process(source, {})
		).toThrow("process() is already running");
	});

	it("should read its own tree after a name counter or source starts another parse", () => {
		const name = `${MANGLING}read-its-own-tree-after-a-name`;
		const get = (/** @type {number} */ n) => "abcdefghij"[n];
		/** @type {jest.Mock<void, [], void>} */
		const parseAgain = jest.fn(() => {
			parseProgram(js(`${name}-2`), 0, {});
		});
		for (const nthIdentifier of [
			{ get, reset: parseAgain, consider: () => {}, sort: () => {} },
			{
				get: (/** @type {number} */ n) => {
					if (!isWalkingSyntaxTree()) parseAgain();
					return get(n);
				}
			}
		]) {
			parseAgain.mockClear();
			expect(
				minify(js(name), { sourceType: "script", mangle: { nthIdentifier } })
			).toBe(
				"class K{#a=1;#b=2;get(){return this.#a+this.#b}}console.log((new K).get());"
			);
			expect(parseAgain).toHaveBeenCalled();
			if ("reset" in nthIdentifier) {
				expect(parseAgain).toHaveBeenCalledTimes(1);
			}
		}
	});

	/**
	 * @param {string} name a fixture
	 * @param {(types: Uint8Array, tree: Tree, program: number) => void=} edit changes the node types it analyzes
	 * @returns {ReturnType<typeof analyzeMinifierTree>} the minifier's scope analysis of its tree
	 */
	const analyze = (name, edit) => {
		const source = js(MANGLING + name);
		const tree = new SyntaxTree();
		const program = tree.addEstree(/** @type {EstreeInput} */ (estree(source)));
		const types = Uint8Array.from(tree._types);
		if (edit !== undefined) edit(types, tree, program);
		readParsedTree(tree, source);
		return analyzeMinifierTree(program, types, {}, () => {
			throw new Error("unreachable");
		});
	};

	it("should refuse a node the scope analysis cannot read", () => {
		expect(() =>
			analyze("refuse-a-node-its-scope", (types, tree, program) => {
				types[tree.field(0, Field.body, program)] = 255;
			})
		).toThrow("The minifier's scope analysis cannot read a node of type 255");
	});

	it("should analyze a `with`, a loop and a catch where no option asks for more", () => {
		const analysis = analyze("read-a-with-a-loop-and-a");
		expect([analysis.aliases, analysis.spelledNames]).toEqual([null, null]);
		expect([...analysis.globals.keys()]).toEqual(["o", "a"]);
	});
});

describe("jsMinify", () => {
	const INPUT_MAP = {
		version: 3,
		sources: ["input.js"],
		names: [],
		mappings: ""
	};

	it("refuses an invalid comment pattern once a comment is tested", async () => {
		const input = {
			"commented.js": js(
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
			{ "a.js": js("js-minify-takes-the-minimizer-options-as-optional") },
			undefined
		);
		expect(code).toBe("var a=1;");
	});

	it("should cache the names it hands out across assets", async () => {
		const name = "js-minify-should-cache-the-names-it-hands-out-across-assets";
		const unused = {};
		const { code } = await jsMinify(
			{ "cached.js": js(name) },
			INPUT_MAP,
			{ toplevel: true, nameCache: unused },
			false
		);
		expect(code).toBe("sink(1);");
		expect(unused).toEqual({ vars: { props: {} } });
		const nameCache = {};
		/** @type {(string | undefined)[]} */
		const printed = [];
		for (const suffix of ["-2", "-3"]) {
			const result = await jsMinify(
				{ [`asset${suffix}.js`]: js(name + suffix) },
				undefined,
				{ compress: false, toplevel: true, nameCache },
				false
			);
			printed.push(result.code);
		}
		expect(printed).toEqual(['var a="cached";sink(a);', "sink(a);"]);
		expect(nameCache).toEqual({ vars: { props: { $shared: "a" } } });
	});

	it("should claim JavaScript assets only, under webpack's own version", () => {
		expect(
			["app.js", "app.mjs?v=1", "app.cjs", "styles.css"].map(jsMinify.filter)
		).toEqual([true, true, true, false]);
		expect(jsMinify.getTypes()).toEqual(["javascript"]);
		expect(jsMinify.supportsWorkerThreads()).toBe(true);
		// The printer ships inside webpack, so an upgrade moves a cache entry.
		expect(jsMinify.getMinimizerVersion()).toBe(
			require("../../../package.json").version
		);
	});

	it("writes a map where the asset has one, whatever a `sourceMap` option says", async () => {
		const source = js("js-minify-source-maps");
		for (const sourceMap of [true, false]) {
			const [withMap, withoutMap] = await Promise.all(
				[INPUT_MAP, undefined].map((map) =>
					jsMinify(
						{ "a.js": source },
						map,
						// @ts-expect-error a map comes from the asset, not from an option
						{ sourceMap },
						false
					)
				)
			);
			expect(withMap.map).toMatchObject({
				version: 3,
				file: "a.js",
				sources: ["a.js"],
				sourcesContent: [source]
			});
			expect(withoutMap.map).toBeUndefined();
		}
	});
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

const BASE64 =
	"ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/";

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
});

describe("implicit return tails", () => {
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
});

describe("native URI conversion controls", () => {
	// A fixture's snapshot leaves out an empty print as it does a repeated one.
	it("should retain an unused decoder call", () => {
		const source = fixture("javascript", "minify-bigint-uri-conversion");
		for (const compress of [false, { side_effects: false }]) {
			expect(minify(source, { compress, mangle: false, ecma: 2020 })).toBe(
				"decodeURI(10n);"
			);
		}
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

describe("unread async primitive returns", () => {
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
});

describe("unread class names with retained frames", () => {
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

describe("mangled-name frequency without property shorthand", () => {
	(runsModules() ? it : it.skip)(
		"should preserve exported arity and argument positions",
		async () => {
			const source = fixture(
				"javascript",
				"minify-frequency-without-shorthand"
			);
			const options = {
				compress: { toplevel: true },
				mangle: { reserved: ["$"] }
			};
			/**
			 * @param {string} input a module exporting the logger
			 * @returns {Promise<string>} the values its exported function logs
			 */
			const execute = async (input) => {
				/** @type {string[]} */
				const lines = [];
				const context = vm.createContext({
					console: {
						/** @param {...number} values the logged arguments */
						log(...values) {
							lines.push(values.join(","));
						}
					}
				});
				const compiled = new vm.SourceTextModule(input, { context });
				await compiled.link((specifier) => {
					throw new Error(`Unexpected import: ${specifier}`);
				});
				await compiled.evaluate();
				const namespace =
					/** @type {{ logVariables: (...values: number[]) => void }} */ (
						compiled.namespace
					);
				expect(namespace.logVariables.length).toBe(60);
				namespace.logVariables(...Array.from({ length: 60 }, (_, i) => i));
				return lines.join("\n");
			};
			const expected = Array.from({ length: 30 }, (_, i) => i).join(",");
			expect(await execute(source)).toBe(expected);
			const { code } = minifyOnePass(source, options);
			expect(await execute(code)).toBe(expected);
			expect(await execute(minifyOnePass(code, options).code)).toBe(expected);
		}
	);

	it("should retain shorthand property keys, defaults, rest and proto data properties", () => {
		const source = fixture(
			"javascript",
			"minify-frequency-without-shorthand-guards"
		);
		const expected = runProgram(source);
		expect(expected).toContain("property,__proto__|3|true|7|3|7|9");
		expect(expected).toContain("originalValue 4");
		expect(expected).toContain("wide property,__proto__ 7");
		for (const shorthand of [false, true]) {
			const options = {
				compress: { ecma: 2020 },
				mangle: true,
				ecma: 2020,
				format: { shorthand }
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(expected);
			expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "properties.js",
					content: source
				}).code
			).toBe(code);
		}
	});
});

describe("portable decimal parse tails", () => {
	it("should fold when both permitted twenty-digit endpoints round alike", () => {
		const source = fixture("javascript", "minify-parsefloat-portable-tail");
		const options = {
			compress: { ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 28);
		for (const input of [source, code, minifyOnePass(code, options).code]) {
			const context = { x: NaN };
			vm.runInNewContext(input, context);
			expect(context.x).toBe(3.3333333333333335);
		}
		expect(
			minifyOnePass(source, {
				...options,
				source: "decimal.js",
				content: source
			}).code
		).toBe(code);
	});
	it("should retain divergent endpoints, unsupported spellings and conversions", () => {
		const source = fixture(
			"javascript",
			"minify-parsefloat-portable-tail-guards"
		);
		const options = { compress: { ecma: 2020 }, mangle: true, ecma: 2020 };
		const expected = runProgram(source);
		expect(expected).toContain("convert\n3.3333333333333335\n42");
		const { code } = minifyOnePass(source, options);
		for (const value of [
			"1.000000000000000111001",
			"9.999999999999999999999999",
			"123456789012345678901.1234",
			"0.000000000000000000000000000000000000001",
			"-0.000000000000000000000000",
			"3.333333333333333333333333e1",
			"3.333333333333333333333333tail",
			"-3.333333333333333333333333"
		]) {
			expect(code).toContain(value);
		}
		expect(runProgram(code)).toBe(expected);
		expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
		expect(
			minifyOnePass(source, {
				...options,
				source: "decimal-guards.js",
				content: source
			}).code
		).toBe(code);
		expect(code).not.toContain("1.999999999999999999999999");
	});
	it("should retain native calls when evaluation is disabled or the builtin is written", () => {
		const source = fixture("javascript", "minify-parsefloat-portable-tail");
		for (const compress of [
			{ evaluate: false },
			{ defaults: false },
			{ pristineGlobals: false }
		]) {
			expect(minifyOnePass(source, { compress }).code).toContain("parseFloat");
		}
		const overridden = require("fs").readFileSync(
			require.resolve("../../fixtures/javascript/minify-parsefloat-portable-tail-guards/overridden.js"),
			"utf8"
		);
		const expected = runProgram(overridden);
		expect(expected).toContain("override 3.333333333333333333333333\n41");
		const options = { compress: { ecma: 2020 }, mangle: true, ecma: 2020 };
		const { code } = minifyOnePass(overridden, options);
		expect(runProgram(code)).toBe(expected);
		expect(runProgram(minifyOnePass(code, options).code)).toBe(expected);
	});
});
