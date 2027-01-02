"use strict";

// cspell:ignore effectful

const { execFileSync } = require("child_process");
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { css, javascript } = require("../..");
const { analyzeMinifierTree } = require("../../lib/javascript/ScopeAnalyzer");
const jsMinify = require("../../lib/javascript/js-minify");
const {
	Field,
	NodeType,
	SyntaxTree,
	isWalkingSyntaxTree,
	parseProgram,
	parsedTree,
	readParsedTree,
	walkSyntaxTree
} = require("../../lib/javascript/syntax-parser");
const {
	distinct
} = require("../fixtures/javascript/minify-number-spelling-reuse/fixture");
const JavascriptMinifier = require("../helpers/JavascriptMinifier");
const { fixture } = require("../helpers/fixture");
const { estree } = require("../helpers/javascriptParse");

/** @import { EstreeInput, JavascriptProcessOptions, SyntaxTree as Tree } from "../../lib/javascript/syntax-parser.js" */
/** @import { JavascriptPlugin } from "../../lib/javascript/JavascriptSourceProcessor.js" */

// What a print writes, runs as, weighs and maps to is a set in the
// `options.json` of a `test/fixtures/javascript/` fixture; this file holds what
// one print does to the next, and what only a function can ask of one.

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
					(...values) => lines.push(values.map(String).join(" "))
				)
			}
		});
	} catch (err) {
		lines.push(`throws ${/** @type {Error} */ (err).name}`);
	}
	return lines.join("\n");
};

/**
 * @param {string} source the source
 * @param {JavascriptProcessOptions} options its process options
 * @returns {{ code: string }} the minified code
 */
const onePass = (source, options) => ({ code: minify(source, options) });

