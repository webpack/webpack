"use strict";

const { fixture } = require("../../helpers/fixture");
const supportsOptionalChaining = require("../../helpers/supportsOptionalChaining");
const supportsClassFields = require("../../helpers/supportsClassFields");

// cspell:ignore binop, fnames, propmangle, fargs, domprops, argnames, nondeferred, loopcontrol, Defun, defun, NOINLINE, Funarg, unmangleable, Unmangleable, thedef, funs
// cspell:ignore fnames effectful microfront bazbaz
// cspell:ignore argnames, bcatch, bfinally, argname, truenull
// cspell:ignore AAAWA MAAH EAAI EAAIA EAAGC ACAA IAAYC EAAWC IAAIC CAAI IAAK EAAE
// cspell:ignore endline, endcol, endpos, nlb, thedef, ymgsid, dgimsy, elta

const vm = require("vm");
const acorn = require("acorn");
const { estree } = require("../../helpers/javascriptParse");
const { createUnicode } = require("../../../lib/javascript/syntax").printer;
const {
	behaviorOf,
	runsModules
} = require("../../helpers/syntaxInvariants/javascript");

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

describe("finalized empty statement plans", () => {
	it("should join declarations across empty export lists and retain mappings", () => {
		const source = fixture("javascript", "minify-finalized-empty-export-lists");
		const options = {
			compress: {},
			mangle: false,
			sourceType: /** @type {const} */ ("module"),
			module: true,
			ecma: 2015
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("let b=2,c=3;");
		expect(minifyOnePass(code, options).code).toBe(code);
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			minifyOnePass(source, {
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe(code);
		const segments = decodeLine(mapped.map.mappings);
		expect(segments.get(code.indexOf("b=2"))).toEqual([2, 4]);
		expect(segments.get(code.indexOf("c=3"))).toEqual([4, 4]);
	});
});

describe("finalized statement expression edges", () => {
	it.each([
		"webpack-parser-acorn-override-fast-path-gates-executes-no-base-parser-prototype",
		"one-pass-labeled-switch-running-nothing",
		"prettier-tests-format-js-conditional-expression-comments-js-b28c150dfcba",
		"one-pass-label-dropped-over-a-block-ending-in-nothing",
		"minify-one-pass-labeled-vars-and-exit-chains",
		"one-pass-labeled-switch-as-if",
		"parser-object-api-source",
		"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-8",
		"prettier-tests-format-js-multiparser-css-styled-components-js-38badb58a9c9",
		"prettier-tests-format-js-chain-expression-test-4-js-344e5d5749e8",
		"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-609",
		"prettier-tests-format-js-comments-closure-typecast-issue-4124-js-95942cf1a99e",
		"one-pass-minify-drops-a-label-whose-jumps-all-go",
		"one-pass-unread-tail-return",
		"one-pass-dead-updates"
	])("should settle compression boundaries in %s", (name) => {
		const source = fixture("javascript", name);
		const options = {
			compress: {},
			mangle: true,
			sourceType: /** @type {const} */ ("module"),
			module: true
		};
		const { code } = minifyOnePass(source, options);
		expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(code);
	});

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		for (const mangle of [false, true]) {
			it.each([
				"minify-finalized-mixed-declaration-edges",
				"minify-finalized-wrapper-expression-edges",
				"minify-finalized-partial-guard-edges"
			])(
				`should retain expression edges in %s for ${sourceType} with mangle ${mangle}`,
				(name) => {
					const source = fixture("javascript", name);
					const options = {
						compress: { toplevel: true },
						mangle,
						sourceType,
						module: sourceType === "module"
					};
					const { code } = minifyOnePass(source, options);
					expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
						code
					);
					if (sourceType === "script" || runsModules()) {
						const original = behaviorOf(
							source,
							sourceType === "module"
						).transcript;
						expect(original).toBeDefined();
						expect(behaviorOf(code, sourceType === "module").transcript).toBe(
							original
						);
					}
				}
			);
		}
	}

	it("should retain source positions of mixed declaration effects", () => {
		const source = fixture(
			"javascript",
			"minify-finalized-mixed-declaration-edges"
		);
		const options = {
			compress: { toplevel: true },
			mangle: false,
			sourceType: /** @type {const} */ ("module"),
			module: true
		};
		const { code } = minifyOnePass(source, options);
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			minifyOnePass(source, { ...options, source: "input.js", content: source })
		);
		expect(mapped.code).toBe(code);
		const segments = decodeLine(mapped.map.mappings);
		for (const value of ['"var-tail"', '"let-head"']) {
			const before = source.slice(0, source.indexOf(value)).split("\n");
			expect(segments.get(code.indexOf(value))).toEqual([
				before.length - 1,
				before[before.length - 1].length
			]);
		}
	});

	it("should retain statement scopes, references, ASI, directives and notices", () => {
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			for (const name of [
				"minify-behavior-es5-asi-and-regexp",
				"minify-behavior-es5-reference-receivers",
				"minify-finalized-empty-directive-notice-guards"
			]) {
				const source = fixture("javascript", name);
				const { code } = minifyOnePass(source, {
					compress: { toplevel: true },
					mangle: false,
					sourceType,
					module: sourceType === "module",
					format: { comments: "all" }
				});
				if (name === "minify-finalized-empty-directive-notice-guards") {
					expect(code).toContain("@license retained-empty-branch");
					expect(code).toContain("@license retained-empty-semicolon");
				}
				if (sourceType === "script" || runsModules()) {
					const original = behaviorOf(
						source,
						sourceType === "module"
					).transcript;
					expect(original).toBeDefined();
					expect(behaviorOf(code, sourceType === "module").transcript).toBe(
						original
					);
				}
			}
		}
	});
});

describe("placed variable naming", () => {
	it.each([
		[
			"one-pass-moved-var-keeps-caller-param-name",
			"true true\nA A\nA\ntrue true\nB B\nB"
		],
		[
			"one-pass-moved-vars-keep-each-other-and-caller-param-name",
			"true true\ntrue true\nA A\nA\ntrue true\ntrue true\nB B\nB"
		],
		[
			"one-pass-moved-vars-of-two-functions-keep-clear-of-each-other",
			"true true\ntrue true\nA A\nA\ntrue true\ntrue true\nB B\nB"
		],
		[
			"one-pass-second-moved-var-keeps-first-name",
			"true true\ntrue true\nA A\nA\ntrue true\ntrue true\nB B\nB"
		],
		[
			"one-pass-two-moved-vars-share-caller",
			"true true\nfalse false\nA A\nA\ntrue true\nfalse false\nB B\nB"
		]
	])(
		"should name moved variables after retained caller bindings in %s",
		(name, expected) => {
			const source = fixture("javascript", name);
			const options = { compress: {}, mangle: true, module: true };
			const first = minifyOnePass(source, options).code;
			const next = minifyOnePass(first, { ...options, compress: false }).code;
			expect(next).toBe(first);
			for (const program of [source, first, next]) {
				expect(runProgram(program)).toBe(expected);
			}
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(first);
		}
	);
});

