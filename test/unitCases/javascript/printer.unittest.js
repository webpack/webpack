"use strict";

const { execFileSync } = require("child_process");
const vm = require("vm");
const {
	analyzeMinifierTree
} = require("../../../lib/javascript/ScopeAnalyzer");
const jsMinify = require("../../../lib/javascript/js-minify");
const {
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
const JavascriptMinifier = require("../../helpers/JavascriptMinifier");
const { fixture } = require("../../helpers/fixture");
const supportsClassFields = require("../../helpers/supportsClassFields");
const { estree } = require("../../helpers/javascriptParse");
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
 * @param {JavascriptMinifier=} processor the processor printing it
 * @returns {string} the minified code
 */
const minify = (source, options, processor = new JavascriptMinifier()) =>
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
		new JavascriptMinifier().process(source, { mode: "minify", ...options })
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
		const processor = new JavascriptMinifier();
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
			const processor = new JavascriptMinifier();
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
			new JavascriptMinifier()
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
		const processor = new JavascriptMinifier();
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

	it("should map the literal after a shortened numeric-call comparison", () => {
		const source = require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-number-return-call-callee-boundaries/reuse-number.js"
			),
			"utf8"
		);
		const mapped = new JavascriptMinifier().process(source, {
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
	it("should map the prefix and each retained call", () => {
		const source = fixture("javascript", "minify-call-prefix-guard-effects");
		const mapped = new JavascriptMinifier().process(source, {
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
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const processor = new JavascriptMinifier();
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
		const source = fixture(
			"javascript",
			"minify-repeated-non-finite-array-behavior"
		);
		const options = { compress: {}, mangle: false, module: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("[0/0,1/0,-1/0,-1/0,0/0]");
		expect(runProgram(plain)).toBe(runProgram(source));
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new JavascriptMinifier().process(source, {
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
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new JavascriptMinifier().process(source, {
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

describe("strict direct IIFE receiver facts", () => {
	it("should reset receiver facts when the next program is a module", () => {
		const processor = new JavascriptMinifier();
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

describe("disjoint string switch returns", () => {
	it("should map what it joins into a retained switch comparison", () => {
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

	it("should reset initializer offsets before printing a live binding at the same position", () => {
		const processor = new JavascriptMinifier();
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
});

describe("unread class names with retained frames", () => {
	(require("../../helpers/supportsClassStaticBlock")() ? it : it.skip)(
		"should map a private check moved into an anonymous class",
		() => {
			const source = fixture("javascript", "minify-unused-class-name-behavior");
			const options = { compress: { toplevel: true }, mangle: false };
			const { code } = minifyOnePass(source, options);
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
});

describe("own arguments length and joined string conversions", () => {
	it("should fold fresh own-method arguments length with mangling", () => {
		const source = fixture(
			"javascript",
			"minify-fresh-own-method-arguments-length"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, 253);
	});
	it("should fold fresh own-method arguments length without mangling", () => {
		const source = fixture(
			"javascript",
			"minify-fresh-own-method-arguments-length"
		);
		const { code } = minifyOnePass(source, {
			compress: { defaults: true, passes: 10 },
			mangle: false
		});
		expectGzipAtMost(code, 255);
	});
	it("should join string conversions without dropping coercion", () => {
		const source = fixture(
			"javascript",
			"minify-string-conversion-concatenation"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, 29);
	});
});

describe("for-await declaration frequencies", () => {
	it("should count the retained loop keyword for minify-for-await-keyword-frequency", () => {
		const source = fixture("javascript", "minify-for-await-keyword-frequency");
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		});
		expectGzipAtMost(code, 73);
	});
	it("should count the retained loop keyword for minify-for-await-keyword-frequency-arrows", () => {
		const source = fixture(
			"javascript",
			"minify-for-await-keyword-frequency-arrows"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		});
		expectGzipAtMost(code, 94);
	});
});

describe("definite lexical reads before initialization", () => {
	it("should shorten a typeof comparison that must throw", () => {
		const source = fixture("javascript", "minify-definite-tdz-typeof");
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, 39);
	});
});

describe("post-read captured stores", () => {
	it("should keep the snapshot and both callable frames", () => {
		const source = fixture("javascript", "minify-post-read-captured-write");
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, 88);
	});
});

describe("self-valued declaration calls", () => {
	it("should move a readonly declaration while keeping its self value and frame", () => {
		const source = fixture("javascript", "minify-self-valued-function-call");
		const { code } = minifyOnePass(source, {
			compress: { defaults: true, toplevel: false, passes: 10 },
			mangle: false
		});
		expectGzipAtMost(code, 217);
	});
});

describe("conditional void-return guards", () => {
	it("should combine the selected return test without moving the suffix", () => {
		const source = fixture(
			"javascript",
			"minify-conditional-void-return-guard"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		});
		expect(Buffer.byteLength(code)).toBeLessThanOrEqual(95);
		expectGzipAtMost(code, 94);
	});
});

describe("dynamic import metadata strings", () => {
	it("should keep one quote style for 1e4702f5", () => {
		const source = fixture(
			"javascript",
			"minify-dynamic-import-metadata-quotes"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, 61);
	});
	it("should keep one quote style for f254c905", () => {
		const source = fixture(
			"javascript",
			"minify-dynamic-import-metadata-quotes-await"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: true,
			ecma: 2020
		});
		expectGzipAtMost(code, 68);
	});
	it("should keep one quote style for 0ddaacbd", () => {
		const source = fixture(
			"javascript",
			"minify-dynamic-import-metadata-quotes-assert"
		);
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, 62);
	});
});

describe("conditional guard execution and placements", () => {
	it("should preserve selected tests, suffix effects and eval frames", () => {
		const source = fixture(
			"javascript",
			"minify-conditional-void-return-guard-behavior"
		);
		const options = {
			compress: {
				inline: false,
				arrows: false,
				keep_fnames: true,
				keep_fargs: true
			},
			mangle: false,
			ecma: 2020,
			format: { quoteStyle: 2 }
		};
		expect(runProgram(source)).toBe("PASS:16");
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe("PASS:16");
		expect(code).toContain(
			'read("choose",chooseValue)?read("yes",yesValue):read("no",noValue)'
		);
	});
	it("should map each moved arm to its original test", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = fixture(
			"javascript",
			"minify-conditional-void-return-guard-maps"
		);
		const processor = new JavascriptMinifier();
		const options = {
			mode: /** @type {const} */ ("minify"),
			compress: { inline: false },
			mangle: false,
			module: false
		};
		const result = processor.process(source, {
			...options,
			source: "guard.js",
			content: source
		});
		expect(result.code).toBe(processor.process(source, options).code);
		expect(result.code).toContain("selector()?yes():no()");
		if (result.map === undefined) throw new Error("missing guard map");
		for (const anchor of ["selector()", "yes()", "no()", "after()"]) {
			const generated = result.code.indexOf(anchor),
				original = source.indexOf(anchor);
			expect(generated).toBeGreaterThanOrEqual(0);
			expect(
				originalPositionFor(new TraceMap(result.map), {
					line: 1,
					column: generated
				})
			).toMatchObject({ source: "guard.js", line: 1, column: original });
		}
	});
});

it("should leave custom identifier callback policies independent", () => {
	let resets = 0;
	const { code } = minifyOnePass(
		fixture("javascript", "minify-custom-identifier-callback"),
		{
			module: true,
			ecma: 2020,
			mangle: {
				nth_identifier: {
					get(index) {
						return `q${index}`;
					},
					reset() {
						resets++;
						expect(arguments.length).toBe(0);
					},
					consider() {
						return undefined;
					},
					sort() {
						return undefined;
					}
				}
			}
		}
	);
	expect(resets).toBeGreaterThan(0);
	expect(code).toContain("q0");
});

it("should group empty declarations before the intervening startup call", () => {
	const source = fixture("javascript", "minify-empty-declaration-locality");
	const { code } = minifyOnePass(source, {
		compress: { defaults: true, passes: 10 },
		mangle: false
	});
	expectGzipAtMost(code, 62);
});

it.each([
	{ name: "minify-unused-setter-key-name", gzip: 81 },
	{ name: "minify-unused-setter-key-name-counter", gzip: 114 }
])(
	"should repeat the key in the unused setter formal for $name",
	({ name, gzip }) => {
		const { code } = minifyOnePass(fixture("javascript", name), {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		});
		expectGzipAtMost(code, gzip);
	}
);

it("should repeat literal comparisons in a primitive tag dispatch", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-literal-tag-dispatch"),
		{
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		}
	);
	expectGzipAtMost(code, 77);
});

it("should join repeated guarded stores while keeping both tests", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-repeated-guarded-write"),
		{
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		}
	);
	expectGzipAtMost(code, 45);
});

it("should respect disabled var joining without a gzip regression", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-disabled-var-joining"),
		{
			compress: { defaults: false, side_effects: true },
			mangle: false
		}
	);
	expectGzipAtMost(code, 41);
});

it("should print a computed NaN with the numeric division spelling", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-computed-nan-spelling"),
		{
			compress: { defaults: true, toplevel: true, passes: 3 },
			mangle: false
		}
	);
	expectGzipAtMost(code, 97);
});

it("should keep repeated prefixes in declaration-only startup groups", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-variable-group-prefixes"),
		{
			compress: { defaults: false },
			mangle: false
		}
	);
	expectGzipAtMost(code, 113);
});

it("should keep repeated escaped prefixes in declaration groups", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-escaped-variable-group-prefixes"),
		{
			compress: { defaults: false },
			mangle: false,
			format: { ascii_only: true, ecma: 2015 }
		}
	);
	const normalized = minifyOnePass(code, {
		compress: false,
		mangle: false,
		format: { comments: false, shorthand: true }
	}).code;
	expectGzipAtMost(normalized, 76);
});

it("should keep an enabled sequence setup compact at equal gzip", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-sequence-enabled-variable-setup"),
		{
			compress: { defaults: false, sequences: true },
			mangle: false
		}
	);
	expectGzipAtMost(code, 55);
	expect(Buffer.byteLength(code)).toBeLessThanOrEqual(35);
});