describe("what only the engine decides", () => {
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
	it("should settle unread block function tests before trimming actuals", () => {
		const source = js("minify-iife-function-declarations");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const first = minify(source, options);
		const settled =
			'console.log(1,"function"),console.log(typeof read)}t(),t();';
		expect(first).toContain(settled);
		expect(minify(first, { ...options, mangle: false })).toContain(settled);
	});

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

	it("should forget the nodes a tree edit added", () => {
		const options = { compress: {}, mangle: false };
		const source = js("minify-if-switch-test-as-conditional");
		const edited = js("minify-loop-exit-as-its-test").repeat(400);
		const processor = new JavascriptMinifier();
		minify(edited, options, processor);
		expect(minify(source, options, processor)).toBe(minify(source, options));
	});

	it("should reset what it found between programs that place it alike", () => {
		const directory = path.join(__dirname, "../fixtures/javascript");
		/** @type {[string[], JavascriptProcessOptions[]][]} */
		const runs = [
			[
				["number", "string", "number"].map(
					(kind) =>
						`minify-number-return-call-callee-boundaries/reuse-${kind}.js`
				),
				[
					{
						compress: {
							inline: false,
							reduce_vars: false,
							reduce_funcs: false
						},
						mangle: false
					}
				]
			],
			[
				["unused", "live", "unused"].map(
					(kind) => `minify-var-effect-switch-prefix/reuse-${kind}.js`
				),
				[{ compress: {}, mangle: false, ecma: 2020 }]
			],
			[
				[0, 1].map(
					(index) => `minify-strict-direct-iife-reuse-${index}/index.js`
				),
				[false, true].map((module) => ({
					compress: { defaults: true, passes: 10 },
					mangle: false,
					module
				}))
			]
		];
		for (const [files, options] of runs) {
			const processor = new JavascriptMinifier();
			for (const [index, file] of files.entries()) {
				const source = fs.readFileSync(path.join(directory, file), "utf8");
				const given = options[index % options.length];
				expect(minify(source, given, processor)).toBe(minify(source, given));
			}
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

	it("should limit comment filtering to the built-in conditions", async () => {
		const input = {
			"comments.js": js(
				"js-minify-should-match-string-comment-patterns-like-reg-exp-conditions"
			)
		};
		const licenses = ["/*! @license first */", "/*! @license last */"];
		for (const extract of [true, false]) {
			const result = await jsMinify(input, undefined, {}, extract);
			expect(result.extractedComments).toEqual(extract ? licenses : []);
			/** @type {number[]} */
			const ordinary = [];
			const custom = await jsMinify(
				input,
				undefined,
				{
					format: {
						comments: (_node, comment) => {
							if (comment.value === " ordinary ") ordinary.push(comment.line);
							return !extract && comment.value.includes("@license");
						}
					}
				},
				extract
			);
			expect(ordinary).toEqual([2, 2, 2]);
			expect(custom).toEqual(result);
		}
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

	it("should name webpack's own version", () => {
		// The printer ships inside webpack, so an upgrade moves a cache entry.
		expect(jsMinify.getMinimizerVersion()).toBe(
			require("../../package.json").version
		);
	});
});

describe("what a caller's function is told", () => {
	it("should preserve custom comment callback counts and order", () => {
		const source = fixture("javascript", "minify-legal-comment-lexical-join");
		for (const keep of [false, true]) {
			/** @type {string[]} */
			const asked = [];
			const { code } = onePass(source, {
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

	it("should ask once about a comment beside an annotation", () => {
		const source = fixture("javascript", "minify-annotations-after-a-keyword");
		for (const keep of [false, true]) {
			/** @type {string[]} */
			const asked = [];
			const { code } = onePass(source, {
				compress: false,
				mangle: false,
				module: false,
				format: {
					preserveAnnotations: true,
					comments: (_node, comment) => {
						asked.push(comment.value);
						return keep;
					}
				}
			});
			expect(asked).toEqual(["! a "]);
			expect(code.split("/*! a */")).toHaveLength(keep ? 2 : 1);
			expect(code.split("/*#__PURE__*/")).toHaveLength(3);
		}
	});

	it("should leave custom identifier callback policies independent", () => {
		let resets = 0;
		const { code } = onePass(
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
							expect(arguments).toHaveLength(0);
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

	it("should preserve callback loop receivers, arguments and strict false exits", () => {
		const source = fixture("javascript", "minify-paired-callback-loop-exits");
		const { code } = onePass(source, {
			compress: { defaults: true, passes: 10 },
			mangle: false
		});
		for (const input of ["[1,2,3]", "{a:1,b:2,c:3}"]) {
			for (const args of ["void 0", "[7,8]"]) {
				for (const stop of ["false", "0", '"false"', "void 0"]) {
					const call = `function isArraylike(o){return Array.isArray(o)}var seen=[];obj.each(${input},function(){seen.push([this.valueOf(),Array.prototype.slice.call(arguments)]);return seen.length===2?${stop}:true},${args});console.log(JSON.stringify(seen));`;
					expect(runProgram(code.replace("export ", "") + call)).toBe(
						runProgram(source.replace("export ", "") + call)
					);
				}
			}
		}
	});
});

describe("power coercion order", () => {
	(typeof vm.SourceTextModule === "function" ? it : it.skip)(
		"should preserve coercions, captured writes and parameter initialization",
		async () => {
			const source = fixture("javascript", "minify-power-import-coercion");
			const dependency = fs.readFileSync(
				path.join(
					__dirname,
					"../fixtures/javascript/minify-power-import-coercion/base.js"
				),
				"utf8"
			);
			const options = { compress: {}, mangle: false, module: true, ecma: 2020 };
			const { code } = onePass(source, options);
			expect(code).toContain("(+base)**exponent");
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
				const setBase =
					/** @type {{ setBase: (value: PowerValue) => void }} */ (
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
		}
	);
});

describe("mangled-name frequency without property shorthand", () => {
	(typeof vm.SourceTextModule === "function" ? it : it.skip)(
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
				expect(namespace.logVariables).toHaveLength(60);
				namespace.logVariables(...Array.from({ length: 60 }, (_, i) => i));
				return lines.join("\n");
			};
			const expected = Array.from({ length: 30 }, (_, i) => i).join(",");
			expect(await execute(source)).toBe(expected);
			const { code } = onePass(source, options);
			expect(await execute(code)).toBe(expected);
			expect(await execute(onePass(code, options).code)).toBe(expected);
		}
	);
});

const { SourceProcessor, compressionPlugin, manglePlugin, parser } =
	javascript.syntax;
const SOURCE = fixture("javascript", "minify-plugins-applied-with-use");
const PRINTED =
	"export function sum(first,second){const total=first+second;return total}";
const COMPRESSED = "export function sum(first,second){return first+second}";
const MINIFIED = "export function sum(t,o){return t+o}";

/**
 * @param {JavascriptPlugin[]} plugins the plugins applied, in order
 * @param {JavascriptProcessOptions=} options the process options
 * @returns {string} the source minified
 */
const print = (plugins, options) => {
	const processor = new SourceProcessor();
	for (const plugin of plugins) processor.use(plugin);
	return processor.process(SOURCE, { ...options, mode: "minify" }).code;
};

describe("JavaScript plugins applied with use", () => {
	it("compresses and mangles nothing by options alone", () => {
		expect(print([], { compress: {}, mangle: true })).toBe(PRINTED);
		expect(print([], { compress: true, toplevel: true })).toBe(PRINTED);
	});

	it("runs each plugin applied, options or not", () => {
		expect(print([compressionPlugin])).toBe(COMPRESSED);
		expect(print([compressionPlugin], { mangle: true })).toBe(COMPRESSED);
		expect(print([compressionPlugin, manglePlugin])).toBe(MINIFIED);
	});

	it("compresses before it mangles, whatever the order, once each", () => {
		expect(print([manglePlugin, compressionPlugin])).toBe(MINIFIED);
		expect(
			print([manglePlugin, compressionPlugin, manglePlugin, compressionPlugin])
		).toBe(MINIFIED);
	});

	it("turns a plugin off where its option is false", () => {
		const both = [compressionPlugin, manglePlugin];
		expect(print(both, { mangle: false })).toBe(COMPRESSED);
		expect(print(both, { compress: false, mangle: false })).toBe(PRINTED);
	});

	it("fills a name cache only once the print is done", () => {
		/** @type {NonNullable<JavascriptProcessOptions["nameCache"]>} */
		const nameCache = {};
		const processor = new SourceProcessor().use(manglePlugin).use({
			[parser.NodeType.Program]: {
				exit() {
					throw new Error("visitor failed");
				}
			}
		});
		expect(() =>
			processor.process(SOURCE, { mode: "minify", nameCache })
		).toThrow("visitor failed");
		expect(nameCache).toEqual({});
		print([manglePlugin], { nameCache });
		expect(Object.keys(nameCache)).toEqual(["vars"]);
	});

	it("leaves a walk and a copy to the source as written", () => {
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		expect(processor.process(SOURCE)).toBeUndefined();
		expect(processor.process(SOURCE, { mode: "copy" }).code).toBe(SOURCE);
	});

	it("is refused by a language applying no tree plugins", () => {
		const processor = new css.syntax.SourceProcessor();
		expect(() => {
			// @ts-expect-error CSS takes visitors only
			processor.use(compressionPlugin);
		}).toThrow("this language applies no tree plugins");
	});
});

describe("JavaScript plugins after a throw and over a script's globals", () => {
	it("prints as before after a print that threw anywhere", () => {
		const source = fixture("javascript", "minify-a-print-that-throws");
		const next = fixture("javascript", "minify-after-a-print-that-threw");
		/**
		 * @param {string} text the source
		 * @param {() => boolean=} retains asked of each top-level name
		 * @returns {string} it compressed
		 */
		const compress = (text, retains) =>
			new SourceProcessor().use(compressionPlugin).process(text, {
				mode: "minify",
				compress: { toplevel: true, top_retain: retains }
			}).code;
		const expected = compress(next);
		let threw = 0;
		for (let at = 0; at < 100; at++) {
			let asked = 0;
			try {
				compress(source, () => {
					if (asked++ === at) throw new Error("retains");
					return false;
				});
				break;
			} catch (error) {
				expect(/** @type {Error} */ (error).message).toBe("retains");
				threw++;
			}
			expect(compress(next)).toBe(expected);
		}
		expect(threw).toBeGreaterThan(5);
	});

	it("keeps the global names a script reads off the global object", async () => {
		/**
		 * @param {string} code a script
		 * @returns {Promise<string[][]>} the arguments of each call that logs
		 */
		const run = async (code) => {
			/** @type {string[][]} */
			const logged = [];
			const context = vm.createContext({
				console: {
					/**
					 * @param {(string | number | boolean)[]} values what is logged
					 * @returns {void}
					 */
					log: (...values) => {
						logged.push(values.map(String));
					}
				}
			});
			// Node.js 10 has no `globalThis`.
			vm.runInContext("this.globalThis = this", context);
			vm.runInContext(code, context);
			// What follows an `await` logs after the script ends.
			await /** @type {Promise<void>} */ (
				new Promise((resolve) => {
					setImmediate(() => {
						resolve();
					});
				})
			);
			return logged;
		};
		/**
		 * @param {string} code a script
		 * @returns {boolean} whether this Node.js knows its syntax
		 */
		const parses = (code) => {
			try {
				return new vm.Script(code) !== null;
			} catch (err) {
				if (/** @type {Error} */ (err).name !== "SyntaxError") throw err;
				return false;
			}
		};
		const parts = fixture("javascript", "minify-script-names-read-every-way")
			.split("// part\n")
			.slice(1);
		let ran = 0;
		for (const part of parts) {
			if (!parses(part)) continue;
			const expected = await run(part);
			expect({ part, logs: expected.length !== 0 }).toEqual({
				part,
				logs: true
			});
			ran++;
			for (const compress of [false, {}]) {
				const { code } = new SourceProcessor()
					.use(compressionPlugin)
					.use(manglePlugin)
					.process(part, {
						mode: "minify",
						sourceType: "script",
						compress,
						mangle: { toplevel: true }
					});
				expect({ part, code, logged: await run(code) }).toEqual({
					part,
					code,
					logged: expected
				});
			}
		}
		expect(ran).toBeGreaterThan(110);
	});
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
					printDoc: loaded("../../lib/util/printDoc"),
					layout: loaded("../../lib/javascript/syntax-layout")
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

describe("module returned sequence values", () => {
	const {
		behaviorOf,
		runsModules
	} = require("../helpers/syntaxInvariants/javascript");
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const { SourceProcessor, compressionPlugin, manglePlugin } =
		javascript.syntax;
	const folder = "minify-module-returned-sequence-guards";
	/** @param {string} name @returns {string} its source */
	const input = (name) =>
		fs.readFileSync(
			path.join(__dirname, "../fixtures/javascript", folder, name),
			"utf8"
		);
	const moduleOptions = {
		sourceType: /** @type {const} */ ("module"),
		compress: {},
		mangle: true
	};
	it.each([
		"minify-moved-function-returned-sequence",
		"one-pass-parameter-set-to-a-sequence"
	])("finishes the returned sequence in %s", (name) => {
		for (const module of [false, true, undefined]) {
			const options = {
				...moduleOptions,
				...(module === undefined ? {} : { module })
			};
			const first = minify(js(name), options);
			expect(minify(first, { ...options, mangle: false })).toBe(first);
		}
	});
	it("keeps the existing sequence route in both goals", () => {
		for (const module of [false, true, undefined]) {
			const options = {
				...(module === undefined ? {} : { module }),
				compress: {},
				mangle: false
			};
			expect(
				minify(input("index.js"), { ...options, sourceType: "module" })
			).toBe('console.log((console.log("step"),3));');
			expect(
				minify(input("index.js"), { ...options, sourceType: "script" })
			).toBe('console.log((console.log("step"),3));');
		}
	});
	it("retains legacy caller frames in script-like goals", () => {
		/** @type {Record<string, Record<string, string>>} */
		const expected = JSON.parse(input("skipped-goals.json"));
		for (const sourceType of /** @type {const} */ ([
			"script",
			"commonjs",
			"event-handler"
		])) {
			for (const module of [false, true, undefined]) {
				const first = minify(input("script-caller.js"), {
					sourceType,
					...(module === undefined ? {} : { module }),
					compress: {},
					mangle: false
				});
				expect(first).toBe(expected[sourceType][String(module)]);
				if (sourceType === "script") expect(runProgram(first)).toBe("false\n3");
			}
		}
		for (const module of [false, true, undefined]) {
			const first = minify(input("strict-script.js"), {
				sourceType: "script",
				...(module === undefined ? {} : { module }),
				compress: {},
				mangle: false
			});
			expect(first).toBe(expected.strict[String(module)]);
		}
	});
	const moduleTest = runsModules() ? it : it.skip;
	moduleTest("keeps strict caller opacity and the retained frame", () => {
		for (const name of ["module-caller.js", "self-frame.js"]) {
			const source = input(name);
			const before = behaviorOf(source, true).transcript;
			expect(typeof before).toBe("string");
			for (const module of [false, true, undefined]) {
				const options = {
					...moduleOptions,
					mangle: false,
					...(module === undefined ? {} : { module })
				};
				const first = minify(source, options);
				expect(behaviorOf(first, true).transcript).toBe(before);
				expect(behaviorOf(minify(first, options), true).transcript).toBe(
					before
				);
			}
		}
	});
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" ? moduleTest : it;
		check(
			`preserves sequence effects and native messages in ${sourceType}`,
			() => {
				for (const name of ["native.js", "effects.js", "frames.js"]) {
					const source = input(name);
					const invoke = name === "native.js" ? input("native-invoke.js") : "";
					const options = {
						...moduleOptions,
						sourceType,
						module: sourceType !== "module"
					};
					const before = behaviorOf(
						source + "\n" + invoke,
						sourceType === "module"
					).transcript;
					expect(typeof before).toBe("string");
					const first = minify(source, options);
					for (const printed of [
						first,
						minify(first, { ...options, mangle: false }),
						minify(first, { ...options, compress: false })
					]) {
						expect(
							behaviorOf(printed + "\n" + invoke, sourceType === "module")
								.transcript
						).toBe(before);
					}
				}
			}
		);
	}
	it("leaves the deep scalar-publication negative unchanged", () => {
		/** @type {Record<string, string>} */
		const expected = JSON.parse(input("deep-control.json"));
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			expect(
				minify(input("deep.js"), { sourceType, compress: {}, mangle: false })
			).toBe(expected[sourceType]);
		}
	});
	it("retains comments and the mapping following the sequence", () => {
		const source = input("comments.js");
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		const options = {
			...moduleOptions,
			mode: /** @type {const} */ ("minify"),
			format: { comments: /** @type {const} */ ("all") }
		};
		const mapped = processor.process(source, {
			...options,
			source: "input.js",
			content: source
		});
		expect(mapped.code).toBe(processor.process(source, options).code);
		expect(mapped.code).toContain("/*! kept */");
		const column = mapped.code.indexOf('"after"');
		const generated = mapped.code.slice(0, column).split("\n");
		const original = source.slice(0, source.indexOf('"after"')).split("\n");
		expect(
			originalPositionFor(new TraceMap(mapped.map), {
				line: generated.length,
				column: generated[generated.length - 1].length
			})
		).toMatchObject({
			line: original.length,
			column: original[original.length - 1].length
		});
	});
	it("uses each reused processor's current goal after a failure", () => {
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		const options = { ...moduleOptions, mode: /** @type {const} */ ("minify") };
		processor.process(input("index.js"), options);
		expect(() =>
			processor.process(input("frames.js"), {
				...options,
				mangle: {
					nthIdentifier: {
						get() {
							throw new Error("planned failure");
						}
					}
				}
			})
		).toThrow("planned failure");
		const source = input("script-caller.js");
		const script = {
			...options,
			sourceType: /** @type {const} */ ("script"),
			mangle: false
		};
		const first = processor.process(source, script).code;
		expect(first).toBe(
			new SourceProcessor()
				.use(compressionPlugin)
				.use(manglePlugin)
				.process(source, script).code
		);
		expect(runProgram(first)).toBe("false\n3");
		const moduleSource = js("minify-moved-function-returned-sequence");
		expect(processor.process(moduleSource, options).code).toBe(
			new SourceProcessor()
				.use(compressionPlugin)
				.use(manglePlugin)
				.process(moduleSource, options).code
		);
	});
});

describe("joined call return sequences", () => {
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	(runsModules() ? it : it.skip)(
		"should consume a completed module body before its call is printed",
		() => {
			const source = js("f-inline-call-8");
			const temporary = fs.mkdtempSync(
				path.join(require("os").tmpdir(), "webpack-joined-sequence-")
			);
			/** @type {Map<string, string>} */
			const printed = new Map();
			/** @param {string} text a module @returns {string} its native execution */
			const execute = (text) => {
				const found = printed.get(text);
				if (found !== undefined) return found;
				const file = path.join(temporary, `${printed.size}.mjs`);
				fs.writeFileSync(file, text);
				const result = execFileSync(
					process.execPath,
					[
						path.join(
							__dirname,
							"../fixtures/javascript/f-inline-call-8/native.cjs"
						),
						file
					],
					{ encoding: "utf8", timeout: 5000 }
				).trim();
				printed.set(text, result);
				return result;
			};
			const expected = JSON.stringify({
				values: [
					"undefined",
					"undefined",
					"11",
					"undefined",
					"undefined",
					"undefined",
					"11",
					"undefined"
				],
				trace: "g1|x|q|r|x|q|x|q|r|q|r|x|r|x|x|r|r|x"
			});
			try {
				expect(execute(source)).toBe(expected);
				for (const module of [undefined, false, true]) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType: /** @type {const} */ ("module"),
							module,
							compress: {},
							mangle
						};
						const first = minify(source, options);
						expect(first).not.toMatch(/return function\(\)\{return[^}]*\}\(\)/);
						expect(minify(first, { ...options, mangle: false })).toBe(first);
						expect(
							minify(first, { ...options, compress: false, mangle: false })
						).toBe(first);
						expect(execute(first)).toBe(expected);
					}
				}
			} finally {
				for (const file of fs.readdirSync(temporary)) {
					fs.unlinkSync(path.join(temporary, file));
				}
				fs.rmdirSync(temporary);
			}
		}
	);

	it("should drop the script call frame independently of module hints", () => {
		const source = js("minify-dropped-object-arrow-sequence");
		expect(runProgram(source)).toBe("3\n3");
		for (const module of [undefined, false, true]) {
			for (const mangle of [false, true]) {
				const first = minify(source, {
					sourceType: "script",
					module,
					compress: {},
					mangle
				});
				expect(first).toBe("console.log((console.log(3),3));");
				expect(runProgram(first)).toBe("3\n3");
			}
		}
	});

	it("should map a joined scalar call to the property's value", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js("minify-dropped-object-arrow-sequence");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: false,
			compress: {},
			mangle: false
		};
		const first = minify(source, options);
		expect(first).toBe("console.log((console.log(3),3));");
		expect(minify(first, options)).toBe(first);
		expect(runProgram(first)).toBe("3\n3");
		const mapped = new JavascriptMinifier().process(source, {
			...options,
			mode: "minify",
			source: "scalar.js",
			content: source
		});
		expect(mapped.code).toBe(first);
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		const at = first.indexOf("3");
		const original = source.indexOf("3");
		const before = source.slice(0, original);
		expect(originalPositionFor(map, { line: 1, column: at })).toEqual({
			source: "scalar.js",
			line: before.split("\n").length,
			column: original - before.lastIndexOf("\n") - 1,
			name: null
		});
	});
});

describe("native bounds across sequences", () => {
	const {
		behaviorOf,
		runsModules
	} = require("../helpers/syntaxInvariants/javascript");
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const { SourceProcessor, compressionPlugin, manglePlugin } =
		javascript.syntax;
	/** @param {string} name @returns {string} its source */
	const input = (name) =>
		fs.readFileSync(
			path.join(
				__dirname,
				"../fixtures/javascript/minify-sequence-number-bounds-guards",
				name
			),
			"utf8"
		);
	const options = {
		sourceType: /** @type {const} */ ("module"),
		compress: {},
		mangle: true
	};
	it.each([
		"minify-paired-number-bounds",
		"minify-paired-number-bounds-guards"
	])("keeps the paired spelling after joining %s", (name) => {
		const first = minify(js(name), options);
		expect(minify(first, { ...options, mangle: false })).toBe(first);
	});
	const moduleTest = runsModules() ? it : it.skip;
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" ? moduleTest : it;
		check(`retains joined sequence bounds in ${sourceType}`, () => {
			const source = input("index.js");
			for (const module of [false, true, undefined]) {
				const selected = {
					...options,
					sourceType,
					...(module === undefined ? {} : { module })
				};
				const first = minify(source, selected);
				expect(first).toContain(
					"console.log(Number.MAX_VALUE),console.log(Number.MIN_VALUE)"
				);
				expect(minify(first, { ...selected, mangle: false })).toBe(first);
				const before = behaviorOf(source, sourceType === "module").transcript;
				expect(typeof before).toBe("string");
				expect(before).toContain("after");
				expect(behaviorOf(first, sourceType === "module").transcript).toBe(
					before
				);
			}
		});
		check(
			`preserves native values, callee effects and local guards in ${sourceType}`,
			() => {
				for (const name of ["bounds.js", "local-shadow.js"]) {
					const source = input(name);
					const prefix = name === "bounds.js" ? input("invoke-prefix.js") : "";
					const selected = {
						...options,
						sourceType,
						module: sourceType !== "module"
					};
					const before = behaviorOf(
						prefix + source,
						sourceType === "module"
					).transcript;
					expect(typeof before).toBe("string");
					if (name === "bounds.js") {
						expect(before).toContain("get log");
						expect(before).toContain("RangeError");
					} else expect(before).toContain("local");
					const first = minify(source, selected);
					for (const printed of [
						first,
						minify(first, { ...selected, mangle: false }),
						minify(first, { ...selected, compress: false })
					]) {
						expect(
							behaviorOf(prefix + printed, sourceType === "module").transcript
						).toBe(before);
					}
				}
			}
		);
	}
	it("preserves the original global definitions and pure call gates", () => {
		/** @type {{ compress: JavascriptProcessOptions["compress"], goal: "script" | "module", code: string }[]} */
		const expected = JSON.parse(input("option-control.json"));
		const source = input("option-source.js");
		for (const row of expected)
			expect(
				minify(source, {
					...options,
					sourceType: row.goal,
					module: row.goal !== "module",
					compress: row.compress
				})
			).toBe(row.code);
	});
	it("keeps comments and mapping positions after the bounds", () => {
		const source = input("comments.js");
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		const selected = {
			...options,
			mode: /** @type {const} */ ("minify"),
			format: { comments: /** @type {const} */ ("all") }
		};
		const mapped = processor.process(source, {
			...selected,
			source: "input.js",
			content: source
		});
		expect(mapped.code).toBe(processor.process(source, selected).code);
		expect(mapped.code).toContain("/*! kept bound */");
		const generated = mapped.code
			.slice(0, mapped.code.indexOf('"after"'))
			.split("\n");
		const original = source.slice(0, source.indexOf('"after"')).split("\n");
		expect(
			originalPositionFor(new TraceMap(mapped.map), {
				line: generated.length,
				column: generated[generated.length - 1].length
			})
		).toMatchObject({
			line: original.length,
			column: original[original.length - 1].length
		});
	});
	it("forgets paired node identities on reuse and after failure", () => {
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		const selected = { ...options, mode: /** @type {const} */ ("minify") };
		for (const fail of [false, true]) {
			processor.process(input("index.js"), selected);
			if (fail)
				expect(() =>
					processor.process(input("local-shadow.js"), {
						...selected,
						mangle: {
							nthIdentifier: {
								get() {
									throw new Error("planned failure");
								}
							}
						}
					})
				).toThrow("planned failure");
			const source = input("reversed.js");
			const actual = processor.process(source, selected).code;
			expect(actual).toContain("5e-324");
			expect(actual).toBe(
				new SourceProcessor()
					.use(compressionPlugin)
					.use(manglePlugin)
					.process(source, selected).code
			);
		}
	});
});
describe("obsolete writes before final declaration removal", () => {
	const { SourceProcessor, compressionPlugin, manglePlugin } =
		javascript.syntax;
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	const source = () => js("one-pass-picked-value-beside-accessor");
	const options = {
		sourceType: /** @type {const} */ ("module"),
		compress: {},
		mangle: false
	};
	it("finishes the accessor value after its only writes disappear", () => {
		for (const module of [false, true])
			for (const mangle of [false, true]) {
				const selected = { ...options, module, mangle };
				const first = minify(source(), selected);
				expect(first).not.toContain("=null");
				expect(minify(first, { ...selected, mangle: false })).toBe(first);
			}
	});
	it("keeps declarations when unused removal is disabled", () => {
		expect(
			minify(source(), { ...options, compress: { unused: false } })
		).toContain("=null");
	});
	it("maps the final call after removing the obsolete binding", () => {
		const input = source();
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		const selected = { ...options, mode: /** @type {const} */ ("minify") };
		const mapped = processor.process(input, {
			...selected,
			source: "input.js",
			content: input
		});
		expect(mapped.code).toBe(processor.process(input, selected).code);
		const generated = mapped.code
			.slice(0, mapped.code.lastIndexOf("console.log"))
			.split("\n");
		const original = input
			.slice(0, input.lastIndexOf("console.log"))
			.split("\n");
		expect(
			originalPositionFor(new TraceMap(mapped.map), {
				line: generated.length,
				column: generated[generated.length - 1].length
			})
		).toMatchObject({
			source: "input.js",
			line: original.length,
			column: original[original.length - 1].length
		});
	});
});

describe("joined unread call effects", () => {
	const {
		behaviorOf,
		runsModules
	} = require("../helpers/syntaxInvariants/javascript");
	it("finishes the call after its switch disappears", () => {
		const source = js(`${TREE}compress-in-the-one-pass-546`);
		for (const module of [false, true, undefined]) {
			for (const mangle of [false, true]) {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					module,
					compress: {},
					mangle
				};
				const first = minify(source, options);
				expect(minify(first, { ...options, mangle: false })).toBe(first);
				expect(
					minify(first, { ...options, compress: false, mangle: false })
				).toBe(first);
			}
		}
	});
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !runsModules() ? it.skip : it;
		check(`preserves unread call effects in ${sourceType}`, () => {
			const source = js("one-pass-unread-part-void");
			const before = behaviorOf(source, sourceType === "module").transcript;
			expect(before).toBe("typeof void 2\nvoid 3\nafter 5\nproperty 6\n6");
			for (const module of [false, true]) {
				for (const mangle of [false, true]) {
					const options = { sourceType, module, compress: {}, mangle };
					const first = minify(source, options);
					for (const code of [
						first,
						minify(first, { ...options, mangle: false }),
						minify(first, { ...options, compress: false })
					]) {
						expect(behaviorOf(code, sourceType === "module").transcript).toBe(
							before
						);
					}
				}
			}
		});
	}
});

describe("opaque Program primitive calls", () => {
	const { SourceProcessor, compressionPlugin, manglePlugin } =
		javascript.syntax;
	const {
		originalPositionFor,
		TraceMap
	} = require("@jridgewell/trace-mapping");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	/** @param {string} name an input @returns {string} the fixture text */
	const input = (name) =>
		fs.readFileSync(
			path.join(
				__dirname,
				"../fixtures/javascript/minify-opaque-program-primitive-guards",
				name
			),
			"utf8"
		);
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		(sourceType === "script" || runsModules() ? it : it.skip)(
			`keeps primitive arguments and receiver effects in actual ${sourceType}`,
			() => {
				const temporary = fs.mkdtempSync(
					path.join(require("os").tmpdir(), "webpack-opaque-program-")
				);
				/** @type {Map<string, string>} */
				const executions = new Map();
				/** @param {string} code a program @returns {string} its native output */
				const execute = (code) => {
					const found = executions.get(code);
					if (found !== undefined) return found;
					const file = path.join(
						temporary,
						`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
					);
					fs.writeFileSync(file, code);
					const printed = execFileSync(
						process.execPath,
						[
							path.join(
								__dirname,
								"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
							),
							file,
							sourceType
						],
						{ encoding: "utf8", timeout: 5000 }
					).trim();
					executions.set(code, printed);
					return printed;
				};
				try {
					for (const [name, expected] of [
						["index.js", "2 pq true null Infinity -0\nafter"],
						[
							"effects.js",
							"2 get,receiver\n3\n3\n3\n3\n2\n3\n4\nNaN\nextra\n3\nafter"
						],
						["comments.js", "2\n2\n2\n2\nafter"]
					]) {
						const source = input(name);
						expect(execute(source)).toBe(expected);
						for (const module of [false, true]) {
							const options = {
								sourceType,
								module,
								compress: {},
								mangle: false,
								format: { comments: /** @type {const} */ ("all") }
							};
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							expect(execute(first)).toBe(expected);
							expect(execute(next)).toBe(expected);
							expect(minify(first, { ...options, compress: false })).toBe(
								first
							);
							if (sourceType === "module" && name === "index.js") {
								expect(first).toBe(
									'console.log(2,"pq",!0,null,1/0,-0),console.log("after");'
								);
								expect(next).toBe(first);
							}
							if (name === "comments.js")
								for (const comment of [
									"function",
									"return",
									"argument",
									"call"
								])
									expect(first).toContain(`/*! ${comment} */`);
						}
					}
				} finally {
					for (const file of fs.readdirSync(temporary))
						fs.unlinkSync(path.join(temporary, file));
					fs.rmdirSync(temporary);
				}
			}
		);
	}
	it("maps the retained statement after primitive results", () => {
		const source = input("index.js");
		const processor = new SourceProcessor()
			.use(compressionPlugin)
			.use(manglePlugin);
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};
		const mapped = processor.process(source, {
			...options,
			source: "input.js",
			content: source
		});
		expect(mapped.code).toBe(processor.process(source, options).code);
		if (!mapped.map) throw new Error("Missing source map");
		const generated = mapped.code
			.slice(0, mapped.code.indexOf('"after"'))
			.split("\n");
		const original = source.slice(0, source.indexOf('"after"')).split("\n");
		expect(
			originalPositionFor(new TraceMap(mapped.map), {
				line: generated.length,
				column: generated[generated.length - 1].length
			})
		).toMatchObject({
			line: original.length,
			column: original[original.length - 1].length
		});
	});
});

describe("Program-owned terminal literal reads", () => {
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`should select only a Program argument in ${sourceType}`, () => {
			const source = js("one-pass-literal-reads-as-nodes");
			const temporary = fs.mkdtempSync(
				path.join(require("os").tmpdir(), "webpack-terminal-literal-")
			);
			/** @type {Map<string, string>} */
			const executions = new Map();
			/** @param {string} text a fixture's source or output @returns {string} its native execution */
			const execute = (text) => {
				const found = executions.get(text);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
				);
				fs.writeFileSync(file, text);
				const result = execFileSync(
					process.execPath,
					[
						path.join(
							__dirname,
							"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
						),
						file,
						sourceType
					],
					{ encoding: "utf8", timeout: 5000 }
				).trim();
				executions.set(text, result);
				return result;
			};
			try {
				const expected = [
					"1",
					"undefined undefined",
					'boolean {"spacing":{"type":"boolean","value":true}}',
					"6",
					"8",
					"function 2 3",
					"function true -9007199254740991",
					"ReferenceError",
					"1,2,3,5,7"
				].join("\n");
				expect(execute(source)).toBe(expected);
				for (const module of [undefined, false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const first = minify(source, options);
						if (sourceType === "module") {
							expect(first).toContain("console.log(6)");
							expect(minify(first, { ...options, mangle: false })).toBe(first);
						} else {
							expect(first).toContain(".quote.value");
						}
						expect(
							minify(first, { ...options, compress: false, mangle: false })
						).toBe(first);
						expect(execute(first)).toBe(expected);
						expect(execute(minify(first, { ...options, mangle: false }))).toBe(
							expected
						);
					}
				}
				const guarded = js("minify-returned-object-call-reads-exposed");
				const guardedExpected = execute(guarded);
				expect(guardedExpected).toBe(
					[
						"external-change",
						"external-replacement",
						"external-callee-get",
						"external-call",
						"external-value-get",
						"219"
					].join("\n")
				);
				const first = minify(guarded, {
					sourceType,
					compress: {},
					mangle: true
				});
				expect(execute(first)).toBe(guardedExpected);
			} finally {
				for (const file of fs.readdirSync(temporary)) {
					fs.unlinkSync(path.join(temporary, file));
				}
				fs.rmdirSync(temporary);
			}
		});
	}

	it("should map the selected scalar to its owned literal", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js("one-pass-literal-reads-as-nodes");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};
		const first = minify(source, options);
		const at = first.indexOf("console.log(6)") + "console.log(".length;
		expect(first).toContain("console.log(6)");
		const mapped = new JavascriptMinifier().process(source, {
			...options,
			mode: "minify",
			source: "nested-literal.js",
			content: source
		});
		expect(mapped.code).toBe(first);
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		const original = source.indexOf("value: 6") + "value: ".length;
		const before = source.slice(0, original);
		expect(originalPositionFor(map, { line: 1, column: at })).toEqual({
			source: "nested-literal.js",
			line: before.split("\n").length,
			column: original - before.lastIndexOf("\n") - 1,
			name: null
		});
	});
});

describe("class motion with literal string keys", () => {
	const name =
		"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-14";
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(
			`keeps its initializer and caught-error boundaries in ${sourceType}`,
			() => {
				const temporary = fs.mkdtempSync(
					path.join(require("os").tmpdir(), "webpack-class-key-")
				);
				/** @type {Map<string, string>} */
				const executions = new Map();
				/** @param {string} source an owned fixture or print @returns {string} its native console output */
				const execute = (source) => {
					const known = executions.get(source);
					if (known !== undefined) return known;
					const input = path.join(temporary, `${executions.size}.mjs`);
					fs.writeFileSync(input, source);
					const output = execFileSync(
						process.execPath,
						[
							path.join(
								__dirname,
								"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
							),
							input,
							sourceType
						],
						{ encoding: "utf8", timeout: 5000 }
					);
					executions.set(source, output);
					return output;
				};
				try {
					const source = js(name);
					expect(execute(source)).toBe("1 2\n");
					for (const module of [undefined, false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							if (sourceType === "module") {
								expect(minify(first, { ...options, mangle: false })).toBe(
									first
								);
							}
							expect(execute(first)).toBe("1 2\n");
						}
					}
					for (const file of ["caught.js", "computed-effects.js"]) {
						const source = fs.readFileSync(
							path.join(__dirname, "../fixtures/javascript", name, file),
							"utf8"
						);
						const expected = execute(source);
						expect(expected.length).toBeGreaterThan(0);
						const first = minify(source, {
							sourceType,
							compress: {},
							mangle: false
						});
						// Nothing runs between that module's class and its one read.
						expect(first).toContain(
							sourceType === "module" && file === "computed-effects.js"
								? "new class{[key]"
								: "class Thing"
						);
						expect(execute(first)).toBe(expected);
					}
					for (const compress of [
						{ unused: false },
						{ keepClassnames: true }
					]) {
						const first = minify(source, {
							sourceType,
							compress,
							mangle: false
						});
						expect(first).toContain("class A");
						expect(execute(first)).toBe("1 2\n");
					}
				} finally {
					for (const file of fs.readdirSync(temporary))
						fs.unlinkSync(path.join(temporary, file));
					fs.rmdirSync(temporary);
				}
			}
		);
	}
	it("maps the moved method literal to its original class", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const result = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			compress: {},
			mangle: false,
			source: "class-key.js",
			content: source
		});
		expect(result.code).toContain("new class");
		const position = result.code.indexOf("return 1") + "return ".length;
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				result.map
			)
		);
		expect(originalPositionFor(map, { line: 1, column: position })).toEqual({
			source: "class-key.js",
			line: 1,
			column: source.indexOf("return 1") + "return ".length,
			name: null
		});
	});
});

describe("late fresh literal stores", () => {
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`should keep only the fresh store's effects in ${sourceType}`, () => {
			const source = js("minify-late-fresh-store-guards");
			const temporary = fs.mkdtempSync(
				path.join(require("os").tmpdir(), "webpack-fresh-store-")
			);
			/** @type {Map<string, string>} */
			const executions = new Map();
			/** @param {string} text a fixture's source or output @returns {string} its native execution */
			const execute = (text) => {
				const found = executions.get(text);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
				);
				fs.writeFileSync(file, text);
				const result = execFileSync(
					process.execPath,
					[
						path.join(
							__dirname,
							"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
						),
						file,
						sourceType
					],
					{ encoding: "utf8", timeout: 5000 }
				).trim();
				executions.set(text, result);
				return result;
			};
			try {
				const expected = [
					"object",
					"array",
					"function",
					"regexp",
					"moved",
					"read 7",
					"sequence 9",
					"getter-rhs",
					"done"
				].join("\n");
				expect(execute(source)).toBe(expected);
				for (const module of [undefined, false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const first = minify(source, options);
						for (const label of ["object", "array", "function", "regexp"]) {
							expect(first).not.toContain(`discard=console.log("${label}")`);
						}
						expect(first).toContain(".keep=7");
						expect(first).toContain(".discard=5");
						expect(execute(first)).toBe(expected);
						expect(minify(first, { ...options, mangle: false })).toBe(first);
						expect(
							minify(first, { ...options, compress: false, mangle: false })
						).toBe(first);
					}
				}
				const directory = path.join(
					__dirname,
					"../fixtures/javascript/minify-late-fresh-store-guards"
				);
				const guards = fs.readFileSync(
					path.join(directory, "guards.js"),
					"utf8"
				);
				const guarded = execute(guards);
				expect(guarded).toContain("setter-rhs\nsetter undefined");
				expect(guarded).toContain("proxy discard undefined");
				expect(guarded).toContain("product error true TypeError");
				expect(guarded).toContain("call error true TypeError");
				expect(guarded).toContain("length error true RangeError");
				expect(guarded).toContain("authored true TypeError authored message");
				const first = minify(guards, {
					sourceType,
					compress: {},
					mangle: true
				});
				expect(first).toContain(".length=-1");
				expect(first).toContain(".name=");
				expect(execute(first)).toBe(guarded);
				expect(
					execute(minify(first, { sourceType, compress: {}, mangle: false }))
				).toBe(guarded);
				const comments = fs.readFileSync(
					path.join(directory, "comments.js"),
					"utf8"
				);
				const kept = minify(comments, {
					sourceType,
					compress: {},
					mangle: true,
					format: { comments: "all" }
				});
				for (const notice of ["moved function", "value", "body"]) {
					expect(kept).toContain(`/*! ${notice} */`);
				}
				expect(execute(kept)).toBe(execute(comments));
				const disabled = minify(source, {
					sourceType,
					compress: { sideEffects: false },
					mangle: true
				});
				for (const label of ["object", "array", "function", "regexp"]) {
					expect(disabled).toContain(`discard=console.log("${label}")`);
				}
				expect(execute(disabled)).toBe(expected);
			} finally {
				for (const file of fs.readdirSync(temporary)) {
					fs.unlinkSync(path.join(temporary, file));
				}
				fs.rmdirSync(temporary);
			}
		});
	}

	it("should map the retained right-hand value to its source", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js("minify-late-fresh-store-guards");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};
		const first = minify(source, options);
		const mapped = new JavascriptMinifier().process(source, {
			...options,
			mode: "minify",
			source: "fresh-store.js",
			content: source
		});
		expect(mapped.code).toBe(first);
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		const original = source.indexOf('"object"');
		const before = source.slice(0, original);
		expect(
			originalPositionFor(map, { line: 1, column: first.indexOf('"object"') })
		).toEqual({
			source: "fresh-store.js",
			line: before.split("\n").length,
			column: original - before.lastIndexOf("\n") - 1,
			name: null
		});
	});
});
describe("quoted callback ownership", () => {
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const check =
		process.versions.bun !== undefined || runsModules() ? it : it.skip;
	check("should preserve the existing callback quotation", () => {
		const directory = path.join(
			__dirname,
			"../fixtures/javascript/minify-late-fresh-store-guards"
		);
		const source = fs.readFileSync(path.join(directory, "quoted.mjs"), "utf8");
		const control = fs.readFileSync(
			path.join(directory, "quoted-control.mjs"),
			"utf8"
		);
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-quoted-callback-")
		);
		/** @type {Map<string, string>} */
		const executions = new Map();
		/** @param {string} text a fixture's source or output @returns {string} its exercised native execution */
		const execute = (text) => {
			const found = executions.get(text);
			if (found !== undefined) return found;
			const file = path.join(temporary, `${executions.size}.mjs`);
			fs.writeFileSync(file, text);
			const result = execFileSync(
				process.execPath,
				[
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					"module",
					"probe"
				],
				{ encoding: "utf8", timeout: 5000 }
			);
			executions.set(text, result);
			return result;
		};
		try {
			const expected = execute(control);
			expect(expected).toContain('namespace ["probe"] function');
			expect(expected).toContain("is not a function");
			expect(expected).toContain("positive undefined");
			const original = execute(source);
			expect(original).toContain('namespace ["probe"] function');
			expect(original).toContain("positive undefined");
			expect(original).toBe(expected);
			const options = {
				sourceType: /** @type {const} */ ("module"),
				compress: {},
				mangle: false
			};
			const first = minify(source, options);
			expect(execute(first)).toBe(expected);
			expect(first).toBe(minify(control, { ...options, compress: false }));
			expect(execute(minify(first, { ...options, compress: false }))).toBe(
				expected
			);
		} finally {
			for (const file of fs.readdirSync(temporary))
				fs.unlinkSync(path.join(temporary, file));
			fs.rmdirSync(temporary);
		}
	});
});