for (const sourceType of /** @type {const} */ (["script", "module"])) {
	describe(`committed native call sizes (${sourceType})`, () => {
		const goalTest = sourceType === "module" && !runsModules() ? it.skip : it;
		goalTest.each([
			"one-pass-minify-of-statement-sequences-should-print-a-number-an-unread-assignment-sets",
			"one-pass-minify-family-s-round-8-should-keep-a-moved-function-or-a-folded-value-12",
			"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-664"
		])("should size committed native calls in %s", (name) => {
			const source = fixture("javascript", name);
			for (const mangle of [false, true]) {
				const options = {
					compress: {},
					mangle,
					module: sourceType === "module",
					sourceType
				};
				const { code } = minifyOnePass(source, options);
				expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
					code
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

		goalTest.each([
			"one-pass-minify-of-statement-sequences-should-print-a-number-an-unread-assignment-sets",
			"one-pass-minify-family-s-round-8-should-keep-a-moved-function-or-a-folded-value-12",
			"minify-native-number-abrupt-controls",
			"minify-native-number-abrupt-replacement",
			"minify-native-number-negative-noninteger-excluded",
			"minify-repeated-precision-string-guards",
			"minify-committed-native-concat-replacement"
		])("should keep native call effects and guards in %s", (name) => {
			const source = fixture("javascript", name);
			const expected = behaviorOf(source, sourceType === "module").transcript;
			expect(expected).not.toBeUndefined();
			for (const mangle of [false, true]) {
				const options = {
					compress: { toplevel: true, pure_getters: false },
					mangle,
					module: sourceType === "module",
					sourceType
				};
				const { code } = minifyOnePass(source, options);
				expect(behaviorOf(code, sourceType === "module").transcript).toBe(
					expected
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
}

describe("folded binding delete aliases", () => {
	it.each(["minify-name-aliases-one-list", "one-pass-this-alias"])(
		"should drop aliases whose binding deletes already folded in %s",
		(name) => {
			const source = fixture("javascript", name);
			const options = {
				compress: {},
				mangle: true,
				module: false,
				sourceType: /** @type {const} */ ("script")
			};
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
				code
			);
		}
	);
});

describe("lexical aliases before initialization", () => {
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should collapse a lexical alias after dropping its unread tail (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-unread-tail-lexical-collapse"
				);
				const invocations = require("fs").readFileSync(
					require.resolve("../../fixtures/javascript/minify-unread-tail-lexical-collapse/invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invocations,
					moduleGoal
				).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const compress of [
						{ toplevel: true },
						{ toplevel: true, unused: false },
						{ toplevel: true, side_effects: false },
						{ toplevel: true, collapse_vars: false },
						{ defaults: false },
						{
							defaults: false,
							toplevel: true,
							unused: true,
							side_effects: true,
							collapse_vars: true
						},
						false
					]) {
						const options = { compress, mangle: false, module, sourceType };
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, options).code;
						expect(
							behaviorOf(code + "\n" + invocations, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(next + "\n" + invocations, moduleGoal).transcript
						).toBe(expected);
						if (
							typeof compress === "object" &&
							compress.unused !== false &&
							compress.side_effects !== false &&
							compress.collapse_vars !== false &&
							(compress.defaults !== false || compress.collapse_vars === true)
						) {
							expect(code).toContain("let b=b");
							expect(next).toBe(code);
						}
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
	}
});

describe("syntax-printer", () => {
	it("should ignore keyword text when a false loop's terminal jump disappears", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-exit-word-loop-positive");
		const options = { ecma: 2020, compress: {}, mangle: false, module: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).not.toContain("do{");
		expect(runProgram(plain + ";console.log(run());")).toBe("continue");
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
		expect(segments.get(mapped.code.indexOf("events.push"))).toEqual([
			0,
			source.indexOf("events.push")
		]);
		expect(segments.get(mapped.code.indexOf("continue") - 1)).toEqual([
			0,
			source.indexOf('"continue"')
		]);
		const dropped = fixture("javascript", "minify-exit-word-loop-printed-jump");
		const kept = minifyOnePass(dropped, options).code;
		expect(kept).not.toContain("do{");
		const calls = ";console.log(run(true),run(false));";
		expect(runProgram(kept + calls)).toBe(runProgram(dropped + calls));
	});

	it("should map a run of exits printed as one `||` guard", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-merged-exit-guard-count");
		const options = { ecma: 2020, compress: {}, mangle: false, module: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("foo||bar||baz||baa||(console.log(");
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
		let from = source.indexOf("function g");
		let at = mapped.code.indexOf("function g");
		// The second `console` is the body's, past the `(` the guard opened.
		for (const text of ["foo", "bar", "baa", "console", "console"]) {
			const index = source.indexOf(text, from);
			const lineStart = source.lastIndexOf("\n", index) + 1;
			const line = source.slice(0, lineStart).split("\n").length - 1;
			expect(segments.get(mapped.code.indexOf(text, at))).toEqual([
				line,
				index - lineStart
			]);
			from = index + 1;
			at = mapped.code.indexOf(text, at) + 1;
		}
	});

	it("should map nested negated guards printed as one `||` run", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-nested-negated-guards");
		const options = { compress: {}, mangle: false };
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toContain("first()||second()||third()||effect()");
		expect(mapped.code).toBe(minifyOnePass(source, options).code);
		const segments = decodeLine(mapped.map.mappings);
		const guards = source.split("\n")[1];
		for (const text of ["first()", "second()", "third()", "effect()"]) {
			expect(segments.get(mapped.code.indexOf(text))).toEqual([
				1,
				guards.indexOf(text)
			]);
		}
		// What follows the guards keeps its place.
		expect(segments.get(mapped.code.indexOf("for("))).toEqual([3, 0]);
	});

	it("should map a function printed in place of one forwarding to it", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-forwarder-keeping-function-names"
		);
		const options = { compress: {}, mangle: false };
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toContain("wrapper=function(value){try{");
		expect(mapped.code).toBe(minifyOnePass(source, options).code);
		const segments = decodeLine(mapped.map.mappings);
		const lines = source.split("\n");
		// The body's text is the declaration's; what follows it keeps its place.
		for (const [text, line] of /** @type {[string, number][]} */ ([
			["value.check", 3],
			["value.size", 5],
			["wrapper.name", 10]
		])) {
			expect(segments.get(mapped.code.indexOf(text))).toEqual([
				line,
				lines[line].indexOf(text)
			]);
		}
		// The arguments passed on print nowhere, so nothing maps to them.
		expect([...segments.values()].filter(([line]) => line === 8)).toEqual([]);
	});

	it("should settle switch tests without moving its selected argument read", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const options = { ecma: 2020, compress: {}, mangle: false, module: false };
		const source = fixture("javascript", "minify-settled-switch-positive");
		const plain = minifyOnePass(source, options).code;
		expect(plain).toBe("let i=1;console.log(i);");
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe(plain);
		expect(
			decodeLine(mapped.map.mappings).get(mapped.code.indexOf("console"))
		).toEqual([0, source.lastIndexOf("console")]);
		const change = fixture(
			"javascript",
			"minify-settled-switch-external-write"
		);
		for (const name of [
			"positive",
			"effectful-discriminant-external-write",
			"effectful-earlier-case-external-write"
		]) {
			const original = fixture("javascript", `minify-settled-switch-${name}`);
			for (const code of [original, minifyOnePass(original, options).code]) {
				/** @type {string[]} */
				const lines = [];
				const sandbox = { console: {} };
				const context = vm.createContext(sandbox);
				context.change = () => vm.runInContext(change, context);
				/**
				 * @param {string | number} value the selected argument
				 * @returns {void}
				 */
				const record = (value) => {
					lines.push(String(value));
				};
				Object.defineProperty(sandbox.console, "log", {
					get() {
						vm.runInContext(change, context);
						return record;
					}
				});
				vm.runInContext(code, context);
				expect(lines).toEqual(["9"]);
			}
		}
	});

	it("should fold calls reading committed captured constants", () => {
		const source = fixture("javascript", "minify-let-read-in-function");
		const expected = '["ReferenceError","ReferenceError",12,12,12,12]';
		expect(runProgram(source)).toBe(expected);
		for (const mangle of [false, true]) {
			const options = { compress: {}, mangle, module: true };
			const first = minifyOnePass(source, options).code;
			expect(minifyOnePass(first, { ...options, mangle: false }).code).toBe(
				first
			);
			expect(runProgram(first)).toBe(expected);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(first);
		}
		for (const compress of [
			{ evaluate: false },
			{ reduce_vars: false },
			{ defaults: false }
		]) {
			const code = minifyOnePass(source, {
				compress,
				mangle: false,
				module: true
			}).code;
			expect(code).toContain("function read(){return 6}return read()+read()");
			expect(runProgram(code)).toBe(expected);
		}
	});

	it("should retain implicit undefined paths without admitting newly printed expressions", () => {
		const options = { compress: {}, mangle: true, module: true };
		for (const { name, expected, retained } of [
			{
				name: "minify-negated-equality-swapped-branches",
				expected:
					"undefined B\nundefined B\nB undefined\nB undefined\nundefined B 1\n1",
				retained: 'return"B"'
			},
			{
				name: "minify-guard-folded-string",
				expected: "done\ntrue 1",
				retained: "function "
			},
			{
				name: "one-pass-straight-values-return",
				expected: "1.5\n4\n3\n1.5 1.5 3 1 2\n6",
				retained: "return 3/2"
			}
		]) {
			const source = fixture("javascript", name);
			const first = minifyOnePass(source, options).code;
			const next = minifyOnePass(first, { ...options, mangle: false }).code;
			expect(next).toBe(first);
			expect(first).toContain(retained);
			for (const program of [source, first, next]) {
				expect(runProgram(program)).toBe(expected);
			}
		}
	});

	it("should retain typeof for values that may be host objects", () => {
		const options = {
			compress: { pure_getters: false },
			mangle: false,
			module: false
		};
		for (const { name, retained, expected } of [
			{
				name: "minify-typeof-late-unbound-and-primitive-values",
				retained: [
					"return[typeof value>",
					",typeof value<",
					"typeof R600_MISSING>"
				],
				expected: [
					"true,false false,true",
					"true false [[true,false],[false,true],[false,true],[false,true],[false,true],[false,true],[false,true]]"
				].join("\n")
			},
			{
				name: "minify-typeof-late-getter-order-valueOf-and-host-type",
				retained: ["typeof holder.item>", "typeof document.all>"],
				expected: "false true get,get"
			},
			{
				name: "minify-typeof-late-typeof-tdz-still-throws",
				retained: ["typeof value>"],
				expected: "ReferenceError"
			}
		]) {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			const next = minifyOnePass(code, options).code;
			expect(next).toBe(code);
			// Node cannot construct a host object whose typeof is "undefined".
			for (const printed of [code, next]) {
				for (const text of retained) expect(printed).toContain(text);
			}
			for (const program of [source, code, next]) {
				expect(runProgram(program)).toBe(expected);
				/** @type {string[]} */
				const lines = [];
				vm.runInNewContext(program, {
					globalThis: undefined,
					console: {
						log: /** @type {<T>(...values: T[]) => number} */ (
							(...values) => lines.push(values.map(String).join(" "))
						)
					}
				});
				expect(lines.join("\n")).toBe(expected);
			}
		}
	});

	it("should fold the length of an object's enumerated keys in one pass", () => {
		const source = fixture(
			"javascript",
			"javascript-minifier-printing-a-syntax-tree-should-print-object-keys-values-and"
		);
		const options = { compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toBe('console.log("a",1);');
		expect(minifyOnePass(code, options).code).toBe(code);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		for (const name of [
			"javascript-minifier-printing-a-syntax-tree-should-print-object-keys-values-and-3",
			"javascript-minifier-printing-a-syntax-tree-should-print-object-keys-values-and-4",
			"one-pass-indexed-object-keys"
		]) {
			const guarded = fixture("javascript", name);
			for (const compress of [{}, { pristineGlobals: false }]) {
				const printed = minifyOnePass(guarded, {
					compress,
					mangle: false
				}).code;
				expect(runProgram(printed)).toBe(runProgram(guarded));
			}
		}
		expect(
			minifyOnePass(source, { ...options, format: { comments: "all" } }).code
		).toContain("Object.keys({a:1}/*d*/).length");
	});

	it("should shorten typeof comparisons after a local alias prints its literal", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-typeof-late-unbound-and-primitive-values"
		);
		const options = {
			ecma: 2020,
			compress: { pure_getters: false },
			mangle: false,
			module: false
		};
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("typeof value>");
		expect(plain).toContain("typeof R600_MISSING>");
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
		expect(segments.get(mapped.code.indexOf("R600_MISSING"))).toEqual([
			0,
			source.indexOf("R600_MISSING")
		]);
		expect(segments.get(mapped.code.indexOf("typeof value") + 7)).toEqual([
			0,
			source.indexOf("typeof value") + 7
		]);
	});

	it("should use the primitive left value of a final returned addition", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-returned-known-left-literal");
		const options = {
			compress: {
				defaults: false,
				collapse_vars: true,
				dead_code: true,
				unused: true
			},
			mangle: false,
			module: false
		};
		const plain = minifyOnePass(source, options).code;
		expect(plain).toBe(
			"function f10(x){return 8}function f11(x){var b=3;return 5+--b}"
		);
		const calls = ";console.log(f10(),f11());";
		expect(runProgram(plain + calls)).toBe(runProgram(source + calls));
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
		expect(segments.get(mapped.code.indexOf("5+--b"))).toEqual([2, 34]);
		expect(segments.get(mapped.code.indexOf("--b"))).toEqual([2, 56]);
		expect(segments.get(mapped.code.indexOf("--b") + 2)).toEqual([2, 58]);
	});

	it("should use a positive guard before a shared returned receiver", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-negated-shared-exit-positive");
		const options = { compress: true, mangle: false, ecma: 2020 };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("return flag&&(");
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
		expect(segments.get(mapped.code.indexOf("flag&&"))).toEqual([
			0,
			source.indexOf("!flag") + 1
		]);
	});

	it("should join dead loop declarations without losing their bindings or locations", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-dead-var-loop-joined");
		const options = { ecma: 2020, compress: {}, mangle: true, module: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toBe("var se=[1,2],a;");
		const read = ';console.log(se.join(","),typeof a);';
		expect(runProgram(plain + read)).toBe(runProgram(source + read));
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
		expect(segments.get(mapped.code.indexOf("se"))).toEqual([0, 9]);
		expect(segments.get(mapped.code.indexOf("1"))).toEqual([0, 15]);
		expect(segments.get(mapped.code.indexOf("2"))).toEqual([0, 18]);
		expect(segments.get(mapped.code.lastIndexOf("a"))).toEqual([0, 36]);
	});

	it("should join valued returns past assignments that print nothing", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-valued-return-late-valued-return-chain"
		);
		const options = { ecma: 2020, compress: {}, mangle: false, module: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("return value===0?null:value>2?4:5");
		expect(plain).not.toContain("result");
		const calls = ";console.log(choose(0),choose(1),choose(3));";
		expect(runProgram(plain + calls)).toBe(runProgram(source + calls));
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
		for (const token of ["value===0", "null"]) {
			expect(segments.get(mapped.code.indexOf(token))).toEqual([
				0,
				source.indexOf(token)
			]);
		}
		const guards = fixture("javascript", "minify-valued-return-guards");
		const expectedGuards =
			"[null,5,4]\nnull 5 outer,early,outer,test,no\nouter boom outer\ntail boom outer,test\n4 valueOf\nnull 4 initializer\nnull 4 finally:0,finally:3\n4\ntrue ";
		expect(runProgram(guards)).toBe(expectedGuards);
		expect(runProgram(minifyOnePass(guards, options).code)).toBe(
			expectedGuards
		);
	});

	it("should lower a null arm only where a logical expression reads its truth", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-truth-null-original");
		const options = { compress: { ecma: 2020 }, ecma: 2020, mangle: true };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toContain("!~a&&(b+=a)");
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
		expect(segments.get(mapped.code.indexOf("~a"))).toEqual([4, 35]);
		expect(segments.get(mapped.code.indexOf("b+=a"))).toEqual([4, 47]);
		expect(segments.get(mapped.code.indexOf("console"))).toEqual([8, 8]);
	});

	it("should retain the assignment value before unread nullish fallback", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-unread-nullish-original");
		const options = {
			compress: { ecma: 2020 },
			ecma: 2020,
			mangle: true,
			module: false
		};
		const plain = minifyOnePass(source, options).code;
		expect(plain).toBe("var a;(a=_a)??b;");
		for (const value of ["null", "4"]) {
			const setup = `var _a=${value},b=7;`;
			const read = ";console.log(a);";
			expect(runProgram(setup + plain + read)).toBe(
				runProgram(setup + source + read)
			);
		}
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
		expect(segments.get(mapped.code.indexOf("(a=") + 1)).toEqual([0, 8]);
		expect(segments.get(mapped.code.indexOf("_a"))).toEqual([0, 12]);
		expect(segments.get(mapped.code.lastIndexOf("b"))).toEqual([0, 30]);
	});

	it("should retain effects before equal constant conditional values", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-common-conditional-shared-value-after-folded-inner-conditional"
		);
		const options = {
			ecma: 2020,
			compress: {
				defaults: false,
				conditionals: true,
				evaluate: true,
				side_effects: true
			},
			mangle: false,
			module: false
		};
		const plain = minifyOnePass(source, options).code;
		expect(plain).not.toContain("?");
		expect(plain).toContain("flag||effect()");
		const calls =
			";console.log(choose(true,()=>{throw Error()}),choose(false,()=>false));";
		expect(runProgram(plain + calls)).toBe(runProgram(source + calls));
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
		expect(segments.get(mapped.code.indexOf("effect()"))).toEqual([0, 48]);
		expect(segments.get(mapped.code.lastIndexOf("same") - 1)).toEqual([0, 41]);
		const guards = fixture("javascript", "minify-common-conditional-guards");
		const expectedGuards =
			"same same test:true,test:false,effect\ntest boom test\nsame\neffect boom effect\n3 test,get,set:3\n3 test,valueOf\ncoerce boom test,valueOf\nsame receiver\n1 2 2 ";
		expect(runProgram(guards)).toBe(expectedGuards);
		expect(runProgram(minifyOnePass(guards, options).code)).toBe(
			expectedGuards
		);
	});

	it.each([
		[
			"minify-repeated-member-array-return-swc",
			{
				compress: {
					defaults: false,
					if_return: true,
					module: false,
					passes: 10
				},
				mangle: false
			},
			false,
			144
		],
		[
			"minify-repeated-member-array-return-oxc",
			{
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				module: false,
				ecma: 2020
			},
			true,
			142
		]
	])(
		"should join a repeated member store into an array return in %s",
		(name, options, joined, maxGzip) => {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			if (!joined) {
				expect(code).not.toContain("return arguments[0]=1,[");
			} else {
				expect(code).toContain("return arguments[0]=1,[");
			}
			expectGzipAtMost(code, maxGzip);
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

	it("should retain constructor alias export separators", () => {
		const source = fixture(
			"javascript",
			"minify-constructor-export-pair-aliases"
		);
		const options = {
			compress: {
				defaults: true,
				unused: true,
				reduce_vars: false,
				passes: 10
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		const normalized = minifyOnePass(code, {
			compress: false,
			mangle: false,
			module: false,
			format: { comments: false, shorthand: true }
		}).code;
		expect(normalized).toContain(
			"out.FunctionAlias=FunctionAlias;out.functionAlias="
		);
		expectGzipAtMost(normalized, 180);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const direct = fixture(
			"javascript",
			"minify-constructor-export-pair-direct"
		);
		const directOptions = {
			compress: { defaults: true, toplevel: true, passes: 10 },
			mangle: false
		};
		const kept = minifyOnePass(direct, directOptions).code;
		expectGzipAtMost(kept, 215);
		expect(
			minifyOnePass(direct, {
				...directOptions,
				source: "input.js",
				content: direct
			}).code
		).toBe(kept);
	});

	it("should retain a mixed OR negation before another condition", () => {
		const source = fixture("javascript", "minify-mixed-or-negation");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("que||!(foo&&bar)");
		expectGzipAtMost(code, 82);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should repeat undefined for adjacent empty-array missing read arguments", () => {
		const source = fixture("javascript", "minify-repeated-missing-array-reads");
		const options = {
			compress: {
				defaults: true,
				toplevel: true,
				unused: false,
				dead_code: false,
				passes: 10
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("[][-1]");
		expect(code).not.toContain("[][[]]");
		expectGzipAtMost(code, 65);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const setup = fixture(
			"javascript",
			"minify-repeated-missing-array-read-setup"
		);
		expect(runProgram(setup + code)).toBe(runProgram(setup + source));
	});

	it("should keep dynamic import specifiers quoted beside templates", () => {
		const JavascriptParser = require("../../../lib/javascript/JavascriptParser");
		const { Field } = require("../../../lib/javascript/syntax").parser;
		/**
		 * @param {string} program the parsed program
		 * @returns {(string | undefined)[]} statically resolved import requests
		 */
		const requests = (program) => {
			const parser = new JavascriptParser("auto");
			/** @type {(string | undefined)[]} */
			const found = [];
			parser.hooks.importCall.tap(
				{ name: "ImportSourceTest", path: true },
				(path, node) => {
					const value = parser.evaluateExpression(
						path.field(0, Field.source, node)
					);
					expect(value.isString()).toBe(true);
					expect(value.couldHaveSideEffects()).toBe(false);
					found.push(value.string);
					return true;
				}
			);
			parser.parse(
				program,
				/** @type {import("../../../lib/module/Parser").ParserState} */ ({
					source: program
				})
			);
			return found;
		};
		for (const { name, options } of [
			{
				name: "minify-dynamic-import-template-1",
				options: {
					compress: { passes: 2, ecma: 2020 },
					mangle: true,
					module: false,
					ecma: 2020
				}
			},
			{
				name: "minify-dynamic-import-template-2",
				options: {
					compress: { passes: 2, ecma: 2020 },
					mangle: true,
					module: true,
					ecma: 2020
				}
			},
			{
				name: "minify-dynamic-import-template-3",
				options: {
					compress: { passes: 2, ecma: 2020 },
					mangle: true,
					module: false,
					ecma: 2020
				}
			}
		]) {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			expect(code).not.toContain("import(`");
			expect(requests(code)).toEqual(requests(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
			for (const format of [
				{ quoteStyle: 1 },
				{ quoteStyle: 2 },
				{ quoteStyle: 3 },
				{ templateLiteral: false },
				{ semicolons: false }
			]) {
				const printed = minifyOnePass(source, { ...options, format }).code;
				expect(printed).not.toContain("import(`");
				expect(requests(printed)).toEqual(requests(source));
			}
		}
		const alone = fixture("javascript", "minify-dynamic-import-template-only");
		expect(
			minifyOnePass(alone, { compress: {}, ecma: 2020 }).code
		).not.toContain("import(`");
		const guards = fixture(
			"javascript",
			"minify-dynamic-import-template-specifiers"
		);
		const options = {
			compress: {},
			mangle: false,
			module: true,
			ecma: 2020,
			format: { comments: "all" }
		};
		const { code } = minifyOnePass(guards, options);
		for (const text of [
			"from`",
			"require(`",
			"resolve(`",
			"new URL(`",
			"new Worker(`"
		])
			expect(code).not.toContain(text);
		expect(code).toContain("webpackChunkName");
		expect(
			minifyOnePass(guards, { ...options, source: "input.js", content: guards })
				.code
		).toBe(code);
	});

	it.each([
		[
			"minify-repeated-var-call-boundaries-swc",
			{
				compress: { defaults: true, passes: 10 },
				mangle: { toplevel: true }
			}
		],
		[
			"minify-repeated-var-call-boundaries-oxc",
			{
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				module: false,
				ecma: 2020
			}
		]
	])(
		"should preserve repeated local var/call boundaries in %s",
		(name, options) => {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			const normalized = minifyOnePass(code, {
				compress: false,
				mangle: false,
				module: false,
				format: { comments: false, shorthand: true }
			}).code;
			expectGzipAtMost(normalized, 65);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
			expect(runProgram(code)).toBe(runProgram(source));
		}
	);

	// Retain all four existing "call sequence gzip regressions" cases unchanged.

	it("should repeat native Number bounds beside the same retained callee", () => {
		const source = fixture("javascript", "minify-paired-number-bounds");
		for (const { options, maxGzip } of [
			{
				options: {
					compress: { passes: 2, ecma: 2020 },
					mangle: true,
					ecma: 2020
				},
				maxGzip: 70
			},
			{
				options: {
					compress: { defaults: false, evaluate: true, unsafe: true },
					mangle: false
				},
				maxGzip: 69
			}
		]) {
			const { code } = minifyOnePass(source, options);
			expect(code).toContain("console.log(Number.MIN_VALUE)");
			expect(code).not.toContain("5e-324");
			expectGzipAtMost(code, maxGzip);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
			// Equal node shapes must not reuse the previous source's pair.
			const unpaired = fixture(
				"javascript",
				"minify-paired-number-bounds-unpaired"
			);
			const later = minifyOnePass(unpaired, options).code;
			expect(later).toContain("5e-324");
			expect(later).not.toContain("Number.MIN_VALUE");
		}
	});

	it("should keep other Number reads and bound calls under their own guards", () => {
		const source = fixture("javascript", "minify-paired-number-bounds-guards");
		/** @type {ProcessOptions} */
		const options = {
			compress: { inline: false },
			mangle: false,
			ecma: 2020,
			format: { comments: "all" }
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("5e-324");
		expect(code).toContain("keep bound");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const replaced = fixture(
			"javascript",
			"minify-paired-number-bounds-replaced"
		);
		expect(runProgram(minifyOnePass(replaced, options).code)).toBe(
			runProgram(replaced)
		);
		if (supportsOptionalChaining()) {
			const optional = fixture(
				"javascript",
				"minify-paired-number-bounds-optional"
			);
			const printed = minifyOnePass(optional, options).code;
			expect(printed).toContain("5e-324");
			expect(runProgram(printed)).toBe(runProgram(optional));
		}
	});

	it("should honor native error options and call evaluation guards", () => {
		for (const { name, options, present, absent, behavior } of [
			{
				name: "minify-native-number-pristine-false-external-replacement",
				options: { compress: { pristineGlobals: false }, mangle: false },
				present: ["after-native"],
				absent: [],
				behavior: false
			},
			{
				name: "minify-native-number-dead-code-disabled",
				options: { compress: { dead_code: false }, mangle: false },
				present: ["kept-dead"],
				absent: [],
				behavior: true
			},
			{
				name: "minify-native-number-optional-unknown-callee",
				options: { compress: { toplevel: true }, mangle: false, ecma: 2020 },
				present: ["after-unknown-optional"],
				absent: [],
				behavior: true
			},
			{
				name: "minify-native-number-negative-noninteger-excluded",
				options: { compress: { toplevel: true }, mangle: false, ecma: 2020 },
				present: ["not-classified"],
				absent: [],
				behavior: true
			},
			{
				name: "minify-native-number-outer-getter-order",
				options: { compress: { toplevel: true }, mangle: false, ecma: 2020 },
				present: [],
				absent: ["unreached"],
				behavior: true
			},
			{
				name: "minify-native-number-drop-console-remains-removable",
				options: { compress: { drop_console: true }, mangle: false },
				present: ["after-drop-console"],
				absent: [],
				behavior: false
			},
			{
				name: "minify-native-number-pure-annotation-remains-removable",
				options: { compress: {}, mangle: false },
				present: ["after-pure"],
				absent: [],
				behavior: false
			},
			{
				name: "minify-native-number-pure-func-option-conservative",
				options: { compress: { pure_funcs: ["unrelated"] }, mangle: false },
				present: ["kept-pure-option"],
				absent: [],
				behavior: true
			},
			{
				name: "minify-native-number-private-property-not-native",
				options: { compress: {}, mangle: false, ecma: 2022 },
				present: ["after-private"],
				absent: [],
				behavior: true
			}
		]) {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			for (const text of present) expect(code).toContain(text);
			for (const text of absent) expect(code).not.toContain(text);
			if (behavior) expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
		const source = fixture(
			"javascript",
			"minify-native-number-pristine-false-external-replacement"
		);
		const setup = fixture("javascript", "minify-native-number-external-setup");
		const { code } = minifyOnePass(source, {
			compress: { pristineGlobals: false },
			mangle: false
		});
		expect(runProgram(setup + code)).toBe(runProgram(setup + source));
		expect(runProgram(setup + code)).toBe("external\nafter-native");
	});

	it("should retain methods returning conditional records", () => {
		const source = fixture("javascript", "minify-conditional-record-method");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("next(){");
		expectGzipAtMost(code, 217);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const unsafe = minifyOnePass(source, {
			...options,
			compress: { ...options.compress, unsafe_arrows: true, ecma: 2020 }
		}).code;
		expect(unsafe).toContain("next:()=>");
		expect(runProgram(unsafe)).toBe(runProgram(source));
	});

	it("should retain awaited methods without forcing unsafe arrows", () => {
		for (const { name, options, present, absent } of [
			{
				name: "minify-async-await-method-retention",
				options: {
					compress: {
						passes: 2,
						ecma: 2020
					},
					mangle: true,
					ecma: 2020
				},
				present: [
					"{async p(){return await x()}}.p()",
					"{*p(){return x()}}.p()"
				],
				absent: ["async()=>await x()"]
			},
			{
				name: "minify-async-await-method-retention",
				options: {
					compress: {
						unsafe_arrows: true,
						ecma: 2020
					},
					mangle: false,
					ecma: 2020
				},
				present: ["async()=>await x()"],
				absent: ["{async p(){return await x()}}.p()"]
			},
			{
				name: "minify-async-await-method-retention",
				options: {
					compress: {
						arrows: false
					},
					mangle: false,
					ecma: 2020
				},
				present: ["async p()", "return await x()"],
				absent: []
			},
			{
				name: "minify-async-await-method-original-arrow-stays-arrow",
				options: {
					compress: {},
					mangle: false,
					ecma: 2020
				},
				present: ["async()=>await x()"],
				absent: ["async p()"]
			},
			{
				name: "minify-async-await-method-async-return-without-await-stays-eligible",
				options: {
					compress: {},
					mangle: false,
					ecma: 2020
				},
				present: ["async()=>x()"],
				absent: ["async p()"]
			},
			{
				name: "minify-async-await-method-synchronous-method-stays-eligible",
				options: {
					compress: {},
					mangle: false,
					ecma: 2020
				},
				present: [],
				absent: []
			},
			{
				name: "minify-async-await-method-this-and-arguments-context",
				options: {
					compress: {},
					mangle: false,
					ecma: 2020
				},
				present: [],
				absent: []
			},
			{
				name: "minify-async-await-method-computed-key-evaluation",
				options: {
					compress: {},
					mangle: false,
					ecma: 2020
				},
				present: [],
				absent: []
			},
			{
				name: "minify-async-await-method-async-generator-existing-opt-out",
				options: {
					compress: {
						unsafe_arrows: true,
						ecma: 2020
					},
					mangle: false,
					ecma: 2020
				},
				present: ["async*p()"],
				absent: []
			},
			{
				name: "minify-async-await-method-proto-method-existing-opt-out",
				options: {
					compress: {
						unsafe_arrows: true,
						ecma: 2020
					},
					mangle: false,
					ecma: 2020
				},
				present: ["async __proto__()"],
				absent: []
			},
			{
				name: "minify-async-await-method-header-comment-existing-opt-out",
				options: {
					compress: {
						unsafe_arrows: true,
						ecma: 2020
					},
					mangle: false,
					ecma: 2020,
					format: {
						comments: true
					}
				},
				present: ["async p()"],
				absent: []
			}
		]) {
			const source = fixture("javascript", name);
			const { code } = minifyOnePass(source, options);
			for (const text of present) expect(code).toContain(text);
			for (const text of absent) expect(code).not.toContain(text);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
		const source = fixture("javascript", "minify-async-await-method-retention");
		const { code } = minifyOnePass(source, {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			ecma: 2020
		});
		expectGzipAtMost(code, 75);
	});

	it("should print a sequence's final boolean as a number only for its truth", () => {
		const source = fixture("javascript", "minify-truth-sequence-literal");
		const options = { ecma: 2020, module: false, compress: {}, mangle: true };
		const { code } = minifyOnePass(source, options);
		expect(code).toMatch(/push\([^)]*condition[^)]*\),0/);
		const control = fixture(
			"javascript",
			"minify-truth-sequence-negated-control"
		);
		const negated = minifyOnePass(control, {
			compress: {},
			mangle: false
		}).code;
		expect(negated).toContain("),0)");
		expect(runProgram(negated)).toBe(runProgram(control));
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const guards = fixture(
			"javascript",
			"minify-truth-sequence-literal-guards"
		);
		const guarded = minifyOnePass(guards, {
			compress: {
				defaults: false,
				booleans: true,
				side_effects: false,
				evaluate: false,
				dead_code: false,
				conditionals: false,
				loops: false,
				sequences: true
			},
			mangle: false,
			format: { comments: true }
		}).code;
		if (supportsOptionalChaining() && supportsClassFields()) {
			expect(runProgram(guarded)).toBe(runProgram(guards));
		}
	});

	it("should map optional-chain values and arguments after their stores go", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		for (const [name, positions] of /** @type {const} */ ([
			[
				"member-callee",
				[
					["o.f", 2, 22],
					["argument", 4, 16]
				]
			],
			[
				"getter-and-args",
				[
					["receiver.getter", 2, 22],
					["firstArg", 4, 16],
					["secondArg", 4, 28]
				]
			],
			[
				"parenthesized-member",
				[
					["component", 2, 23],
					["mode", 4, 6]
				]
			]
		])) {
			const source = fixture(
				"javascript",
				`minify-unread-optional-map-${name}`
			);
			const options = {
				ecma: 2020,
				module: false,
				compress: {},
				mangle: false
			};
			const mapped =
				/** @type {{ code: string, map: { mappings: string } }} */ (
					new SourceProcessor().process(source, {
						mode: "minify",
						...options,
						source: "input.js",
						content: source
					})
				);
			expect(mapped.code).toBe(minifyOnePass(source, options).code);
			const segments = decodeLine(mapped.map.mappings);
			for (const [needle, line, column] of positions) {
				expect(segments.get(mapped.code.indexOf(needle))).toEqual([
					line,
					column
				]);
			}
		}
	});

	it("should drop unread optional temporaries while retaining indirect calls", () => {
		const source = fixture("javascript", "minify-unread-optional-temporaries");
		const options = { ecma: 2020, module: false, compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("(0,receiver.getter)?.");
		expect(code).not.toContain("temporary=component()");
		if (supportsOptionalChaining()) {
			expect(runProgram(code)).toBe(runProgram(source));
		}
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should join class assignments only when creation cannot observe the binding", () => {
		const source = fixture("javascript", "minify-assigned-class-initializer");
		const options = { module: false, ecma: 2022, compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("let C=class");
		if (supportsClassFields()) {
			expect(runProgram(code)).toBe(runProgram(source));
			const guards = fixture(
				"javascript",
				"minify-assigned-class-initializer-guards"
			);
			expect(runProgram(minifyOnePass(guards, options).code)).toBe(
				runProgram(guards)
			);
		}
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should retain an assigned callee prefix before merging its calls", () => {
		const source = fixture("javascript", "minify-prefixed-merged-call");
		const options = { module: false, ecma: 2020, compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("wrapper(a?b:1)");
		expect(
			minifyOnePass(source, { ...options, compress: false }).code
		).toContain("?wrapper(b):wrapper(1)");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const guards = fixture("javascript", "minify-prefixed-merged-call-guards");
		if (supportsOptionalChaining()) {
			expect(runProgram(minifyOnePass(guards, options).code)).toBe(
				runProgram(guards)
			);
		}
	});

	it("should join settled function and class wrappers through their recorded placements", () => {
		const source = fixture("javascript", "minify-settled-function-wrapper");
		const options = { ecma: 2020, compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("a++,function(){}.toString()");
		expect(code).toContain("c+=1,function(){c=1+c}.toString()");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const wrapped = minifyOnePass(source, {
			...options,
			format: { webkit: true, wrapIife: true, wrapFuncArgs: true }
		}).code;
		expect(wrapped).toContain("(function(){}).toString()");
		expect(runProgram(wrapped)).toBe(runProgram(source));

		const classSource = fixture("javascript", "minify-settled-class-wrapper");
		const classOptions = {
			ecma: 2022,
			compress: { inline: false },
			mangle: false
		};
		const classCode = minifyOnePass(classSource, classOptions).code;
		expect(classCode).toContain("return class Named");
		if (supportsClassFields()) {
			expect(runProgram(classCode)).toBe(runProgram(classSource));
		}
		expect(
			minifyOnePass(classSource, {
				...classOptions,
				source: "input.js",
				content: classSource
			}).code
		).toBe(classCode);
	});

	it("should distinguish private Math members from native properties", () => {
		const source = fixture("javascript", "minify-native-math-private-members");
		const options = { ecma: 2022, compress: { inline: false }, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("**");
		if (supportsClassFields()) {
			expect(runProgram(code)).toBe(runProgram(source));
		}
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should keep a replaced Math object out of native constant powers", () => {
		const source = fixture(
			"javascript",
			"minify-native-math-constant-power-defines"
		);
		/** @type {Record<string, string>[]} */
		const variants = [{ Math: "bad" }, { "Math.pow": "bad" }];
		for (const global_defs of variants) {
			const options = { ecma: 2020, compress: { global_defs }, mangle: false };
			const { code } = minifyOnePass(source, options);
			expect(code).not.toContain("**");
			expect(runProgram(code)).toBe("throws TypeError");
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});

	it("should map both copies of a binary helper's primitive", () => {
		const source = fixture(
			"javascript",
			"minify-repeated-binary-helper-mappings"
		);
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const options = {
			compress: { toplevel: true },
			mangle: false,
			module: true
		};
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				...options,
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe("console.log(300/a,300/b);");
		expect(mapped.code).toBe(minifyOnePass(source, options).code);
		const segments = decodeLine(mapped.map.mappings);
		for (const at of [
			mapped.code.indexOf("300"),
			mapped.code.lastIndexOf("300")
		]) {
			expect(segments.get(at)).toEqual([0, source.indexOf("300")]);
		}
		expect(segments.get(mapped.code.indexOf("/a") + 1)).toEqual([
			0,
			source.indexOf("a)")
		]);
		expect(segments.get(mapped.code.indexOf("/b") + 1)).toEqual([
			0,
			source.indexOf("b)")
		]);
	});

	it("should retain product grouping without wrapping a converted unary operand", () => {
		const source = fixture(
			"javascript",
			"javascript-minifier-folds-numeric-identities-to-a-plus"
		);
		const options = { compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("console.log(y*(1*c/1),y*(+a*y),");
		expect(minifyOnePass(code, { compress: false, mangle: false }).code).toBe(
			code
		);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should retain owned product values and effects (${sourceType})`,
			() => {
				const fs = require("fs");
				const source = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-products.js"),
					"utf8"
				);
				const invoke = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-products-invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invoke,
					moduleGoal
				).transcript;
				expect(expected).toContain("late number number 6");
				expect(expected).toContain("unary number number -6");
				expect(expected).toContain("effect before");
				expect(expected).toContain("receiver true");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							module,
							mangle,
							compress: { toplevel: true }
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(
							behaviorOf(code + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(next + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(next).toBe(code);
						expect(
							minifyOnePass(code, {
								compress: false,
								mangle: false,
								sourceType
							}).code
						).toBe(code);
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
						if (!mangle) {
							for (const name of ["late", "erased", "copied"]) {
								expect(code).toContain(`${name}(value){return value*2}`);
							}
							expect(code).toContain("minimum(value){return value*5e-324}");
						}
					}
				}
			}
		);
		goalTest(`should map the retained product input (${sourceType})`, () => {
			const source = require("fs").readFileSync(
				require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-products.js"),
				"utf8"
			);
			const options = {
				sourceType,
				compress: { toplevel: true },
				mangle: false
			};
			const { code } = minifyOnePass(source, options);
			const mapped =
				/** @type {{ code: string, map: { mappings: string } }} */ (
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					})
				);
			expect(mapped.code).toBe(code);
			const generated = code.indexOf("return value*2") + "return ".length;
			expect(generated).toBeGreaterThanOrEqual("return ".length);
			const original = source.indexOf("return value * 1 *") + "return ".length;
			const before = source.slice(0, original).split("\n");
			expect(decodeLine(mapped.map.mappings).get(generated)).toEqual([
				before.length - 1,
				before[before.length - 1].length
			]);
		});
		goalTest(
			`should preserve comments around product conversions (${sourceType})`,
			() => {
				const fs = require("fs");
				const source = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-product-comments.js"),
					"utf8"
				);
				const invoke = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-product-comments-invoke.js"),
					"utf8"
				);
				/** @type {string[]} */
				const asked = [];
				const { code } = minifyOnePass(source, {
					sourceType,
					compress: { toplevel: true },
					mangle: false,
					format: {
						comments: (_node, comment) => {
							asked.push(comment.value.trim());
							return true;
						}
					}
				});
				expect(asked).toHaveLength(12);
				for (const label of [
					"keep-finally",
					"keep-input",
					"keep-one",
					"keep-return"
				]) {
					expect(asked.filter((value) => value === label)).toHaveLength(3);
					expect(code).toContain(label);
				}
				expect(behaviorOf(code + "\n" + invoke, moduleGoal).transcript).toBe(
					behaviorOf(source + "\n" + invoke, moduleGoal).transcript
				);
			}
		);
		goalTest(
			`should keep excluded product print modes unchanged (${sourceType})`,
			() => {
				const fs = require("fs");
				const source = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-product-comments.js"),
					"utf8"
				);
				const invoke = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/owned-product-comments-invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invoke,
					moduleGoal
				).transcript;
				for (const mode of /** @type {const} */ (["minify", "beautify"])) {
					const options = {
						mode,
						sourceType,
						mangle: false,
						compress:
							mode === "minify"
								? { toplevel: true, global_defs: { OWNED_UNUSED: 0 } }
								: { toplevel: true },
						format: { comments: false }
					};
					const { code } = minifyOnePass(source, options);
					expect(code).toMatch(/\*\s*1/);
					expect(behaviorOf(code + "\n" + invoke, moduleGoal).transcript).toBe(
						expected
					);
					expect(
						behaviorOf(
							minifyOnePass(code, options).code + "\n" + invoke,
							moduleGoal
						).transcript
					).toBe(expected);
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
	}

	it("should retain repeated product spellings within the gzip budget", () => {
		const source = fixture("javascript", "minify-converted-beside-number");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			compress: {},
			mangle: true
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("*1*2,2-");
		expectGzipAtMost(code, 173);
		expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(code);
		expect(runProgram(code)).toBe(runProgram(source));
	});

	it.each([
		{
			number: 1,
			expected:
				"console.log(x+1+2,x*2,+x+1+2,1+x+2+3,x|3,1+x--+2+3,1+(x*y+2)+3,1+(2+x+3),1+(2+~x+3),-y+(2+~x+3),x&0,1+(2+(x|=0)+3));",
			gzip: 98
		},
		{
			number: 2,
			expected:
				"console.log(x+1+2,x*2,+x+1+2,1+x+2+3,x|3,1+x--+2+3,1+(x*y+2)+3,1+(2+x+3),x&0,1+(2+(x|=0)+3));",
			gzip: 89
		}
	])(
		"should absorb an identity into the retained product in CI case $number",
		({ number, expected, gzip }) => {
			const source = require("fs").readFileSync(
				require.resolve(
					`../../fixtures/javascript/minify-numeric-identity-error-guards/evaluate-${number}.js`
				),
				"utf8"
			);
			const options = {
				compress: { passes: 2, ecma: 2020 },
				mangle: true,
				module: false,
				sourceType: /** @type {const} */ ("script"),
				ecma: 2020
			};
			const { code } = minifyOnePass(source, options);
			expect(code).toBe(expected);
			expectGzipAtMost(code, gzip);
			expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
				code
			);
		}
	);
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should retain numeric identity errors and conversions (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-numeric-identity-error-guards"
				);
				// Runtime inputs remain opaque to compression; retained helpers run later.
				const invocations = require("fs").readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invocations,
					moduleGoal
				).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const compress of [
						{},
						{ pureConversions: false },
						{ evaluate: false },
						{ inline: false },
						{ reduce_vars: false },
						{ defaults: false },
						{ pristineGlobals: false },
						{ pure_getters: false },
						false
					]) {
						const options = {
							compress:
								typeof compress === "object"
									? {
											...compress,
											toplevel: true,
											topRetain: ["converted", "nested", "nestedCall"]
										}
									: compress,
							mangle: false,
							module,
							sourceType
						};
						const { code } = minifyOnePass(source, options);
						expect(
							behaviorOf(code + "\n" + invocations, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(
								minifyOnePass(code, options).code + "\n" + invocations,
								moduleGoal
							).transcript
						).toBe(expected);
						if (
							typeof compress === "object" &&
							Object.keys(compress).length === 0
						)
							expect(code).toContain(
								"function nestedCall(value){return value*identityOne()*identityOne()}"
							);
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
		goalTest(
			`should retain numeric identity call contexts (${sourceType})`,
			() => {
				const fs = require("fs");
				const source = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/contexts.js"),
					"utf8"
				);
				const invocations = fs.readFileSync(
					require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/contexts-invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invocations,
					moduleGoal
				).transcript;
				expect(expected).toContain("mirrored number 3");
				expect(expected).toContain("constantInput number 1");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							module,
							mangle,
							compress: { toplevel: true }
						};
						const { code } = minifyOnePass(source, options);
						// Recompress the first spelling without renaming its bindings.
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(
							behaviorOf(code + "\n" + invocations, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(next + "\n" + invocations, moduleGoal).transcript
						).toBe(expected);
						expect(next).toBe(code);
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
	}

	it("should retain numeric errors in an exposed instance constructor", () => {
		const fs = require("fs");
		const source = fs.readFileSync(
			require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/constructor.js"),
			"utf8"
		);
		const invocations = fs.readFileSync(
			require.resolve("../../fixtures/javascript/minify-numeric-identity-error-guards/constructor-invoke.js"),
			"utf8"
		);
		const expected = behaviorOf(source + "\n" + invocations, false).transcript;
		expect(expected).toMatch(/^0 3 5\nTypeError /);
		for (const mangle of [false, true]) {
			const options = {
				sourceType: /** @type {const} */ ("script"),
				module: false,
				compress: {},
				mangle
			};
			const { code } = minifyOnePass(source, options);
			expect(behaviorOf(code + "\n" + invocations, false).transcript).toBe(
				expected
			);
		}
	});

	it("should scan each function for eval once per print", () => {
		const findNode = SyntaxTree.prototype.findNode;
		const find = jest.spyOn(SyntaxTree.prototype, "findNode");
		/** @type {Set<number>} */
		const scanned = new Set();
		find.mockImplementation(
			/** @this {import("../../../lib/javascript/syntax-parser").SyntaxTree} */
			function (node, test) {
				if (test.name === "findEvalRead") {
					expect(scanned.has(node)).toBe(false);
					scanned.add(node);
				}
				return findNode.call(this, node, test);
			}
		);
		const {
			inputs
		} = require("../../fixtures/javascript/minify-eval-scan-reuse/fixture");
		try {
			for (const { source: input, hasEval } of inputs) {
				scanned.clear();
				const { code } = minifyOnePass(input, { compress: {}, mangle: false });
				expect(scanned.size > 0).toBe(hasEval);
				expect(runProgram(code)).toBe(runProgram(input));
			}
		} finally {
			find.mockRestore();
		}
	});

	it("should reuse numeric spellings across prints without changing formats", () => {
		const source = fixture("javascript", "minify-number-spelling-reuse");
		const options = { compress: false, mangle: false };
		const toString = jest.spyOn(Number.prototype, "toString");
		try {
			const first = minifyOnePass(source, options).code;
			const conversions = toString.mock.calls.length;
			expect(minifyOnePass(source, options).code).toBe(first);
			expect(toString.mock.calls.length).toBe(conversions);
			expect(runProgram(first)).toBe(runProgram(source));
			const kept = minifyOnePass(source, {
				...options,
				format: { keepNumbers: true }
			}).code;
			expect(kept).toContain("0.00000123");
			expect(runProgram(kept)).toBe(runProgram(source));
		} finally {
			toString.mockRestore();
		}
	});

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

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should preserve joins in arrows with and without parameters (${sourceType})`,
			() => {
				const source = fixture("javascript", "minify-join-arrow-parameters");
				const expected = behaviorOf(source, moduleGoal).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const compress of [
						{ inline: false, toplevel: true },
						{ toplevel: true }
					]) {
						const options = { compress, mangle: false, module, sourceType };
						const { code } = minifyOnePass(source, options);
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						if (compress.inline !== false) {
							expect(code).toBe('console.log("a2bc2d");');
							expect(minifyOnePass(code, options).code).toBe(code);
						}
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);

		goalTest.each([
			"minify-returned-array-join-guards",
			"one-pass-array-conversion-array-join",
			"one-pass-minify-of-side-effects-and-dead-code-second-round-should-keep-a-join-of",
			"one-pass-moved-function-dead-zone"
		])(`should retain joined scalar guards in %s (${sourceType})`, (name) => {
			const source = fixture("javascript", name);
			const expected = behaviorOf(source, moduleGoal).transcript;
			expect(typeof expected).toBe("string");
			for (const module of [false, true]) {
				for (const compress of [
					{ toplevel: true, unsafe: false, pure_getters: false },
					{ toplevel: true, pristineGlobals: false },
					{ toplevel: true, evaluate: false },
					{ defaults: false },
					false
				]) {
					const options = { compress, mangle: false, module, sourceType };
					const { code } = minifyOnePass(source, options);
					expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
					const next = minifyOnePass(code, options).code;
					expect(behaviorOf(next, moduleGoal).transcript).toBe(expected);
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
	}

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should follow committed returned member truth (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-returned-member-truth-guards"
				);
				const expected = behaviorOf(source, moduleGoal).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const compress of [
						{},
						{ evaluate: false },
						{ inline: false },
						{ dead_code: false },
						{ conditionals: false },
						{ side_effects: false },
						{ pure_getters: false },
						{ pristineGlobals: false },
						{ defaults: false },
						false
					]) {
						const options = { compress, mangle: false, module, sourceType };
						const { code } = minifyOnePass(source, options);
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						expect(
							behaviorOf(minifyOnePass(code, options).code, moduleGoal)
								.transcript
						).toBe(expected);
						if (
							typeof compress === "object" &&
							Object.keys(compress).length === 0
						) {
							expect(code).not.toContain("void 0?");
							expect(code).not.toContain("void 0||");
						}
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
	}

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should discard pure unread ambiguous branches (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-unread-ambiguous-branch-guards"
				);
				const expected = behaviorOf(source, moduleGoal).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const compress of [
						{},
						{ evaluate: false },
						{ dead_code: false },
						{ side_effects: false },
						{ pureConversions: false },
						{ defaults: false },
						false
					]) {
						const options = { compress, mangle: false, module, sourceType };
						const { code } = minifyOnePass(source, options);
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						expect(
							behaviorOf(minifyOnePass(code, options).code, moduleGoal)
								.transcript
						).toBe(expected);
						if (
							typeof compress === "object" &&
							Object.keys(compress).length === 0
						)
							expect(code).toBe('console.log("kept");');
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
		goalTest.each([
			"minify-final-return-undefined-guard",
			"one-pass-handed-object-getters",
			"minify-settled-class-heritage",
			"minify-adjacent-return-boundaries"
		])(
			`should retain effects when selecting branches in %s (${sourceType})`,
			(name) => {
				const source = fixture("javascript", name);
				// Bun's behavior runner declines promise-making programs; printing
				// and maps still exercise the complete input on every runtime.
				const synchronous =
					process.versions.bun !== undefined &&
					name === "minify-final-return-undefined-guard";
				const runtimeSource = synchronous
					? require("fs").readFileSync(
							require("path").join(
								__dirname,
								"../../fixtures/javascript/minify-final-return-undefined-guard/synchronous.js"
							),
							"utf8"
						)
					: source;
				const expected = behaviorOf(runtimeSource, moduleGoal).transcript;
				expect(typeof expected).toBe("string");
				if (synchronous)
					expect(expected).toBe(
						"get\nget\nundefined 1\nundefined 7\nundefined 4\nchoose\nundefined 4\nchoose\nfallback\n5\nvoid\nsequence\nundefined 7 undefined 9\nTypeError\nkey\nkey\nundefined undefined\nleft\nright\nfinally\nundefined undefined\nundefined"
					);
				for (const module of [false, true]) {
					const options = {
						compress: {
							pureConversions: false,
							pure_getters: false,
							keepFnames: true,
							keepClassnames: true
						},
						mangle: false,
						module,
						sourceType
					};
					const { code } = minifyOnePass(source, options);
					const runtimeCode = synchronous
						? minifyOnePass(runtimeSource, options).code
						: code;
					expect(behaviorOf(runtimeCode, moduleGoal).transcript).toBe(expected);
					const nextCode = minifyOnePass(code, options).code;
					const runtimeNextCode = synchronous
						? minifyOnePass(runtimeCode, options).code
						: nextCode;
					expect(behaviorOf(runtimeNextCode, moduleGoal).transcript).toBe(
						expected
					);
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
	}

	it("should keep child visits linear for aliases captured by a function", () => {
		const {
			capturedAliases
		} = require("../../fixtures/javascript/minify-redeclaration-scaling/fixture");
		const { SyntaxTree } = require("../../../lib/javascript/syntax").parser;
		const visits = jest.spyOn(SyntaxTree.prototype, "writeChildren");
		try {
			let previous = 0;
			for (const size of [32, 64]) {
				const source = capturedAliases(size);
				visits.mockClear();
				const { code } = minifyOnePass(source, { compress: {}, mangle: true });
				expect(runProgram(code)).toBe(runProgram(source));
				const count = visits.mock.calls.length;
				expect(count).toBeGreaterThan(0);
				if (previous !== 0) expect(count).toBeLessThan(previous * 3);
				previous = count;
			}
		} finally {
			visits.mockRestore();
		}
	});

	it("should eliminate uninitialized variables with linear work", () => {
		const {
			uninitialized
		} = require("../../fixtures/javascript/minify-redeclaration-scaling/fixture");
		const { scalingFindings } = require("../../helpers/syntaxInvariants");
		const source = uninitialized();
		expect(
			runProgram(minifyOnePass(source, { compress: {}, mangle: true }).code)
		).toBe(runProgram(source));
		const findings = scalingFindings(() => {
			/** @type {typeof import("../../helpers/syntaxInvariants/javascript") | undefined} */
			let syntax;
			jest.isolateModules(() => {
				syntax = require("../../helpers/syntaxInvariants/javascript");
			});
			return /** @type {typeof import("../../helpers/syntaxInvariants/javascript")} */ (
				syntax
			);
		}, [["uninitialized variables", uninitialized]]);
		if (findings !== null) expect(findings).toEqual([]);
	});

	it("should count mangling characters without encoding the source", () => {
		const source = fixture(
			"javascript",
			"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-what"
		);
		const from = jest.spyOn(Buffer, "from");
		try {
			const { code } = minifyOnePass(source, {
				compress: false,
				mangle: true
			});
			expect(code.length).toBeGreaterThan(1000);
			expect(
				from.mock.calls.filter(([value]) => typeof value === "string")
			).toHaveLength(0);
		} finally {
			from.mockRestore();
		}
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
	it("should compress input nested 1000 deep without running out of stack", () => {
		const depth = 1000;
		const terms = (/** @type {string} */ separator) =>
			Array.from({ length: depth }, () => "a").join(separator);
		expect(
			minifyOnePass(fixture("javascript", "minify-nested-1000-deep"), {
				compress: {},
				mangle: true
			}).code
		).toBe(
			`x=${"a+".repeat(depth)}1,y=${terms("||")}?b:c,z=a${".b".repeat(
				depth
			)},${terms("&&")}&&g(),g();`
		);
	});

	it("should compress in the one pass what a long input, the engine or the map decides", () => {
		// A literal read too far on stays where it is, the search for the read bounded.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-what"
				),
				{
					compress: { toplevel: false },
					mangle: false
				}
			).code
		).toBe(`function f(p){var o=[p];${"g(),".repeat(3000)}h(o)}`);
		// A regexp source this engine rejects, as an older one rejects duplicate group names, stays unread.
		let readsDuplicateGroups = true;
		try {
			// eslint-disable-next-line prefer-regex-literals
			new RegExp("(?<a>x)|(?<a>y)");
		} catch (_err) {
			readsDuplicateGroups = false;
		}
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-706"
				),
				{
					compress: { toplevel: false },
					mangle: { toplevel: false }
				}
			).code
		).toBe(
			readsDuplicateGroups
				? 'function f(){return"(?<a>x)|(?<a>y)"}'
				: "function f(){return/(?<a>x)|(?<a>y)/.source}"
		);
		// Converted to a string, it stays as it is too.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-fold-literals-26"
				),
				{
					compress: { toplevel: false },
					mangle: { toplevel: false }
				}
			).code
		).toBe(
			readsDuplicateGroups
				? 'function f(){return"/(?<a>x)|(?<a>y)/"}'
				: 'function f(){return""+/(?<a>x)|(?<a>y)/}'
		);
		// Past the 32767 groups V8 compiles, a source every V8 rejects stays unread too.
		const groups = "()".repeat(32768);
		let readsManyGroups = true;
		try {
			// eslint-disable-next-line prefer-regex-literals
			new RegExp(groups);
		} catch (_err) {
			readsManyGroups = false;
		}
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-748"
				),
				{
					compress: { toplevel: false },
					mangle: { toplevel: false }
				}
			).code
		).toBe(
			readsManyGroups
				? `function f(){return"${groups}/${groups}/"}`
				: `function f(){return/${groups}/.source+/${groups}/}`
		);
		// A test printed without its `!` keeps where its names were in the map.
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const mapped = /** @type {{ code: string, map: { names: string[] } }} */ (
			new SourceProcessor().process(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-707"
				),
				{
					mode: "minify",
					compress: { toplevel: false },
					mangle: false,
					source: "a.js"
				}
			)
		);
		expect(mapped.code).toMatchSnapshot();
		expect(mapped.map.names).toEqual(
			expect.arrayContaining(["a", "b", "c", "g", "x"])
		);
		// A brace dropped once printed moves the names after it back in the map.
		const unbraced =
			/** @type {{ code: string, map: { mappings: string } }} */ (
				new SourceProcessor().process(
					fixture(
						"javascript",
						"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-708"
					),
					{
						mode: "minify",
						compress: { toplevel: false },
						mangle: false,
						source: "a.js"
					}
				)
			);
		expect(unbraced.code).toMatchSnapshot();
		// cspell:disable-next-line
		expect(unbraced.map.mappings).toMatchSnapshot();
		// A case falling into the next keeps its test's place, its body mapping nothing.
		const merged =
			/** @type {{ code: string, map: { names: string[], mappings: string } }} */ (
				new SourceProcessor().process(
					fixture(
						"javascript",
						"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-751"
					),
					{
						mode: "minify",
						compress: { toplevel: false },
						mangle: false,
						source: "a.js"
					}
				)
			);
		expect(merged.code).toMatchSnapshot();
		expect(merged.map.names).toEqual([
			"f",
			"x",
			"zero",
			"one",
			"g",
			"two",
			"h"
		]);
		// cspell:disable-next-line
		expect(merged.map.mappings).toMatchSnapshot();
	});

	it("should map the expressions a for head joins, one printed past a cut `!` too", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const joined =
			/** @type {{ code: string, map: { names: string[], mappings: string } }} */ (
				new SourceProcessor().process(
					fixture(
						"javascript",
						"minify-maps-expressions-joined-into-a-for-head"
					),
					{
						mode: "minify",
						compress: { toplevel: false, negateIife: true },
						mangle: false,
						source: "a.js"
					}
				)
			);
		expect(joined.code).toMatchSnapshot();
		// What the function the head joins without its `!` reads keeps its names.
		expect(joined.map.names).toEqual(["f", "o", "h", "a", "arguments", "k"]);
		const segments = decodeLine(joined.map.mappings);
		// Each part maps where it was written, the loop to its own `for`.
		expect(
			["for(", "h()", "function", "a(", "k()", "o.x", "o.y"].map((part) => [
				part,
				segments.get(joined.code.indexOf(part, joined.code.indexOf("for(")))
			])
		).toEqual([
			["for(", [6, 1]],
			["h()", [1, 1]],
			["function", [2, 2]],
			["a(", [3, 2]],
			["k()", [5, 1]],
			["o.x", [6, 8]],
			["o.y", [6, 15]]
		]);
		// cspell:disable-next-line
		expect(joined.map.mappings).toMatchSnapshot();
	});

	it("should map a dropped initializer after removing its expression parentheses", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-second-pass-sequence-declarator-read-once"
		);
		const options = { compress: {}, mangle: false };
		const plain = minifyOnePass(source, options).code;
		expect(plain).toBe('console.log((console.log("REQUIRE"),1));');
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				...options,
				mode: "minify",
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe(plain);
		const segments = decodeLine(mapped.map.mappings);
		expect(segments.get(plain.indexOf("console.log"))).toEqual([2, 1]);
		// The inlined call maps where its sequence opens, to `f()`.
		expect(segments.get(plain.indexOf("(console.log"))).toEqual([1, 11]);
	});
	it("should map every statement a sequence joins, into a `return` too", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const joined = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture(
					"javascript",
					"minify-maps-every-statement-joined-into-a-sequence"
				),
				{
					mode: "minify",
					compress: { toplevel: false },
					mangle: false,
					source: "a.js"
				}
			)
		);
		expect(joined.code).toMatchSnapshot();
		const segments = decodeLine(joined.map.mappings);
		// Each part maps where it was written, past a cut `0,` guard too.
		expect(
			[
				"g(o)",
				"function()",
				"h(",
				"k(",
				"m(",
				"n(o)}",
				"b()",
				"work()",
				"f()"
			].map((part) => [
				part,
				segments.get(joined.code.indexOf(part, joined.code.indexOf("{")))
			])
		).toEqual([
			["g(o)", [1, 1]],
			["function()", [2, 2]],
			["h(", [3, 2]],
			["k(", [6, 2]],
			["m(", [9, 2]],
			["n(o)}", [11, 8]],
			["b()", [14, 0]],
			["work()", [16, 1]],
			["f()", [18, 0]]
		]);
	});

	it("should map a statement joined past a guard longer than the text before it", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const joined = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture(
					"javascript",
					"minify-maps-a-statement-joined-past-a-long-guard"
				),
				{ mode: "minify", mangle: false, source: "a.js" }
			)
		);
		expect(joined.code).toBe("a(),work();");
		// The guard's cut puts its sequence at -1, which still places what it holds.
		expect(decodeLine(joined.map.mappings).get(4)).toEqual([2, 1]);
	});

	it("should map a call after nested negated guards", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const input = fixture("javascript", "minify-maps-nested-negated-guards");
		const processor = new SourceProcessor();
		const options = { mode: /** @type {const} */ ("minify"), mangle: false };
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			processor.process(input, { ...options, source: "input.js" })
		);
		expect(
			decodeLine(mapped.map.mappings).get(mapped.code.indexOf("hit"))
		).toEqual([0, input.indexOf("hit")]);
		expect(minifyOnePass(input, options).code).toBe("a||b||c||hit();");
	});

	it("should print a while as for(;t;) alike with a source map, mapping its test", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture(
			"javascript",
			"minify-while-as-for-with-a-source-map"
		);
		const plain = new SourceProcessor().process(source, {
			mode: "minify",
			compress: { toplevel: false },
			mangle: false
		});
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				compress: { toplevel: false },
				mangle: false,
				source: "a.js"
			})
		);
		expect(mapped.code).toBe(plain.code);
		expect(mapped.code).toContain("for(log(queue);queue.length>1;)");
		const segments = decodeLine(mapped.map.mappings);
		// The `;` put after `for(` moves the test's names on by one.
		expect(
			["queue.length", "queue.pop"].map((part) =>
				segments.get(mapped.code.indexOf(part))
			)
		).toEqual([
			[2, 8],
			[2, 30]
		]);
	});

	it("should map what a reduced call holds where a loop's head cuts its parentheses", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const unwrapped =
			/** @type {{ code: string, map: { mappings: string } }} */ (
				new SourceProcessor().process(
					fixture(
						"javascript",
						"minify-maps-a-reduced-call-a-loop-head-unwraps"
					),
					{ mode: "minify", mangle: false, source: "a.js" }
				)
			);
		expect(unwrapped.code).toBe("for(;tick(),ready();)work();");
		const segments = decodeLine(unwrapped.map.mappings);
		expect(segments.get(5)).toEqual([2, 2]);
		expect(segments.get(12)).toEqual([3, 9]);
		expect(segments.get(21)).toEqual([6, 1]);
	});

	it("should map a spread printing the items of the literal it spreads", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const spread = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture("javascript", "minify-maps-a-spread-printing-its-items"),
				{ mode: "minify", mangle: false, source: "a.js" }
			)
		);
		expect(spread.code).toBe(
			"function run(){sink(one(),two()),sink({x:three(),y:4})}"
		);
		const segments = decodeLine(spread.map.mappings);
		expect(segments.get(20)).toEqual([2, 6]);
		expect(segments.get(39)).toEqual([4, 8]);
	});

	it.each([
		{
			name: "minify-map-joined-guard-slices",
			positions: [
				[24, 22],
				[26, 24],
				[30, 31],
				[32, 33],
				[42, 43]
			]
		},
		{
			name: "minify-map-nonzero-arm-slices",
			positions: [
				[29, 28],
				[31, 30],
				[33, 38],
				[35, 40]
			]
		},
		{
			name: "minify-map-alike-arm-test-slice",
			positions: [
				[21, 32],
				[26, 37],
				[29, 47],
				[35, 53]
			]
		}
	])("should map every retained slice in $name", ({ name, positions }) => {
		const source = fixture("javascript", name);
		const options = { compress: {}, mangle: false };
		const plain = minifyOnePass(source, options);
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			minifyOnePass(source, { ...options, source: "input.js", content: source })
		);
		expect(mapped.code).toBe(plain.code);
		const segments = decodeLine(mapped.map.mappings);
		for (const [generated, original] of positions) {
			expect(segments.get(generated)).toEqual([0, original]);
		}
		if (name === "minify-map-nonzero-arm-slices") {
			for (const at of [source.indexOf("!==0"), source.lastIndexOf("!==0")]) {
				expect([...segments.values()]).not.toContainEqual([0, at + 3]);
			}
		}
	});

	it("should map an inlined constant to the value it was declared with", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const inlined = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture("javascript", "minify-maps-an-inlined-constant-to-its-value"),
				{ mode: "minify", mangle: false, source: "a.js" }
			)
		);
		expect(inlined.code).toBe('function m(e){e.d("module")}m(exports);');
		expect(decodeLine(inlined.map.mappings).get(18)).toEqual([1, 12]);
	});

	it("should map a folded call to the value its function returns", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const folded = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture("javascript", "minify-maps-a-folded-return-to-its-value"),
				{ mode: "minify", mangle: false, source: "a.js" }
			)
		);
		expect(folded.code).toBe('console.log("mapped");');
		expect(decodeLine(folded.map.mappings).get(12)).toEqual([2, 9]);
	});

	it("should map a call joining the next value without its parentheses", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const joined = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture("javascript", "minify-maps-a-call-unwrapped-joining-a-value"),
				{ mode: "minify", mangle: false, source: "a.js" }
			)
		);
		expect(joined.code).toBe(
			"function run(){var a=first(),live=(function(y){var x=effect(y);log(x),log(x)}(arg),get());return[a,a,live,live]}"
		);
		const segments = decodeLine(joined.map.mappings);
		expect(segments.get(35)).toEqual([2, 12]);
		expect(segments.get(53)).toEqual([3, 11]);
		expect(segments.get(78)).toEqual([6, 5]);
	});

	it("should map folded initializers joining as expression statements", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const joined = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(
				fixture("javascript", "minify-discarded-nullish-initializer"),
				{ mode: "minify", module: true, mangle: false, source: "a.js" }
			)
		);
		const segments = decodeLine(joined.map.mappings);
		expect(segments.get(joined.code.indexOf("function"))).toEqual([7, 16]);
		expect(segments.get(joined.code.indexOf("class"))).toEqual([8, 19]);
	});

	it("should refuse an option it does not know, and a module statement off the top level", () => {
		expect(() =>
			minifyOnePass(
				fixture(
					"javascript",
					"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
				),
				// @ts-expect-error an option on purpose that the minify refuses
				{ mangle: { nope: 1 } }
			)
		).toThrow("`nope` is not a supported option");
		expect(() =>
			minifyOnePass(
				fixture(
					"javascript",
					"webpack-parser-automatic-semicolon-insertion-should-keep-splitting-statements-at-3"
				),
				// @ts-expect-error an option on purpose that the minify refuses
				{ format: { nope: 1 } }
			)
		).toThrow("`nope` is not a supported option");
		// A script reads module syntax anywhere, which the scopes then refuse.
		expect(() =>
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-refuse-an-option-it-does-not"
				),
				{ mangle: true }
			)
		).toThrow(
			expect.objectContaining({
				name: "SyntaxError",
				message: '"Import" statement may only appear at the top level',
				line: 2,
				col: 2,
				pos: 16
			})
		);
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

	it("should map what the one pass joins of templates and of alike branches", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		// What the joined templates printed maps to where it was read.
		const mapped = new SourceProcessor().process(
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-should-print-a-adding-to-a-template"
			),
			{ mode: "minify", compress: {}, mangle: false, source: "in.js" }
		);
		expect(mapped.code).toMatchSnapshot();
		expect(mapped.map).toEqual(
			expect.objectContaining({
				mappings: "AAAAA,EAAE,IAAIC,CAAI,IAAIC,IAAK,CAAI,IAAIC"
			})
		);
		// Printed from its text, the shared sequence still maps where it came from.
		const alike =
			/** @type {{ code: string, map: { mappings: string, names: string[] } }} */ (
				new SourceProcessor().process(
					fixture(
						"javascript",
						"javascript-minifier-printing-a-syntax-tree-should-print-an-if-whose-branches-23"
					),
					{ mode: "minify", compress: {}, mangle: false, source: "a.js" }
				)
			);
		expect(alike.code).toMatchSnapshot();
		expect(alike.map.names).toEqual(expect.arrayContaining(["g", "h"]));
	});

	it("should read terser's compress options that name calls, globals and names", () => {
		const print = (
			/** @type {string} */ source,
			/** @type {ProcessOptions["compress"]} */ compress = {}
		) => minifyOnePass(source, { compress, mangle: false }).code;
		// `drop_debugger` drops them unless turned off, where no list holds one too.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress"
				)
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-2"
				)
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress"
				),
				{ drop_debugger: false }
			)
		).toMatchSnapshot();
		// `drop_console` drops a call whole, what its arguments run with it.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-3"
				),
				{ drop_console: true }
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-4"
				),
				{
					drop_console: true
				}
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-5"
				),
				{ drop_console: ["log"] }
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-6"
				),
				{ drop_console: true }
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-7"
				),
				{ drop_console: true }
			)
		).toMatchSnapshot();
		// Where no list holds it, it prints as the `undefined` it returns.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-8"
				),
				{
					drop_console: true
				}
			)
		).toMatchSnapshot();
		// Where a unary cannot stand, it is grouped.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-9"
				),
				{ drop_console: true }
			)
		).toMatchSnapshot();
		// So is one called through `call` or `apply`.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-10"
				),
				{
					drop_console: true
				}
			)
		).toMatchSnapshot();
		// Walking a chain to its root, one on a `console` member goes too, but `bind` makes a function.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-24"
				),
				{
					drop_console: true
				}
			)
		).toMatchSnapshot();
		// A list names the member of `console` the chain starts at.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-25"
				),
				{
					drop_console: ["log"]
				}
			)
		).toMatchSnapshot();
		// `pure_funcs` marks the calls it names pure, by how the callee is written.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-11"
				),
				{
					pure_funcs: ["foo", "a.b.c"]
				}
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-12"
				),
				{ pure_funcs: ["foo"] }
			)
		).toMatchSnapshot();
		// `global_defs` replaces a global nothing sets with a primitive value.
		const defs = {
			global_defs: { DEBUG: false, VERSION: "1.2", "@code": "x", O: {} }
		};
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-13"
				),
				defs
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-14"
				),
				defs
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-15"
				),
				defs
			)
		).toMatchSnapshot();
		// A shorthand prints its key and the value.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-16"
				),
				{
					compress: defs,
					mangle: false,
					ecma: 2015
				}
			).code
		).toMatchSnapshot();
		// A key with dots names what is read off a global.
		const nested = {
			global_defs: { "process.env.NODE_ENV": "production", "env.DEBUG": 0 }
		};
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-17"
				),
				nested
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-18"
				),
				nested
			)
		).toMatchSnapshot();
		// A number a sign or point would join to what is around it is grouped.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-19"
				),
				{ global_defs: { V: -1 } }
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-20"
				),
				{ global_defs: { V: -0 } }
			)
		).toMatchSnapshot();
		// `top_retain` keeps the top-level names it lists, a pattern or a test keeps.
		const top = fixture(
			"javascript",
			"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-21"
		);
		expect(print(top, { toplevel: true })).toMatchSnapshot();
		expect(
			print(top, { toplevel: true, top_retain: "foo, bar" })
		).toMatchSnapshot();
		expect(
			print(top, { toplevel: true, top_retain: ["bar"] })
		).toMatchSnapshot();
		expect(print(top, { toplevel: true, top_retain: /^f/g })).toMatchSnapshot();
		expect(
			print(top, {
				toplevel: true,
				top_retain: (/** @type {{ name: string }} */ definition) =>
					definition.name === "bar"
			})
		).toMatchSnapshot();
		// It implies `toplevel` where that is not given, and keeps a name inlined.
		expect(print(top, { top_retain: "foo" })).toMatchSnapshot();
		expect(
			print(top, { top_retain: "foo", toplevel: false })
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-22"
				),
				{ toplevel: true, top_retain: "foo" }
			)
		).toMatchSnapshot();
		// `keep_infinity` prints `Infinity` as written.
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-23"
				)
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-read-terser-s-compress-23"
				),
				{ keep_infinity: true }
			)
		).toMatchSnapshot();
	});

	it("should wrap or enclose the source, mapping what it printed of it", () => {
		const options = { compress: {}, mangle: {} };
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const wrapped = new SourceProcessor().process(
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-should-wrap-or-enclose-the-source"
			),
			{ mode: "minify", ...options, wrap: "lib", source: "a.js" }
		);
		expect(wrapped.code).toMatchSnapshot();
		// Only the source's own names map; `longName`, printed as its `1`, maps
		// to that `1` with no name.
		expect(wrapped.map.names).toEqual(["exports", "g"]);
		expect(wrapped.map.mappings).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-wrap-or-enclose-the-source-2"
				),
				{
					...options,
					enclose: "y:7"
				}
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-wrap-or-enclose-the-source-3"
				),
				{ ...options, enclose: true }
			).code
		).toMatchSnapshot();
		// `enclose` goes around `wrap`; a hashbang, no longer first, goes.
		const bare = { compress: false, mangle: false };
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-wrap-or-enclose-the-source-4"
				),
				{
					...bare,
					wrap: "lib",
					enclose: "window,undefined:window"
				}
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-wrap-or-enclose-the-source-5"
				),
				{ ...bare, enclose: true }
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-each-source-with-names-111"
				),
				{ ...bare, wrap: "lib" }
			).code
		).toMatchSnapshot();
	});

	it("should print alone the comments it keeps, however they are chosen", () => {
		const bare = { compress: false, mangle: false };
		const print = (
			/** @type {string} */ source,
			/** @type {ProcessOptions["format"]} */ format
		) => minifyOnePass(source, { ...bare, format }).code;
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it"
				),
				{}
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-2"
				),
				{}
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-3"
				),
				{}
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-4"
				),
				{ comments: false }
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-5"
				),
				{
					comments: false,
					preserve_annotations: true
				}
			)
		).toMatchSnapshot();
		// A callback is asked only as each comment prints.
		/** @type {string[]} */
		const asked = [];
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-6"
				),
				{
					comments: (_node, comment) => {
						asked.push(comment.value);
						return /keep/.test(comment.value);
					}
				}
			)
		).toMatchSnapshot();
		expect(asked).toEqual([" drop ", " keep2 ", " keep "]);
		// A global pattern is tested only as each prints, its `lastIndex` moving.
		const pattern = /keep/g;
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-7"
				),
				{ comments: pattern }
			)
		).toMatchSnapshot();
		expect(pattern.lastIndex).toBe(0);
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-7"
				),
				{ comments: /keep/y }
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-8"
				),
				{}
			)
		).toMatchSnapshot();
		expect(
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-9"
				),
				{ comments: "/keep/g" }
			)
		).toMatchSnapshot();
		expect(() =>
			print(
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-alone-the-comments-it-10"
				),
				// @ts-expect-error an option on purpose that the print refuses
				{ nonsense: 1 }
			)
		).toThrow("`nonsense` is not a supported option");
	});

	it("should print a part a node prints as without the parentheses it took as that node's operand", () => {
		const source = fixture(
			"javascript",
			"javascript-minifier-printing-a-syntax-tree-should-print-a-kept-part-as-its-place-takes"
		);
		const expected = minifyOnePass(source, {
			compress: {},
			mangle: false
		}).code;
		expect(expected).toMatchSnapshot();
		// Placed without the parentheses, the parts still map where they came from.
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const mapped = /** @type {{ code: string, map: { names: string[] } }} */ (
			new SourceProcessor().process(source, {
				mode: "minify",
				compress: {},
				mangle: false,
				source: "a.js"
			})
		);
		expect(mapped.code).toBe(expected);
		expect(mapped.map.names).toEqual(expect.arrayContaining(["g", "h", "y"]));
		for (const [
			input,
			output,
			options
		] of /** @type {[string, string, ProcessOptions?][]} */ ([
			// Where the items before it go, what opens the statement takes them;
			// after one left standing, it needs none.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as"
				),
				"x,g();"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-2"
				),
				"g(),x;",
				{ compress: { unsafe: true } }
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-3"
				),
				"x={k:()=>1,[()=>1]:1},y=[()=>1];"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-4"
				),
				"x=(a||f(1)(2),longName);"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-5"
				),
				"g(),h();"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-6"
				),
				"g(),h();"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-7"
				),
				"export function t(){return[new function(x){if(x)return{b:9}}(1),new F(g()),2]}",
				{ sourceType: "module" }
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-a-part-a-node-prints-as-8"
				),
				"{\n  f();\n}",
				{ mode: "beautify", compress: false }
			]
		])) {
			expect(
				minifyOnePass(input, { compress: {}, mangle: false, ...options }).code
			).toBe(output);
		}
	});

	it("should print a folded argument a parameter's read takes without the parentheses it no longer needs", () => {
		for (const [
			name,
			expected,
			compress
		] of /** @type {[string, string, ProcessOptions?][]} */ ([
			["", "export const value=URL===URL;"],
			["-2", "export const value=-globalThis.a;"],
			// Left unfolded, a conditional keeps its own parentheses.
			["-2", "export const value=-(1?globalThis.a:0);", { dead_code: false }],
			["-3", "export const value=-globalThis.a;"],
			// A sequence kept prints in its own parentheses alone.
			["-4", "export const value=-(globalThis.a,globalThis.b);"]
		])) {
			const source = fixture(
				"javascript",
				`javascript-minifier-printing-a-syntax-tree-should-print-a-folded-argument-without-its-parentheses${name}`
			);
			const options = { compress: compress || {}, mangle: true, module: true };
			const { code } = minifyOnePass(source, options);
			expect(code).toBe(expected);
			expect(minifyOnePass(code, options).code).toBe(code);
		}
	});

	it("should print as `quote_keys`, `inline_script`, `inlinesNames` and import phases ask", () => {
		for (const [
			source,
			options,
			expected
		] of /** @type {[string, ProcessOptions, string][]} */ ([
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline"
				),
				{ format: { quote_keys: true } },
				'var o={"a":1};console.log(o.a);'
			],
			// A shorter exponent moves the fraction's digits before it.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-2"
				),
				{},
				"console.log(15e-8,2.25e30);"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-3"
				),
				{ module: true },
				'import defer*as o from"./x.js";console.log(o);'
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-4"
				),
				{ module: true },
				'console.log(import.defer("./x"),import.source("./y"));'
			],
			// A directive spelled with escapes stays as written.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-5"
				),
				{ format: { inline_script: false } },
				"'\\x75se strict';console.log(1);"
			],
			// An escaped `\\<` gives its backslash up to the `\\x3c` replacing it.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-6"
				),
				{},
				"'\\x3c!--';console.log(1);"
			],
			// A `join` keeps apart only pieces that meet as `</script`, `<!--` or `-->`.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-10"
				),
				{},
				'f(`<D s={${p.s}} />\\nOnly ${m}.\\n\\nEnd.`),f(["a<",`/script>${x}`].join("")),f(["a<!",`-- ${x}`].join("")),f(["a--",`> ${x}`].join("")),f(`a<${x}/script>`),f([`a${x}<`,"/script "].join("")),f(`\\x3c!-- ${x}b`),f(`a${x}\\x3c!-- b`),f(`a<!${--x}${y}`),f(`a\\x3c!--${x}`),f(["a--!",`> ${x}`].join("")),f(["</scr",`ipt>${x}!`,`${y}`].join("")),f([x+"</script","/"].join(""));'
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-10"
				),
				{ format: { inline_script: false } },
				'f(`<D s={${p.s}} />\\nOnly ${m}.\\n\\nEnd.`),f(`a<${`/script>${x}`}`),f(`a<!${`-- ${x}`}`),f(`a--> ${x}`),f(`a<${x}/script>`),f(`${`a${x}<`}/script `),f(`<!-- ${x}b`),f(`a${x}<!-- b`),f(`a<!${--x}${y}`),f(`a<!--${x}`),f(`a--!> ${x}`),f(`</script>${x}!${y}`),f(x+"</script/");'
			],
			// A reserved list may be a set; anything else reserves nothing.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-7"
				),
				{ mangle: { reserved: new Set(["a"]) } },
				"function f(f){return f}f(1);"
			],
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-7"
				),
				{ mangle: { reserved: "a" } },
				"function f(a){return a}f(1);"
			],
			// Names printed in their parents' text, as a walk that skips them asks.
			[
				fixture(
					"javascript",
					"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-8"
				),
				{ compress: undefined, mangle: undefined, inlinesNames: true },
				"var a=b,c=d.e;f(a,g,new h);i`x`;"
			]
		])) {
			expect(
				minifyOnePass(source, { compress: {}, mangle: true, ...options }).code
			).toBe(expected);
		}
		// Each name printed so is mapped, as its parent prints it.
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const inlinesNames = {
			inlinesNames: true
		};
		const mapped = new SourceProcessor().process(
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-should-print-as-quote-keys-inline-9"
			),
			{
				mode: "minify",
				...inlinesNames,
				source: "in.js"
			}
		);
		expect(mapped.map).toEqual(expect.objectContaining({ names: ["a", "b"] }));
	});

	describe("mangling properties in one pass", () => {
		const PROPERTY_SOURCES = [
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-2"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-3"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-4"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-5"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-6"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-7"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-8"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-9"
			),
			fixture(
				"javascript",
				"javascript-minifier-printing-a-syntax-tree-mangling-properties-in-one-pass-10"
			)
		];
		/** @type {{ keep_quoted?: boolean | "strict", reserved?: string[], regex?: RegExp | string, debug?: boolean | string, undeclared?: boolean, only_annotated?: boolean }[]} */
		const PROPERTY_OPTIONS = [
			{},
			{ keep_quoted: true },
			{ keep_quoted: "strict" },
			{ reserved: ["zAlpha", "zValue"] },
			{ regex: /^_/ },
			{ regex: "^(zAlpha|zLit|zValue)$" },
			{ debug: true },
			{ debug: "S" },
			{ undeclared: true },
			{ only_annotated: true },
			{ only_annotated: true, regex: /^zU/ }
		];

		it("should rename properties and run alike", () => {
			for (const source of PROPERTY_SOURCES) {
				for (const given of PROPERTY_OPTIONS) {
					const { code } = minifyOnePass(source, {
						compress: {},
						mangle: { properties: { ...given, cache: { props: new Map() } } }
					});
					// Strictly, a name read quoted and bare is the source's to keep
					// apart, which these do not.
					if (given.keep_quoted !== "strict") {
						expect(runProgram(code)).toBe(runProgram(source));
					}
				}
			}
		});
	});
});