it.each([
	{ name: "and-or", gzip: 117, raw: 152, module: false },
	{ name: "closure-loop", gzip: 115, raw: 125, module: false },
	{ name: "quoted-methods", gzip: 96, raw: 110, module: false },
	{ name: "enum-assignment", gzip: 106, raw: 96, module: false },
	{ name: "jquery-export", gzip: 170, raw: 193, module: true }
])(
	"should keep the complete name-frequency regression $name compact",
	({ name, gzip, raw, module }) => {
		const { code } = minifyOnePass(
			fixture("javascript", `minify-name-frequency-regression-${name}`),
			{
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				module,
				ecma: 2020
			}
		);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			module,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, gzip);
		if (
			process.versions.bun === undefined &&
			process.versions.deno === undefined &&
			require("zlib").gzipSync(normalized, { level: 9 }).length === gzip
		) {
			expect(Buffer.byteLength(normalized)).toBeLessThanOrEqual(raw);
		}
	}
);

it("should share unused sloppy formal names while retaining the ordinary header", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-shared-unused-sloppy-parameters"),
		{
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: true
		}
	);
	expectGzipAtMost(code, 191);
});

it("should discard an adjacent pure class instance while retaining the eval class", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-adjacent-pure-class-construction"),
		{
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		}
	);
	expectGzipAtMost(code, 69);
	expect(code).toContain("#used=1");
	expect(code).toContain("eval");
});