describe("final literal-callee signatures", () => {
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`should retain the ordinary arguments frame in ${sourceType}`, () => {
			const source = js("minify-identity-returned-function-own-arguments");
			const temporary = fs.mkdtempSync(
				path.join(require("os").tmpdir(), "webpack-final-signature-")
			);
			/** @type {Map<string, string>} */
			const executions = new Map();
			/** @param {string} text a fixture's source or output @returns {string} its native execution */
			const execute = (text) => {
				const found = executions.get(text);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
				);
				fs.writeFileSync(file, text);
				const result = execFileSync(
					process.execPath,
					[
						path.join(
							__dirname,
							"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
						),
						file,
						sourceType
					],
					{ encoding: "utf8", timeout: 5000 }
				).trim();
				executions.set(text, result);
				return result;
			};
			try {
				expect(execute(source)).toBe("3");
				for (const module of [undefined, false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const first = minify(source, options);
						if (sourceType === "module") {
							expect(first).toBe(
								"console.log(function(){return arguments[0]}(3));"
							);
						} else {
							expect(first).toMatch(/function\([^)]/);
						}
						expect(execute(first)).toBe("3");
						expect(minify(first, { ...options, mangle: false })).toBe(first);
						expect(
							minify(first, { ...options, compress: false, mangle: false })
						).toBe(first);
					}
				}
				const guarded = fs.readFileSync(
					path.join(
						__dirname,
						"../fixtures/javascript/minify-identity-returned-function-own-arguments/guards.js"
					),
					"utf8"
				);
				const expected = "generator 4\nnotice 5\nparameter 6\nasync 3";
				expect(execute(guarded)).toBe(expected);
				const first = minify(guarded, {
					sourceType,
					compress: {},
					mangle: true
				});
				expect(first).toContain("async function");
				expect(first).toContain("function*");
				expect(first).toContain("/*! retained body */");
				expect(first).toContain("/*! retained parameter */");
				expect(execute(first)).toBe(expected);
				expect(
					execute(minify(first, { sourceType, compress: {}, mangle: false }))
				).toBe(expected);
				expect(
					minify(first, { sourceType, compress: false, mangle: false })
				).toBe(first);
				const disabled = minify(source, {
					sourceType,
					compress: { unused: false },
					mangle: true
				});
				expect(disabled).toMatch(/function\([^)]/);
				expect(execute(disabled)).toBe("3");
			} finally {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		});
	}

	it("should preserve the actual argument's source map", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js("minify-identity-returned-function-own-arguments");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};
		const first = minify(source, options);
		const mapped = new JavascriptMinifier().process(source, {
			...options,
			mode: "minify",
			source: "arguments-frame.js",
			content: source
		});
		expect(mapped.code).toBe(first);
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		const original = source.lastIndexOf("(3)") + 1;
		const before = source.slice(0, original);
		expect(
			originalPositionFor(map, {
				line: 1,
				column: first.lastIndexOf("(3)") + 1
			})
		).toEqual({
			source: "arguments-frame.js",
			line: before.split("\n").length,
			column: original - before.lastIndexOf("\n") - 1,
			name: null
		});
	});
});
describe("quoted callback ownership", () => {
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const check =
		process.versions.bun !== undefined || runsModules() ? it : it.skip;
	check("should preserve the existing callback quotation", () => {
		const directory = path.join(
			__dirname,
			"../fixtures/javascript/minify-identity-returned-function-own-arguments"
		);
		const source = fs.readFileSync(path.join(directory, "quoted.mjs"), "utf8");
		const control = fs.readFileSync(
			path.join(directory, "quoted-control.mjs"),
			"utf8"
		);
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-quoted-callback-")
		);
		/** @type {Map<string, string>} */
		const executions = new Map();
		/** @param {string} text a fixture's source or output @returns {string} its exercised native execution */
		const execute = (text) => {
			const found = executions.get(text);
			if (found !== undefined) return found;
			const file = path.join(temporary, `${executions.size}.mjs`);
			fs.writeFileSync(file, text);
			const result = execFileSync(
				process.execPath,
				[
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					"module",
					"probe"
				],
				{ encoding: "utf8", timeout: 5000 }
			);
			executions.set(text, result);
			return result;
		};
		try {
			const expected = execute(control);
			expect(expected).toContain('namespace ["probe"] function');
			expect(expected).toContain("is not a function");
			expect(expected).toContain("positive 7");
			const original = execute(source);
			expect(original).toContain('namespace ["probe"] function');
			expect(original).toContain("positive 7");
			// Identity collapse already changes the source quotation in the control.
			const options = {
				sourceType: /** @type {const} */ ("module"),
				compress: {},
				mangle: false
			};
			const first = minify(source, options);
			expect(execute(first)).toBe(expected);
			expect(first).toBe(minify(control, { ...options, compress: false }));
			expect(execute(minify(first, { ...options, compress: false }))).toBe(
				expected
			);
		} finally {
			for (const file of fs.readdirSync(temporary))
				fs.unlinkSync(path.join(temporary, file));
			fs.rmdirSync(temporary);
		}
	});
});

describe("late primitive array factories", () => {
	const name = "one-pass-undefined-names-keys";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual native goal
	 * @returns {{ run: (text: string, report?: "probe", prefix?: string) => string, close: () => void }} isolated native execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-array-factory-")
		);
		/** @type {Map<string, string>} */
		const outputs = new Map();
		return {
			run(text, report, prefix = "") {
				const key = `${report || ""}\0${prefix}\0${text}`;
				const found = outputs.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					outputs.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(file, prefix + "\n" + text);
				const arguments_ = [
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					goal
				];
				if (report !== undefined) arguments_.push(report);
				const output = execFileSync(process.execPath, arguments_, {
					encoding: "utf8",
					timeout: 5000
				});
				outputs.set(key, output);
				return output;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(
			`keeps fresh allocations and retained frames in ${sourceType}`,
			() => {
				const runner = native(sourceType);
				try {
					for (const source of [js(name), read("arrays.js")]) {
						const expected = runner.run(source);
						expect(expected).toContain("undefined");
						for (const module of [false, true]) {
							for (const mangle of [false, true]) {
								const options = { sourceType, module, compress: {}, mangle };
								const first = minify(source, options);
								expect(runner.run(first)).toBe(expected);
								expect(
									runner.run(minify(first, { ...options, mangle: false }))
								).toBe(expected);
								if (sourceType === "module") {
									expect(first).not.toContain("function");
									expect(minify(first, { ...options, mangle: false })).toBe(
										first
									);
								}
								expect(
									minify(first, { ...options, compress: false, mangle: false })
								).toBe(first);
							}
						}
					}
					const setup = read("identity-setup.js");
					const identity = read("identity.js");
					const expected =
						"first undefined true\nsecond undefined true\nidentities 2 true\n";
					expect(runner.run(identity, undefined, setup)).toBe(expected);
					const options = { sourceType, compress: {}, mangle: false };
					const first = minify(identity, options);
					expect(runner.run(first, undefined, setup)).toBe(expected);
					expect(runner.run(minify(first, options), undefined, setup)).toBe(
						expected
					);
					const guards = minify(read("guards.mjs"), options);
					const reference = read(`guards-control-${sourceType}.mjs`).trim();
					// Existing native diagnostic changes stay pinned to their old first.
					expect(guards).toBe(reference);
					expect(runner.run(guards)).toBe(runner.run(reference));
					const asynchronous = read("async.js");
					expect(runner.run(minify(asynchronous, options))).toBe(
						runner.run(asynchronous)
					);
					const comments = minify(read("comments.js"), {
						...options,
						format: { comments: "all" }
					});
					for (const annotation of [
						"call header",
						"body",
						"element",
						"ordinary arrow"
					])
						expect(comments).toContain(annotation);
					for (const compress of [{ inline: false }, { sideEffects: false }]) {
						const disabled = minify(js(name), { ...options, compress });
						expect(disabled).toContain("function");
					}
				} finally {
					runner.close();
				}
			}
		);
	}
	it("maps the new array element to the original enumeration", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = read("arrays.js");
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};
		const mapped = new JavascriptMinifier().process(source, {
			...options,
			source: "array-factory.js",
			content: source
		});
		expect(mapped.code).toBe(minify(source, options));
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(
			originalPositionFor(map, {
				line: 1,
				column: mapped.code.indexOf('["undefined"]') + 1
			})
		).toEqual({
			source: "array-factory.js",
			line: 1,
			column: source.indexOf("Object.keys"),
			name: null
		});
	});
	(nativeModule ? it : it.skip)(
		"keeps the callback quotation in its old phase",
		() => {
			const runner = native("module");
			try {
				const source = read("quoted.mjs");
				const reference = read("quoted-control.mjs").trim();
				const referenceNext = read("quoted-next-control.mjs").trim();
				const expected = runner.run(reference, "probe");
				expect(expected).toContain('namespace ["probe"] function');
				expect(expected).toContain("positive undefined");
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: {},
					mangle: false
				};
				const first = minify(source, options);
				// The authored catch compares exact stdout, including Bun's quotation.
				expect(runner.run(first, "probe")).toBe(expected);
				expect(first).toBe(reference);
				const next = minify(first, options);
				expect(runner.run(next, "probe")).toBe(
					runner.run(referenceNext, "probe")
				);
				expect(next).toBe(referenceNext);
			} finally {
				runner.close();
			}
		}
	);
});

