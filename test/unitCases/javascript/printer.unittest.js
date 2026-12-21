"use strict";

const { fixture } = require("../../helpers/fixture");
const supportsOptionalChaining = require("../../helpers/supportsOptionalChaining");
// cspell:ignore binop, fnames, propmangle, fargs, domprops, argnames, nondeferred, loopcontrol, Defun, defun, NOINLINE, Funarg, unmangleable, Unmangleable, thedef, funs
// cspell:ignore fnames effectful microfront bazbaz
// cspell:ignore argnames, bcatch, bfinally, argname, truenull
// cspell:ignore AAAWA MAAH EAAI EAAIA EAAGC ACAA IAAYC EAAWC IAAIC CAAI IAAK EAAE
// cspell:ignore endline, endcol, endpos, nlb, thedef, ymgsid, dgimsy, elta

const vm = require("vm");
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
	// Retain all four existing "call sequence gzip regressions" cases unchanged.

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
});

describe("adjacent return folds", () => {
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
});

describe("spread call arguments", () => {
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

describe("numeric property keys", () => {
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