(supportsClassFields() ? it : it.skip)(
	"should retain the adjacent class construction as an expression completion",
	() => {
		const source = fixture(
			"javascript",
			"minify-adjacent-pure-class-construction"
		);
		for (const maps of [false, true]) {
			const { code } = minifyOnePass(source, {
				compress: { expression: true },
				mangle: false,
				module: false,
				...(maps ? { source: "input.js", content: source } : {})
			});
			expect(typeof vm.runInNewContext(code)).toBe("object");
			expect(code).toContain("new C");
		}
	}
);

it.each([
	[false, 97],
	[true, 93]
])(
	"should join a guarded parameter assignment before its call (mangle %s)",
	(mangle, gzip) => {
		const { code } = minifyOnePass(
			fixture("javascript", "minify-guarded-parameter-before-call"),
			{
				compress: mangle
					? { passes: 2, ecma: 2020 }
					: { defaults: true, toplevel: true, passes: 10 },
				mangle,
				...(mangle ? { ecma: 2020, module: false } : {})
			}
		);
		expectGzipAtMost(code, gzip);
	}
);

it("should repeat string exclusions in public functions (minify-public-string-exclusions)", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-public-string-exclusions"),
		{ compress: { defaults: true, passes: 10 }, mangle: false }
	);
	expectGzipAtMost(code, 229);
});