describe("completed sole-break loops", () => {
	const name =
		"one-pass-minify-of-statement-sequences-should-drop-an-if-branch-that-is-a";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual native goal
	 * @returns {{ run: (text: string, report?: "probe") => string, close: () => void }} isolated native execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-array-factory-")
		);
		/** @type {Map<string, string>} */
		const outputs = new Map();
		return {
			run(text, report) {
				const key = `${report || ""}\0${text}`;
				const found = outputs.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					outputs.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(file, text);
				const arguments_ = [
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					goal
				];
				if (report !== undefined) arguments_.push(report);
				const output = execFileSync(process.execPath, arguments_, {
					encoding: "utf8",
					timeout: 5000
				});
				outputs.set(key, output);
				return output;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`keeps loop work and scope in ${sourceType}`, () => {
			const runner = native(sourceType);
			try {
				for (const [source, expected] of [
					[js(name), "b\nc\n"],
					[read("bare.js"), "before\nafter\nend\n"],
					[read("prefix.js"), "b\nc\ndone\n"]
				]) {
					expect(runner.run(source)).toBe(expected);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							expect(runner.run(first)).toBe(expected);
							expect(
								runner.run(minify(first, { ...options, mangle: false }))
							).toBe(expected);
							if (sourceType === "module") {
								expect(first).not.toContain("for(");
								expect(minify(first, { ...options, mangle: false })).toBe(
									first
								);
							}
							expect(
								minify(first, { ...options, compress: false, mangle: false })
							).toBe(first);
						}
					}
				}
				const options = { sourceType, compress: {}, mangle: false };
				for (const file of ["heads.js", "contexts.js"]) {
					const source = read(file);
					const expected = runner.run(source);
					expect(expected.length).toBeGreaterThan(0);
					if (file === "heads.js") expect(expected).toContain("head init,test");
					else {
						expect(expected).toContain(
							`frame ${sourceType === "module" ? 1 : 2}`
						);
						expect(expected).toContain("tdz true ReferenceError");
						expect(expected).toContain("message getter\nauthored loop message");
					}
					const first = minify(source, options);
					expect(runner.run(first)).toBe(expected);
					expect(runner.run(minify(first, options))).toBe(expected);
				}
				const comments = minify(read("comments.js"), {
					...options,
					format: { comments: "all" }
				});
				for (const annotation of ["retained loop", "ordinary loop"])
					expect(comments).toContain(annotation);
				expect(comments).toContain("for(");
				expect(runner.run(comments)).toBe("comments done\n");
				const directives = read("directives.js");
				const expected = runner.run(directives);
				for (const sequences of [false, true]) {
					const first = minify(directives, {
						...options,
						compress: { sequences },
						format: { comments: "all" }
					});
					expect(runner.run(first)).toBe(expected);
				}
				for (const compress of [
					{ deadCode: false },
					{ sideEffects: false },
					{ expression: true }
				]) {
					const first = minify(read("bare.js"), { ...options, compress });
					expect(first).toContain("for(");
					expect(runner.run(first)).toBe("before\nafter\nend\n");
				}
				const asm = minify(read("asm.js"), options);
				expect(asm).toContain("for(");
				expect(runner.run(asm)).toBe("asm done\n");
			} finally {
				runner.close();
			}
		});
	}
	it("maps a statement after the dropped loop to its source", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = read("bare.js");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: false
		};
		const mapped = new JavascriptMinifier().process(source, {
			...options,
			mode: "minify",
			source: "sole-break.js",
			content: source
		});
		expect(mapped.code).toBe(minify(source, options));
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(
			originalPositionFor(map, {
				line: 1,
				column: mapped.code.indexOf('"after"')
			})
		).toEqual({ source: "sole-break.js", line: 3, column: 12, name: null });
	});
	(nativeModule ? it : it.skip)(
		"keeps a callback's loop in its old phase",
		() => {
			const runner = native("module");
			try {
				const source = read("quoted.mjs");
				const reference = read("quoted-control.mjs").trim();
				const referenceNext = read("quoted-next-control.mjs").trim();
				const expected = runner.run(reference, "probe");
				expect(expected).toContain('namespace ["probe"] function');
				expect(expected).toContain("positive undefined");
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: {},
					mangle: false
				};
				const first = minify(source, options);
				// Bun's authored catch quotes the callback body exactly.
				expect(runner.run(first, "probe")).toBe(expected);
				expect(first).toBe(reference);
				const next = minify(first, options);
				expect(runner.run(next, "probe")).toBe(
					runner.run(referenceNext, "probe")
				);
				expect(next).toBe(referenceNext);
			} finally {
				runner.close();
			}
		}
	);
});

describe("bare global declaration prefixes", () => {
	const name = "minify-shared-bare-var-prefix";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	/** @param {string} source a script phase @returns {string} its global binding observations */
	const observe = (source) => {
		/** @type {string[]} */
		const lines = [];
		new vm.Script(`${source}\n${read("observe.js")}`).runInNewContext({
			console: {
				/** @param {(string | boolean)[]} values the observations @returns {void} */
				log(...values) {
					lines.push(values.join(" "));
				}
			}
		});
		return lines.join("\n");
	};
	it("keeps retained global spellings at both declaration joins", () => {
		for (const source of [js(name), read("plain.js")]) {
			const expected = observe(source);
			const lines = expected.split("\n");
			expect(lines.slice(0, 3).join("\n")).toBe(
				"undefined undefined undefined\ntrue true false\ntrue true false"
			);
			expect(lines[3].split(",").sort()).toEqual(["foo", "foobar"]);
			for (const module of [false, true]) {
				for (const mangle of [false, true]) {
					const options = {
						sourceType: /** @type {const} */ ("script"),
						module,
						compress: {},
						mangle
					};
					const first = minify(source, options);
					expect(first).toBe("var foo;var foobar;");
					expect(minify(first, { ...options, mangle: false })).toBe(first);
					expect(
						minify(first, { ...options, compress: false, mangle: false })
					).toBe(first);
					expect(observe(first)).toBe(expected);
				}
			}
		}
	});
	it("leaves comment and global-renaming decisions with their owners", () => {
		const source = read("plain.js");
		/** @type {[JavascriptProcessOptions, string][]} */
		const controls = [
			[{ compress: { joinVars: false }, mangle: false }, "var foo;var foobar;"],
			[{ compress: { defaults: false }, mangle: false }, "var foo;var foobar;"],
			[
				{ compress: { topRetain: ["foo", "foobar"] }, mangle: false },
				"var foo;var foobar;"
			],
			[{ compress: { toplevel: true }, mangle: false }, ""],
			[{ compress: { unused: false }, mangle: { toplevel: true } }, "var o,a;"],
			[
				{ compress: { unused: false }, mangle: { module: true } },
				"var foo;var foobar;"
			],
			[{ format: { beautify: true }, mangle: false }, "var foo,foobar;"]
		];
		for (const [control, expected] of controls) {
			const options = {
				sourceType: /** @type {const} */ ("script"),
				...control
			};
			const first = minify(source, options);
			expect(first).toBe(expected);
			expect(minify(first, { ...options, mangle: false })).toBe(first);
		}
		for (const format of /** @type {const} */ ([
			{ comments: "all" },
			{ comments: () => true }
		])) {
			for (const file of ["ordinary.js", "license.js"]) {
				const first = minify(read(file), {
					sourceType: "script",
					compress: {},
					mangle: false,
					format
				});
				expect(first).toContain(
					file === "ordinary.js" ? "// ordinary" : "/*! kept"
				);
				expect(observe(first)).toBe(observe(read(file)));
			}
		}
	});
	it("maps both retained declarations to the original names", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const mapped = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "script",
			compress: {},
			mangle: false,
			source: "bare-prefix.js",
			content: source
		});
		expect(mapped.code).toBe("var foo;var foobar;");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		for (const [
			column,
			line,
			originalColumn,
			name
		] of /** @type {[number, number, number, string][]} */ ([
			[4, 1, 4, "foo"],
			[12, 3, 12, "foobar"]
		])) {
			expect(originalPositionFor(map, { line: 1, column })).toEqual({
				source: "bare-prefix.js",
				line,
				column: originalColumn,
				name
			});
		}
	});
});

describe("completed leading loop breaks", () => {
	const name =
		"one-pass-minify-of-statement-sequences-should-drop-a-label-nothing-names-and-one-5";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual execution goal
	 * @returns {{ run: (source: string, report?: "probe") => import("child_process").SpawnSyncReturns<string>, close: () => void }} isolated execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-leading-loop-break-")
		);
		/** @type {Map<string, import("child_process").SpawnSyncReturns<string>>} */
		const results = new Map();
		return {
			run(source, report) {
				const key = `${report || ""}\0${source}`;
				const found = results.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					results.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(file, source);
				const arguments_ = [
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					goal
				];
				if (report !== undefined) arguments_.push(report);
				const result = require("child_process").spawnSync(
					process.execPath,
					arguments_,
					{ encoding: "utf8", timeout: 5000 }
				);
				results.set(key, result);
				return result;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`keeps test order and iteration cells in ${sourceType}`, () => {
			const runner = native(sourceType);
			try {
				for (const [source, expected] of [
					[js(name), "0\n"],
					[read("lexical.js"), "0,1\n"],
					[read("guard-closure.js"), "body 0\nbody 1\n0,1,2\n"],
					[read("getter.js"), "get,body0,get,body1,get,body2\n"],
					[read("order.js"), "init,test0,guard0,body0,update0,test1,guard1\n"]
				]) {
					expect(runner.run(source).status).toBe(0);
					expect(runner.run(source).stdout).toBe(expected);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							for (const code of [first, next]) {
								expect(runner.run(code).status).toBe(0);
								expect(runner.run(code).stdout).toBe(expected);
							}
							expect(
								minify(first, { ...options, compress: false, mangle: false })
							).toBe(first);
							if (sourceType === "module") expect(next).toBe(first);
						}
					}
				}
				const options = { sourceType, compress: {}, mangle: false };
				const authored = read("authored.js");
				const expectedError = runner.run(authored);
				expect(expectedError.status).toBe(0);
				expect(expectedError.stdout).toContain("ReferenceError");
				const caught = minify(authored, options);
				expect(caught).toContain("break");
				expect(runner.run(caught).stdout).toBe(expectedError.stdout);
				const tdz = read("body-tdz.js");
				for (const code of [tdz, minify(tdz, options)]) {
					const result = runner.run(code);
					expect(result.status).toBe(1);
					expect(result.stderr).toContain("ReferenceError");
				}
				if (sourceType === "module") {
					expect(minify(js(name), options)).toBe(
						"for(var i=0;i<3&&i!==1;i++)console.log(i);"
					);
				}
			} finally {
				runner.close();
			}
		});
	}
	it("keeps disabled loops and retained comments with their owners", () => {
		for (const compress of [
			{ loops: false },
			{ deadCode: false },
			{ defaults: false }
		]) {
			expect(
				minify(js(name), { sourceType: "module", compress, mangle: false })
			).toContain("break");
		}
		for (const file of ["comments.js", "kept.js"]) {
			const first = minify(read(file), {
				sourceType: "module",
				compress: {},
				mangle: false,
				format: { comments: "all" }
			});
			expect(first).toContain("break");
			expect(first).toContain(
				file === "comments.js" ? "/* ordinary" : "/*! kept"
			);
		}
	});
	it("maps the moved guard read to its original discriminant", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const mapped = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			compress: {},
			mangle: false,
			source: "leading-break.js",
			content: source
		});
		expect(mapped.code).toBe("for(var i=0;i<3&&i!==1;i++)console.log(i);");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(
			originalPositionFor(map, {
				line: 1,
				column: mapped.code.indexOf("i!==1")
			})
		).toEqual({
			source: "leading-break.js",
			line: 1,
			column: source.indexOf("switch(i)") + "switch(".length,
			name: "i"
		});
	});
	(nativeModule ? it : it.skip)(
		"keeps a quoted callback in its old phases",
		() => {
			const runner = native("module");
			try {
				const source = read("quoted.mjs");
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: {},
					mangle: false
				};
				const control = minify(read("quoted-control.mjs"), {
					...options,
					compress: false
				});
				const controlNext = minify(read("quoted-next-control.mjs"), {
					...options,
					compress: false
				});
				const first = minify(source, options);
				expect(first).toBe(control);
				const next = minify(first, options);
				expect(next).toBe(controlNext);
				for (const [code, reference] of [
					[first, control],
					[next, controlNext]
				]) {
					const expected = runner.run(reference, "probe");
					expect(expected.status).toBe(0);
					expect(expected.stdout).toContain('namespace ["probe"] function');
					expect(expected.stdout).toContain("TypeError");
					expect(expected.stdout).toContain("positive undefined");
					expect(runner.run(code, "probe").stdout).toBe(expected.stdout);
				}
			} finally {
				runner.close();
			}
		}
	);
});

describe("merged conditional sequence tests", () => {
	const name =
		"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-584";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual execution goal
	 * @returns {{ run: (source: string, report?: "probe") => import("child_process").SpawnSyncReturns<string>, close: () => void }} isolated execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-conditional-sequence-")
		);
		/** @type {Map<string, import("child_process").SpawnSyncReturns<string>>} */
		const results = new Map();
		return {
			run(source, report) {
				const key = `${report || ""}\0${source}`;
				const found = results.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					results.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(file, `${read("setup.js")}\n${source}`);
				const arguments_ = [
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					goal
				];
				if (report !== undefined) arguments_.push(report);
				const result = require("child_process").spawnSync(
					process.execPath,
					arguments_,
					{ encoding: "utf8", timeout: 5000 }
				);
				results.set(key, result);
				return result;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`keeps operands and assignment receivers in ${sourceType}`, () => {
			const runner = native(sourceType);
			try {
				for (const [source, expected] of [
					[
						js(name),
						"global a\nglobal b\nglobal c\nglobal d\nglobal e\nset-x 11\n"
					],
					[
						read("or.js"),
						"step a true\nstep b true\nstep e true\nset-lhs 11 true\n"
					],
					[
						read("computed.js"),
						"target true\nstep key true\nstep a true\nstep b true\nstep c true\nstep d true\nstep e true\nkey-string\nset-lhs 11 true\n"
					],
					[
						read("compound.js"),
						"target true\nstep key true\nkey-string\nget-lhs true\nstep a true\nstep b true\nstep c true\nstep d true\nstep e true\n" +
							(process.versions.bun === undefined ? "key-string\n" : "") +
							"set-lhs 16 true\n"
					],
					[
						read("functions.js"),
						"step a true\nstep b true\nstep c true\nstep d true\nset-lhs function true\nfunction  11\n"
					],
					[
						read("authored.js"),
						"step a true\nstep b true\ncaught Error authored b\n"
					]
				]) {
					expect(runner.run(source).status).toBe(0);
					expect(runner.run(source).stdout).toBe(expected);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							for (const code of [first, next]) {
								expect(runner.run(code).status).toBe(0);
								expect(runner.run(code).stdout).toBe(expected);
							}
							expect(
								minify(first, { ...options, compress: false, mangle: false })
							).toBe(first);
							// The excluded try body retains its preexisting second-pass difference.
							if (sourceType === "module" && source !== read("authored.js"))
								expect(next).toBe(first);
						}
					}
				}
				if (sourceType === "module") {
					expect(
						minify(js(name), { sourceType, compress: {}, mangle: false })
					).toBe("x=(a,b&&(c,d))?e:f;");
				}
			} finally {
				runner.close();
			}
		});
	}
	it("keeps disabled normalization and retained comments with their owners", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			mangle: false
		};
		for (const compress of [{ sequences: false }, { sideEffects: false }]) {
			expect(minify(read("computed.js"), { ...options, compress })).toContain(
				"))&&("
			);
		}
		for (const file of ["comments.js", "kept.js"]) {
			const first = minify(read(file), {
				...options,
				compress: {},
				format: { comments: "all" }
			});
			expect(first).toContain(
				file === "comments.js" ? "/* ordinary" : "/*! kept"
			);
			expect(
				minify(first, {
					...options,
					compress: false,
					format: { comments: "all" }
				})
			).toBe(first);
		}
	});
	it("maps the moved left sequence operand to the original read", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const mapped = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			compress: {},
			mangle: false,
			source: "conditional-sequence.js",
			content: source
		});
		expect(mapped.code).toBe("x=(a,b&&(c,d))?e:f;");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(
			originalPositionFor(map, { line: 1, column: mapped.code.indexOf("b&&") })
		).toEqual({
			source: "conditional-sequence.js",
			line: 1,
			column: source.lastIndexOf("(a,b)") + 3,
			name: "b"
		});
	});
	(nativeModule ? it : it.skip)(
		"keeps a quoted callback in its old phases",
		() => {
			const runner = native("module");
			try {
				const source = read("quoted.mjs");
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: {},
					mangle: false
				};
				const control = minify(read("quoted-control.mjs"), {
					...options,
					compress: false
				});
				const controlNext = minify(read("quoted-next-control.mjs"), {
					...options,
					compress: false
				});
				const first = minify(source, options);
				expect(first).toBe(control);
				const next = minify(first, options);
				expect(next).toBe(controlNext);
				for (const [code, reference] of [
					[first, control],
					[next, controlNext]
				]) {
					const expected = runner.run(reference, "probe");
					expect(expected.status).toBe(0);
					expect(expected.stdout).toContain('namespace ["probe"] function');
					expect(expected.stdout).toContain("TypeError");
					expect(expected.stdout).toContain("positive undefined");
					expect(runner.run(code, "probe").stdout).toBe(expected.stdout);
				}
			} finally {
				runner.close();
			}
		}
	);
});