describe("JavaScript SourceProcessor printing", () => {
	const { SourceProcessor } = require("../../../lib/javascript/syntax");

	it("should print the whole source while visitors skip and stop", () => {
		/** @type {string[]} */
		const seen = [];
		const result = new SourceProcessor()
			.use({
				[NodeType.FunctionDeclaration]: {
					enter: (path) => {
						seen.push(`function ${path.name(path.field(0, Field.id))}`);
						path.skipChildren();
					}
				},
				[NodeType.Identifier]: (path) => {
					seen.push(path.name());
					if (path.name() === "stop") path.stop();
				}
			})
			.process(
				fixture(
					"javascript",
					"javascript-source-processor-printing-should-print-the-whole-source-while"
				),
				{ mode: "minify" }
			);
		expect(seen).toEqual(["function f", "g", "f", "stop"]);
		expect(result).toEqual({
			code: "function f(a){return a+1}g(f);stop();function h(){b}",
			map: undefined
		});
	});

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

	it("should map each node's output to the source's", () => {
		const result = new SourceProcessor().process(
			fixture(
				"javascript",
				"javascript-source-processor-printing-should-print-one-source-after-another-and"
			),
			{
				mode: "minify",
				source: "in.js"
			}
		);
		expect(result.code).toMatchSnapshot();
		// `a` at 0:0, named, and `1` from column 4 to column 2.
		expect(result.map).toEqual(
			expect.objectContaining({
				sources: ["in.js"],
				names: ["a"],
				mappings: "AAAAA,EAAI"
			})
		); // A name read twice is given once.
		expect(
			new SourceProcessor().process(
				fixture(
					"javascript",
					"javascript-source-processor-printing-should-map-each-node-s-output-to-the"
				),
				{
					mode: "minify",
					source: "in.js"
				}
			).map
		).toEqual(
			expect.objectContaining({
				names: ["a", "b"],
				mappings: "AAAAA,EAAIA,EAAGC"
			})
		);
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

	it("should defer invalid comment patterns until a comment is tested", async () => {
		// A malformed pattern, as a string the comments option takes.
		const invalidPattern = "[";
		const options = { format: { comments: invalidPattern } };
		const input = {
			"plain.js": fixture(
				"javascript",
				"js-minify-should-defer-invalid-comment-patterns-until-a-comment-is-tested"
			)
		};
		expect(
			await jsMinify(input, undefined, options, { condition: invalidPattern })
		).toEqual(
			await jsMinify(input, undefined, { format: { comments: false } }, false)
		);
		const commented = {
			"commented.js": fixture(
				"javascript",
				"js-minify-should-defer-invalid-comment-patterns-until-a-comment-is-tested-2"
			)
		};
		await expect(
			jsMinify(commented, undefined, options, false)
		).rejects.toThrow(SyntaxError);
		await expect(
			jsMinify(commented, undefined, {}, { condition: invalidPattern })
		).rejects.toThrow(SyntaxError);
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

describe("one-pass minify of statement sequences", () => {
	it("should parenthesize a fold or element read keeping an infinity, which prints as a division", () => {
		const source = fixture(
			"javascript",
			"one-pass-minify-of-statement-sequences-should-parenthesize-a-fold-or-element"
		);
		const { code } = minifyOnePass(source, { compress: {}, mangle: false });
		expect(code).toMatchSnapshot();
		expect(() => acorn.parse(code, { ecmaVersion: "latest" })).not.toThrow();
		expect(runProgram(`var a;${code}`)).toBe(runProgram(`var a;${source}`));
	});
});

describe("one-pass minify of reads and calls on literals", () => {
	it("should drop only the reads `pure_getters` takes as running nothing", () => {
		const source = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-drop-only-the-reads"
		);
		// "strict", the default: a read of what may be nullish or hold a getter stays whole.
		const strict = minifyOnePass(source, { compress: {}, mangle: false }).code;
		expect(strict).toMatchSnapshot();
		expect(
			minifyOnePass(source, {
				compress: { pure_getters: "strict" },
				mangle: false
			}).code
		).toBe(strict);
		// true: only a read of what may be nullish stays, as its object alone, without the member's parentheses.
		expect(
			minifyOnePass(source, { compress: { pureGetters: true }, mangle: false })
				.code
		).toMatchSnapshot();
		// false: every read but an optional one stays; a literal's `length` folds to a constant first.
		expect(
			minifyOnePass(source, {
				compress: { pure_getters: false },
				mangle: false
			}).code
		).toMatchSnapshot();
		// A write target, a callee, `super`, a logical assignment, a nullish branch and a key running code keep the member; an optional read of a call's value ending a chain prints as that call; what opens ambiguously keeps its parentheses.
		const kept = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-drop-only-the-reads-2"
		);
		expect(
			minifyOnePass(kept, { compress: { pure_getters: true }, mangle: false })
				.code
		).toMatchSnapshot();
		expect(
			minifyOnePass(kept, {
				compress: { pure_getters: true, side_effects: false },
				mangle: false
			}).code
		).toBe(
			minifyOnePass(kept, { compress: { side_effects: false }, mangle: false })
				.code
		);
		const program = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-drop-only-the-reads-3"
		);
		const { code } = minifyOnePass(program, {
			compress: { pure_getters: true },
			mangle: false
		});
		expect(code).toMatchSnapshot();
		expect(runProgram(code)).toBe(runProgram(program));
		// A name known to hold `null` or `undefined` keeps its read, and a key converting by running code keeps its member where conversions run code.
		const nullish = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-drop-only-the-reads-4"
		);
		const converted = minifyOnePass(nullish, {
			compress: { pure_getters: true, pure_conversions: false, toplevel: true },
			mangle: false
		}).code;
		expect(converted).toMatchSnapshot();
		expect(runProgram(converted)).toBe(runProgram(nullish));
		expect(
			minifyOnePass(nullish, {
				compress: { pure_getters: true, toplevel: true },
				mangle: false
			}).code
		).toMatchSnapshot();
		// A name printing as the value folded into it keeps the read of that value.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-of-reads-and-calls-on-literals-should-drop-only-the-reads-5"
				),
				{ compress: { pure_getters: true, toplevel: true }, mangle: false }
			).code
		).toMatchSnapshot();
		// So does one a sequence, a branch, a logical side or an assignment gives.
		const given = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-drop-only-the-reads-6"
		);
		const throwing = minifyOnePass(given, {
			compress: { pure_getters: true, toplevel: true },
			mangle: false
		}).code;
		expect(throwing).toMatchSnapshot();
		expect(runProgram(throwing)).toBe(runProgram(given));
	});

	it("should keep only what the computed keys of an unread class run", () => {
		const source = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-keep-only-what-the-2"
		);
		expect(
			minifyOnePass(source, { compress: {}, mangle: false }).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(source, { compress: { unsafe: true }, mangle: false }).code
		).toBe("a,c,x=(e,1);");
		// An unknown `extends` prints, as does a computed key. A key naming `prototype`, or one reading the class's name, keeps the class.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-of-reads-and-calls-on-literals-should-keep-only-what-the-3"
				),
				{ compress: {}, mangle: false }
			).code
		).toMatchSnapshot();
		// A direct `eval` in a key may read the class's name too.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-of-reads-and-calls-on-literals-should-keep-only-what-the-4"
				),
				{ compress: {}, mangle: false }
			).code
		).toMatchSnapshot();
		// A static key can run conversion code or evaluate to `prototype`.
		const throwing = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-keep-only-what-the-5"
		);
		expect(
			minifyOnePass(throwing, { compress: {}, mangle: false }).code
		).toMatchSnapshot();
		const program = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-keep-only-what-the-6"
		);
		expect(
			runProgram(minifyOnePass(program, { compress: {}, mangle: false }).code)
		).toBe("TypeError\nTypeError\nTypeError");
		expect(
			runProgram(
				minifyOnePass(program, { compress: { unsafe: true }, mangle: false })
					.code
			)
		).toBe("TypeError\nTypeError");
	});

	it("should fold a value read only by its null check into the optional chain it prints as", () => {
		const source = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-fold-a-value-read-only-by"
		);
		// A member called bare would bind its object as `this`, so it stays apart.
		expect(
			minifyOnePass(source, { compress: {}, mangle: false, ecma: 2020 }).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(source, { compress: {}, mangle: false, ecma: 2019 }).code
		).toMatchSnapshot();
		// Kept apart: a value printing in parentheses before `?.`, another branch
		// than `undefined`, a chain on another name, another test, no chain.
		const kept = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-fold-a-value-read-only-by-2"
		);
		expect(
			minifyOnePass(kept, { compress: {}, mangle: false, ecma: 2020 }).code
		).toMatchSnapshot();
		// A value printing as a constant: the test picks, or `?.` takes it whole.
		const constant = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-fold-a-value-read-only-by-3"
		);
		const constantCode = minifyOnePass(constant, {
			compress: {},
			mangle: false,
			ecma: 2020
		}).code;
		expect(constantCode).toMatchSnapshot();
		const program = fixture(
			"javascript",
			"one-pass-minify-of-reads-and-calls-on-literals-should-fold-a-value-read-only-by-4"
		);
		const code = minifyOnePass(program, {
			compress: {},
			mangle: false,
			ecma: 2020
		}).code;
		// What an engine without `?.` cannot parse runs only where it can.
		if (supportsOptionalChaining()) {
			expect(runProgram(code)).toBe(runProgram(program));
			expect(runProgram(`${constantCode}console.log(i(),j(),q(),r())`)).toBe(
				runProgram(`${constant}console.log(i(),j(),q(),r())`)
			);
		}
	});
});