it("should repeat string exclusions in public functions (minify-public-fragment-exclusions)", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-public-fragment-exclusions"),
		{ compress: { defaults: true, passes: 10 }, mangle: false }
	);
	expectGzipAtMost(code, 272);
});

it("should use the same exclusion layout after pushing a negation", () => {
	const options = { compress: {}, mangle: false, module: false };
	const first = minifyOnePass(
		fixture("javascript", "minify-public-negated-string-exclusions"),
		options
	).code;
	expect(minifyOnePass(first, options).code).toBe(first);
	for (const program of [
		fixture("javascript", "minify-public-negated-string-exclusions"),
		first
	]) {
		/** @type {number[]} */
		const trace = [];
		const value = {
			valueOf() {
				trace.push(trace.length + 1);
				return trace.length === 1 ? "other" : "second";
			}
		};
		expect(
			/** @type {boolean} */ (
				vm.runInNewContext(program + ";excluded(value)", { value })
			)
		).toBe(false);
		expect(trace).toEqual([1, 2]);
	}
});

it("should keep the Boolean return prefix while orienting its zero exception", () => {
	const { code } = minifyOnePass(
		fixture("javascript", "minify-truthy-zero-return"),
		{ compress: { defaults: true, passes: 10 }, mangle: false }
	);
	expectGzipAtMost(code, 73);
	expect(
		minifyOnePass(code, {
			compress: { defaults: true, passes: 10 },
			mangle: false
		}).code
	).toBe(code);
});

it("should orient paired callback loop exits without changing their strict tests", () => {
	const options = { compress: { defaults: true, passes: 10 }, mangle: false };
	const source = fixture("javascript", "minify-paired-callback-loop-exits");
	const { code } = minifyOnePass(source, options);
	expectGzipAtMost(code, 197);
	expect(minifyOnePass(code, options).code).toBe(code);
	expect(
		minifyOnePass(source, {
			...options,
			source: "callback.js",
			content: source
		}).code
	).toBe(code);
});

it("should preserve callback loop receivers, arguments and strict false exits", () => {
	const source = fixture("javascript", "minify-paired-callback-loop-exits");
	const { code } = minifyOnePass(source, {
		compress: { defaults: true, passes: 10 },
		mangle: false
	});
	for (const input of ["[1,2,3]", "{a:1,b:2,c:3}"])
		for (const args of ["void 0", "[7,8]"])
			for (const stop of ["false", "0", '"false"', "void 0"]) {
				const call = `function isArraylike(o){return Array.isArray(o)}var seen=[];obj.each(${input},function(){seen.push([this.valueOf(),Array.prototype.slice.call(arguments)]);return seen.length===2?${stop}:true},${args});console.log(JSON.stringify(seen));`;
				expect(runProgram(code.replace("export ", "") + call)).toBe(
					runProgram(source.replace("export ", "") + call)
				);
			}
});