describe("released unread relations", () => {
	const name = "babel-parser-flow-regression-issue-264-js-e18eefb3cc";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual execution goal
	 * @returns {{ run: (source: string, report?: "probe", extra?: string) => import("child_process").SpawnSyncReturns<string>, close: () => void }} isolated execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-unread-relation-")
		);
		/** @type {Map<string, import("child_process").SpawnSyncReturns<string>>} */
		const results = new Map();
		return {
			run(source, report, extra) {
				const key = `${report || ""}\0${extra || ""}\0${source}`;
				const found = results.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					results.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(
					file,
					`${read("setup.js")}\n${extra || ""}\n${source}`
				);
				const arguments_ = [
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					goal
				];
				if (report !== undefined) arguments_.push(report);
				const result = require("child_process").spawnSync(
					process.execPath,
					arguments_,
					{ encoding: "utf8", timeout: 5000 }
				);
				results.set(key, result);
				return result;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`keeps operand reads and conversions in ${sourceType}`, () => {
			const runner = native(sourceType);
			try {
				for (const [source, expected] of [
					[js(name), "age\nconvert left\n"],
					[
						read("less.js"),
						"get left true\nget right true\nconvert left\nconvert right\ndone\n"
					],
					[
						read("greater.js"),
						"get left true\nget right true\nconvert left\nconvert right\ndone\n"
					],
					[
						read("read.js"),
						"get left true\nget right true\nconvert left\nconvert right\ntrue\n"
					],
					[
						read("assign.js"),
						"get left true\nget right true\nconvert left\nconvert right\nresult true\n"
					],
					[
						read("authored.js"),
						"get left true\nget right true\nconvert left\ntrue Error authored left\n"
					]
				]) {
					expect(runner.run(source).status).toBe(0);
					expect(runner.run(source).stdout).toBe(expected);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = {
								sourceType,
								module,
								compress: { pure_conversions: false },
								mangle
							};
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							for (const code of [first, next]) {
								expect(runner.run(code).status).toBe(0);
								expect(runner.run(code).stdout).toBe(expected);
							}
							if (sourceType === "module" && source !== read("authored.js"))
								expect(next).toBe(first);
							expect(
								minify(first, { ...options, compress: false, mangle: false })
							).toBe(first);
						}
					}
				}
				const options = {
					sourceType,
					compress: { pure_conversions: false },
					mangle: false
				};
				const less = read("less.js");
				for (const code of [less, minify(less, options)]) {
					const result = runner.run(code, undefined, read("symbol.js"));
					expect(result.status).toBe(1);
					expect(result.stdout).toBe(
						"get left true\nget right true\n" +
							(process.versions.bun === undefined ? "convert right\n" : "")
					);
					expect(result.stderr).toContain("TypeError");
				}
				const authored = read("authored.js");
				for (const code of [authored, minify(authored, options)]) {
					const result = runner.run(code, undefined, read("custom-message.js"));
					expect(result.status).toBe(0);
					expect(result.stdout).toBe(
						"get left true\nget right true\nmessage-getter\ntrue Error authored own message\n"
					);
				}
				if (sourceType === "module")
					expect(minify(js(name), { ...options, compress: {} })).toBe("age;");
			} finally {
				runner.close();
			}
		});
	}
	it("keeps read comparisons, disabled options and retained comments", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			mangle: false
		};
		for (const compress of [
			{ comparisons: false, pureConversions: false },
			{ sideEffects: false },
			{ unused: false },
			{ pureConversions: false },
			{ defaults: false, pureConversions: false }
		]) {
			expect(minify(read("less.js"), { ...options, compress })).toContain("<=");
		}
		expect(
			minify(js(name), {
				...options,
				compress: { expression: true, pure_conversions: false }
			})
		).toBe('({[age<=17]:"Too young"});');
		for (const file of ["read.js", "assign.js", "authored.js"])
			expect(
				minify(read(file), {
					...options,
					compress: { pure_conversions: false }
				})
			).toContain("<=");
		for (const file of ["comments.js", "kept.js"]) {
			const first = minify(read(file), {
				...options,
				compress: { pure_conversions: false },
				format: { comments: "all" }
			});
			expect(first).toContain(
				file === "comments.js" ? "/* ordinary" : "/*! kept"
			);
			expect(first).toContain("<=");
		}
	});
	it("maps the retained operand to its computed key", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const mapped = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			compress: {},
			mangle: false,
			source: "unread-relation.js",
			content: source
		});
		expect(mapped.code).toBe("age;");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(originalPositionFor(map, { line: 1, column: 0 })).toEqual({
			source: "unread-relation.js",
			line: 2,
			column: 3,
			name: "age"
		});
	});
	(nativeModule ? it : it.skip)(
		"keeps a quoted callback in its old phases",
		() => {
			const runner = native("module");
			try {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: { pure_conversions: false },
					mangle: false
				};
				const control = minify(read("quoted-control.mjs"), {
					...options,
					compress: false
				});
				const controlNext = minify(read("quoted-next-control.mjs"), {
					...options,
					compress: false
				});
				const first = minify(read("quoted.mjs"), options);
				expect(first).toBe(control);
				const next = minify(first, options);
				expect(next).toBe(controlNext);
				for (const [code, reference] of [
					[first, control],
					[next, controlNext]
				]) {
					const expected = runner.run(reference, "probe");
					expect(expected.status).toBe(0);
					expect(expected.stdout).toContain('namespace ["probe"] function');
					expect(expected.stdout).toContain("TypeError");
					expect(expected.stdout).toContain("positive undefined");
					expect(runner.run(code, "probe").stdout).toBe(expected.stdout);
				}
			} finally {
				runner.close();
			}
		}
	);
});
describe("completed empty switch owners", () => {
	const name = "scope-analyzer-es6-switch-materialize-scope";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual execution goal
	 * @returns {{ run: (source: string, report?: "probe", extra?: string) => import("child_process").SpawnSyncReturns<string>, close: () => void }} isolated execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-empty-switch-")
		);
		/** @type {Map<string, import("child_process").SpawnSyncReturns<string>>} */
		const results = new Map();
		return {
			run(source, report, extra) {
				const key = `${report || ""}\0${extra || ""}\0${source}`;
				const found = results.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					results.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(
					file,
					`${read("setup.js")}\n${extra || ""}\n${source}`
				);
				const arguments_ = [
					path.join(
						__dirname,
						"../fixtures/javascript/minify-late-pure-declaration-guards/native.cjs"
					),
					file,
					goal
				];
				if (goal === "script") arguments_.push("script-global");
				else if (report !== undefined) arguments_.push(report);
				const result = require("child_process").spawnSync(
					process.execPath,
					arguments_,
					{ encoding: "utf8", timeout: 5000 }
				);
				results.set(key, result);
				return result;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`keeps discriminant and case getter order in ${sourceType}`, () => {
			const runner = native(sourceType);
			const expected = runner.run(js(name)).stdout;
			expect(expected).toMatch(/^get ok (true|false)\nget hello \1\n$/);
			try {
				for (const source of [
					js(name),
					read("default-first.js"),
					read("no-default.js")
				]) {
					expect(runner.run(source).status).toBe(0);
					expect(runner.run(source).stdout).toBe(expected);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							for (const code of [first, next]) {
								expect(runner.run(code).status).toBe(0);
								expect(runner.run(code).stdout).toBe(expected);
							}
							if (sourceType === "module") expect(next).toBe(first);
							expect(
								minify(first, { ...options, compress: false, mangle: false })
							).toBe(first);
						}
					}
				}
				const options = { sourceType, compress: {}, mangle: false };
				for (const extra of [read("objects.js"), read("symbols.js")]) {
					for (const code of [js(name), minify(js(name), options)]) {
						const result = runner.run(code, undefined, extra);
						expect(result.status).toBe(0);
						expect(result.stdout).toBe(expected);
					}
				}
				const tdz = read("tdz.js");
				const firstTdz = minify(tdz, options);
				expect(firstTdz).toContain("switch");
				for (const code of [tdz, firstTdz]) {
					const result = runner.run(code);
					expect(result.status).toBe(1);
					expect(result.stdout).toBe(runner.run(tdz).stdout);
					expect(result.stdout).toMatch(/^get ok (true|false)\n/);
					expect(result.stderr).toContain("ReferenceError");
				}
				const authored = read("authored.js");
				const firstAuthored = minify(authored, options);
				expect(firstAuthored).toContain("{ok,hello}");
				const expectedError = runner.run(
					authored,
					undefined,
					read("throw-hello.js")
				);
				expect(expectedError.status).toBe(0);
				expect(expectedError.stdout.startsWith(expected)).toBe(true);
				expect(expectedError.stdout).toContain(
					"message hello\ntrue Error authored hello\n"
				);
				for (const code of [
					authored,
					firstAuthored,
					minify(firstAuthored, options)
				]) {
					const result = runner.run(code, undefined, read("throw-hello.js"));
					expect(result.status).toBe(0);
					expect(result.stdout).toBe(expectedError.stdout);
				}

				if (sourceType === "module")
					expect(minify(js(name), options)).toBe("ok,hello;");
			} finally {
				runner.close();
			}
		});
	}
	it("keeps disabled switches, completion, extra cases and comments", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			mangle: false
		};
		expect(
			minify(js(name), { ...options, compress: { deadCode: false } })
		).toBe("switch(ok){case hello:}");
		expect(minify(js(name), { ...options, compress: { unused: false } })).toBe(
			"if(ok===hello){let i=20}else{let test=30}"
		);
		expect(
			minify(js(name), { ...options, compress: { defaults: false } })
		).toBe("ok,hello;");
		expect(
			minify(read("other-case.js"), { ...options, compress: {} })
		).toContain("switch");
		for (const file of ["comments.js", "kept.js"]) {
			const first = minify(read(file), {
				...options,
				compress: {},
				format: { comments: "all" }
			});
			expect(first).toContain("switch");
			expect(first).toContain(
				file === "comments.js" ? "/* ordinary" : "/*! kept"
			);
		}
	});
	it("maps the retained case read to its original label", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const mapped = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			compress: {},
			mangle: false,
			source: "empty-switch.js",
			content: source
		});
		expect(mapped.code).toBe("ok,hello;");
		const prefix = source.slice(0, source.indexOf("hello")).split("\n");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(
			originalPositionFor(map, {
				line: 1,
				column: mapped.code.indexOf("hello")
			})
		).toEqual({
			source: "empty-switch.js",
			line: prefix.length,
			column: prefix[prefix.length - 1].length,
			name: "hello"
		});
	});
	(nativeModule ? it : it.skip)(
		"keeps an eight-parameter quoted callback in its old phases",
		() => {
			const runner = native("module");
			try {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: {},
					mangle: false
				};
				const controlNext = minify(read("quoted-next-control.mjs"), {
					...options,
					compress: false
				});
				const first = minify(read("quoted.mjs"), options);
				expect(first).toBe(controlNext);
				expect(first).toContain("function(a,b,c,d,e,f,g,h)");
				const next = minify(first, options);
				expect(next).toBe(controlNext);
				for (const [code, reference] of [
					[first, controlNext],
					[next, controlNext]
				]) {
					const expected = runner.run(reference, "probe");
					expect(expected.status).toBe(0);
					expect(expected.stdout).toContain('namespace ["probe"] function');
					expect(expected.stdout).toContain("TypeError");
					expect(expected.stdout).toContain("positive undefined");
					expect(runner.run(code, "probe").stdout).toBe(expected.stdout);
				}
			} finally {
				runner.close();
			}
		}
	);
});
describe("newly singleton console alias declarations", () => {
	const name = "one-pass-h2-6";
	const other =
		"one-pass-minify-of-reads-and-calls-on-literals-should-evaluate-what-a-literal-6";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	const read = (/** @type {string} */ file) =>
		fs.readFileSync(path.join(directory, file), "utf8");
	const { runsModules } = require("../helpers/syntaxInvariants/javascript");
	const nativeModule = process.versions.bun !== undefined || runsModules();
	/**
	 * @param {"script" | "module"} goal the actual execution goal
	 * @returns {{ run: (source: string, extra?: string, report?: "probe") => import("child_process").SpawnSyncReturns<string>, close: () => void }} isolated execution
	 */
	const native = (goal) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-console-alias-")
		);
		/** @type {Map<string, import("child_process").SpawnSyncReturns<string>>} */
		const results = new Map();
		return {
			run(source, extra, report) {
				const key = `${report || ""}\0${extra || ""}\0${source}`;
				const found = results.get(key);
				if (found !== undefined) return found;
				const file = path.join(
					temporary,
					results.size + (goal === "module" ? ".mjs" : ".js")
				);
				fs.writeFileSync(
					file,
					`${read("setup.js")}\n${extra || ""}\n${source}`
				);
				const arguments_ = [path.join(directory, "native.cjs"), file, goal];
				if (report !== undefined) arguments_.push(report);
				const result = require("child_process").spawnSync(
					process.execPath,
					arguments_,
					{ encoding: "utf8", timeout: 5000 }
				);
				results.set(key, result);
				return result;
			},
			close() {
				for (const file of fs.readdirSync(temporary))
					fs.unlinkSync(path.join(temporary, file));
				fs.rmdirSync(temporary);
			}
		};
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const check = sourceType === "module" && !nativeModule ? it.skip : it;
		check(`keeps getter order and detached receivers in ${sourceType}`, () => {
			const runner = native(sourceType);
			try {
				for (const source of [js(name), js(other), read("minimal.js")]) {
					const expected = runner.run(source);
					expect(expected.status).toBe(0);
					expect(expected.stdout).toMatch(
						/^get-log true\ncall (true|false) false /
					);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							for (const code of [first, next]) {
								expect(runner.run(code).status).toBe(0);
								expect(runner.run(code).stdout).toBe(expected.stdout);
							}
							if (sourceType === "module") {
								expect(first.startsWith("(0,console.log)(")).toBe(true);
								expect(next).toBe(first);
							}
							expect(
								minify(first, { ...options, compress: false, mangle: false })
							).toBe(first);
						}
					}
				}
				const options = { sourceType, compress: {}, mangle: false };
				for (const file of [
					"strict-method.js",
					"proxy-method.js",
					"throw-get.js"
				]) {
					if (file === "proxy-method.js" && typeof Proxy === "undefined")
						continue;
					const extra = read(file);
					const expected = runner.run(js(name), extra);
					expect(expected.stdout).toContain("get-log true\n");
					if (file === "throw-get.js")
						expect(expected.stdout).toContain('"message":"authored getter"');
					for (const code of [
						minify(js(name), options),
						minify(minify(js(name), options), options)
					])
						expect(runner.run(code, extra).stdout).toBe(expected.stdout);
				}
				const extra = read("noncallable.js");
				for (const code of [js(name), minify(js(name), options)]) {
					const result = runner.run(code, extra);
					expect(result.status).toBe(0);
					expect(result.stdout.startsWith("get-log true\n@@UNCAUGHT ")).toBe(
						true
					);
					/** @type {{ constructor: string, name: string, message: string, typeError: boolean }} */
					const error = JSON.parse(result.stdout.split("@@UNCAUGHT ")[1]);
					expect(error.constructor).toBe("TypeError");
					expect(error.name).toBe("TypeError");
					if (sourceType === "module") expect(error.typeError).toBe(true);
				}
			} finally {
				runner.close();
			}
		});
	}
	it("retains policy, completion, effect and comment barriers", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			mangle: false
		};
		for (const compress of [
			{ collapse_vars: false },
			{ unused: false },
			{ deadCode: false },
			{ sideEffects: false },
			{ defaults: false },
			{ expression: true },
			{ inline: false },
			{ dropConsole: true },
			{ pureFuncs: ["console.log"] },
			{ topRetain: ["foo"] }
		]) {
			expect(minify(js(name), { ...options, compress })).toContain(
				"var foo=console.log"
			);
		}
		expect(
			minify(js(name), { ...options, compress: { reduce_vars: false } })
		).toBe('(0,console.log)("11ab","1a5","6b","1ab3");');
		expect(minify(read("effect-prefix.js"), { ...options, compress: {} })).toBe(
			'console.record("before"),(0,console.log)("6b","3z");'
		);
		expect(minify(read("args-effect.js"), { ...options, compress: {} })).toBe(
			"var foo=console.log;foo(console.side(),5);"
		);
		for (const file of ["comments.js", "kept.js"]) {
			const first = minify(read(file), {
				...options,
				compress: {},
				format: { comments: "all" }
			});
			expect(first).toContain("var foo=console.log");
			expect(first).toContain(
				file === "comments.js" ? "/* ordinary alias */" : "/*! kept alias */"
			);
		}
	});
	it("maps the moved console read to its original initializer", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js(name);
		const mapped = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			compress: {},
			mangle: false,
			source: "console-alias.js",
			content: source
		});
		expect(mapped.code).toBe('(0,console.log)("11ab","1a5","6b","1ab3");');
		const prefix = source.slice(0, source.indexOf("console.log")).split("\n");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				mapped.map
			)
		);
		expect(
			originalPositionFor(map, {
				line: 1,
				column: mapped.code.indexOf("console")
			})
		).toEqual({
			source: "console-alias.js",
			line: prefix.length,
			column: prefix[prefix.length - 1].length,
			name: "console"
		});
	});
	(nativeModule ? it : it.skip)(
		"keeps authored catches and eight-parameter callback phases",
		() => {
			const runner = native("module");
			try {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					compress: {},
					mangle: false
				};
				for (const name of ["authored", "quoted"]) {
					const extension = name === "quoted" ? "mjs" : "js";
					const source = read(`${name}.${extension}`);
					const first = minify(source, options);
					const next = minify(first, options);
					for (const [phase, code] of [
						["first", first],
						["next", next]
					]) {
						const control = minify(
							read(`${name}-${phase}-control.${extension}`),
							{ ...options, compress: false }
						);
						expect(code).toBe(control);
						if (name === "quoted")
							expect(code).toContain("function(a,b,c,d,e,f,g,h)");
						for (const extra of [
							"",
							read("noncallable.js"),
							read("throw-get.js")
						]) {
							const expected = runner.run(
								control,
								extra,
								name === "quoted" ? "probe" : undefined
							);
							expect(expected.status).toBe(0);
							if (name === "quoted") {
								expect(expected.stdout).toContain(
									'namespace ["probe"] function'
								);
								if (extra === "")
									expect(expected.stdout).toContain("positive undefined");
							} else
								expect(expected.stdout).toMatch(
									/get-log true\n(call|TypeError|Error)/
								);
							expect(
								runner.run(code, extra, name === "quoted" ? "probe" : undefined)
									.stdout
							).toBe(expected.stdout);
						}
					}
				}
			} finally {
				runner.close();
			}
		}
	);
});
describe("settled logical flow in a closed Program", () => {
	const directory = path.join(
		__dirname,
		"../fixtures/javascript/one-pass-unread-operand-folding-to-an-assignment"
	);
	/** @type {[string, number][]} */
	const targets = [
		["one-pass-unread-operand-folding-to-an-assignment", 1],
		["one-pass-unread-operand-keeping-an-assignment", 3]
	];
	/**
	 * @param {string} sourceType its actual parsing and execution goal
	 * @param {(execute: (code: string) => string) => void} check the assertions
	 * @returns {void}
	 */
	const withNative = (sourceType, check) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-logical-flow-")
		);
		const native = path.join(temporary, "native.cjs");
		fs.writeFileSync(
			native,
			fs.readFileSync(path.join(directory, "native.cjs"), "utf8")
		);
		/** @type {Map<string, string>} */
		const executions = new Map();
		/** @param {string} code the exact owned phase @returns {string} its raw report */
		const execute = (code) => {
			const found = executions.get(code);
			if (found !== undefined) return found;
			const file = path.join(
				temporary,
				`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
			);
			fs.writeFileSync(file, code);
			const result = execFileSync(
				process.execPath,
				[native, file, sourceType],
				{ encoding: "utf8", timeout: 5000 }
			).trim();
			executions.set(code, result);
			return result;
		};
		try {
			check(execute);
		} finally {
			for (const file of fs.readdirSync(temporary)) {
				fs.unlinkSync(path.join(temporary, file));
			}
			fs.rmdirSync(temporary);
		}
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		it.each(targets)(
			`follows settled logical assignments in ${sourceType}: %s`,
			(name, expected) => {
				const source = js(String(name));
				withNative(sourceType, (execute) => {
					const original = execute(source);
					const report = /** @type {{ lines: string[] }} */ (
						JSON.parse(original)
					);
					expect(report.lines).toEqual([String(expected)]);
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							expect(execute(first)).toBe(original);
							const next = minify(first, { ...options, mangle: false });
							expect(execute(next)).toBe(original);
							if (sourceType === "module") {
								expect(first).toBe(`console.log(${expected});`);
								expect(next).toBe(first);
								expect(
									minify(first, { ...options, compress: false, mangle: false })
								).toBe(first);
							}
						}
					}
				});
			}
		);
		it(`preserves exact failed-counter phases in ${sourceType}`, () => {
			/** @type {{ name: string, options: JavascriptProcessOptions, first: string, next: string, plain: string, renamed: string, renamePlain: string }[]} */
			const controls = JSON.parse(
				fs.readFileSync(path.join(directory, "phase-controls.json"), "utf8")
			);
			const setup = fs.readFileSync(
				path.join(directory, "counter-setup.mjs"),
				"utf8"
			);
			withNative(sourceType, (execute) => {
				for (const control of controls) {
					if (
						control.options.sourceType !== sourceType ||
						control.options.module
					) {
						continue;
					}
					const source = fs.readFileSync(
						path.join(directory, `${control.name}.mjs`),
						"utf8"
					);
					const first = minify(source, control.options);
					const renamed = minify(first, {
						...control.options,
						compress: false,
						mangle: true
					});
					const phases = [
						[first, control.first],
						[
							minify(first, { ...control.options, mangle: false }),
							control.next
						],
						[
							minify(first, {
								...control.options,
								compress: false,
								mangle: false
							}),
							control.plain
						],
						[renamed, control.renamed],
						[
							minify(renamed, {
								...control.options,
								compress: false,
								mangle: false
							}),
							control.renamePlain
						]
					];
					for (const [actual, expected] of phases) {
						expect(actual).toBe(expected);
						expect(execute(setup + "\n" + actual)).toBe(
							execute(setup + "\n" + expected)
						);
					}
				}
			});
		});
		it(`retains left effects and unknown branch flow in ${sourceType}`, () => {
			/** @type {string[]} */
			const names = JSON.parse(
				fs.readFileSync(path.join(directory, "effect-files.json"), "utf8")
			);
			withNative(sourceType, (execute) => {
				for (const name of names) {
					const source = fs.readFileSync(path.join(directory, name), "utf8");
					const original = execute(source);
					for (const mangle of [false, true]) {
						const options = { sourceType, module: false, compress: {}, mangle };
						const first = minify(source, options);
						const renamed = minify(first, {
							...options,
							compress: false,
							mangle: true
						});
						for (const code of [
							first,
							minify(first, { ...options, mangle: false }),
							minify(first, { ...options, compress: false, mangle: false }),
							renamed,
							minify(renamed, { ...options, compress: false, mangle: false })
						]) {
							expect(execute(code)).toBe(original);
						}
					}
				}
			});
		});
	}
	for (const name of targets.map(([name]) => String(name))) {
		it(`retains option and comment owners for ${name}`, () => {
			/** @type {{ name: string, label: string, source: string, options: JavascriptProcessOptions, first: string }[]} */
			const controls = JSON.parse(
				fs.readFileSync(path.join(directory, "option-controls.json"), "utf8")
			);
			for (const control of controls) {
				if (control.name === name) {
					const source = fs.readFileSync(
						path.join(directory, control.source),
						"utf8"
					);
					const first = minify(source, control.options);
					expect(first).toBe(control.first);
					if (control.label === "held-comment") {
						expect(first).toContain("// ordinary retained owner token");
					}
				}
			}
		});
	}
	it("maps the scalar reader and restores a reused processor", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const name = String(targets[0][0]);
		const source = js(name);
		const processor = new JavascriptMinifier();
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: false,
			compress: {},
			mangle: true
		};
		const result = processor.process(source, {
			...options,
			mode: "minify",
			source: "logical-reader.js",
			content: source
		});
		expect(result.code).toBe("console.log(1);");
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				result.map
			)
		);
		const line = source
			.split("\n")
			.findIndex((text) => text.includes("console.log"));
		expect(originalPositionFor(map, { line: 1, column: 0 })).toMatchObject({
			source: "logical-reader.js",
			line: line + 1,
			column: 0
		});
		const quote = fs.readFileSync(
			path.join(directory, "quoted-callback.mjs"),
			"utf8"
		);
		expect(minify(quote, options, processor)).toBe(minify(quote, options));
		expect(() =>
			processor.process(
				fs.readFileSync(path.join(directory, "invalid.mjs"), "utf8"),
				{
					...options,
					mode: "minify"
				}
			)
		).toThrow();
		expect(minify(source, options, processor)).toBe(result.code);
	});
});

describe("readonly parameter aliases with bare VAR declarations", () => {
	const name = "one-pass-switch-declaring-again-goes";
	const directory = path.join(__dirname, "../fixtures/javascript", name);
	/**
	 * @param {string} file owned support data
	 * @returns {string} its source
	 */
	const read = (file) => fs.readFileSync(path.join(directory, file), "utf8");
	/**
	 * @param {string} sourceType actual parsing and execution goal
	 * @param {(execute: (code: string) => string) => void} check assertions
	 * @returns {void}
	 */
	const withNative = (sourceType, check) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-readonly-alias-")
		);
		const native = path.join(temporary, "native.cjs");
		fs.writeFileSync(native, read("native.cjs"));
		/** @type {Map<string, string>} */
		const executions = new Map();
		/**
		 * @param {string} code exact phase bytes
		 * @returns {string} raw authored report
		 */
		const execute = (code) => {
			const found = executions.get(code);
			if (found !== undefined) return found;
			const file = path.join(
				temporary,
				`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
			);
			fs.writeFileSync(file, code);
			const report = execFileSync(
				process.execPath,
				[native, file, sourceType],
				{ encoding: "utf8", timeout: 5000 }
			).trim();
			executions.set(code, report);
			return report;
		};
		try {
			check(execute);
		} finally {
			for (const file of fs.readdirSync(temporary)) {
				fs.unlinkSync(path.join(temporary, file));
			}
			fs.rmdirSync(temporary);
		}
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		it(`uses the ordinary alias owner in ${sourceType}`, () => {
			const source = js(name);
			withNative(sourceType, (execute) => {
				const original = execute(source);
				const report = /** @type {{ lines: string[] }} */ (
					JSON.parse(original)
				);
				expect(report.lines).toEqual(["1 2", "log", "log", "1 2"]);
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const first = minify(source, options);
						const next = minify(first, { ...options, mangle: false });
						expect(execute(first)).toBe(original);
						expect(execute(next)).toBe(original);
						if (sourceType === "module") {
							expect(first).toBe(next);
							if (mangle) {
								expect(first).toBe(
									'function o(n){return console.log("log"),n}console.log(1,2),console.log(o(1),o(2));'
								);
							}
						}
					}
				}
			});
		});

		it(`retains qualified binding and effect guards in ${sourceType}`, () => {
			/** @type {{ name: string, options: JavascriptProcessOptions, first: string, next: string, plain: string, renamed: string, renamePlain: string }[]} */
			const controls = JSON.parse(read("phase-controls.json"));
			const setup = read("counter-setup.mjs");
			withNative(sourceType, (execute) => {
				for (const control of controls) {
					if (control.options.sourceType !== sourceType) continue;
					const source = read(`${control.name}.mjs`);
					const first = minify(source, control.options);
					const renamed = minify(first, {
						...control.options,
						compress: false,
						mangle: true
					});
					const phases = [
						[first, control.first],
						[
							minify(first, { ...control.options, mangle: false }),
							control.next
						],
						[
							minify(first, {
								...control.options,
								compress: false,
								mangle: false
							}),
							control.plain
						],
						[renamed, control.renamed],
						[
							minify(renamed, {
								...control.options,
								compress: false,
								mangle: false
							}),
							control.renamePlain
						]
					];
					for (const [actual, expected] of phases) {
						expect(actual).toBe(expected);
						expect(execute(`${setup}\n${actual}`)).toBe(
							execute(`${setup}\n${expected}`)
						);
					}
				}
			});
		});

		it(`preserves call order beside bare declarations in ${sourceType}`, () => {
			withNative(sourceType, (execute) => {
				for (const file of ["branch-binder.mjs", "left-effect.mjs"]) {
					const source = read(file);
					const original = execute(source);
					for (const mangle of [false, true]) {
						const options = { sourceType, module: false, compress: {}, mangle };
						const first = minify(source, options);
						const next = minify(first, { ...options, mangle: false });
						expect(execute(first)).toBe(original);
						expect(execute(next)).toBe(original);
						if (sourceType === "module") expect(first).toBe(next);
					}
				}
			});
		});
	}

	it("retains policy, completion, comments and beautify owners", () => {
		/** @type {{ label: string, options: JavascriptProcessOptions & { mode?: "minify" | "beautify" }, first: string }[]} */
		const controls = JSON.parse(read("option-controls.json"));
		const source = js(name);
		for (const control of controls) {
			const processor = new JavascriptMinifier();
			expect(
				processor.process(source, {
					...control.options,
					mode: control.options.mode || "minify"
				}).code
			).toBe(control.first);
		}
	});

	it("maps the retained read and recovers its original owner", () => {
		const { TraceMap, eachMapping } = require("@jridgewell/trace-mapping");

		const source = js(name);
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: false,
			compress: {},
			mangle: true,
			source: "readonly-alias.js",
			content: source
		};
		const processor = new JavascriptMinifier();
		const result = processor.process(source, options);
		expect(result.code).toBe(
			'function o(n){return console.log("log"),n}console.log(1,2),console.log(o(1),o(2));'
		);
		expect(result.map).toBeDefined();
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				result.map
			)
		);
		let mappings = 0;
		eachMapping(map, (mapping) => {
			mappings++;
			expect(mapping.generatedLine).toBe(1);
			expect(mapping.generatedColumn).toBeLessThanOrEqual(result.code.length);
			if (mapping.originalLine !== null) {
				expect(mapping.source).toBe("readonly-alias.js");
				expect(mapping.originalLine).toBeGreaterThan(0);
				expect(mapping.originalLine).toBeLessThanOrEqual(
					source.split("\n").length
				);
			}
		});
		expect(mappings).toBeGreaterThan(0);
		expect(() => processor.process(read("invalid.mjs"), options)).toThrow();
		expect(processor.process(source, options)).toEqual(result);
		const quote = read("quoted-eight.mjs");
		expect(processor.process(quote, { ...options, content: quote })).toEqual(
			new JavascriptMinifier().process(quote, { ...options, content: quote })
		);
		expect(processor.process(source, options)).toEqual(result);
		let calls = 0;
		expect(() =>
			processor.process(source, {
				...options,
				mangle: {
					nthIdentifier: {
						get() {
							calls++;
							throw new Error("owned name failure");
						}
					}
				}
			})
		).toThrow("owned name failure");
		expect(calls).toBeGreaterThan(0);
		expect(processor.process(source, options)).toEqual(result);
	});
});