describe("one-pass minify, family K round 6", () => {
	const options = { compress: { ecma: 2020 }, ecma: 2020, mangle: false };

	it("should read a name a null check assigns as its optional chain", () => {
		const source = fixture("javascript", "one-pass-K3-1");
		const { code } = minifyOnePass(source, options);
		// Babel's `(n=a.x)==null?void 0:n.y`, `===null||n===void 0` too; `n` read nowhere else goes under `??` as well.
		expect(code).toMatchSnapshot();
		// Node 10 cannot parse the `?.` the output prints.
		if (supportsOptionalChaining())
			expect(runProgram(code)).toBe(runProgram(source));
		// Before ES2020 there is no `?.`.
		expect(
			minifyOnePass(source, {
				...options,
				compress: { ecma: 2019 },
				ecma: 2019
			}).code
		).toContain("return(n=a.x)==null?void 0:n.y()");
	});
});

describe("one-pass minify, family T round 8", () => {
	it("should declare a parameter set to the argument before the declarator its call is the value of", () => {
		const source = fixture("javascript", "one-pass-t5-2");
		const { code } = minifyOnePass(source, { compress: {}, mangle: false });
		// `var`s share a name; a `let` or `const` beside one of it, a name the holder has, a declarator gone, a body written twice or two arguments keep the call.
		expect(code).toMatchSnapshot();
		expect(runProgram(code)).toBe(runProgram(source));
		// A program's names are its own only with `toplevel`.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-t-round-8-should-declare-a-parameter-set-to-the-argument"
				),
				{ compress: { toplevel: true }, mangle: false }
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-t-round-8-should-declare-a-parameter-set-to-the-argument-2"
				),
				{ compress: {}, mangle: false }
			).code
		).toMatchSnapshot();
		// Mangled, a `using`, a spread passed or a function reading its `this` keeps the call.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-t-round-8-should-declare-a-parameter-set-to-the-argument-3"
				),
				{ compress: {}, mangle: true }
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-t-round-8-should-declare-a-parameter-set-to-the-argument-4"
				),
				{ compress: {}, mangle: false }
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-t-round-8-should-declare-a-parameter-set-to-the-argument-5"
				),
				{ compress: {}, mangle: false }
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-t-round-8-should-declare-a-parameter-set-to-the-argument-6"
				),
				{ compress: {}, mangle: false }
			).code
		).toMatchSnapshot();
	});
});

describe("one-pass minify, family S round 8", () => {
	const keeps = {
		compress: { keepFnames: true, keepClassnames: true },
		mangle: false
	};
	const folds = { compress: {}, mangle: false };

	it("should keep the name a declarator gives an anonymous function or class its one read would lose, where `keepFnames` or `keepClassnames` keeps it", () => {
		const source = fixture("javascript", "one-pass-s5-1");
		const { code } = minifyOnePass(source, keeps);
		// Only a call or a tag of a function shows nothing of its name, but through `arguments.callee`; a class's static block reads its own.
		expect(code).toMatchSnapshot();
		expect(runProgram(code)).toBe(runProgram(source));
		// Under the defaults no name is promised: the old folds stay.
		expect(minifyOnePass(source, folds).code).toMatchSnapshot();
	});

	it("should keep the name an assignment gives an anonymous function its read would lose, where `keepFnames` keeps it", () => {
		const source = fixture("javascript", "one-pass-s5-2");
		const { code } = minifyOnePass(source, keeps);
		// The default folds it, the value taking no parentheses the assignment took.
		expect(code).toMatchSnapshot();
		expect(runProgram(code)).toBe(runProgram(source));
		// Under the defaults no name is promised: the old folds stay.
		expect(minifyOnePass(source, folds).code).toMatchSnapshot();
	});

	it("should keep a folded anonymous function or class a naming place holds unnamed as `(0,f)`, where `keepFnames` or `keepClassnames` keeps names", () => {
		const source = fixture("javascript", "one-pass-s5-3");
		const { code } = minifyOnePass(source, keeps);
		// Where the test and the part going are no longer than `(0,)`, the expression stays; a computed key or an element names nothing; a known test keeps a function or class unnamed in either mode.
		expect(code).toMatchSnapshot();
		expect(runProgram(code)).toBe(runProgram(source));
		// Under the defaults no name is promised: the old folds stay.
		expect(minifyOnePass(source, folds).code).toMatchSnapshot();
		const modules = {
			compress: { keepFnames: true, keepClassnames: true },
			mangle: false,
			module: true
		};
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or"
				),
				modules
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-2"
				),
				modules
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-3"
				),
				{ ...modules, compress: {} }
			).code
		).toMatchSnapshot();
		// An `if` or `?:` setting one name either way keeps the value it names.
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-4"
				),
				keeps
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-5"
				),
				keeps
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-6"
				),
				folds
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-7"
				),
				keeps
			).code
		).toMatchSnapshot();
		expect(
			minifyOnePass(
				fixture(
					"javascript",
					"one-pass-minify-family-s-round-8-should-keep-a-folded-anonymous-function-or-8"
				),
				keeps
			).code
		).toMatchSnapshot();
	});

	it("should keep a call in place returning an anonymous function where its place would name it, where `keepFnames` keeps names", () => {
		const source = fixture("javascript", "one-pass-s5-4");
		const { code } = minifyOnePass(source, keeps);
		expect(code).toMatchSnapshot();
		expect(runProgram(code)).toBe(runProgram(source));
		// Under the defaults no name is promised: the old folds stay.
		expect(minifyOnePass(source, folds).code).toMatchSnapshot();
	});
});