it("should keep assignment folding when parameter names may be long", () => {
	const source = fixture("javascript", "minify-parameter-or-test-setup");
	for (const mangle of [
		{
			nthIdentifier: {
				/** @param {number} index the name slot @returns {string} its name */ get(
					index
				) {
					return `customLong_${index}`;
				}
			}
		},
		{ reserved: ["units"] },
		{
			reserved: [..."abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ$_"]
		}
	]) {
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle,
			module: false,
			ecma: 2020
		});
		expect(code).toMatch(/if\(\([\w$]+=normalizeUnits\(/);
	}
});

it("should honor constant reduction options for captured zero receivers", () => {
	const source = fixture("javascript", "minify-single-read-zero-member");
	for (const disabled of [
		{ reduce_vars: false },
		{ evaluate: false },
		{ defaults: false }
	]) {
		const { code } = minifyOnePass(source, {
			compress: {
				collapse_vars: false,
				properties: false,
				...disabled
			},
			mangle: true
		});
		expect(code).not.toContain("(0).default");
	}
	const { code } = minifyOnePass(source, {
		compress: { unused: false },
		mangle: true
	});
	expect(code).toMatch(/var [\w$]+=0[,;]/);
});

it("should join cached var declarations into the following loop head", () => {
	const source = fixture("javascript", "minify-cached-var-run-for-head");
	const { code } = minifyOnePass(source, {
		compress: { passes: 10 },
		mangle: false,
		module: true
	});
	expect(code).toContain(
		"{for(var words=state.words,first=words[0],second=words[1],index=0;"
	);
});

it("should map each cached declaration and the joined loop initializer", () => {
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const source = fixture("javascript", "minify-cached-var-run-for-head");
	const options = {
		mode: /** @type {const} */ ("minify"),
		compress: { passes: 10 },
		mangle: false,
		module: true
	};
	const processor = new JavascriptMinifier();
	const result = processor.process(source, {
		...options,
		source: "vars.js",
		content: source
	});
	expect(result.code).toBe(processor.process(source, options).code);
	if (result.map === undefined) throw new Error("missing declaration map");
	for (const [generated, original] of [
		["state.words", "state.words"],
		["words[0]", "words[0]"],
		["words[1]", "words[1]"],
		["index=0", "index = 0"],
		["index<input.length", "index < input.length"],
		["input[index]", "input[index]"]
	]) {
		const column = result.code.indexOf(generated);
		expect(column).toBeGreaterThanOrEqual(0);
		const before = source.slice(0, source.indexOf(original)).split("\n");
		expect(
			originalPositionFor(new TraceMap(result.map), { line: 1, column })
		).toMatchObject({
			source: "vars.js",
			line: before.length,
			column: before[before.length - 1].length
		});
	}
});

describe("JavaScript beautify layout load", () => {
	const source = fixture("javascript", "source-processor-plugins");

	/**
	 * @param {"minify" | "beautify" | "copy" | undefined} mode the print mode
	 * @returns {{ printDoc: boolean, layout: boolean }} whether a fresh process loaded the layout modules
	 */
	const layoutLoaded = (mode) => {
		const script = `
			const fs = require("fs");
			const { SourceProcessor } = require("webpack").javascript.syntax;
			new SourceProcessor().process(fs.readFileSync(0, "utf8"), { mode: ${JSON.stringify(
				mode
			)} });
			const loaded = (request) =>
				Boolean(require.cache[require.resolve(request)]);
			console.log(
				JSON.stringify({
					printDoc: loaded("../../../lib/util/printDoc"),
					layout: loaded("../../../lib/javascript/syntax-layout")
				})
			);
		`;
		return JSON.parse(
			execFileSync(process.execPath, ["-e", script], {
				cwd: __dirname,
				input: source,
				encoding: "utf8"
			})
		);
	};

	it.each(
		/** @type {("copy" | "minify" | undefined)[]} */ ([
			undefined,
			"copy",
			"minify"
		])
	)("keeps layout unloaded in %s mode", (mode) => {
		expect(layoutLoaded(mode)).toEqual({ printDoc: false, layout: false });
	});

	it("loads layout when beautifying", () => {
		expect(layoutLoaded("beautify")).toEqual({ printDoc: true, layout: true });
	});
});