describe("pure binary constant keys", () => {
	const directory = path.join(
		__dirname,
		"../fixtures/javascript/one-pass-nan-key"
	);
	const originals = [
		"one-pass-nan-key",
		"one-pass-nan-key-bound",
		"one-pass-spelled-keys-and-self-equality",
		"j-spellings-12"
	];
	const guards = [
		"primitive-keys",
		"coercion",
		"authored-error",
		"bigint",
		"shadowed",
		"getter",
		"mutated",
		"closure-write",
		"prototype",
		"optional",
		"dead-zone",
		"comments",
		"effect-key",
		"shared-object",
		"written-message",
		"arguments",
		"eval",
		"unary"
	];
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		for (const name of [...originals, ...guards]) {
			it(`keeps values, effects and messages for ${name} in ${sourceType}`, () => {
				const source = originals.includes(name)
					? js(name)
					: fs.readFileSync(
							path.join(directory, `binary-key-${name}.mjs`),
							"utf8"
						);
				const temporary = fs.mkdtempSync(
					path.join(require("os").tmpdir(), "webpack-binary-key-")
				);
				/** @type {Map<string, string>} */
				const executions = new Map();
				/** @param {string} code original or printed bytes @returns {string} the complete native transcript */
				const execute = (code) => {
					const found = executions.get(code);
					if (found !== undefined) return found;
					const file = path.join(temporary, `${executions.size}.js`);
					fs.writeFileSync(file, code);
					const flags =
						process.versions.bun !== undefined
							? ["--smol"]
							: ["--max-old-space-size=128", "--experimental-vm-modules"];
					const report = execFileSync(
						process.execPath,
						[
							...flags,
							path.join(directory, "binary-key-native.cjs"),
							file,
							sourceType
						],
						{
							encoding: "utf8",
							timeout: 5000,
							stdio: ["ignore", "pipe", "pipe"]
						}
					).trim();
					executions.set(code, report);
					return report;
				};
				try {
					const original = execute(source);
					const receipt =
						/** @type {{ threw: null, probe: { strict: boolean, arguments: boolean } }} */ (
							JSON.parse(original)
						);
					expect(receipt.threw).toBeNull();
					if (sourceType === "module")
						expect(receipt.probe).toEqual({ strict: true, arguments: true });
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const first = minify(source, options);
							const next = minify(first, { ...options, mangle: false });
							const plain = minify(first, {
								...options,
								compress: false,
								mangle: false
							});
							const renamed = minify(first, {
								...options,
								compress: false,
								mangle: true
							});
							const renamePlain = minify(renamed, {
								...options,
								compress: false,
								mangle: false
							});
							for (const code of [first, next, plain, renamed, renamePlain]) {
								expect(execute(code)).toBe(original);
								if (name === "comments") expect(code).toContain("keep key");
							}
							if (
								sourceType === "module" &&
								module &&
								(name === "one-pass-nan-key" ||
									name === "one-pass-spelled-keys-and-self-equality" ||
									name === "j-spellings-12")
							) {
								expect(first).toBe(next);
							}
						}
					}
				} finally {
					fs.rmSync(temporary, { recursive: true, force: true });
				}
			});
		}
	}
	it("maps a computed replacement to the original member read", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js("one-pass-spelled-keys-and-self-equality");
		const result = new JavascriptMinifier().process(source, {
			mode: "minify",
			sourceType: "module",
			module: true,
			compress: {},
			mangle: true,
			source: "binary-key-map.js",
			content: source
		});
		const prefix = "console.log(1,2,3,";
		const column = result.code.indexOf(prefix) + prefix.length;
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				result.map
			)
		);
		expect(originalPositionFor(map, { line: 1, column })).toEqual({
			source: "binary-key-map.js",
			line: 4,
			column: source.split("\n")[3].indexOf("o[0 / 0]"),
			name: null
		});
	});
	it("reads a shared primitive Binary node on both member edges", () => {
		const source = fs.readFileSync(
			path.join(directory, "binary-key-shared.mjs"),
			"utf8"
		);
		/** @type {JavascriptPlugin} */
		const shared = {
			option: "compress",
			stage: -1,
			/** @param {import("../../lib/javascript/syntax-printer").ParsedTree} parsed the edited tree */
			apply(parsed) {
				const { tree, program } = parsed;
				const statement = tree.field(1, Field.body, program);
				const call = tree.field(0, Field.expression, statement);
				const first = tree.field(0, Field.arguments, call);
				const second = tree.field(1, Field.arguments, call);
				tree.set(second, "property", tree.field(0, Field.property, first));
			}
		};
		const processor = new javascript.syntax.SourceProcessor()
			.use(shared)
			.use(javascript.syntax.compressionPlugin)
			.use(javascript.syntax.manglePlugin);
		const result = processor.process(source, {
			mode: "minify",
			sourceType: "module",
			module: true,
			compress: {},
			mangle: true
		});
		expect(result.code).toBe("console.log(3,3);");
	});
	it("releases constant item facts after parse and counter failures", () => {
		const processor = new JavascriptMinifier();
		const source = js("one-pass-nan-key");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const first = minify(source, options, processor);
		const invalid = fs.readFileSync(
			path.join(directory, "binary-key-invalid.mjs"),
			"utf8"
		);
		expect(() => minify(invalid, options, processor)).toThrow(
			"Unexpected token"
		);
		expect(minify(source, options, processor)).toBe(first);
		const written = js("one-pass-spelled-keys-and-self-equality");
		expect(() =>
			minify(
				written,
				{
					...options,
					mangle: {
						nthIdentifier: {
							get() {
								throw new Error("computed key counter failure");
							},
							reset() {},
							consider() {},
							sort() {}
						}
					}
				},
				processor
			)
		).toThrow("computed key counter failure");
		expect(minify(source, options, processor)).toBe(first);
		const unrelated = fs.readFileSync(
			path.join(directory, "binary-key-reuse.mjs"),
			"utf8"
		);
		expect(minify(unrelated, options, processor)).toBe("console.log(17);");
		expect(minify(source, options, processor)).toBe(first);
	});
});

