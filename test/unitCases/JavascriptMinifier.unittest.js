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