describe("printing again what the one pass printed", () => {
	it("should print a conditional's merged call and a call printing as its argument without parentheses a reprint drops", () => {
		const options = { compress: {}, mangle: false };
		for (const [source, expected, sourceType] of [
			// A conditional printing as one call takes back the `(` it opened with, but as `new`'s callee, an `await`'s argument or a tag.
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged"
				),
				'function f(e,t){t&&console.error(e?"a":"b",e)}'
			],
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-2"
				),
				"function f(i,a){return 3*Math.abs(i!==0?i:a)}"
			],
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-3"
				),
				'function f(e,t,g){x=new(e?g("aaaa",e,t,1):g("bbbb",e,t,1))}'
			],
			// A merged assignment keeps them: `t&&x=a` sets an rvalue.
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-4"
				),
				'function f(t,s){t&&(s?this.v=g(1,t,s,"aa"):this.v=g(2,t,s,"aa"))}'
			],
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-5"
				),
				'function f(e,t,g){x=(e?g("aaaa",e,t,1):g("bbbb",e,t,1))`q`}'
			],
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-6"
				),
				'let flag="function"==typeof Promise;export const picked=await(flag?Promise.resolve(4):Promise.resolve(5));',
				"module"
			],
			// A call printing as the argument its parameter's one read evaluates parenthesizes it as that argument.
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-7"
				),
				"function w(a){x=a||g()}"
			],
			[
				fixture(
					"javascript",
					"printing-again-what-the-one-pass-printed-should-print-a-conditional-s-merged-8"
				),
				"function w(a){x=y*(a||g())}"
			]
		]) {
			const settled =
				sourceType === "module"
					? { sourceType: /** @type {const} */ ("module") }
					: {};
			const once = minifyOnePass(source, { ...options, ...settled }).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, { ...options, ...settled }).code).toBe(once);
		}
	});
	it("should drop a loop breaking the labeled block it ends, its head holding what joined it or a `var`", () => {
		const options = { compress: {}, mangle: false };
		const once = minifyOnePass(
			fixture(
				"javascript",
				"minify-drops-a-loop-breaking-the-labeled-block-it-ends"
			),
			options
		).code;
		// `break block` leaves the loop where it leaves the block, so the loop runs its head once.
		expect(once).toContain('function joined(){console.log("first")}');
		expect(once).toContain(
			'function declared(){var i=console.log("declared");return[i,i]}'
		);
		expect(minifyOnePass(once, options).code).toBe(once);
	});
	it("should fold a test a call prints as a sequence for, keeping what runs before its value", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		for (const [name, expected] of [
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence",
				"f((g(),a));"
			],
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-2",
				"var n=0;f((n++,a)),g(n);"
			],
			// An array nobody reads runs its elements, the call's value going.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-3",
				"var n=0;f((n++,a)),g(n);"
			],
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-4",
				"f((g(),h(),b)),f((g(),b));"
			]
		]) {
			const source = fixture("javascript", name);
			const once = minifyOnePass(source, options).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(once);
		}
	});
	it("should fold a known left side, an `if` test, a sequence's last value and an unread array's conditional a call prints as a sequence for", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		for (const [name, expected] of [
			// `&&`, `||` and `??` whose left side the value decides.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-5",
				"f((g(),a)),f((h(),b)),f((k(),c));"
			],
			// A function returning a sequence.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-6",
				"f((g(),a)),f((h(),b));"
			],
			// An `if`'s test, the function moved to it known once moves are.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-7",
				"g(),h(),x(),k();"
			],
			// The last value of a sequence a known test runs.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-8",
				"f((g(),h(),b));"
			],
			// A conditional an unread array runs, its branches running nothing.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-9",
				"f((g(),a)),h(),f((k(),a));"
			],
			// A template's `${}` takes the known left side's sequence bare.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-test-a-call-prints-as-a-sequence-10",
				"f(`${g(),c}`);"
			]
		]) {
			const source = fixture("javascript", name);
			const once = minifyOnePass(source, options).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(once);
		}
	});
	it("should fold a loop test a call prints as a sequence for, the function it calls moved into the loop", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		for (const [name, expected, again = expected] of [
			// `while`, `for` never looping and `do` tests of functions running a call first.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-loop-test-a-call-prints-as-a-sequence",
				"for(;g(),1;)x();h();do{z()}while(k(),0);"
			],
			// A known test's conditional takes the `for` test's place bare.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-loop-test-a-call-prints-as-a-sequence-2",
				"for(;g(),1;)x();"
			],
			// `&&` and `||` whose left side the call's value decides.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-loop-test-a-call-prints-as-a-sequence-3",
				"for(g();h(),1;)y();"
			],
			// A loop never looping prints what the call's function runs bare.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-loop-test-a-call-prints-as-a-sequence-4",
				"var r=0;if(t())r++;k(r);",
				// Its `if` held a block the first time, `t()&&r++` taking it only then.
				"var r=0;t()&&r++,k(r);"
			]
		]) {
			const source = fixture("javascript", name);
			const once = minifyOnePass(source, options).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(again);
		}
	});
	it("should fold an `if` a call prints as a sequence for, whose branches list statements or a sequence", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		for (const [name, expected] of [
			// Branches of two statements each, the test known.
			[
				"printing-again-what-the-one-pass-printed-should-fold-an-if-a-call-prints-as-a-sequence-for",
				"g(),x(),y(),h(),z(),w();"
			],
			// The branch a known test picks lists its sequence bare.
			[
				"printing-again-what-the-one-pass-printed-should-fold-an-if-a-call-prints-as-a-sequence-for-2",
				"g(),x(),y(),a?k():(h(),x(),y());"
			],
			// The test not known, what runs first opens the `?:` bare.
			[
				"printing-again-what-the-one-pass-printed-should-fold-an-if-a-call-prints-as-a-sequence-for-3",
				"for(g(),t()?(x(),y()):z();h(),t()?a:b;)x();"
			],
			[
				"printing-again-what-the-one-pass-printed-should-fold-an-if-a-call-prints-as-a-sequence-for-4",
				"for(;g(),t()&&t();)x();if(h(),t()||t())y();"
			]
		]) {
			const source = fixture("javascript", name);
			const once = minifyOnePass(source, options).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(once);
		}
	});
	it("should fold a `switch` a call prints as a sequence for, the function it calls moved there", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		/** @type {string[]} */
		const alone = [];
		for (const [name, expected] of [
			// The case it matches runs to its `break`.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-switch-a-call-prints-as-a-sequence-for",
				"g(),y();"
			],
			// No case matching, the `default` in the middle runs, falling through.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-switch-a-call-prints-as-a-sequence-for-2",
				"g(),q(),y(),k();"
			],
			// Falling through to the end, and the first of two cases alike.
			[
				"printing-again-what-the-one-pass-printed-should-fold-a-switch-a-call-prints-as-a-sequence-for-3",
				"g(),y(),z(),h(),w();"
			]
		]) {
			const source = fixture("javascript", name);
			const once = minifyOnePass(source, options).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(once);
			alone.push(once);
		}
		// What one run queued for later reads nothing of the next run's.
		const first = fixture(
			"javascript",
			"printing-again-what-the-one-pass-printed-should-fold-a-switch-a-call-prints-as-a-sequence-for"
		);
		const second = fixture(
			"javascript",
			"printing-again-what-the-one-pass-printed-should-fold-a-switch-a-call-prints-as-a-sequence-for-3"
		);
		expect(minifyOnePass(first, options).code).toBe(alone[0]);
		expect(minifyOnePass(second, options).code).toBe(alone[2]);
	});
	it("should drop the `var` starting a loop a call decides never loops", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		for (const [name, expected] of [
			// Its test runs what the call's function runs, nothing more.
			[
				"printing-again-what-the-one-pass-printed-should-drop-the-var-of-a-loop-a-call-decides-never-loops",
				"g();"
			],
			// Joined to the statements around it.
			[
				"printing-again-what-the-one-pass-printed-should-drop-the-var-of-a-loop-a-call-decides-never-loops-2",
				"a(),g(),b();"
			],
			// A test running nothing: the loop goes whole.
			[
				"printing-again-what-the-one-pass-printed-should-drop-the-var-of-a-loop-a-call-decides-never-loops-3",
				"a(),b();"
			],
			// A sequence test.
			[
				"printing-again-what-the-one-pass-printed-should-drop-the-var-of-a-loop-a-call-decides-never-loops-4",
				"g(),k();"
			]
		]) {
			const source = fixture("javascript", name);
			const once = minifyOnePass(source, options).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(once);
		}
		// One a write after the loop sets stays: strict, a write to a name
		// nothing declares throws.
		const source = fixture(
			"javascript",
			"printing-again-what-the-one-pass-printed-should-drop-the-var-of-a-loop-a-call-decides-never-loops-5"
		);
		const once = minifyOnePass(source, options).code;
		expect(runProgram(`"use strict";${once}`)).toBe("m\nend");
	});
	it("should inline a function whose `if` a known test decides, keeping what the test runs", () => {
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module"),
			toplevel: true
		};
		const name =
			"printing-again-what-the-one-pass-printed-should-inline-a-function-a-known-if-test-returns-from";
		/** @type {string[]} */
		const alone = [];
		for (const [suffix, expected] of [
			// A sequence test ending in a constant picks the `return`.
			["", "k((g(),1));"],
			// A call printing as such a sequence too.
			["-2", "k((g(),1));"],
			// Known false, it picks the `else`; what runs first is items.
			["-3", "k((g(),f(),y()));"],
			// Called twice, the function stays, its `?:` folding.
			["-4", "function n(){return g(),1}k(n()),k(n());"],
			["-5", "function n(){return g(),f(),a,b}k(n()),k(n());"],
			// A sequence an arrow runs first is items of the call's.
			["-6", "k((g(),f(),1));"]
		]) {
			const once = minifyOnePass(
				fixture("javascript", name + suffix),
				options
			).code;
			expect(once).toBe(expected);
			expect(minifyOnePass(once, options).code).toBe(once);
			alone.push(once);
		}
		// What one run noted reads nothing of the next run's.
		expect(
			minifyOnePass(fixture("javascript", `${name}-4`), options).code
		).toBe(alone[3]);
		expect(minifyOnePass(fixture("javascript", name), options).code).toBe(
			alone[0]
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

	it("writes no map when the asset has none", async () => {
		const { code, map } = await jsMinify(
			{ "a.js": SOURCE },
			undefined,
			{},
			false
		);
		expect(code).toBe("var x=1;console.log(x);");
		expect(map).toBeUndefined();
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

describe("one-pass minify of a deleted template", () => {
	it.each([
		"one-pass-delete-template-unread",
		"fuzz-logical-unread-template",
		"fuzz-and-unread-template"
	])("should drop unread template text and keep conversions (%s)", (name) => {
		const source = fixture("javascript", name);
		const { code } = minifyOnePass(source, { compress: {}, mangle: true });
		const again = minifyOnePass(code, { compress: {}, mangle: true }).code;

		expect(code).toBe("`${a}`;");
		expect(again).toBe(code);

		/** @type {string[]} */
		const hints = [];
		const a = {
			/**
			 * @param {string} hint what the conversion asks for
			 * @returns {string} an empty string
			 */
			[Symbol.toPrimitive](hint) {
				hints.push(hint);
				return "";
			}
		};
		vm.runInNewContext(source, { a });
		expect(hints).toEqual(["string"]);
		hints.length = 0;
		vm.runInNewContext(code, { a });
		expect(hints).toEqual(["string"]);
	});

	it("should preserve neighboring delete and template behavior", () => {
		const options = { compress: {}, mangle: true };
		/**
		 * @param {string} source the code to minify
		 * @returns {string} its minified code
		 */
		const minify = (source) => minifyOnePass(source, options).code;

		expect(
			minify(
				fixture("javascript", "one-pass-delete-template-constant-substitution")
			)
		).toBe("");
		expect(
			minify(fixture("javascript", "one-pass-delete-member-expression"))
		).toBe("delete obj.x;");
		expect(
			minify(fixture("javascript", "one-pass-template-literal-unread"))
		).toBe("`${a}`;");

		let calls = 0;
		const source = fixture(
			"javascript",
			"one-pass-delete-template-call-substitution"
		);
		const code = minify(source);
		expect(code).toBe("`${f()}`;");
		expect(minify(code)).toBe(code);
		new Function("f", source)(() => {
			calls++;
			return "";
		});
		expect(calls).toBe(1);
		calls = 0;
		new Function("f", code)(() => {
			calls++;
			return "";
		});
		expect(calls).toBe(1);
	});
});

describe("one-pass dead catch redeclarations", () => {
	it("should preserve function bindings and live catch values", () => {
		const source = fixture("javascript", "minify-dead-catch-hoist-bindings");
		const options = { compress: { toplevel: true }, mangle: false };
		const expected = runProgram(source);
		let code = source;
		for (let i = 0; i < 3; i++) {
			const next = minifyOnePass(code, options).code;
			expect(runProgram(next)).toBe(expected);
			expect(
				minifyOnePass(code, { ...options, source: "input.js", content: code })
					.code
			).toBe(next);
			code = next;
		}
	});
});

describe("one-pass discarded collapsed literals", () => {
	it("should preserve extracted effects and reads of escaping values", () => {
		const source = fixture("javascript", "minify-collapsed-literal-effects");
		const options = { compress: { toplevel: true }, mangle: false };
		const expected = runProgram(source);
		expect(expected).toContain("retained keep");
		expect(expected).toContain("saved keep");
		expect(expected).not.toContain("Error");
		let code = source;
		for (let index = 0; index < 3; index++) {
			const next = minifyOnePass(code, options).code;
			expect(runProgram(next)).toBe(expected);
			expect(
				minifyOnePass(code, { ...options, source: "input.js", content: code })
					.code
			).toBe(next);
			code = next;
		}
	});
});

describe("one-pass readonly copies of straight values", () => {
	it("should preserve scope, rollback and reference-sensitive reads", () => {
		const source = fixture("javascript", "minify-readonly-copy-boundaries");
		const options = { compress: { toplevel: true }, mangle: false };
		const expected = runProgram(source);
		expect(expected).toContain("global 5 7");
		expect(expected).toContain("captured 5,7");
		expect(expected).toContain("before ReferenceError");
		expect(expected).toContain("delete false");
		expect(expected).toContain("heritage TypeError");
		let code = source;
		for (let index = 0; index < 3; index++) {
			const next = minifyOnePass(code, options).code;
			expect(runProgram(next)).toBe(expected);
			expect(
				minifyOnePass(code, { ...options, source: "input.js", content: code })
					.code
			).toBe(next);
			code = next;
		}
	});
});

describe("discarded relational conversions", () => {
	it("should keep swapped comparison parentheses stable after discarded sequence items", () => {
		const source = fixture(
			"javascript",
			"minify-swapped-comparison-sequence-start"
		);
		const options = { compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(minifyOnePass(code, options).code).toBe(code);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should keep conversions through replaced prototype methods", () => {
		const source = fixture(
			"javascript",
			"minify-relational-prototype-conversions"
		);
		const expected = runProgram(source);
		expect(expected).toBe("regexp value\nregexp string\narray value\ndone");
		for (const compress of [{}, { unsafe: true, pureConversions: false }]) {
			const options = { compress, mangle: false };
			let input = source;
			for (let index = 0; index < 3; index++) {
				const { code } = minifyOnePass(input, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(input, {
						...options,
						source: "input.js",
						content: input
					}).code
				).toBe(code);
				input = code;
			}
		}
	});

	it("should preserve observable conversions before removing unread expressions", () => {
		const source = fixture(
			"javascript",
			"minify-discarded-relational-conversions"
		);
		const expected = runProgram(source);
		expect(expected).toBe(
			"convert\nconvert\nconvert\nconvert\nconvert\n1\nconvert\nconvert\ndone"
		);
		for (const compress of [
			{},
			{ pureConversions: true },
			{ unsafe: true, pureConversions: false }
		]) {
			const options = { compress, mangle: false };
			let input = source;
			for (let index = 0; index < 3; index++) {
				const { code } = minifyOnePass(input, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(input, {
						...options,
						source: "input.js",
						content: input
					}).code
				).toBe(code);
				input = code;
			}
		}
		const unsafe = minifyOnePass(source, {
			compress: { unsafe: true },
			mangle: false
		}).code;
		expect(runProgram(unsafe)).toBe("1\ndone");
	});
});

describe("short computed undefined keys", () => {
	it("should preserve bound keys, conversion effects and inferred names", () => {
		const source = fixture(
			"javascript",
			"minify-computed-undefined-boundaries"
		);
		const options = { ecma: 2020, compress: {}, mangle: false };
		const expected = runProgram(source);
		expect(expected).toBe("convert\n2 3 4\nundefined");
		let input = source;
		for (let index = 0; index < 3; index++) {
			const { code } = minifyOnePass(input, options);
			expect(runProgram(code)).toBe(expected);
			expect(
				minifyOnePass(input, { ...options, source: "input.js", content: input })
					.code
			).toBe(code);
			input = code;
		}
	});

	it("should retain the shorter primitive key spelling on modern targets", () => {
		const source = fixture("javascript", "one-pass-computed-undefined-key");
		const options = { ecma: 2020, compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("{[void 0]:1}");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(minifyOnePass(code, options).code).toBe(code);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const legacy = minifyOnePass(source, { ...options, ecma: 5 }).code;
		expect(legacy).toContain("{undefined:1}");
		expect(runProgram(legacy)).toBe(runProgram(source));
		for (const compress of [
			{ ie8: true },
			{ computedProps: false },
			{ globalDefs: { undefined: "undefined" } }
		]) {
			const { code: kept } = minifyOnePass(source, { ...options, compress });
			expect(kept).not.toContain("{[void 0]:1}");
			expect(runProgram(kept)).toBe(runProgram(source));
		}
		const withDefinitions = minifyOnePass(source, {
			...options,
			compress: { globalDefs: { other: 1 } }
		}).code;
		expect(withDefinitions).toContain("{[void 0]:1}");
		expect(runProgram(withDefinitions)).toBe(runProgram(source));
	});
});

describe("fixed parameter call factoring", () => {
	it("should preserve mutable callees, argument order and parameter initialization", () => {
		const source = fixture("javascript", "minify-fixed-callee-boundaries");
		const expected = runProgram(source);
		expect(expected).toContain("before getter\ngetter");
		expect(expected).toContain("before argument\nargument");
		expect(expected).toContain("optional test");
		expect(expected).toContain("default ReferenceError");
		expect(expected).toContain("before throw\nchosen\nnoncallable TypeError");
		for (const mangle of [false, true]) {
			const options = { ecma: 2020, compress: {}, mangle };
			let input = source;
			for (let index = 0; index < 3; index++) {
				const { code } = minifyOnePass(input, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(input, {
						...options,
						source: "input.js",
						content: input
					}).code
				).toBe(code);
				input = code;
			}
		}
	});
});

describe("OXC gap reductions", () => {
	it("should leave custom name counters in control of their frequencies", () => {
		const source = fixture("javascript", "one-pass-frequency-long-parameter");
		/** @type {string[]} */
		const events = [];
		const counter = {
			reset() {
				events.push("reset");
			},
			/**
			 * @param {string} chars counted text
			 * @param {number} delta count change
			 */
			consider(chars, delta) {
				events.push(`consider:${delta}`);
			},
			sort() {
				events.push("sort");
			},
			/**
			 * @param {number} index name index
			 * @returns {string} the name
			 */
			get(index) {
				return `custom${index}`;
			}
		};
		const { code } = minifyOnePass(source, {
			ecma: 2020,
			compress: {},
			mangle: { nthIdentifier: counter }
		});
		expect(events).toEqual(["reset", "consider:1", "sort"]);
		expect(runProgram(code)).toBe(runProgram(source));
	});

	it("should retain constructor validation for unused classes extending pure calls", () => {
		const source = fixture("javascript", "minify-throwing-call-heritage");
		for (const mangle of [false, true]) {
			let input = source;
			for (let pass = 0; pass < 2; pass++) {
				const options = { ecma: 2020, module: true, compress: {}, mangle };
				const { code } = minifyOnePass(input, options);
				expect(runProgram(code)).toBe(runProgram(source));
				expect(
					minifyOnePass(input, {
						...options,
						source: "input.js",
						content: input
					}).code
				).toBe(code);
				expect(
					minifyOnePass(code, { ...options, compress: false, mangle: false })
						.code
				).toBe(code);
				input = code;
			}
		}
	});

	it("should leave equality tests bare while grouping equality operands", () => {
		const source = fixture("javascript", "minify-equality-test-parentheses");
		for (const mangle of [false, true]) {
			const options = { ecma: 2020, compress: {}, mangle };
			const { code } = minifyOnePass(source, options);
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(code, { ...options, compress: false, mangle: false }).code
			).toBe(code);
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
	});

	it("should separate repeated simple calls without separating complex arguments", () => {
		const source = fixture("javascript", "one-pass-repeated-simple-calls");
		for (const mangle of [false, true]) {
			const options = { compress: {}, mangle };
			const { code } = minifyOnePass(source, options);
			expect(code).toContain("id(string);id(string);id(string);id(string)");
			expect(code).toContain("}),id(function");
			expect(runProgram(code)).toBe(runProgram(source));
			expect(
				minifyOnePass(source, {
					...options,
					source: "input.js",
					content: source
				}).code
			).toBe(code);
		}
		const handler = fixture("javascript", "one-pass-repeated-handler-calls");
		for (const mangle of [false, true]) {
			/** @type {ProcessOptions} */
			const options = { sourceType: "event-handler", compress: {}, mangle };
			const { code } = minifyOnePass(handler, options);
			expect(runProgram(`(function(){${code}})()`)).toBe(
				runProgram(`(function(){${handler}})()`)
			);
			expect(
				minifyOnePass(handler, {
					...options,
					source: "input.js",
					content: handler
				}).code
			).toBe(code);
		}
	});

	it("should keep plain hexadecimal spellings on a raw-size tie", () => {
		const source = fixture("javascript", "one-pass-hexadecimal-ties");
		const options = { ecma: 2021, compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("0xffffffff,0x80000000,0x5bd1e995,255,16,65536");
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		expect(minifyOnePass(code, { compress: false, mangle: false }).code).toBe(
			code
		);
		/** @type {ProcessOptions & { mode: "beautify" }} */
		const readableOptions = { ...options, mode: "beautify", compress: false };
		const readable = minifyOnePass(source, readableOptions).code;
		expect(readable).not.toContain("0xffffffff");
		expect(
			minifyOnePass(source, {
				...readableOptions,
				source: "input.js",
				content: source
			}).code
		).toBe(readable);
	});
});

describe("adjacent return folds", () => {
	for (const name of [
		"minify-folded-value-precedence",
		"minify-no-sequence-conditional-blocks"
	]) {
		it(`should preserve folded values in ${name}`, () => {
			const source = fixture("javascript", name);
			const expected = runProgram(source);
			for (const mangle of [false, true]) {
				let input = source;
				for (let pass = 0; pass < 3; pass++) {
					const options = {
						ecma: 2020,
						module: true,
						compress: name.includes("no-sequence")
							? { sequences: false, pure_conversions: false }
							: {},
						mangle,
						format: { braces: true }
					};
					const { code } = minifyOnePass(input, options);
					expect(runProgram(code)).toBe(expected);
					expect(
						minifyOnePass(input, {
							...options,
							source: "input.js",
							content: input
						}).code
					).toBe(code);
					input = code;
				}
			}
		});
	}

	it("should keep returned sequence, assignment and substituted eval values indirect", () => {
		const source = fixture("javascript", "minify-return-reference-values");
		const expected = "true true\ntrue true\nundefined undefined";
		expect(runProgram(source)).toBe(expected);
		for (const mangle of [false, true]) {
			let input = source;
			for (let index = 0; index < 3; index++) {
				const options = { compress: {}, mangle };
				const { code } = minifyOnePass(input, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(input, {
						...options,
						source: "input.js",
						content: input
					}).code
				).toBe(code);
				input = code;
			}
		}
	});

	it("should keep the existing option and comment callback boundaries", () => {
		const source = fixture("javascript", "one-pass-adjacent-return-folds");
		for (const options of [
			{ compress: { conditionals: false }, mangle: false },
			{ compress: {}, mangle: false, format: { comments: () => true } }
		]) {
			const { code } = minifyOnePass(source, options);
			expect(code).not.toContain("return callback(test?first:second)");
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

	it("should retain conversions, names, scopes and finally completion", () => {
		const source = fixture("javascript", "minify-adjacent-return-boundaries");
		const expected = runProgram(source);
		expect(expected).toContain("convert\nafter 1");
		expect(expected).toContain("argument 1\nfinally\nargument 2\nfinally");
		expect(expected).toContain('names "" ""');
		expect(expected).toContain("heritage TypeError");
		expect(expected).toContain("static key\nstatic TypeError\ninstance key");
		expect(expected).toContain(
			"references true true ReferenceError ReferenceError true function false"
		);
		for (const mangle of [false, true]) {
			let input = source;
			for (let index = 0; index < 3; index++) {
				const options = { ecma: 2020, compress: {}, mangle };
				const { code } = minifyOnePass(input, options);
				expect(runProgram(code)).toBe(expected);
				expect(
					minifyOnePass(input, {
						...options,
						source: "input.js",
						content: input
					}).code
				).toBe(code);
				input = code;
			}
		}
	});
});

describe("logical assignment bodies", () => {
	it("should distribute negated tests while retaining operand mappings", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-negated-test-mappings");
		const options = { compress: {}, mangle: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain(
			'key!="constructor"||!isProto&&hasOwnProperty.call(object,key)'
		);
		expect(code).toContain("condition&&!condition(state)");
		expect(runProgram(code)).toBe(runProgram(source));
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
		for (const [printed, original] of [
			["key!=", "key =="],
			["isProto&&", "isProto ||"],
			["hasOwnProperty.call", "hasOwnProperty.call"],
			["object,key", "object, key"],
			["condition&&!", "condition ||"],
			["condition(state)", "condition(state)"]
		]) {
			const lines = source.slice(0, source.indexOf(original)).split("\n");
			expect(segments.get(code.indexOf(printed))).toEqual([
				lines.length - 1,
				lines[lines.length - 1].length
			]);
		}
	});
});

describe("negated test source maps", () => {
	it("should distribute a negation through nested comparison chains", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-negated-comparison-chain");
		const options = { compress: {}, mangle: false, module: false };
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("if(a!=b&&c!=d||e!=f)");
		expect(runProgram(code)).toBe(runProgram(source));
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			new SourceProcessor().process(source, {
				...options,
				mode: "minify",
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toBe(code);
		const segments = decodeLine(mapped.map.mappings);
		for (const [printed, original] of [
			["a!=b", "a == b"],
			["c!=d", "c == d"],
			["e!=f", "e == f"]
		]) {
			const lines = source.slice(0, source.indexOf(original)).split("\n");
			expect(segments.get(code.indexOf(printed))).toEqual([
				lines.length - 1,
				lines[lines.length - 1].length
			]);
		}
	});
	/** @type {[string, string, string, number, number][]} */
	const cases = [
		["minify-negated-test-maps", "a!==", "b!==", 10, 29],
		["minify-negated-run-maps", "a&&", "c)", 9, 21]
	];
	it.each(cases)(
		"should preserve negation output and operand mappings for %s",
		(name, left, right, leftColumn, rightColumn) => {
			const { SourceProcessor } = require("../../../lib/javascript/syntax");
			const source = fixture("javascript", name);
			const options = { compress: {}, mangle: false, ecma: 2020 };
			const { code } = minifyOnePass(source, options);
			const mapped =
				/** @type {{ code: string, map: { mappings: string } }} */ (
					new SourceProcessor().process(source, {
						mode: "minify",
						...options,
						source: "input.js",
						content: source
					})
				);
			expect(mapped.code).toBe(code);
			const segments = decodeLine(mapped.map.mappings);
			expect(segments.get(code.indexOf(left, code.indexOf("if(")))).toEqual([
				1,
				leftColumn
			]);
			expect(segments.get(code.indexOf(right, code.indexOf("if(")))).toEqual([
				1,
				rightColumn
			]);
		}
	);
});

describe("gzip output choices", () => {
	it("should fold repeated escaped surrogate results of empty-search replaceAll", () => {
		const source = fixture(
			"javascript",
			"minify-repeated-surrogate-replace-all"
		);
		const options = { compress: { ecma: 2020 }, ecma: 2020, mangle: true };
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("replaceAll");
		expectGzipAtMost(code, 38);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const behavior = fixture(
			"javascript",
			"minify-repeated-surrogate-replace-all-behavior"
		);
		expect(runProgram(minifyOnePass(behavior, options).code)).toBe(
			runProgram(behavior)
		);
	});

	it("should move an unmangled self-reading declaration with its name and frame", () => {
		const source = fixture("javascript", "minify-moved-recursive-declaration");
		const options = {
			compress: {
				defaults: false,
				reduce_vars: true,
				toplevel: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("console.log(function f(n)");
		expectGzipAtMost(code, 71);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const bootstrap = fixture(
			"javascript",
			"minify-moved-self-passed-declaration"
		);
		const bootstrapOptions = { compress: { toplevel: false }, mangle: false };
		const printed = minifyOnePass(bootstrap, bootstrapOptions).code;
		expect(printed).toContain("function __webpack_require__(moduleId)");
		expect(printed).toContain("specific_microfront=__webpack_require__(");
		expect(
			minifyOnePass(bootstrap, {
				...bootstrapOptions,
				source: "input.js",
				content: bootstrap
			}).code
		).toBe(printed);
		const returned = fixture(
			"javascript",
			"minify-moved-self-returned-closure"
		);
		const returnedOptions = {
			compress: { toplevel: true, keep_fargs: false },
			mangle: false
		};
		const returnedCode = minifyOnePass(returned, returnedOptions).code;
		expect(returnedCode).toContain("function retained(");
		expect(runProgram(returnedCode)).toBe(runProgram(returned));
		expect(
			minifyOnePass(returned, {
				...returnedOptions,
				source: "input.js",
				content: returned
			}).code
		).toBe(returnedCode);
		const guards = fixture(
			"javascript",
			"minify-moved-self-declaration-guards"
		);
		for (const mangle of [false, true]) {
			const guardedOptions = {
				compress: { toplevel: true },
				mangle,
				keep_fnames: true,
				ecma: 2020
			};
			const output = minifyOnePass(guards, guardedOptions).code;
			expect(runProgram(output)).toBe(runProgram(guards));
			expect(
				minifyOnePass(guards, {
					...guardedOptions,
					source: "input.js",
					content: guards
				}).code
			).toBe(output);
		}
	});

	it("should join a discarded property read into a constant boolean return", () => {
		const source = fixture("javascript", "minify-property-boolean-return");
		const options = {
			compress: {
				defaults: false,
				booleans: true,
				collapse_vars: true,
				comparisons: true,
				conditionals: true,
				dead_code: true,
				evaluate: true,
				hoist_funs: true,
				if_return: true,
				join_vars: true,
				keep_fargs: true,
				loops: true,
				properties: true,
				sequences: true,
				side_effects: true,
				unused: true
			},
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("return o[p],!1");
		expectGzipAtMost(code, 110);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const behavior = fixture(
			"javascript",
			"minify-property-boolean-return-behavior"
		);
		const output = minifyOnePass(behavior, options).code;
		expect(runProgram(output)).toBe(runProgram(behavior));
		expect(
			minifyOnePass(behavior, {
				...options,
				source: "input.js",
				content: behavior
			}).code
		).toBe(output);
	});

	it("should repeat a precision string already written as the next argument", () => {
		const source = fixture("javascript", "minify-repeated-precision-strings");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain("12345e23.toPrecision(19)");
		expectGzipAtMost(code, 469);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		for (const name of [
			"minify-repeated-precision-string-behavior",
			"minify-repeated-precision-string-guards"
		]) {
			const input = fixture("javascript", name);
			const output = minifyOnePass(input, options).code;
			expect(runProgram(output)).toBe(runProgram(input));
			expect(
				minifyOnePass(input, { ...options, source: "input.js", content: input })
					.code
			).toBe(output);
		}
	});

	it("should separate a broken loop's effects when sequences are disabled", () => {
		const source = fixture(
			"javascript",
			"minify-broken-loop-sequences-disabled"
		);
		const options = {
			compress: { defaults: false, loops: true, dead_code: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toBe("a();b();c();d();f();h();j();k();");
		expectGzipAtMost(code, 50);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const guards = fixture("javascript", "minify-broken-loop-sequence-guards");
		const guarded = minifyOnePass(guards, options).code;
		expect(runProgram(guarded)).toBe(runProgram(guards));
		expect(
			minifyOnePass(guards, { ...options, source: "input.js", content: guards })
				.code
		).toBe(guarded);
	});

	it("should retain array-returning methods passed to another function", () => {
		const source = fixture("javascript", "minify-passed-array-methods");
		for (const { options, maximum } of [
			{
				options: {
					compress: { defaults: false, evaluate: true },
					mangle: false
				},
				maximum: 100
			},
			{
				options: { compress: {}, mangle: true, module: false, ecma: 2020 },
				maximum: 95
			}
		]) {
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
		const guards = fixture("javascript", "minify-passed-array-method-guards");
		const options = { compress: {}, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(guards, options);
		expect(runProgram(code)).toBe(runProgram(guards));
		expect(code).not.toContain("keys:()=>[`direct`]");
		expect(
			minifyOnePass(guards, { ...options, source: "input.js", content: guards })
				.code
		).toBe(code);
	});

	it("should retain const when its keyword repeats exported constants", () => {
		const source = fixture(
			"javascript",
			"minify-const-export-keyword-repetition"
		);
		const options = { compress: {}, mangle: true, module: true, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 86);
		expect(code.match(/\bconst /g)).toHaveLength(3);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		const guards = fixture("javascript", "minify-const-export-keyword-guards");
		minifyOnePass(guards, options);
		expect(minifyOnePass(source, options).code).toBe(code);
	});

	it("should keep useful braces around nested do loops before else", () => {
		const source = fixture("javascript", "minify-nested-do-else-braces");
		const options = { compress: {}, mangle: false, module: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 74);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should retain separators between repeated string calls", () => {
		const source = fixture(
			"javascript",
			"minify-repeated-string-call-separators"
		);
		const options = { compress: {}, mangle: false, module: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 71);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});

	it("should retain separators between repeated logical calls", () => {
		const source = fixture(
			"javascript",
			"minify-repeated-logical-call-separators"
		);
		const options = { compress: {}, mangle: false, module: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expectGzipAtMost(code, 54);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("spread call arguments", () => {
	it("should keep large spread calls within the parser's argument limit", () => {
		const source = fixture("javascript", "minify-large-spread-call-holes");
		const options = { compress: {}, mangle: false, module: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(code).toContain("...");
	});

	it("should close both spread-hole gzip gaps", () => {
		const sources = fixture("javascript", "minify-spread-call-hole-sizes")
			.trim()
			.split("\n");
		const options = {
			compress: { passes: 2, ecma: 2020 },
			mangle: true,
			module: false,
			ecma: 2020
		};
		for (const [index, source] of sources.entries()) {
			const { code } = minifyOnePass(source, options);
			expectGzipAtMost(code, index === 0 ? 40 : 44);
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

describe("local compound guards", () => {
	it("should join a guarded local update with the final expression", () => {
		const { SourceProcessor } = require("../../../lib/javascript/syntax");
		const source = fixture("javascript", "minify-guarded-local-compound");
		const options = {
			compress: { defaults: false, conditionals: true, sequences: true },
			mangle: false
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain(
			"function guarded(value,step,report){value&&(value+=step),report(value)}"
		);
		expect(runProgram(code)).toBe(runProgram(source));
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
		for (const [printed, original] of [
			["value+=step", "value += step"],
			["step),report", "step;"],
			["report(value)", "report(value)"]
		]) {
			const lines = source.slice(0, source.indexOf(original)).split("\n");
			expect(segments.get(code.indexOf(printed))).toEqual([
				lines.length - 1,
				lines[lines.length - 1].length
			]);
		}
	});
});

describe("nested unread conditional branches", () => {
	it.each([
		"minify-unread-generator-conditional-return",
		"minify-unread-conditional-class-throws"
	])("should retain stable parentheses for %s", (name) => {
		const source = fixture("javascript", name);
		const options = {
			compress: {
				defaults: false,
				conditionals: true,
				side_effects: true,
				if_return: true
			},
			mangle: false,
			ecma: 2020,
			format: { comments: false }
		};
		const { code } = minifyOnePass(source, options);
		expect(minifyOnePass(code, { ...options, compress: false }).code).toBe(
			code
		);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("retained call and branch plans", () => {
	it.each(["minify-dead-sequence-branch", "minify-undefined-return-guard"])(
		"should keep %s stable without changing its effects",
		(name) => {
			const source = fixture("javascript", name);
			for (const module of [false, true]) {
				for (const mangle of [false, true]) {
					/** @type {ProcessOptions} */
					const options = {
						compress: {},
						mangle,
						module,
						sourceType: module ? "module" : "script"
					};
					const { code } = minifyOnePass(source, options);
					expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
						code
					);
					if (module) {
						expect(
							minifyOnePass(code, { ...options, compress: false }).code
						).toBe(code);
					}
					if (!module || runsModules()) {
						expect(behaviorOf(code, module).transcript).toBe(
							behaviorOf(source, module).transcript
						);
					}
					expect(
						minifyOnePass(source, {
							...options,
							source: "input.js",
							content: source
						}).code
					).toBe(code);
				}
			}
		}
	);
});

describe("variables under a false effectful test", () => {
	it("should keep a retained false if separate from the following statement", () => {
		const source = fixture(
			"javascript",
			"minify-false-test-hoisted-vars-false-effect-test-hoists-nested-var"
		);
		for (const module of [false, true]) {
			for (const mangle of [false, true]) {
				/** @type {ProcessOptions} */
				const options = {
					compress: {},
					mangle,
					module,
					sourceType: module ? "module" : "script",
					ecma: 2020
				};
				const first = minifyOnePass(source, options).code;
				const second = minifyOnePass(first, { ...options, mangle: false }).code;
				expect(() =>
					acorn.parse(second, {
						ecmaVersion: 2020,
						sourceType: module ? "module" : "script"
					})
				).not.toThrow();
				expect(runProgram(second)).toBe(runProgram(source));
			}
		}
	});
});

describe("reduced constructor callee layout", () => {
	it("should print a retained function constructor without duplicate parentheses", () => {
		const source = fixture(
			"javascript",
			"minify-identity-returned-function-construct-frame"
		);
		const options = { compress: { toplevel: true }, mangle: false, ecma: 2020 };
		const { code } = minifyOnePass(source, options);
		expect(runProgram(code)).toBe(runProgram(source));
		expect(
			minifyOnePass(code, { compress: false, mangle: false, ecma: 2020 }).code
		).toBe(code);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
	});
});

describe("call sequence gzip regressions", () => {
	it.each([
		["minify-call-sequence-local-arguments", 97],
		["minify-call-sequence-property-annotation", 116],
		["minify-call-sequence-nested-members", 122],
		["minify-call-sequence-updates", 236]
	])("should retain the compact call sequence in %s", (name, maximum) => {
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
			module: false,
			format: { comments: false, shorthand: true }
		}).code;
		expectGzipAtMost(normalized, maximum);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(code);
		expect(runProgram(code)).toBe(runProgram(source));
	});
});

for (const sourceType of /** @type {const} */ (["script", "module"])) {
	describe(`unread literal misses (${sourceType})`, () => {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		const setup = fixture("javascript", "minify-unread-literal-miss-runtime");
		const effectLines = fixture(
			"javascript",
			"minify-unread-literal-miss-effects"
		)
			.trim()
			.split("\n");
		const guardLines = fixture(
			"javascript",
			"minify-unread-literal-miss-reference-guards"
		)
			.trim()
			.split("\n");

		goalTest.each([
			{ name: "single effect", line: 1, expected: "x,g();", trace: "g" },
			{
				name: "retained license",
				line: 4,
				expected: "/*! license1 */x,g();",
				trace: "g"
			},
			{ name: "array hole", line: 2, expected: "x,g(),h();", trace: "g\nh" },
			{ name: "past array end", line: 3, expected: "x,g(),h();", trace: "g\nh" }
		])(
			"should finish the unread placement for $name",
			({ line, expected, trace }) => {
				const source = effectLines[line];
				for (const mangle of [false, true]) {
					const options = {
						compress: {},
						mangle,
						module: moduleGoal,
						sourceType
					};
					const first = minifyOnePass(source, options).code;
					const next = minifyOnePass(first, { ...options, mangle: false }).code;
					expect(first).toBe(expected);
					expect(next).toBe(first);
					for (const code of [source, first, next]) {
						expect(behaviorOf(setup + code, moduleGoal).transcript).toBe(trace);
					}
					const mapped =
						/** @type {{ code: string, map: { mappings: string, sourcesContent: string[] } }} */ (
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							})
						);
					expect(mapped.code).toBe(first);
					expect(mapped.map.sourcesContent).toEqual([source]);
					for (const [column, [line, original]] of decodeLine(
						mapped.map.mappings
					)) {
						expect(column).toBeLessThanOrEqual(first.length);
						expect(line).toBe(0);
						expect(original).toBeLessThanOrEqual(source.length);
					}
				}
			}
		);

		goalTest(
			"should preserve observed values, prototype getters and references",
			() => {
				for (const { line, expected } of [
					{ line: 0, expected: "g\nh\nundefined" },
					{ line: 1, expected: "g\ngetter" },
					{ line: 2, expected: "g\nTypeError" },
					{ line: 3, expected: "g\nTypeError" },
					{ line: 4, expected: "g\ntrue" }
				]) {
					const source = guardLines[line];
					for (const compress of [
						{},
						{ side_effects: false },
						{ evaluate: false },
						{ dead_code: false }
					]) {
						for (const mangle of [false, true]) {
							const options = {
								compress,
								mangle,
								module: moduleGoal,
								sourceType
							};
							const first = minifyOnePass(source, options).code;
							const next = minifyOnePass(first, {
								...options,
								mangle: false
							}).code;
							for (const code of [source, first, next]) {
								expect(behaviorOf(setup + code, moduleGoal).transcript).toBe(
									expected
								);
							}
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(first);
						}
					}
				}
			}
		);

		goalTest(
			"should preserve a leading strict directive around unread misses",
			() => {
				const source = fixture(
					"javascript",
					"minify-unread-literal-miss-effects"
				);
				for (const compress of [
					{},
					{ side_effects: false },
					{ evaluate: false },
					{ dead_code: false }
				]) {
					const options = {
						compress,
						mangle: false,
						module: moduleGoal,
						sourceType
					};
					const first = minifyOnePass(source, options).code;
					const next = minifyOnePass(first, { ...options, mangle: false }).code;
					for (const code of [source, first, next]) {
						expect(behaviorOf(setup + code, moduleGoal).transcript).toBe(
							"g\ng\nh\ng\nh\ng\ntrue"
						);
					}
					if (!moduleGoal) expect(first).toMatch(/^['"]use strict['"]/);
					expect(
						minifyOnePass(source, {
							...options,
							source: "input.js",
							content: source
						}).code
					).toBe(first);
				}
			}
		);
	});
}

for (const sourceType of /** @type {const} */ (["script", "module"])) {
	const moduleGoal = sourceType === "module";
	const goalTest = moduleGoal && !runsModules() ? it.skip : it;
	goalTest.each([
		"one-pass-split-literal-limit",
		"one-pass-join-of-split-literal"
	])(`should publish initialized split joins in %s (${sourceType})`, (name) => {
		const source = fixture("javascript", name);
		const options = {
			compress: { toplevel: true },
			mangle: true,
			module: moduleGoal,
			sourceType
		};
		const first = minifyOnePass(source, options).code;
		const next = minifyOnePass(first, { ...options, mangle: false }).code;
		expect(next).toBe(first);
		const expected = behaviorOf(source, moduleGoal).transcript;
		expect(typeof expected).toBe("string");
		for (const code of [first, next])
			expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
		expect(
			minifyOnePass(source, { ...options, source: "input.js", content: source })
				.code
		).toBe(first);
	});

	goalTest.each([
		"minify-literal-split-join-directives",
		"minify-literal-split-join-effects",
		"minify-literal-split-join-native-writes",
		"minify-inlined-split-join-parameter-defaults"
	])(
		`should preserve raw split and join guards in %s (${sourceType})`,
		(name) => {
			if (
				name === "minify-literal-split-join-effects" &&
				!supportsOptionalChaining()
			)
				return;
			const source = fixture("javascript", name);
			const expected = behaviorOf(source, moduleGoal).transcript;
			expect(typeof expected).toBe("string");
			for (const compress of [
				{ toplevel: true },
				{ toplevel: true, side_effects: false, directives: false },
				{ toplevel: true, evaluate: false },
				{
					toplevel: true,
					pure_getters: false,
					pure_conversions: false,
					pristineGlobals: false
				}
			]) {
				for (const mangle of [false, true]) {
					const options = { compress, mangle, module: moduleGoal, sourceType };
					const first = minifyOnePass(source, options).code;
					const next = minifyOnePass(first, options).code;
					for (const code of [first, next])
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
					expect(
						minifyOnePass(source, {
							...options,
							source: "input.js",
							content: source
						}).code
					).toBe(first);
				}
			}
		}
	);
}

describe("reduced sequence prefix plans", () => {
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should retain sequence wrapper ownership and mapping names (${sourceType})`,
			async () => {
				const { SourceProcessor } = require("../../../lib/javascript/syntax");
				const {
					TraceMap,
					originalPositionFor
				} = require("@jridgewell/trace-mapping");
				const source = fixture(
					"javascript",
					"minify-owned-sequence-control-values"
				);
				const expected = (await behaviorOf(source, moduleGoal)).transcript;
				expect(typeof expected).toBe("string");
				expect(expected).toBe("zero\nunset\ntruthy\nkept\nor\nand\n7 false");
				for (const module of [undefined, false, true]) {
					const options = {
						sourceType,
						...(module === undefined ? {} : { module }),
						compress: {},
						mangle: false
					};
					const { code } = minifyOnePass(source, options);
					expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
						expected
					);
					expect(minifyOnePass(code, options).code).toBe(code);
					expect(
						minifyOnePass(code, { ...options, compress: false }).code
					).toBe(code);
				}
				const mapped =
					/** @type {{ code: string, map: import("@jridgewell/trace-mapping").EncodedSourceMap }} */ (
						new SourceProcessor().process(source, {
							mode: "minify",
							sourceType: "module",
							module: true,
							compress: {},
							mangle: false,
							source: "input.js",
							content: source
						})
					);
				const consumer = new TraceMap(mapped.map);
				for (const [literal, caller, name] of /** @type {const} */ ([
					['"zero"', "zero", null],
					['"truthy"', "truthy", "truthy"],
					['"or"', "keepOrValue", null],
					['"and"', "keepAndValue", null]
				])) {
					const original = source.lastIndexOf(`${caller}()`);
					const before = source.slice(0, original);
					expect(
						originalPositionFor(consumer, {
							line: 1,
							column: mapped.code.indexOf(`console.log(${literal})`)
						})
					).toEqual({
						source: "input.js",
						line: before.split("\n").length,
						column: original - before.lastIndexOf("\n") - 1,
						name
					});
				}
			}
		);
		goalTest(
			`should reset reduced-call prefix plans before reusing a processor (${sourceType})`,
			async () => {
				const { SourceProcessor } = require("../../../lib/javascript/syntax");
				const known = fixture(
					"javascript",
					"minify-reduced-prefix-reuse-known"
				);
				const unknown = fixture(
					"javascript",
					"minify-reduced-prefix-reuse-unknown"
				);
				const expectedKnown = (await behaviorOf(known, moduleGoal)).transcript;
				const expectedUnknown = (await behaviorOf(unknown, moduleGoal))
					.transcript;
				expect(typeof expectedKnown).toBe("string");
				expect(typeof expectedUnknown).toBe("string");
				expect(expectedKnown).toBe("prefix\nthen\nconvert\nobject");
				expect(expectedUnknown).toBe("prefix\nconvert\nthen\nconvert\nobject");
				for (const module of [undefined, false, true]) {
					const options = {
						mode: /** @type {const} */ ("minify"),
						sourceType,
						...(module === undefined ? {} : { module }),
						compress: { pure_conversions: false },
						mangle: false
					};
					const fresh = new SourceProcessor().process(unknown, options).code;
					const processor = new SourceProcessor();
					const first = processor.process(known, options).code;
					const reused = processor.process(unknown, options).code;
					expect((await behaviorOf(first, moduleGoal)).transcript).toBe(
						expectedKnown
					);
					expect(reused).toBe(fresh);
					expect((await behaviorOf(reused, moduleGoal)).transcript).toBe(
						expectedUnknown
					);
				}
			}
		);
	}
});

describe("parameter default read ownership", () => {
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const goalTest = sourceType === "module" && !runsModules() ? it.skip : it;
		goalTest.each([
			"minify-parameter-default-tdz-reads",
			"minify-commented-default-conditional-reads"
		])(
			`should retain default errors and effects in %s (${sourceType})`,
			(name) => {
				const source = fixture("javascript", name);
				const expected = behaviorOf(source, sourceType === "module").transcript;
				expect(expected).not.toBeUndefined();
				expect(expected).toContain("ReferenceError");
				for (const module of [undefined, false, true])
					for (const mangle of [false, true]) {
						for (const compress of [
							{},
							{ side_effects: false },
							{ evaluate: false },
							{ reduce_vars: false },
							{ collapse_vars: false },
							{ defaults: false },
							false
						]) {
							const options = {
								sourceType,
								...(module === undefined ? {} : { module }),
								compress,
								mangle
							};
							const { code } = minifyOnePass(source, options);
							expect(behaviorOf(code, sourceType === "module").transcript).toBe(
								expected
							);
							expect(
								minifyOnePass(code, { ...options, mangle: false }).code
							).toBe(code);
							expect(
								minifyOnePass(code, {
									...options,
									compress: false,
									mangle: false
								}).code
							).toBe(code);
							const renamed = minifyOnePass(code, {
								...options,
								compress: false
							}).code;
							expect(
								behaviorOf(renamed, sourceType === "module").transcript
							).toBe(expected);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
						}
					}
			}
		);

		goalTest(
			`should retain conditional comment ownership (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-commented-default-conditional-reads"
				);
				for (const module of [undefined, false, true])
					for (const comments of ["all", () => true]) {
						const options = {
							sourceType,
							...(module === undefined ? {} : { module }),
							compress: {},
							mangle: false,
							format: { comments }
						};
						const { code } = minifyOnePass(source, options);
						expect(code).toContain("keep-default-test");
						expect(code).toContain("keep ordinary default");
						expect(minifyOnePass(code, options).code).toBe(code);
						expect(
							minifyOnePass(code, { ...options, compress: false }).code
						).toBe(code);
					}
			}
		);

		goalTest(
			`should map a retained throwing default test (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-commented-default-conditional-reads"
				);
				const before = source.slice(0, source.indexOf("next ?")).split("\n");
				for (const module of [undefined, false, true]) {
					const options = {
						sourceType,
						...(module === undefined ? {} : { module }),
						compress: { inline: false, reduce_vars: false },
						mangle: false,
						format: { comments: "all" }
					};
					const mapped =
						/** @type {{ code: string, map: { mappings: string } }} */ (
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							})
						);
					expect(mapped.code).toBe(minifyOnePass(source, options).code);
					expect(
						decodeLine(mapped.map.mappings).get(mapped.code.indexOf("next?"))
					).toEqual([before.length - 1, before[before.length - 1].length]);
				}
			}
		);

		goalTest(
			`should preserve opaque published default evaluation order (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-published-default-prefix-order"
				);
				// The collector and invocations are added after minification, so the calls are opaque.
				const runPublished = (/** @type {string} */ code) =>
					behaviorOf(
						`{
				const __savedLog = console.log, __callbacks = [];
				console.log = (...values) => typeof values[1] === "function" ? __callbacks.push(values) : __savedLog(...values);
				${code}
				console.log = __savedLog;
				for (const [label, callback] of __callbacks) {
					try { console.log(label, callback()); }
					catch (error) { console.log(label, error.name); }
				}
			}`,
						sourceType === "module"
					).transcript;
				const expected = runPublished(source);
				expect(expected).toBe(
					"later ReferenceError\nself ReferenceError\nnested ReferenceError\nstring prefix\nright ReferenceError\nnumber prefix\nearlier 3"
				);
				for (const module of [undefined, false, true])
					for (const mangle of [false, true]) {
						for (const compress of [
							{},
							{ side_effects: false },
							{ evaluate: false },
							{ defaults: false },
							false
						]) {
							const options = {
								sourceType,
								...(module === undefined ? {} : { module }),
								compress,
								mangle
							};
							const { code } = minifyOnePass(source, options);
							expect(runPublished(code)).toBe(expected);
							expect(
								runPublished(
									minifyOnePass(code, { ...options, mangle: false }).code
								)
							).toBe(expected);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
						}
					}
			}
		);
	}
});

describe("committed aggregate argument plans", () => {
	/**
	 * @param {string} name a static input beside the fixture's main program
	 * @returns {string} the source
	 */
	const input = (name) =>
		require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/minify-committed-aggregate-calls",
				name
			),
			"utf8"
		);

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest.each([
			"javascript-minifier-printing-a-syntax-tree-should-print-infinity-number-7",
			"javascript-minifier-printing-a-syntax-tree-should-print-infinity-number-8",
			"javascript-minifier-printing-a-syntax-tree-should-print-infinity-number-9",
			"javascript-minifier-printing-a-syntax-tree-should-print-infinity-number-10",
			"minify-committed-aggregate-calls"
		])(
			`should consume committed argument trims in %s (${sourceType})`,
			async (name) => {
				const source = fixture("javascript", name);
				const expected = (await behaviorOf(source, moduleGoal)).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							module,
							compress: { toplevel: true },
							mangle
						};
						const { code } = minifyOnePass(source, options);
						if (name === "minify-committed-aggregate-calls") {
							expect(code).toContain("console.log(2,3)");
						}
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(next).toBe(code);
						expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
							expected
						);
						expect((await behaviorOf(next, moduleGoal)).transcript).toBe(
							expected
						);
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);

		goalTest(
			`should retain partial helper calls and their properties (${sourceType})`,
			async () => {
				for (const name of ["partial.js", "properties.js"]) {
					const source = input(name);
					const expected = (await behaviorOf(source, moduleGoal)).transcript;
					expect(typeof expected).toBe("string");
					for (const module of [false, true]) {
						const options = {
							sourceType,
							module,
							compress: { toplevel: true, keep_fargs: true, keep_fnames: true },
							mangle: false
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, options).code;
						expect(next).toBe(code);
						expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
							expected
						);
						expect((await behaviorOf(next, moduleGoal)).transcript).toBe(
							expected
						);
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);

		goalTest(
			`should clear pending aggregate calls across process runs (${sourceType})`,
			async () => {
				const { SourceProcessor } = require("../../../lib/javascript/syntax");
				const pending = input("pending.js");
				const different = input("different.js");
				const source = fixture(
					"javascript",
					"minify-committed-aggregate-calls"
				);
				const expected = (await behaviorOf(source, moduleGoal)).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					const options = {
						mode: /** @type {const} */ ("minify"),
						sourceType,
						module,
						compress: { toplevel: true },
						mangle: false
					};
					const fresh = new SourceProcessor().process(source, options).code;
					const reused = new SourceProcessor();
					reused.process(pending, options);
					reused.process(different, options);
					const after = reused.process(source, options).code;
					expect(after).toBe(fresh);
					expect((await behaviorOf(after, moduleGoal)).transcript).toBe(
						expected
					);

					const failed = new SourceProcessor();
					expect(() =>
						failed.process(pending, {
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
						})
					).toThrow("pending trim counter failure");
					const recovered = failed.process(source, options).code;
					expect(recovered).toBe(fresh);
					expect((await behaviorOf(recovered, moduleGoal)).transcript).toBe(
						expected
					);
				}
			}
		);

		goalTest(
			`should retain moved captures and disabled argument plans (${sourceType})`,
			async () => {
				for (const source of [
					fixture("javascript", "minify-moved-argument-reading-outer-function"),
					fixture("javascript", "minify-committed-aggregate-calls")
				]) {
					const expected = (await behaviorOf(source, moduleGoal)).transcript;
					expect(typeof expected).toBe("string");
					for (const module of [false, true]) {
						for (const compress of [
							{ toplevel: true, unused: false },
							{ toplevel: true, inline: false },
							{ toplevel: true, evaluate: false },
							{ toplevel: true, reduce_vars: false },
							{ toplevel: true, side_effects: false },
							{ defaults: false },
							false
						]) {
							const options = { sourceType, module, compress, mangle: false };
							const { code } = minifyOnePass(source, options);
							const next = minifyOnePass(code, options).code;
							expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
								expected
							);
							expect((await behaviorOf(next, moduleGoal)).transcript).toBe(
								expected
							);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
						}
					}
				}
			}
		);
	}
});

describe("committed array spread member queries", () => {
	it.each([
		"one-pass-minify-of-statement-sequences-should-read-the-length-and-constant",
		"one-pass-slice-of-an-array-literal"
	])("should settle the primitive query in %s", (name) => {
		const source = fixture("javascript", name);
		const options = {
			compress: {},
			mangle: true,
			module: true,
			sourceType: /** @type {const} */ ("module")
		};
		const { code } = minifyOnePass(source, options);
		expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(code);
	});

	it.each([
		["minify-committed-array-query-comments", "mapped 5\ncomment 5"],
		["minify-committed-array-query-constructor", "constructor\n5"],
		["minify-committed-array-query-species", "species\n5"],
		["minify-committed-array-query-references", "2\ntrue\n6\ntrue"]
	])("should preserve effects and references in %s", (name, expected) => {
		const source = fixture("javascript", name);
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			for (const module of [false, true]) {
				for (const mangle of [false, true]) {
					/** @type {ProcessOptions} */
					const options = {
						compress: { toplevel: true },
						mangle,
						module,
						sourceType
					};
					const { code } = minifyOnePass(source, options);
					if (sourceType === "script" || runsModules()) {
						expect(behaviorOf(source, sourceType === "module").transcript).toBe(
							expected
						);
						expect(behaviorOf(code, sourceType === "module").transcript).toBe(
							expected
						);
					}
					expect(
						minifyOnePass(source, {
							...options,
							source: "input.js",
							content: source
						}).code
					).toBe(code);
				}
			}
		}
	});

	it("should retain initializer notices without changing comment callback counts", () => {
		const source = fixture(
			"javascript",
			"minify-committed-array-query-comments"
		);
		for (const keep of [false, true]) {
			/** @type {string[]} */
			const asked = [];
			/** @type {ProcessOptions} */
			const options = {
				compress: { toplevel: true },
				mangle: false,
				module: false,
				sourceType: "module",
				format: {
					comments: (_node, comment) => {
						asked.push(comment.value);
						return keep;
					}
				}
			};
			const { code } = minifyOnePass(source, options);
			const comment = "! KEEP initializer ";
			expect(asked).toEqual(
				keep ? [comment, comment, comment] : [comment, comment]
			);
			expect(code).toContain('console.log("mapped",5)');
			expect(code.split("KEEP initializer")).toHaveLength(keep ? 2 : 1);
			if (keep) expect(code).toContain("][1]");
			else expect(code).toContain('console.log("comment",5)');
			/** @type {string[]} */
			const mappedAsked = [];
			const mapped = minifyOnePass(source, {
				...options,
				format: {
					comments: (_node, one) => {
						mappedAsked.push(one.value);
						return keep;
					}
				},
				source: "input.js",
				content: source
			});
			expect(mapped.code).toBe(code);
			expect(mappedAsked).toEqual(asked);
		}
	});

	it("should map the folded scalar to the original member read", () => {
		const source = fixture(
			"javascript",
			"minify-committed-array-query-comments"
		);
		const mapped = /** @type {{ code: string, map: { mappings: string } }} */ (
			minifyOnePass(source, {
				compress: { toplevel: true },
				mangle: false,
				module: false,
				sourceType: "module",
				source: "input.js",
				content: source
			})
		);
		expect(mapped.code).toContain('console.log("mapped",5)');
		const before = source
			.slice(0, source.indexOf("[...direct, 2][1]"))
			.split("\n");
		expect(
			decodeLine(mapped.map.mappings).get(mapped.code.indexOf(",5") + 1)
		).toEqual([before.length - 1, before[before.length - 1].length]);
	});

	it("should preserve query behavior with compression options disabled", () => {
		const source = fixture(
			"javascript",
			"minify-committed-array-query-comments"
		);
		for (const [
			compress,
			keepsQuery
		] of /** @type {[ProcessOptions["compress"], boolean][]} */ ([
			[false, true],
			[{ toplevel: true, pristineGlobals: false }, true],
			[{ toplevel: true, unused: false }, true],
			[{ toplevel: true, evaluate: false }, false],
			[{ toplevel: true, properties: false }, false]
		])) {
			const { code } = minifyOnePass(source, {
				compress,
				mangle: false,
				sourceType: "script",
				module: false
			});
			expect(behaviorOf(code, false).transcript).toBe("mapped 5\ncomment 5");
			if (keepsQuery) expect(code).not.toContain('console.log("mapped",5)');
		}
	});

	it.each([
		"one-pass-held-array-spread",
		"one-pass-spread-of-a-held-literal",
		"minify-assignment-targets-array"
	])("should retain existing spread and assignment behavior in %s", (name) => {
		const source = fixture("javascript", name);
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			const { code } = minifyOnePass(source, {
				compress: { toplevel: true },
				mangle: true,
				sourceType,
				module: sourceType === "module"
			});
			if (sourceType === "script" || runsModules()) {
				const before = behaviorOf(source, sourceType === "module").transcript;
				expect(before).toBeDefined();
				expect(behaviorOf(code, sourceType === "module").transcript).toBe(
					before
				);
			}
		}
	});
});

describe("committed array spread member query native guards", () => {
	it("should commit a scalar under the actual script goal", () => {
		const source = fixture(
			"javascript",
			"minify-committed-array-query-comments"
		);
		for (const module of [false, true]) {
			for (const mangle of [false, true]) {
				const { code } = minifyOnePass(source, {
					compress: { toplevel: true },
					mangle,
					module,
					sourceType: "script"
				});
				expect(code).toContain('console.log("mapped",5)');
				expect(behaviorOf(code, false).transcript).toBe("mapped 5\ncomment 5");
			}
		}
	});
	it.each([
		["minify-committed-array-query-effects", "5 left"],
		["minify-committed-array-query-own-iterator", "own-iterator\n8"],
		["minify-committed-array-query-iterator-throw", "next\nError"],
		["minify-committed-array-query-prototype-getter", "get\n9"]
	])("should preserve isolated native effects in %s", (name, expected) => {
		const source = fixture("javascript", name);
		for (const sourceType of /** @type {const} */ (["script", "module"])) {
			for (const module of [false, true]) {
				for (const mangle of [false, true]) {
					/** @type {ProcessOptions} */
					const options = {
						compress: { toplevel: true },
						sourceType,
						module,
						mangle
					};
					const { code } = minifyOnePass(source, options);
					if (sourceType === "script" || runsModules()) {
						expect(behaviorOf(source, sourceType === "module").transcript).toBe(
							expected
						);
						expect(behaviorOf(code, sourceType === "module").transcript).toBe(
							expected
						);
					}
					expect(
						minifyOnePass(source, {
							...options,
							source: "input.js",
							content: source
						}).code
					).toBe(code);
				}
			}
		}
	});
});

describe("returned object primitive reads", () => {
	const fs = require("fs");
	const path = require("path");
	const { SourceProcessor } = require("../../../lib/javascript/syntax");
	const {
		TraceMap,
		originalPositionFor
	} = require("@jridgewell/trace-mapping");
	/**
	 * @param {string} name a static fixture file
	 * @returns {string} its source
	 */
	const read = (name) =>
		fs.readFileSync(
			path.join(
				__dirname,
				"../../fixtures/javascript/minify-returned-object-call-reads",
				name
			),
			"utf8"
		);
	const expectedGuards = {
		"guards.js":
			"getter-callee\ncallee-get\n1\ngetter-selected\nvalue-get\n1\ngetter-unselected\n105\ncallee-effects\ncallee\n1\nproperty-initializer-effects\nother\n1\nreturned-effects\nreturned\n1\nprefix-effects\nprefix\n1\ndefault-effect\ndefault\n1\nargument-effect\nargument\n1\narguments-read\n0\narrow-arguments-read\n1\nasync\nundefined\ngenerator\nundefined\nmethod-this\n2\nstrict-directive\n106\nprototype-getter\nprototype-get\n1\nproxy-callee\ncallee-trap p\n1\nproxy-returned\nvalue-trap a\n1\ngetter-throw\ncallee-get\nError stop",
		"references.js":
			"callee-reference\nargument\nTypeError\nconstruct-reference\nargument\nTypeError\ntag-reference\nsubstitution\nTypeError\ndelete-reference\ntrue\nupdate-reference\n2\nassignment-reference\n3",
		"exposed.js":
			"external-change\nexternal-replacement\nexternal-callee-get\nexternal-call\nexternal-value-get\n219"
	};
	const synchronousGuardsExpected =
		"getter-callee\ncallee-get\n1\ngetter-selected\nvalue-get\n1\ngetter-unselected\n105\ncallee-effects\ncallee\n1\nproperty-initializer-effects\nother\n1\nreturned-effects\nreturned\n1\nprefix-effects\nprefix\n1\ndefault-effect\ndefault\n1\nargument-effect\nargument\n1\narguments-read\n0\narrow-arguments-read\n1\ngenerator\nundefined\nmethod-this\n2\nstrict-directive\n106\nprototype-getter\nprototype-get\n1\nproxy-callee\ncallee-trap p\n1\nproxy-returned\nvalue-trap a\n1\ngetter-throw\ncallee-get\nError stop";

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should finish object method primitive reads (${sourceType})`,
			() => {
				const source = fixture("javascript", "one-pass-object-method-calls");
				const expected = behaviorOf(source, moduleGoal).transcript;
				expect(expected).toBe(
					"42\n42\n42\n42\nstatement\n42\n1\nstatement,moved\n1\n1\n1\n3\n4\n2\nstatement,moved,value"
				);
				for (const module of [undefined, false, true]) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							...(module === undefined ? {} : { module }),
							compress: { toplevel: true },
							mangle
						};
						const { code } = minifyOnePass(source, options);
						expect(
							minifyOnePass(code, { ...options, mangle: false }).code
						).toBe(code);
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
					}
				}
			}
		);
		goalTest(
			`should map the published scalar to its call (${sourceType})`,
			() => {
				const source = fixture(
					"javascript",
					"minify-returned-object-call-reads"
				);
				expect(behaviorOf(source, moduleGoal).transcript).toBe("108");
				for (const module of [undefined, false, true]) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							...(module === undefined ? {} : { module }),
							compress: { toplevel: true },
							mangle
						};
						const { code } = minifyOnePass(source, options);
						expect(code).toBe("console.log(108);");
						expect(
							minifyOnePass(code, { ...options, mangle: false }).code
						).toBe(code);
						expect(behaviorOf(code, moduleGoal).transcript).toBe("108");
						const mapped = new SourceProcessor().process(source, {
							mode: "minify",
							...options,
							source: "returned.js",
							content: source
						});
						expect(mapped.code).toBe(code);
						const original = source.lastIndexOf("moved()");
						const before = source.slice(0, original);
						expect(
							originalPositionFor(new TraceMap(mapped.map), {
								line: 1,
								column: code.indexOf("108")
							})
						).toEqual({
							source: "returned.js",
							line: before.split("\n").length,
							column: original - before.lastIndexOf("\n") - 1,
							name: "moved"
						});
					}
				}
			}
		);
		goalTest(
			`should preserve call effects and receivers (${sourceType})`,
			() => {
				for (const [name, expected] of Object.entries(expectedGuards)) {
					const source = read(name);
					const synchronous =
						process.versions.bun !== undefined && name === "guards.js";
					const runtimeSource = synchronous
						? read("synchronous-guards.js")
						: source;
					const runtimeExpected = synchronous
						? synchronousGuardsExpected
						: expected;
					expect(behaviorOf(runtimeSource, moduleGoal).transcript).toBe(
						runtimeExpected
					);
					for (const module of [undefined, false, true]) {
						for (const mangle of [false, true]) {
							for (const side_effects of [undefined, false]) {
								const options = {
									sourceType,
									...(module === undefined ? {} : { module }),
									compress: { toplevel: true, side_effects },
									mangle
								};
								const { code } = minifyOnePass(source, options);
								const runtimeCode = synchronous
									? minifyOnePass(runtimeSource, options).code
									: code;
								expect(behaviorOf(runtimeCode, moduleGoal).transcript).toBe(
									runtimeExpected
								);
								const nextCode = minifyOnePass(code, {
									...options,
									mangle: false
								}).code;
								const runtimeNextCode = synchronous
									? minifyOnePass(runtimeCode, {
											...options,
											mangle: false
										}).code
									: nextCode;
								expect(behaviorOf(runtimeNextCode, moduleGoal).transcript).toBe(
									runtimeExpected
								);
								const mapped = new SourceProcessor().process(source, {
									mode: "minify",
									...options,
									source: "returned.js",
									content: source
								});
								expect(mapped.code).toBe(code);
							}
						}
					}
				}
			}
		);
		goalTest(
			`should reprint constructed returned-object members (${sourceType})`,
			() => {
				const source = read("construct-reference.js");
				const expected = "argument\nTypeError";
				expect(behaviorOf(source, moduleGoal).transcript).toBe(expected);
				for (const mangle of [false, true]) {
					const options = {
						sourceType,
						module: moduleGoal,
						compress: {},
						mangle
					};
					const { code } = minifyOnePass(source, options);
					expect(code).toContain("new{a:/x/}.a(");
					expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
					expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
						code
					);
					expect(
						minifyOnePass(code, {
							...options,
							compress: false,
							mangle: false
						}).code
					).toBe(code);
					const mapped = new SourceProcessor().process(source, {
						mode: "minify",
						...options,
						source: "construct.js",
						content: source
					});
					expect(mapped.code).toBe(code);
					const argument = source.indexOf('console.log("argument")');
					const before = source.slice(0, argument);
					expect(
						originalPositionFor(new TraceMap(mapped.map), {
							line: 1,
							column: code.indexOf('console.log("argument")')
						})
					).toEqual({
						source: "construct.js",
						line: before.split("\n").length,
						column: argument - before.lastIndexOf("\n") - 1,
						name: "console"
					});
				}
			}
		);
		goalTest(
			`should let object receivers own tag grouping (${sourceType})`,
			() => {
				for (const [name, expected] of [
					["tag-scalar-function.js", "substitution\nTypeError"],
					["tag-scalar-arrow.js", "substitution\nTypeError"],
					["tag-physical-statement.js", "17"],
					["tag-physical-expression.js", "18"],
					["tag-write-statement.js", "19"],
					["tag-write-expression.js", "20"],
					["tag-reduced-statement.js", "21"],
					["tag-reduced-expression.js", "22"],
					["tag-returned-sequence.js", "bound"],
					[
						"tag-callee-getter.js",
						"get-callee\nargument\nTypeError\nget-callee\nsubstitution\nTypeError"
					],
					[
						"tag-callee-sequence.js",
						"callee\nargument\nTypeError\ncallee\nsubstitution\nTypeError"
					]
				]) {
					const source = read(name);
					expect(behaviorOf(source, moduleGoal).transcript).toBe(expected);
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							module: moduleGoal,
							compress: {},
							mangle
						};
						const { code } = minifyOnePass(source, options);
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						expect(
							minifyOnePass(code, {
								...options,
								compress: false,
								mangle: false
							}).code
						).toBe(code);
						if (name.startsWith("tag-scalar-")) {
							expect(code).toContain("1`tag");
						} else if (name === "tag-physical-statement.js") {
							expect(code).toContain("x:17}).a`tag`");
						}
						const mapped = new SourceProcessor().process(source, {
							mode: "minify",
							...options,
							source: "tag.js",
							content: source
						});
						expect(mapped.code).toBe(code);
						expect(mapped.map).toBeTruthy();
						if (name === "tag-returned-sequence.js") {
							const returned =
								source.lastIndexOf("return result") + "return ".length;
							const before = source.slice(0, returned);
							expect(
								originalPositionFor(new TraceMap(mapped.map), {
									line: 1,
									column: code.indexOf("`tag`,") + "`tag`,".length
								})
							).toEqual({
								source: "tag.js",
								line: before.split("\n").length,
								column: returned - before.lastIndexOf("\n") - 1,
								name: "result"
							});
						}
					}
				}
			}
		);
		goalTest(`should respect disabled call plans (${sourceType})`, () => {
			const source = fixture("javascript", "minify-returned-object-call-reads");
			for (const module of [undefined, false, true]) {
				for (const mangle of [false, true]) {
					for (const compress of [
						false,
						{ toplevel: true, inline: false },
						{ toplevel: true, unused: false }
					]) {
						const options = {
							sourceType,
							...(module === undefined ? {} : { module }),
							compress,
							mangle
						};
						const { code } = minifyOnePass(source, options);
						expect(code).toContain(".p()");
						expect(code).not.toBe("console.log(108);");
						expect(behaviorOf(code, moduleGoal).transcript).toBe("108");
					}
				}
			}
		});
		goalTest(
			`should retain notices and callback ownership (${sourceType})`,
			() => {
				for (const name of [
					"header-comment",
					"body-comment",
					"return-comment",
					"declaration-comment"
				]) {
					const source = read(`${name}.js`);
					for (const module of [undefined, false, true]) {
						for (const keep of [true, false]) {
							/** @type {string[]} */
							const calls = [];
							/** @type {string[]} */
							const mapCalls = [];
							const options = {
								sourceType,
								...(module === undefined ? {} : { module }),
								compress: { toplevel: true },
								mangle: false
							};
							const { code } = minifyOnePass(source, {
								...options,
								format: {
									comments: (_node, comment) => {
										calls.push(comment.value);
										return keep;
									}
								}
							});
							const mapped = new SourceProcessor().process(source, {
								mode: "minify",
								...options,
								format: {
									comments: (_node, comment) => {
										mapCalls.push(comment.value);
										return keep;
									}
								},
								source: "returned.js",
								content: source
							});
							expect(mapped.code).toBe(code);
							expect(mapCalls).toEqual(calls);
							expect(calls).toHaveLength(
								keep && name !== "declaration-comment" ? 3 : 2
							);
							expect(behaviorOf(code, moduleGoal).transcript).toBe("1");
							if (keep) {
								expect(code.match(/keep-/g)).toHaveLength(1);
								expect(code).not.toBe("console.log(1);");
							} else {
								expect(code).toBe("console.log(1);");
							}
						}
					}
				}
			}
		);
	}
});

describe("numeric initialization in a committed first loop", () => {
	const { SourceProcessor } = require("../../../lib/javascript/syntax");
	const fixtureName = "one-pass-only-call-holding-a-never-looping-start";
	/**
	 * @param {string} file a guard source or oracle
	 * @returns {string} its fixture text
	 */
	const guardText = (file) =>
		require("fs").readFileSync(
			require.resolve(`../../fixtures/javascript/${fixtureName}/${file}`),
			"utf8"
		);
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should publish the first loop's numeric value (${sourceType})`,
			() => {
				const source = fixture("javascript", fixtureName);
				const shared = new SourceProcessor();
				for (const module of [false, true])
					for (const mangle of [false, true]) {
						const options = { compress: {}, mangle, module, sourceType };
						const first = shared.process(source, {
							mode: "minify",
							...options
						}).code;
						expect(first).toContain("console.log(5)");
						expect(first).not.toContain("var ");
						const next = minifyOnePass(first, {
							...options,
							mangle: false
						}).code;
						if (moduleGoal) expect(next).toBe(first);
						expect(next).toContain("console.log(5)");
						expect(behaviorOf(next, moduleGoal).transcript).toBe("5");
						expect(minifyOnePass(source, options).code).toBe(first);
						expect(behaviorOf(first, moduleGoal).transcript).toBe("5");
						const mapped =
							/** @type {{ code: string, map: { mappings: string } }} */ (
								shared.process(source, {
									mode: "minify",
									...options,
									source: "input.js",
									content: source
								})
							);
						expect(mapped.code).toBe(first);
						expect(mapped.map.mappings.length).toBeGreaterThan(0);
					}
			}
		);
		goalTest(
			`should retain the four directive-control prints (${sourceType})`,
			() => {
				const source = guardText("directive.js");
				const expected =
					'!function(){;"use strict";console.log(this===void 0)}();';
				for (const mangle of [false, true]) {
					const options = {
						compress: { side_effects: false, directives: false },
						mangle,
						module: moduleGoal,
						sourceType
					};
					const first = minifyOnePass(source, options).code;
					expect(first).toBe(expected);
					expect(minifyOnePass(first, options).code).toBe(first);
					expect(behaviorOf(first, moduleGoal).transcript).toBe(
						String(moduleGoal)
					);
				}
			}
		);
		goalTest.each([
			["earlier-read.js", "before undefined\nafter 5"],
			["capture.js", "5"],
			["defaults.js", "7 5"],
			["conditional.js", "conditional undefined\nconditional 5"]
		])(
			`should preserve initialization guards in %s (${sourceType})`,
			(file, expected) => {
				const source = guardText(file);
				const shared = new SourceProcessor();
				for (const mangle of [false, true]) {
					const options = {
						compress: {},
						mangle,
						module: moduleGoal,
						sourceType
					};
					const first = shared.process(source, {
						mode: "minify",
						...options
					}).code;
					const next = shared.process(first, {
						mode: "minify",
						...options
					}).code;
					for (const code of [source, first, next])
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
					expect(minifyOnePass(source, options).code).toBe(first);
					expect(
						shared.process(source, {
							mode: "minify",
							...options,
							source: "guard.js",
							content: source
						}).code
					).toBe(first);
				}
			}
		);
		goalTest(
			`should retain disabled-option control prints (${sourceType})`,
			() => {
				const source = fixture("javascript", fixtureName);
				const shared = new SourceProcessor();
				/** @type {(Pick<ProcessOptions, "sourceType" | "mangle" | "compress"> & { code: string })[]} */
				const controls = JSON.parse(guardText("disabled-options.json"));
				for (const control of controls) {
					if (control.sourceType !== sourceType) continue;
					const options = {
						compress: control.compress,
						mangle: control.mangle,
						module: moduleGoal,
						sourceType
					};
					const first = shared.process(source, {
						mode: "minify",
						...options
					}).code;
					expect(first).toBe(control.code);
					expect(minifyOnePass(source, options).code).toBe(first);
					expect(behaviorOf(first, moduleGoal).transcript).toBe("5");
				}
			}
		);
		goalTest(
			`should preserve comment-callback counts and order (${sourceType})`,
			() => {
				const source = guardText("comment-owners.js");
				/** @type {Record<"all" | "none" | "alternating", string[]>} */
				const expectedCalls = JSON.parse(guardText("comment-callbacks.json"));
				const shared = new SourceProcessor();
				for (const mangle of [false, true])
					for (const policy of /** @type {const} */ ([
						"all",
						"none",
						"alternating"
					])) {
						/** @type {string[]} */
						const calls = [];
						/** @type {ProcessOptions} */
						const options = {
							compress: {},
							mangle,
							module: moduleGoal,
							sourceType,
							format: {
								comments(_node, comment) {
									calls.push(comment.value.trim());
									return (
										policy === "all" ||
										(policy === "alternating" && calls.length % 2 === 1)
									);
								}
							}
						};
						const first = shared.process(source, {
							mode: "minify",
							...options
						}).code;
						expect(calls).toEqual(expectedCalls[policy]);
						calls.length = 0;
						expect(
							shared.process(source, {
								mode: "minify",
								...options,
								source: "comments.js",
								content: source
							}).code
						).toBe(first);
						expect(calls).toEqual(expectedCalls[policy]);
					}
			}
		);
	}
});
describe("settled false else-only statements", () => {
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should emit the selected else without a false logical test (${sourceType})`,
			async () => {
				const source = fixture(
					"javascript",
					"minify-dead-block-var-declares-alone"
				);
				const expected = (await behaviorOf(source, moduleGoal)).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const { code } = minifyOnePass(source, options);
						expect(code).toContain('console.log("else")');
						expect(code).not.toContain('0||console.log("else")');
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(next).toBe(code);
						expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
							expected
						);
						expect((await behaviorOf(next, moduleGoal)).transcript).toBe(
							expected
						);
						const mapped =
							/** @type {{ code: string, map: { mappings: string } }} */ (
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								})
							);
						expect(mapped.code).toBe(code);
						const original = source.indexOf('console.log("else")');
						const prefix = source.slice(0, original);
						expect(
							decodeLine(mapped.map.mappings).get(
								code.indexOf('console.log("else")')
							)
						).toEqual([
							prefix.split("\n").length - 1,
							prefix.length - prefix.lastIndexOf("\n") - 1
						]);
					}
				}
			}
		);
		goalTest(
			`should preserve effects, hoists and reference binding (${sourceType})`,
			async () => {
				for (const source of [
					fixture("javascript", "minify-behavior-es5-reference-receivers"),
					fixture("javascript", "minify-broken-loop-directive-guards"),
					fixture("javascript", "minify-unread-tail-lexical-collapse"),
					fixture("javascript", "minify-dead-sequence-branch"),
					fixture(
						"javascript",
						"minify-false-test-hoisted-vars-destructuring-binding-names"
					),
					fixture(
						"javascript",
						"minify-false-test-hoisted-vars-initializer-and-inner-read-never-run"
					),
					fixture(
						"javascript",
						"minify-false-test-hoisted-vars-global-counter-accessor"
					),
					fixture(
						"javascript",
						"minify-false-test-hoisted-vars-conversion-order"
					)
				]) {
					const expected = (await behaviorOf(source, moduleGoal)).transcript;
					expect(typeof expected).toBe("string");
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const { code } = minifyOnePass(source, options);
							expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
								expected
							);
							const plain = minifyOnePass(code, {
								...options,
								compress: false,
								mangle: false
							}).code;
							expect(plain).toBe(code);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
						}
					}
				}
			}
		);
		goalTest(
			`should respect disabled elimination plans (${sourceType})`,
			async () => {
				const source = fixture("javascript", "minify-dead-sequence-branch");
				const expected = (await behaviorOf(source, moduleGoal)).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					for (const compress of [
						false,
						{ defaults: false },
						{ dead_code: false },
						{ side_effects: false },
						{ unused: false },
						{ conditionals: false },
						{ evaluate: false }
					]) {
						const options = { sourceType, module, compress, mangle: false };
						const { code } = minifyOnePass(source, options);
						expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
							expected
						);
						expect(
							minifyOnePass(source, {
								...options,
								source: "input.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
		goalTest(
			`should retain notices and comment ownership (${sourceType})`,
			async () => {
				const source = fixture(
					"javascript",
					"minify-negated-shared-exit-comment"
				);
				const expected = (await behaviorOf(source, moduleGoal)).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true]) {
					/** @type {string[]} */
					const calls = [];
					/** @type {ProcessOptions} */
					const options = {
						sourceType,
						module,
						compress: {},
						mangle: false,
						format: {
							comments: (_node, comment) => {
								calls.push(comment.value);
								return true;
							}
						}
					};
					const { code } = minifyOnePass(source, options);
					expect(code).toContain("keep");
					expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
						expected
					);
					const firstCalls = calls.splice(0);
					expect(firstCalls.length).toBeGreaterThan(0);
					expect(
						minifyOnePass(source, {
							...options,
							source: "input.js",
							content: source
						}).code
					).toBe(code);
					expect(calls).toEqual(firstCalls);
				}
			}
		);
	}
});

describe("rotated bare string publication", () => {
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should merge adjacent bare string prefixes (${sourceType})`,
			() => {
				const fs = require("fs");
				const path = require("path");
				const source = fixture("javascript", "walk-syntax-tree-snippets-21");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, mangle, compress: {} };
						const { code } = minifyOnePass(source, options);
						expect(code).toBe(
							'fn("a1","1a","ab"+x+"c","p"+x+"s1","p"+x+"q"+y);'
						);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(next).toBe(code);
						expect(
							minifyOnePass(code, {
								sourceType,
								compress: false,
								mangle: false
							}).code
						).toBe(code);
						for (const name of [
							"rotation-runtime.js",
							"rotation-symbol-runtime.js"
						]) {
							const setup = fs.readFileSync(
								path.join(
									__dirname,
									"../../fixtures/javascript/walk-syntax-tree-snippets-21",
									name
								),
								"utf8"
							);
							const expected = behaviorOf(
								setup + "\n" + source,
								moduleGoal
							).transcript;
							expect(typeof expected).toBe("string");
							if (name === "rotation-runtime.js")
								expect(expected).toContain("a1|1a|abXc|pXs1|pXqY");
							else {
								expect(expected).toContain("TypeError");
								expect(expected).not.toContain("unexpected fn");
							}
							expect(
								behaviorOf(setup + "\n" + code, moduleGoal).transcript
							).toBe(expected);
							expect(
								behaviorOf(setup + "\n" + next, moduleGoal).transcript
							).toBe(expected);
						}
						const mapped =
							/** @type {{ code: string, map: { mappings: string } }} */ (
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								})
							);
						expect(mapped.code).toBe(code);
						expect(
							decodeLine(mapped.map.mappings).get(code.indexOf('"ab"'))
						).toEqual([0, source.indexOf('"a" + (')]);
					}
				}
			}
		);
		for (const name of [
			"minify-rotated-bare-string-coercions",
			"minify-rotated-bare-string-references",
			"minify-rotated-bare-string-encoding",
			"minify-rotated-bare-string-comments"
		]) {
			goalTest(
				`should retain rotated bare string behavior for ${name} (${sourceType})`,
				() => {
					const source = fixture("javascript", name);
					const expected = behaviorOf(source, moduleGoal).transcript;
					expect(typeof expected).toBe("string");
					expect(expected).not.toBe("");
					for (const profile of /** @type {ProcessOptions[]} */ ([
						{ compress: {} },
						{ compress: { evaluate: false } },
						{ compress: { collapse_vars: false } },
						{ compress: { side_effects: false } },
						{ compress: false },
						{ compress: {}, format: { ascii_only: true } }
					])) {
						for (const mangle of [false, true]) {
							const options = {
								...profile,
								sourceType,
								module: moduleGoal,
								mangle,
								compress:
									typeof profile.compress === "object"
										? { ...profile.compress, toplevel: true }
										: profile.compress,
								format:
									name === "minify-rotated-bare-string-comments"
										? {
												...profile.format,
												comments: /** @type {const} */ ("all")
											}
										: profile.format
							};
							const { code } = minifyOnePass(source, options);
							const next = minifyOnePass(code, {
								...options,
								mangle: false
							}).code;
							expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
							expect(behaviorOf(next, moduleGoal).transcript).toBe(expected);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
							if (name === "minify-rotated-bare-string-comments") {
								for (const notice of [
									"KEEP left",
									"KEEP first",
									"KEEP tail",
									"ordinary prefix"
								])
									expect(code).toContain(notice);
							}
						}
					}
				}
			);
		}
	}
});

describe("reduced calls with an owned sequence pair", () => {
	const fixtureName =
		"one-pass-minify-idempotence-should-print-bare-a-sequence-a-returned-read-was-set-to";
	const setup = fixture("javascript", "minify-unread-literal-miss-runtime");
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should remove only the redundant sequence pair (${sourceType})`,
			async () => {
				const source = fixture("javascript", fixtureName);
				const expected = (await behaviorOf(setup + source, moduleGoal))
					.transcript;
				expect(expected).toBe("g\nh\ng\nh\nthrew <number> 0");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						const options = { sourceType, module, compress: {}, mangle };
						const { code } = minifyOnePass(source, options);
						expect(code).not.toContain("(g(),h())");
						expect(code).toContain("throw g(),h()");
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(next).toBe(code);
						for (const printed of [code, next]) {
							expect(
								(await behaviorOf(setup + printed, moduleGoal)).transcript
							).toBe(expected);
						}
						const mapped =
							/** @type {{ code: string, map: { mappings: string, sourcesContent: string[] } }} */ (
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								})
							);
						expect(mapped.code).toBe(code);
						expect(mapped.map.sourcesContent).toEqual([source]);
						const positions = decodeLine(mapped.map.mappings);
						expect(positions.size).toBeGreaterThan(0);
						for (const [generated, [line, column]] of positions) {
							expect(generated).toBeGreaterThanOrEqual(0);
							expect(generated).toBeLessThanOrEqual(code.length);
							expect(line).toBe(0);
							expect(column).toBeGreaterThanOrEqual(0);
							expect(column).toBeLessThanOrEqual(source.length);
						}
					}
				}
			}
		);
		goalTest(
			`should preserve operand grouping and receiver reads (${sourceType})`,
			async () => {
				for (const name of [
					"minify-moved-function-returned-sequence",
					"minify-behavior-es5-reference-receivers",
					"minify-wrapper-argument-and-directive",
					"minify-call-sequence-local-arguments",
					"minify-repeated-missing-array-read-indirect-eval"
				]) {
					const source = fixture("javascript", name);
					const expected = (await behaviorOf(source, moduleGoal)).transcript;
					expect(typeof expected).toBe("string");
					for (const module of [false, true]) {
						for (const mangle of [false, true]) {
							const options = { sourceType, module, compress: {}, mangle };
							const { code } = minifyOnePass(source, options);
							expect((await behaviorOf(code, moduleGoal)).transcript).toBe(
								expected
							);
							const next = minifyOnePass(code, {
								...options,
								mangle: false
							}).code;
							expect((await behaviorOf(next, moduleGoal)).transcript).toBe(
								expected
							);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
						}
					}
				}
			}
		);
		goalTest(
			`should preserve disabled-plan output behavior (${sourceType})`,
			async () => {
				const source = fixture("javascript", fixtureName);
				const expected = (await behaviorOf(setup + source, moduleGoal))
					.transcript;
				expect(expected).toBe("g\nh\ng\nh\nthrew <number> 0");
				for (const module of [false, true]) {
					for (const mangle of [false, true]) {
						for (const compress of [
							false,
							{ defaults: false },
							{ inline: false },
							{ reduce_vars: false },
							{ side_effects: false },
							{ sequences: false },
							{ conditionals: false },
							{ evaluate: false }
						]) {
							const options = { sourceType, module, compress, mangle };
							const { code } = minifyOnePass(source, options);
							expect(
								(await behaviorOf(setup + code, moduleGoal)).transcript
							).toBe(expected);
							expect(
								minifyOnePass(source, {
									...options,
									source: "input.js",
									content: source
								}).code
							).toBe(code);
						}
					}
				}
			}
		);
		goalTest(`should retain comment ownership (${sourceType})`, async () => {
			const source = fixture(
				"javascript",
				"minify-negated-shared-exit-comment"
			);
			const expected = (await behaviorOf(source, moduleGoal)).transcript;
			expect(typeof expected).toBe("string");
			for (const module of [false, true]) {
				/** @type {string[]} */
				const comments = [];
				/** @type {ProcessOptions} */
				const options = {
					sourceType,
					module,
					compress: {},
					mangle: false,
					format: {
						comments: (_node, comment) => {
							comments.push(comment.value);
							return true;
						}
					}
				};
				const { code } = minifyOnePass(source, options);
				expect(code).toContain("keep");
				const firstComments = comments.splice(0);
				expect(firstComments.length).toBeGreaterThan(0);
				expect((await behaviorOf(code, moduleGoal)).transcript).toBe(expected);
				expect(
					minifyOnePass(source, {
						...options,
						source: "input.js",
						content: source
					}).code
				).toBe(code);
				expect(comments).toEqual(firstComments);
			}
		});
	}
	it("should preserve script-only shadowed eval and assignment references", async () => {
		const source = fixture("javascript", "minify-return-reference-values");
		const expected = (await behaviorOf(source, false)).transcript;
		expect(typeof expected).toBe("string");
		for (const module of [false, true]) {
			for (const mangle of [false, true]) {
				const options = {
					sourceType: /** @type {const} */ ("script"),
					module,
					compress: {},
					mangle
				};
				const { code } = minifyOnePass(source, options);
				expect((await behaviorOf(code, false)).transcript).toBe(expected);
				const next = minifyOnePass(code, { ...options, mangle: false }).code;
				expect((await behaviorOf(next, false)).transcript).toBe(expected);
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

describe("owned infinity unary results", () => {
	/**
	 * @param {string} name a static guard beside the original fixture
	 * @returns {string} the input
	 */
	const input = (name) =>
		require("fs").readFileSync(
			require("path").join(
				__dirname,
				"../../fixtures/javascript/one-pass-minify-of-statement-sequences-should-print-a-binary-expression-folding",
				name
			),
			"utf8"
		);

	it("should close the original unary infinity second pass", () => {
		const name =
			"one-pass-minify-of-statement-sequences-should-print-a-binary-expression-folding";
		const source = fixture("javascript", name);
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const { code } = minifyOnePass(source, options);
		expect(code).toContain("f()/0,0,1/0,-1/0,(1/0).toLocaleString()");
		expect(code).toContain("-2/0,(2/0).toLocaleString()");
		expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(code);
		expectGzipAtMost(code, 92);
		const { invariantFindings } = require("../../helpers/syntaxInvariants");
		expect(
			invariantFindings(require("../../helpers/syntaxInvariants/javascript"), [
				[name, source]
			])
		).toEqual([]);
	});

	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should emit the committed infinity result (${sourceType})`,
			() => {
				const source = input("unary-infinity-values.js");
				const invoke = input("unary-infinity-invoke.js");
				const expected = behaviorOf(
					source + "\n" + invoke,
					moduleGoal
				).transcript;
				expect(expected).toBe(
					"-Infinity Infinity -Infinity -Infinity -Infinity"
				);
				for (const module of [false, true])
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							module,
							mangle,
							compress: { toplevel: true }
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(code).toContain(
							"globalThis.infinityUnary=function(){return-1/0}"
						);
						expect(code).toContain(
							"globalThis.infinityRawDivision=function(){return-1/0}"
						);
						expect(next).toBe(code);
						expect(
							behaviorOf(code + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(next + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(
							minifyOnePass(code, {
								sourceType,
								compress: false,
								mangle: false
							}).code
						).toBe(code);
					}
			}
		);
		goalTest(
			`should preserve infinity effects, native writes and options (${sourceType})`,
			() => {
				for (const name of [
					"unary-infinity-effects.js",
					"unary-infinity-native.js",
					"unary-infinity-comments.js"
				]) {
					const source = input(name);
					const expected = behaviorOf(source, moduleGoal).transcript;
					expect(typeof expected).toBe("string");
					for (const compress of [
						{},
						{ evaluate: false },
						{ defaults: false },
						{ keepInfinity: true },
						{ ie8: true },
						false
					]) {
						const options = {
							sourceType,
							module: !moduleGoal,
							mangle: false,
							compress,
							format: { comments: /** @type {const} */ ("all") }
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						expect(behaviorOf(next, moduleGoal).transcript).toBe(expected);
						if (name === "unary-infinity-comments.js")
							for (const comment of [
								"infinity-before",
								"infinity-inner",
								"infinity-after"
							])
								expect(code).toContain(comment);
						expect(
							minifyOnePass(source, {
								...options,
								source: "infinity.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
		goalTest(`should map the emitted infinity sign (${sourceType})`, () => {
			const { SourceProcessor } = require("../../../lib/javascript/syntax");
			const {
				TraceMap,
				originalPositionFor
			} = require("@jridgewell/trace-mapping");
			const source = input("unary-infinity-values.js");
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType,
				module: !moduleGoal,
				compress: {},
				mangle: false
			};
			const mapped = new SourceProcessor().process(source, {
				...options,
				source: "infinity.js",
				content: source
			});
			if (mapped.map === undefined) throw Error("missing infinity map");
			const at = mapped.code.indexOf("-1/0");
			expect(at).toBeGreaterThanOrEqual(0);
			const expected = source
				.slice(0, source.indexOf("-", source.indexOf("return")))
				.split("\n");
			const original = originalPositionFor(new TraceMap(mapped.map), {
				line: 1,
				column: at
			});
			expect(original.source).toBe("infinity.js");
			expect(original.line).toBe(expected.length);
			expect(original.column).toBe(expected[expected.length - 1].length);
			expect(mapped.map.sourcesContent).toEqual([source]);
			expect(new SourceProcessor().process(source, options).code).toBe(
				mapped.code
			);
		});
	}
});

it("should keep repeated infinity member reads within their gzip cost", () => {
	const source = fixture(
		"javascript",
		"javascript-minifier-printing-a-syntax-tree-should-compress-in-the-one-pass-75"
	);
	const { code } = minifyOnePass(source, {
		compress: {},
		mangle: { toplevel: false }
	});
	expect(code).toContain("c=-[1/0][0]");
	expectGzipAtMost(code, 65);
});

describe("numeric property keys", () => {
	for (const name of [
		"one-pass-h2-3",
		"one-pass-minify-of-reads-and-calls-on-literals-should-evaluate-what-a-literal-3"
	]) {
		it(`should settle the original missing NaN read (${name})`, () => {
			const source = fixture("javascript", name);
			const options = {
				sourceType: /** @type {const} */ ("module"),
				module: true,
				compress: {},
				mangle: true
			};
			const { code } = minifyOnePass(source, options);
			expect(code).not.toContain("[1,2].NaN");
			expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(
				code
			);
			expectGzipAtMost(code, 85);
		});
	}
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(`should preserve key and element effects (${sourceType})`, () => {
			for (const name of ["number-key-effects.js", "number-key-guards.js"]) {
				const source = require("fs").readFileSync(
					require("path").join(
						__dirname,
						"../../fixtures/javascript/one-pass-h2-3",
						name
					),
					"utf8"
				);
				const expected = behaviorOf(source, moduleGoal).transcript;
				expect(typeof expected).toBe("string");
				for (const module of [false, true])
					for (const compress of [
						{},
						{ evaluate: false },
						{ defaults: false },
						false
					]) {
						const options = {
							sourceType,
							module,
							compress,
							mangle: false,
							format: { comments: /** @type {const} */ ("all") }
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						expect(behaviorOf(next, moduleGoal).transcript).toBe(expected);
						if (name === "number-key-guards.js") {
							expect(code).toContain("/* element */");
							expect(code).toContain("/* key */");
						}
					}
			}
		});
		goalTest(`should map the settled missing read (${sourceType})`, () => {
			const { SourceProcessor } = require("../../../lib/javascript/syntax");
			const {
				TraceMap,
				decodedMappings
			} = require("@jridgewell/trace-mapping");
			const source = fixture("javascript", "one-pass-h2-3");
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType,
				module: !moduleGoal,
				compress: {},
				mangle: false
			};
			const mapped = new SourceProcessor().process(source, {
				...options,
				source: "keys.js",
				content: source
			});
			if (mapped.map === undefined) throw Error("missing key map");
			expect(mapped.code).toBe(
				new SourceProcessor().process(source, options).code
			);
			expect(mapped.map.sourcesContent).toEqual([source]);
			const inputLines = source.split("\n");
			const outputLines = mapped.code.split("\n");
			for (const [line, segments] of decodedMappings(
				new TraceMap(mapped.map)
			).entries())
				for (const segment of segments) {
					expect(segment[0]).toBeLessThanOrEqual(outputLines[line].length);
					if (segment.length === 1) continue;
					expect(segment[1]).toBe(0);
					expect(segment[2]).toBeLessThan(inputLines.length);
					expect(segment[3]).toBeLessThanOrEqual(inputLines[segment[2]].length);
				}
		});
	}
});

describe("folded template bounds", () => {
	it("should settle the original missing template index", () => {
		const source = fixture("javascript", "minify-missing-key-of-a-template");
		const options = {
			sourceType: /** @type {const} */ ("module"),
			module: true,
			compress: {},
			mangle: true
		};
		const { code } = minifyOnePass(source, options);
		expect(code).not.toContain('"aq"[9]');
		expect(minifyOnePass(code, { ...options, mangle: false }).code).toBe(code);
	});
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(
			`should preserve template effects and prototypes (${sourceType})`,
			() => {
				const source = require("fs").readFileSync(
					require("path").join(
						__dirname,
						"../../fixtures/javascript/minify-missing-key-of-a-template/template-hole-effects.js"
					),
					"utf8"
				);
				const expected = behaviorOf(source, moduleGoal).transcript;
				expect(expected).toBe("text\nundefined\nprototype");
				for (const module of [false, true])
					for (const mangle of [false, true]) {
						const options = { sourceType, module, mangle, compress: {} };
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
						expect(behaviorOf(next, moduleGoal).transcript).toBe(expected);
						expect(
							minifyOnePass(source, {
								...options,
								source: "template.js",
								content: source
							}).code
						).toBe(code);
					}
			}
		);
	}
});
describe("known unread conditional branch openers", () => {
	for (const sourceType of /** @type {const} */ (["script", "module"])) {
		const moduleGoal = sourceType === "module";
		const goalTest = moduleGoal && !runsModules() ? it.skip : it;
		goalTest(`should settle the original unread branch (${sourceType})`, () => {
			const source = fixture("javascript", "one-pass-unread-operand-call-bare");
			const options = {
				sourceType,
				module: moduleGoal,
				compress: { toplevel: true },
				mangle: true
			};
			const { code } = minifyOnePass(source, options);
			const next = minifyOnePass(code, { ...options, mangle: false }).code;
			expect(code).not.toContain("1?");
			expect(next).toBe(code);
			expect(
				minifyOnePass(code, {
					sourceType,
					compress: false,
					mangle: false
				}).code
			).toBe(code);
			const expected = behaviorOf(source, moduleGoal).transcript;
			expect(typeof expected).toBe("string");
			expect(expected).not.toBe("");
			expect(behaviorOf(code, moduleGoal).transcript).toBe(expected);
			expect(behaviorOf(next, moduleGoal).transcript).toBe(expected);
			expectGzipAtMost(code, moduleGoal ? 211 : 212);
		});
		goalTest(
			`should retain both ordered branch effects (${sourceType})`,
			() => {
				const fs = require("fs");
				const path = require("path");
				const folder = path.join(
					__dirname,
					"../../fixtures/javascript/one-pass-unread-operand-call-bare"
				);
				const source = fs.readFileSync(
					path.join(folder, "unread-conditional-effects.js"),
					"utf8"
				);
				const invoke = fs.readFileSync(
					path.join(folder, "unread-conditional-effects-invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invoke,
					moduleGoal
				).transcript;
				expect(typeof expected).toBe("string");
				expect(expected).toContain("kept-true");
				expect(expected).toContain("tail-true");
				expect(expected).toContain("kept-false");
				expect(expected).toContain("tail-false");
				expect(expected).toMatch(
					/kept-true[\s\S]*tail-true[\s\S]*kept-false[\s\S]*tail-false/
				);
				expect(expected).not.toContain("unreachable");
				for (const hint of /** @type {const} */ ([undefined, false, true])) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							...(hint === undefined ? {} : { module: hint }),
							compress: {},
							mangle
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(next).toBe(code);
						expect(
							minifyOnePass(code, {
								sourceType,
								compress: false,
								mangle: false
							}).code
						).toBe(code);
						expect(
							behaviorOf(code + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(next + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
					}
				}
			}
		);
		goalTest(
			`should preserve excluded frames and native errors (${sourceType})`,
			() => {
				const fs = require("fs");
				const path = require("path");
				const folder = path.join(
					__dirname,
					"../../fixtures/javascript/one-pass-unread-operand-call-bare"
				);
				const source = fs.readFileSync(
					path.join(folder, "unread-conditional-guards.js"),
					"utf8"
				);
				const invoke = fs.readFileSync(
					path.join(folder, "unread-conditional-guards-invoke.js"),
					"utf8"
				);
				const expected = behaviorOf(
					source + "\n" + invoke,
					moduleGoal
				).transcript;
				expect(typeof expected).toBe("string");
				expect(expected).toContain("native-error");
				expect(expected).toContain("TypeError");
				expect(expected).toContain("coerced");
				expect(expected).toContain("native-after");
				expect(expected).toContain("eval");
				expect(expected).toContain("default");
				expect(expected).toContain("receiver-tail");
				expect(expected).not.toContain("unreachable");
				for (const compress of /** @type {ProcessOptions["compress"][]} */ ([
					{},
					{ dead_code: false },
					{ side_effects: false },
					{ evaluate: false },
					{ inline: false },
					{ reduce_vars: false },
					false
				])) {
					for (const mangle of [false, true]) {
						const options = {
							sourceType,
							module: !moduleGoal,
							compress,
							mangle,
							format: { comments: /** @type {const} */ ("all") }
						};
						const { code } = minifyOnePass(source, options);
						const next = minifyOnePass(code, {
							...options,
							mangle: false
						}).code;
						expect(code).toContain("kept unread branch");
						expect(
							behaviorOf(code + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(
							behaviorOf(next + "\n" + invoke, moduleGoal).transcript
						).toBe(expected);
						expect(
							minifyOnePass(source, {
								...options,
								source: "unread-guards.js",
								content: source
							}).code
						).toBe(code);
					}
				}
			}
		);
		goalTest(`should map the retained branch literal (${sourceType})`, () => {
			const source = require("fs").readFileSync(
				require("path").join(
					__dirname,
					"../../fixtures/javascript/one-pass-unread-operand-call-bare/unread-conditional-effects.js"
				),
				"utf8"
			);
			const { SourceProcessor } = require("../../../lib/javascript/syntax");
			const {
				TraceMap,
				originalPositionFor
			} = require("@jridgewell/trace-mapping");
			const options = {
				mode: /** @type {const} */ ("minify"),
				sourceType,
				module: !moduleGoal,
				compress: {},
				mangle: false
			};
			const mapped = new SourceProcessor().process(source, {
				...options,
				source: "unread-effects.js",
				content: source
			});
			if (mapped.map === undefined) throw Error("missing unread branch map");
			expect(mapped.code).toBe(
				new SourceProcessor().process(source, options).code
			);
			expect(mapped.map.sourcesContent).toEqual([source]);
			const anchor = '"kept-true"';
			const before = source.slice(0, source.indexOf(anchor)).split("\n");
			const generated = mapped.code
				.slice(0, mapped.code.indexOf(anchor))
				.split("\n");
			expect(mapped.code).toContain(anchor);
			const original = originalPositionFor(new TraceMap(mapped.map), {
				line: generated.length,
				column: generated[generated.length - 1].length
			});
			expect(original.source).toBe("unread-effects.js");
			expect(original.line).toBe(before.length);
			expect(original.column).toBe(before[before.length - 1].length);
		});
	}
});