describe("late readonly template locals", () => {
	const directory = path.join(
		__dirname,
		"../fixtures/javascript/one-pass-template-constants"
	);
	/**
	 * @param {string} sourceType the actual execution goal
	 * @param {(execute: (code: string) => string) => void} check the owned checks
	 * @returns {void}
	 */
	const withNative = (sourceType, check) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-template-local-")
		);
		const native = path.join(temporary, "native.cjs");
		fs.writeFileSync(
			native,
			fs.readFileSync(path.join(directory, "native.cjs"))
		);
		/** @type {Map<string, string>} */
		const executions = new Map();
		/** @param {string} code the exact owned source or phase @returns {string} its raw report */
		const execute = (code) => {
			const found = executions.get(code);
			if (found !== undefined) return found;
			const file = path.join(
				temporary,
				`${executions.size}.${sourceType === "module" ? "mjs" : "js"}`
			);
			fs.writeFileSync(file, code);
			const result = execFileSync(
				process.execPath,
				[native, file, sourceType],
				{
					encoding: "utf8",
					timeout: 5000
				}
			).trim();
			executions.set(code, result);
			return result;
		};
		try {
			check(execute);
		} finally {
			for (const file of fs.readdirSync(temporary)) {
				fs.unlinkSync(path.join(temporary, file));
			}
			fs.rmdirSync(temporary);
		}
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		it(`folds the owned readonly template in ${sourceType}`, () => {
			const source = js("one-pass-template-constants");
			withNative(sourceType, (execute) => {
				const original = execute(source);
				const report =
					/** @type {{ lines: string[], namespace: string[] | null, probe: { strict: boolean, unmappedArguments: boolean, completed: boolean } }} */ (
						JSON.parse(original)
					);
				expect(report.lines).toEqual([
					"A\nLINE 2 bk <c|2> 12",
					"counted0 toString"
				]);
				expect(report.probe.completed).toBe(true);
				if (sourceType === "module") {
					expect(report.namespace).toEqual([]);
					expect(report.probe.strict).toBe(true);
					expect(report.probe.unmappedArguments).toBe(true);
				}
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const first = minify(source, options);
						const next = minify(first, { ...options, mangle: false });
						const plain = minify(first, {
							...options,
							compress: false,
							mangle: false
						});
						const renamed = minify(first, {
							...options,
							compress: false,
							mangle: true
						});
						for (const code of [
							first,
							next,
							plain,
							renamed,
							minify(renamed, {
								...options,
								compress: false,
								mangle: false
							})
						]) {
							expect(execute(code)).toBe(original);
						}
						if (sourceType === "module") {
							expect(first).toContain('"<c|2>","12"');
							expect(next).toBe(first);
							expect(plain).toBe(first);
						}
					}
				}
			});
		});
		it(`preserves encoded, effectful and scoped template readers in ${sourceType}`, () => {
			/** @type {string[]} */
			const names = JSON.parse(
				fs.readFileSync(path.join(directory, "template-guards.json"), "utf8")
			);
			withNative(sourceType, (execute) => {
				for (const name of names) {
					const source = fs.readFileSync(
						path.join(directory, `${name}.mjs`),
						"utf8"
					);
					const original = execute(source);
					const options = {
						sourceType,
						module: false,
						compress: {},
						mangle: true
					};
					const first = minify(source, options);
					const renamed = minify(first, {
						...options,
						compress: false,
						mangle: true
					});
					for (const code of [
						first,
						minify(first, { ...options, mangle: false }),
						minify(first, { ...options, compress: false, mangle: false }),
						renamed,
						minify(renamed, { ...options, compress: false, mangle: false })
					])
						expect(execute(code)).toBe(original);
				}
			});
		});
	}
	it("folds repeated ASCII readers and template quasis", () => {
		for (const name of [
			"late-ascii",
			"late-repeated",
			"late-quasis",
			"late-empty",
			"late-single-quote",
			"late-backtick"
		]) {
			const source = fs.readFileSync(
				path.join(directory, `${name}.mjs`),
				"utf8"
			);
			const options = {
				sourceType: /** @type {const} */ ("module"),
				module: false,
				compress: {},
				mangle: true
			};
			const first = minify(source, options);
			expect(first).not.toContain("return`");
			expect(minify(first, { ...options, mangle: false })).toBe(first);
		}
	});
	it("retains exact encoded, comment and disabled-option phase owners", () => {
		/** @type {{ name: string, file: string, options: JavascriptProcessOptions, phases: string[] }[]} */
		const controls = JSON.parse(
			fs.readFileSync(path.join(directory, "template-controls.json"), "utf8")
		);
		for (const control of controls) {
			const source = fs.readFileSync(
				path.join(directory, control.file),
				"utf8"
			);
			const first = minify(source, control.options);
			const renamed = minify(first, {
				...control.options,
				compress: false,
				mangle: true
			});
			expect([
				first,
				minify(first, { ...control.options, mangle: false }),
				minify(first, { ...control.options, compress: false, mangle: false }),
				renamed,
				minify(renamed, { ...control.options, compress: false, mangle: false })
			]).toEqual(control.phases);
			if (control.name === "late-ordinary-comment") {
				expect(first).toContain("ordinary storage owner");
			}
		}
	});
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		it(`retains the exercised quoted-callback phases in ${sourceType}`, () => {
			/** @type {{ options: JavascriptProcessOptions, phases: string[] }[]} */
			const controls = JSON.parse(
				fs.readFileSync(
					path.join(directory, "template-quoted-controls.json"),
					"utf8"
				)
			);
			const source = fs.readFileSync(
				path.join(directory, "original-quoted-eight.mjs"),
				"utf8"
			);
			withNative(sourceType, (execute) => {
				const original = /** @type {{ lines: string[] }} */ (
					JSON.parse(execute(source))
				);
				for (const control of controls) {
					if (control.options.sourceType !== sourceType) continue;
					const first = minify(source, control.options);
					const renamed = minify(first, {
						...control.options,
						compress: false,
						mangle: true
					});
					const phases = [
						first,
						minify(first, { ...control.options, mangle: false }),
						minify(first, {
							...control.options,
							compress: false,
							mangle: false
						}),
						renamed,
						minify(renamed, {
							...control.options,
							compress: false,
							mangle: false
						})
					];
					expect(phases).toEqual(control.phases);
					for (let index = 0; index < phases.length; index++) {
						// The exact phase keeps its full diagnostic. SOURCE Function text is outside the behavior contract.
						expect(execute(phases[index])).toBe(execute(control.phases[index]));
						const actual = /** @type {{ lines: string[] }} */ (
							JSON.parse(execute(phases[index]))
						);
						expect(actual.lines.slice(0, 2)).toEqual(
							original.lines.slice(0, 2)
						);
						expect(actual.lines[2]).toMatch(/^TypeError /);
						expect(actual.lines[3]).toBe(original.lines[3]);
					}
				}
			});
		});
	}
	it("maps the folded call and clears state on processor reuse", () => {
		const {
			TraceMap,
			originalPositionFor
		} = require("@jridgewell/trace-mapping");
		const source = js("one-pass-template-constants");
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: false,
			compress: {},
			mangle: true,
			source: "template-local.js",
			content: source
		};
		const processor = new JavascriptMinifier();
		const result = processor.process(source, options);
		expect(result.map).toBeDefined();
		const code = /** @type {string} */ (result.code);
		expect(code).toContain('"<c|2>","12"');
		const map = new TraceMap(
			/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
				result.map
			)
		);
		expect(
			originalPositionFor(map, { line: 1, column: code.indexOf('"12"') })
		).toEqual({
			source: "template-local.js",
			line: 32,
			column: 55,
			name: null
		});
		const invalid = fs.readFileSync(
			path.join(directory, "parse-error.txt"),
			"utf8"
		);
		expect(() => processor.process(invalid, options)).toThrow();
		expect(processor.process(source, options)).toEqual(
			new JavascriptMinifier().process(source, options)
		);
		const escaped = fs.readFileSync(
			path.join(directory, "late-backslash.mjs"),
			"utf8"
		);
		processor.process(escaped, { ...options, content: escaped });
		expect(processor.process(source, options)).toEqual(
			new JavascriptMinifier().process(source, options)
		);
	});
});

describe("late effectful undefined declaration tails", () => {
	const directory = path.join(
		__dirname,
		"../fixtures/javascript/one-pass-void-of-a-sequence"
	);
	/** @param {string} name the owned support input @returns {string} its exact source */
	const input = (name) =>
		fs.readFileSync(path.join(directory, `${name}.mjs`), "utf8");
	/** @param {string} source the source @param {JavascriptProcessOptions} options the actual options @returns {string[]} all five exact phases */
	const phases = (source, options) => {
		/** @param {string} text the current input @param {JavascriptProcessOptions} given its phase options @returns {string} its exact output */
		const print = (text, given) =>
			/** @type {string} */ (
				new JavascriptMinifier().process(text, { mode: "minify", ...given })
					.code
			);
		const first = print(source, options);
		const renamed = print(first, { ...options, compress: false, mangle: true });
		return [
			first,
			print(first, { ...options, mangle: false }),
			print(first, { ...options, compress: false, mangle: false }),
			renamed,
			print(renamed, { ...options, compress: false, mangle: false })
		];
	};
	/** @param {string} goal the actual execution goal @param {(execute: (code: string) => string) => void} check the owned checks @returns {void} */
	const withNative = (goal, check) => {
		const temporary = fs.mkdtempSync(
			path.join(require("os").tmpdir(), "webpack-undefined-tail-")
		);
		const native = path.join(temporary, "native.cjs");
		fs.writeFileSync(
			native,
			fs.readFileSync(path.join(directory, "native.cjs"))
		);
		fs.writeFileSync(
			path.join(temporary, "goal-bootstrap.mjs"),
			fs.readFileSync(path.join(directory, "goal-bootstrap.mjs"))
		);
		/** @type {Map<string, string>} */
		const executions = new Map();
		/** @param {string} code the exact owned source or phase @returns {string} its raw stdout and execution record */
		const execute = (code) => {
			const found = executions.get(code);
			if (found !== undefined) return found;
			const file = path.join(temporary, `${executions.size}.json`);
			const report = path.join(temporary, `${executions.size}-report.json`);
			fs.writeFileSync(file, JSON.stringify({ code, goal }));
			const args = Object.prototype.hasOwnProperty.call(process.versions, "bun")
				? [native, file, report]
				: ["--experimental-vm-modules", "--no-warnings", native, file, report];
			const stdout = execFileSync(process.execPath, args, {
				encoding: "utf8",
				timeout: 5000
			});
			const metadata = /** @type {{ infrastructureError: string | null }} */ (
				JSON.parse(fs.readFileSync(report, "utf8"))
			);
			expect(metadata.infrastructureError).toBeNull();
			const result = JSON.stringify({ stdout, metadata });
			executions.set(code, result);
			return result;
		};
		try {
			check(execute);
		} finally {
			for (const file of fs.readdirSync(temporary))
				fs.unlinkSync(path.join(temporary, file));
			fs.rmdirSync(temporary);
		}
	};
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		it(`publishes the owned suffix and preserves the original effects in ${sourceType}`, () => {
			const source = js("one-pass-void-of-a-sequence");
			withNative(sourceType, (execute) => {
				const original = execute(source);
				const observed =
					/** @type {{ stdout: string, metadata: { completed: boolean, probe: boolean[] | null, namespace: string[] | null } }} */ (
						JSON.parse(original)
					);
				expect(observed.metadata.completed).toBe(true);
				expect(observed.stdout).toContain("assigned");
				if (sourceType === "module") {
					expect(observed.metadata.probe).toEqual([true, true]);
					expect(observed.metadata.namespace).toEqual([]);
				}
				for (const module of [false, true])
					for (const mangle of [false, true]) {
						const printed = phases(source, {
							sourceType,
							module,
							compress: {},
							mangle
						});
						for (const code of printed) expect(execute(code)).toBe(original);
						if (sourceType === "module") expect(printed[1]).toBe(printed[0]);
					}
			});
		});
		it(`preserves trailing effects, frontiers and abrupt completion in ${sourceType}`, () => {
			/** @type {string[]} */
			const names = JSON.parse(
				fs.readFileSync(
					path.join(directory, "undefined-tail-guards.json"),
					"utf8"
				)
			);
			withNative(sourceType, (execute) => {
				for (const name of names) {
					const source = input(name),
						original = execute(source);
					for (const code of phases(source, {
						sourceType,
						module: false,
						compress: {},
						mangle: true
					}))
						expect(execute(code)).toBe(original);
				}
			});
		});
		it(`retains the exact exercised callback diagnostic phase in ${sourceType}`, () => {
			/** @type {{ file: string, options: JavascriptProcessOptions, phases: string[] }[]} */
			const controls = JSON.parse(
				fs.readFileSync(
					path.join(directory, "undefined-tail-quoted.json"),
					"utf8"
				)
			);
			withNative(sourceType, (execute) => {
				for (const control of controls) {
					if (control.options.sourceType !== sourceType) continue;
					const source = input(control.file);
					const original = /** @type {{ stdout: string }} */ (
						JSON.parse(execute(source))
					);
					const printed = phases(source, control.options);
					expect(printed).toEqual(control.phases);
					for (let i = 0; i < printed.length; i++) {
						// Exact compiled phases retain their raw diagnostics; SOURCE Function text is outside the contract.
						expect(execute(printed[i])).toBe(execute(control.phases[i]));
						const actual = /** @type {{ stdout: string }} */ (
							JSON.parse(execute(printed[i]))
						);
						expect(actual.stdout.split("\n")[0]).toBe(
							original.stdout.split("\n")[0]
						);
						expect(actual.stdout).toContain("quoted TypeError");
					}
				}
			});
		});
	}
	it("keeps the exact disabled, lexical, retained-comment and loop-head owners", () => {
		/** @type {{ name: string, file: string, options: JavascriptProcessOptions, phases: string[] }[]} */
		const controls = JSON.parse(
			fs.readFileSync(
				path.join(directory, "undefined-tail-controls.json"),
				"utf8"
			)
		);
		for (const control of controls) {
			const source =
				control.file === "index"
					? js("one-pass-void-of-a-sequence")
					: input(control.file);
			const printed = phases(source, control.options);
			expect(printed).toEqual(control.phases);
			if (control.name === "ordinary-comment-boundary")
				expect(printed[0]).toContain("declaration owner ordinary");
		}
	});
	it("maps omitted storage effects and clears packets after errors and reuse", () => {
		const source = js("one-pass-void-of-a-sequence");
		const options = {
			mode: /** @type {const} */ ("minify"),
			sourceType: /** @type {const} */ ("module"),
			module: false,
			compress: {},
			mangle: true,
			source: "undefined-tail.js",
			content: source
		};
		const processor = new JavascriptMinifier();
		const result = processor.process(source, options);
		expect(result.map).toBeDefined();
		expect(result).toEqual(new JavascriptMinifier().process(source, options));
		const { TraceMap, eachMapping } = require("@jridgewell/trace-mapping");
		let mapped = 0;
		eachMapping(
			new TraceMap(
				/** @type {import("@jridgewell/trace-mapping").EncodedSourceMap} */ (
					result.map
				)
			),
			(mapping) => {
				mapped++;
				expect(mapping.generatedLine).toBeGreaterThan(0);
				expect(mapping.generatedColumn).toBeLessThanOrEqual(result.code.length);
				if (mapping.originalLine !== null)
					expect(mapping.originalLine).toBeLessThanOrEqual(
						source.split("\n").length
					);
			}
		);
		expect(mapped).toBeGreaterThan(10);
		const invalid = fs.readFileSync(
			path.join(directory, "invalid-parse.txt"),
			"utf8"
		);
		expect(() => processor.process(invalid, options)).toThrow();
		expect(processor.process(source, options)).toEqual(result);
		const unrelated = input("no-blocker");
		processor.process(unrelated, { ...options, content: unrelated });
		expect(processor.process(source, options)).toEqual(result);
	});
});

describe("completed singleton method callees", () => {
	it.each([
		"minify-passed-array-methods",
		"one-pass-retained-singleton-methods"
	])(
		"compresses %s in one print while preserving the original fixture",
		(name) => {
			const source = js(name);
			for (const mangle of [false, true]) {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					module: true,
					compress: {},
					mangle
				};
				const first = minify(source, options);
				expect(first).toContain("=>");
				expect(minify(first, { ...options, mangle: false })).toBe(first);
				expect(
					minify(first, { ...options, compress: false, mangle: false })
				).toBe(first);
			}
		}
	);
	it("keeps singleton method context, argument effects and fresh arrays", () => {
		const source = js("minify-passed-array-methods");
		expect(
			require("../fixtures/javascript/minify-passed-array-methods/checks.cjs").check(
				source
			)
		).toEqual({
			profiles: 48,
			maps: 240,
			goals: ["module", "script"],
			recovered: true
		});
	});
});

describe("completed original numeric method callees", () => {
	const checks = () =>
		require("../fixtures/javascript/minify-escaping-single-method/numeric-checks.cjs");

	it("consumes the original methods under both name modes and independent module hints", () => {
		const source = js("minify-escaping-single-method");
		for (const module of [false, true]) {
			for (const mangle of [false, true]) {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					module,
					compress: {},
					mangle
				};
				const first = minify(source, options);
				expect(first).toBe("console.log(3,2),console.log(3);");
				expect(minify(first, { ...options, mangle: false })).toBe(first);
				expect(
					minify(first, { ...options, compress: false, mangle: false })
				).toBe(first);
				expect(
					minify(first, { ...options, compress: false, mangle: true })
				).toBe(first);
			}
		}
	});

	it("keeps a shared original method FunctionExpression constructable", () => {
		expect(checks().checkSharedFunction()).toEqual({
			goals: ["script", "module"],
			maps: 12,
			editedTrees: 4
		});
	});

	it("retains method context, actual effects and disabled owners", () => {
		expect(checks().checkGuards()).toEqual({
			profiles: 12,
			maps: 85,
			refusals: 5
		});
	});

	it("maps the retained sink and recovers its processor after a parse failure", () => {
		expect(checks().checkReuse()).toEqual({ mapped: true, recovered: true });
	});
});

describe("committed nullable call values", () => {
	const checks = () =>
		require("../fixtures/javascript/minify-pair-if-past-alias/nullable-checks.cjs");

	it("consumes the final null read under actual goals and independent hints", () => {
		expect(checks().checkOriginal(js("minify-pair-if-past-alias"))).toEqual({
			profiles: 8,
			maps: 40
		});
	});

	it("keeps native null misses, live readers, effects, comments and disabled owners", () => {
		expect(checks().checkGuards()).toEqual({
			profiles: 12,
			maps: 60,
			unchanged: 5
		});
	});

	it("maps authored tokens and recovers its public processor", () => {
		expect(checks().checkRecovery()).toEqual({ mapped: true, recovered: true });
	});
});

describe("committed unread nullish arms", () => {
	const checks = () =>
		require("../fixtures/javascript/minify-unread-nullish-original/unread-checks.cjs");
	it("finishes actual Module owners and preserves Script tuples independently of hints", () => {
		expect(checks().checkOutputs(js("minify-unread-nullish-original"))).toEqual(
			{
				profiles: 12,
				maps: 60,
				inactiveScript: 4
			}
		);
	});
	it("retains other readers, captured values, comments and disabled owners", () => {
		expect(checks().checkGuards(js("minify-unread-nullish-original"))).toEqual({
			profiles: 10,
			maps: 50
		});
	});
	it("preserves Module getter order, nullish values, Symbol and authored throws", () => {
		expect(checks().checkNative(js("minify-unread-nullish-original"))).toEqual({
			programs: 2,
			scenarios: 8,
			maps: 10
		});
	});
	it("maps retained reads and restores the public processor after errors", () => {
		expect(
			checks().checkRecovery(js("minify-unread-nullish-original"))
		).toEqual({
			mapped: true,
			recovered: true,
			callback: true
		});
	});
});

describe("native NaN array values", () => {
	const checks = () =>
		require("../fixtures/javascript/javascript-minifier-printing-a-syntax-tree-should-fold-literals-6/nan-checks.cjs");
	it("finishes original array values under actual goals and independent module hints", () => {
		expect(checks().checkOriginal(js(`${TREE}fold-literals-6`))).toEqual({
			profiles: 6,
			maps: 30
		});
	});
	it("preserves coercion, errors, shadows and disabled options in native execution", () => {
		expect(checks().checkGuards()).toEqual({ profiles: 23, maps: 115 });
	});
	it("maps values and resets global-name availability after errors and shadowed programs", () => {
		expect(checks().checkRecovery(js(`${TREE}fold-literals-6`))).toEqual({
			recovered: true,
			mapped: true
		});
	});
});

describe("missing argument typeof facts", () => {
	const checks = () =>
		require("../fixtures/javascript/one-pass-negated-typeof-undefined/typeof-checks.cjs");
	it("folds only actual Module owners with independent module hints and names", () => {
		expect(
			checks().checkOriginal(js("one-pass-negated-typeof-undefined"))
		).toEqual({
			profiles: 8,
			maps: 40,
			inactiveScript: 4
		});
	});
	it("retains other reads, initializer effects and disabled options", () => {
		expect(checks().checkGuards()).toEqual({
			profiles: 20,
			maps: 100,
			mapRefusals: 1
		});
	});
	it("rejects a nested walk and restores ordinary public processors", () => {
		expect(
			checks().checkRecovery(js("one-pass-negated-typeof-undefined"))
		).toEqual({
			mapped: true,
			parse: true,
			callback: true,
			nested: true,
			uncompressed: true
		});
	});
});

describe("already dropped strict directives", () => {
	it("folds a retained identity call in its actual Module owner", () => {
		const source = js("minify-unsafe-arrows-directives-header-comment");
		for (const module of [false, true]) {
			for (const mangle of [false, true]) {
				const options = {
					sourceType: /** @type {const} */ ("module"),
					module,
					mangle,
					compress: {}
				};
				const first = minify(source, options);
				expect(first).toContain("console.log(2,3,");
				expect(minify(first, { ...options, mangle: false })).toBe(first);
			}
		}
	});
	it("keeps the strict directive in an actual Script owner", () => {
		const first = minify(js("minify-unsafe-arrows-directives-header-comment"), {
			sourceType: "script",
			module: true,
			mangle: false,
			compress: { toplevel: true }
		});
		expect(first).toContain('"use strict"');
		expect(first).toContain("console.log(f(2),3,");
	});
	it("retains a return of a different binding", () => {
		const source = fs.readFileSync(
			path.join(
				__dirname,
				"../fixtures/javascript/minify-unsafe-arrows-directives-header-comment/readonly-other-read.mjs"
			),
			"utf8"
		);
		const first = minify(source, {
			sourceType: "module",
			mangle: false,
			compress: {}
		});
		expect(first).toContain("return globalValue");
		expect(first).toContain("console.log(f(2),");
	});
	it("preserves first and extra argument effects in order", () => {
		/** @param {string} code the fixture or its output @returns {string[]} its effects */
		const execute = (code) => {
			/** @type {string[]} */
			const effects = [];
			vm.runInNewContext(code, {
				console: {
					log: /** @type {(...values: (string | number | boolean)[]) => number} */ (
						(...values) => effects.push(values.map(String).join(" "))
					)
				},
				/** @param {string} label the observed argument @returns {number} its value */
				mark: (label) => {
					effects.push(`mark ${label}`);
					return 9;
				}
			});
			return effects;
		};
		/** @type {[string, string[]][]} */
		const cases = [
			["first-effect.mjs", ["mark first", "9 1 true"]],
			["extra-effect.mjs", ["mark extra", "2 1 true"]]
		];
		for (const [file, expected] of cases) {
			const source = fs.readFileSync(
				path.join(
					__dirname,
					"../fixtures/javascript/minify-unsafe-arrows-directives-header-comment",
					file
				),
				"utf8"
			);
			expect(execute(source)).toEqual(expected);
			expect(
				execute(
					minify(source, { sourceType: "module", compress: {}, mangle: true })
				)
			).toEqual(expected);
		}
	});
});

describe("statement joins after late declaration removal", () => {
	it("joins the newly adjacent expressions in one pass", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const first = minify(js("one-pass-constant-through-write"), options);
		expect(first).toBe(minify(first, { ...options, mangle: false }));
	});

	it("releases fresh wrapper state after a name counter throws", () => {
		const processor = new JavascriptMinifier();
		const source = js("one-pass-constant-through-write");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		expect(() =>
			minify(
				source,
				{
					...options,
					mangle: {
						nthIdentifier: {
							get() {
								throw new Error("late join counter failure");
							},
							reset() {},
							consider() {},
							sort() {}
						}
					}
				},
				processor
			)
		).toThrow("late join counter failure");
		expect(minify(source, options, processor)).toBe(minify(source, options));
	});

	it.each(["statement", "sequence"])(
		"keeps the other occurrence of a shared %s unchanged",
		(kind) => {
			const source = fs.readFileSync(
				path.join(
					__dirname,
					"../fixtures/javascript/one-pass-constant-through-write",
					`shared-${kind}.mjs`
				),
				"utf8"
			);
			/** @type {JavascriptPlugin} */
			const shared = {
				option: "compress",
				stage: -1,
				/** @param {import("../../lib/javascript/syntax-printer").ParsedTree} parsed the original tree */
				apply(parsed) {
					const { tree, program } = parsed;
					if (kind === "statement") {
						const exported = tree.field(0, Field.body, program);
						const fn = tree.field(0, Field.declaration, exported);
						const block = tree.field(0, Field.body, fn);
						const exit = tree.field(1, Field.body, block);
						const statement = tree.field(2, Field.body, program);
						tree.set(block, "body", [statement, exit]);
					} else {
						const first = tree.field(1, Field.body, program);
						const second = tree.field(5, Field.body, program);
						tree.set(
							second,
							"expression",
							tree.field(0, Field.expression, first)
						);
					}
				}
			};
			const processor = new javascript.syntax.SourceProcessor()
				.use(shared)
				.use(javascript.syntax.compressionPlugin)
				.use(javascript.syntax.manglePlugin);
			const options = {
				sourceType: /** @type {const} */ ("module"),
				module: true,
				compress: {},
				mangle: false
			};
			const result = processor.process(source, { ...options, mode: "minify" });
			expect(result.code).toMatchSnapshot();
			expect(result.code).toBe(minify(result.code, options));
		}
	);
});

describe("statement joins after unread return removal", () => {
	it("joins the retained template tail in one pass", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const first = minify(js("minify-returned-unread-template"), options);
		expect(first).toBe(minify(first, { ...options, mangle: false }));
	});

	it("restores the processor after a name counter throws", () => {
		const source = js("minify-returned-unread-template");
		const processor = new JavascriptMinifier();
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		expect(() =>
			minify(
				source,
				{
					...options,
					mangle: {
						nthIdentifier: {
							get() {
								throw new Error("tail join counter failure");
							},
							reset() {},
							consider() {},
							sort() {}
						}
					}
				},
				processor
			)
		).toThrow("tail join counter failure");
		expect(minify(source, options, processor)).toBe(minify(source, options));
	});

	it.each(["statement", "sequence"])(
		"keeps the other occurrence of a shared %s unchanged",
		(kind) => {
			const source = fs.readFileSync(
				path.join(
					__dirname,
					"../fixtures/javascript/minify-returned-unread-template",
					`shared-${kind}.mjs`
				),
				"utf8"
			);
			/** @type {JavascriptPlugin} */
			const shared = {
				option: "compress",
				stage: -1,
				/** @param {import("../../lib/javascript/syntax-printer").ParsedTree} parsed the original tree */
				apply(parsed) {
					const { tree, program } = parsed;
					const statement = tree.field(2, Field.body, program);
					const call = tree.field(0, Field.expression, statement);
					let fn = tree.field(0, Field.callee, call);
					if (tree.type(fn) === NodeType.ParenthesizedExpression) {
						fn = tree.field(0, Field.expression, fn);
					}
					const block = tree.field(0, Field.body, fn);
					if (kind === "statement") {
						const donor = tree.field(4, Field.body, program);
						const exit = tree.field(1, Field.body, block);
						tree.set(block, "body", [donor, exit]);
					} else {
						const donor = tree.field(3, Field.body, program);
						const first = tree.field(0, Field.body, block);
						tree.set(
							first,
							"expression",
							tree.field(0, Field.expression, donor)
						);
					}
				}
			};
			const processor = new javascript.syntax.SourceProcessor()
				.use(shared)
				.use(javascript.syntax.compressionPlugin)
				.use(javascript.syntax.manglePlugin);
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType: /** @type {"module" | "script"} */ (
					kind === "statement" ? "module" : "script"
				),
				module: kind !== "statement",
				compress: {},
				mangle: kind !== "statement"
			};
			expect(processor.process(source, options).code).toMatchSnapshot();
		}
	);
});

describe("nested literal-return calls", () => {
	it("folds retained local call arguments in one pass", () => {
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const first = minify(
			js(
				"folding-a-var-set-after-calls-should-fold-a-constant-set-after-calls-that-reach-8"
			),
			options
		);
		expect(first).toBe(minify(first, { ...options, mangle: false }));
	});

	it("restores the processor after a name counter throws", () => {
		const source = js(
			"folding-a-var-set-after-calls-should-fold-a-constant-set-after-calls-that-reach-8"
		);
		const processor = new JavascriptMinifier();
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		expect(() =>
			minify(
				source,
				{
					...options,
					mangle: {
						nthIdentifier: {
							get() {
								throw new Error("local call counter failure");
							},
							reset() {},
							consider() {},
							sort() {}
						}
					}
				},
				processor
			)
		).toThrow("local call counter failure");
		expect(minify(source, options, processor)).toBe(minify(source, options));
	});

	it.each(["different-bindings", "same-binding"])(
		"preserves values from a call shared across %s",
		(kind) => {
			const source = fs.readFileSync(
				path.join(
					__dirname,
					"../fixtures/javascript/folding-a-var-set-after-calls-should-fold-a-constant-set-after-calls-that-reach-8",
					`shared-${kind}.mjs`
				),
				"utf8"
			);
			/** @type {JavascriptPlugin} */
			const shared = {
				option: "compress",
				stage: -1,
				/** @param {{ tree: Tree, program: number }} parsed the original tree */
				apply(parsed) {
					const { tree, program } = parsed;
					/** @param {number} statement a function invocation statement */
					const bodyOf = (statement) => {
						const call = tree.field(0, Field.expression, statement);
						const grouped = tree.field(0, Field.callee, call);
						const fn = tree.field(0, Field.expression, grouped);
						return tree.field(0, Field.body, fn);
					};
					const left = bodyOf(tree.field(1, Field.body, program));
					const right =
						kind === "different-bindings"
							? bodyOf(tree.field(3, Field.body, program))
							: bodyOf(tree.field(3, Field.body, left));
					const first = tree.field(
						0,
						Field.expression,
						tree.field(2, Field.body, left)
					);
					const second = tree.field(
						0,
						Field.expression,
						tree.field(kind === "different-bindings" ? 2 : 0, Field.body, right)
					);
					const count = tree.fieldCount(Field.arguments, second);
					const args = Array.from({ length: count }, (_, i) =>
						tree.field(i, Field.arguments, second)
					);
					const donor = tree.field(1, Field.arguments, first);
					expect(args[1]).not.toBe(donor);
					args[1] = donor;
					tree.set(second, "arguments", args);
					expect(tree.field(1, Field.arguments, second)).toBe(donor);
				}
			};
			const processor = new javascript.syntax.SourceProcessor()
				.use(shared)
				.use(javascript.syntax.compressionPlugin)
				.use(javascript.syntax.manglePlugin);
			const result = processor.process(source, {
				mode: "minify",
				sourceType: "module",
				module: true,
				compress: {},
				mangle: false
			});
			expect(result.code).toMatchSnapshot();
		}
	);
});
