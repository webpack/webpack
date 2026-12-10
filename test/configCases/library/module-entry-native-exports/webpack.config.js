"use strict";

const exportNames = require("../_helpers/exportNames");

/** @import { Compiler, Configuration } from "../../../../" */

// A `module` library exports top-level declarations natively, so the exports object
// and `.d`/`.o` have no reader; a wrapped entry keeps them, being read from it.

/**
 * @param {string} assetName emitted entry asset to assert on
 * @param {(source: string) => void} assert what the emitted bundle must look like
 * @returns {(this: Compiler) => void} plugin
 */
const assertBundle = (assetName, assert) =>
	function apply() {
		this.hooks.compilation.tap("testcase", (compilation) => {
			compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
				assert(String(assets[assetName].source()));
			});
		});
	};

/**
 * @param {string} name output asset base name
 * @param {string} entry entry module
 * @param {(source: string) => void} assert what the emitted bundle must look like
 * @param {("production" | "development")=} mode which mode to build in
 * @param {boolean=} avoidEntryIife whether the entry may be inlined without an IIFE
 * @param {boolean=} concatenateModules whether the entry may absorb its ESM dependencies
 * @returns {Configuration} config
 */
const variant = (
	name,
	entry,
	assert,
	mode = "production",
	avoidEntryIife = undefined,
	concatenateModules = false
) => ({
	mode,
	devtool: false,
	entry,
	target: "node14",
	output: {
		filename: `${name}.mjs`,
		chunkFilename: `${name}-[name].mjs`,
		module: true,
		library: { type: "module" }
	},
	optimization: { concatenateModules, minimize: false, avoidEntryIife },
	plugins: [assertBundle(`${name}.mjs`, assert)]
});

const MINIMIZE = Boolean(process.env.WEBPACK_TEST_MINIMIZE);

/**
 * @param {string} text the code unminified
 * @param {RegExp} minified the same code once a minimizer renamed the runtime
 * @returns {string | RegExp} what to look for in this run
 */
const code = (text, minified) => (MINIMIZE ? minified : text);

// Built here so the assertions don't self-match this file's source.
const define = code("__webpack_require__.d(", /[\w$]\.d\(/);
const requireScope = code("__webpack_require__", /[\w$]\.[dro]\(/);
const defineGetters = code("__webpack_require__.d =", /[\w$]\.d\s*=/);
const markNamespace = code("__webpack_require__.r(", /[\w$]\.r\(/);
const defineMarkNamespace = code("__webpack_require__.r =", /[\w$]\.r\s*=/);

/** @type {Configuration[]} */
module.exports = [
	variant("inlined", "./lib.js", (source) => {
		expect(exportNames(source)).toContain("answer");
		// Nothing is read off the exports object, so no runtime is needed at all.
		expect(source).not.toMatch(requireScope);
	}),
	variant("wrapped", "./wrapped.js", (source) => {
		// The registry hands the exports object back, so the definitions stay.
		expect(source).toMatch(define);
	}),
	// Development keeps every export used, so the `__esModule` marker survives the
	// usage analysis that prunes it in production — it has to go on its own merit.
	variant(
		"inlined-dev",
		"./lib.js",
		(source) => {
			expect(exportNames(source)).toContain("answer");
			expect(source).not.toMatch(requireScope);
		},
		"development"
	),
	variant(
		"wrapped-dev",
		"./wrapped.js",
		(source) => {
			// Read back off the exports object here, so the marker stays — and whatever
			// calls it must also be defined.
			expect(source).toMatch(markNamespace);
			expect(source).toMatch(defineMarkNamespace);
		},
		"development"
	),
	// A sibling module in the chunk wraps the entry in an IIFE, which re-emits the
	// taken-over exports source — so the helpers it calls must survive.
	variant(
		"sibling-dev",
		"./with-sibling.js",
		(source) => {
			expect(source).toMatch(define);
			expect(source).toMatch(defineGetters);
			expect(source).toMatch(markNamespace);
			expect(source).toMatch(defineMarkNamespace);
		},
		"development"
	),
	// Inlined past the sibling, so the entry's own definitions go — but the sibling
	// still marks its namespace, and that helper has to stay behind for it.
	variant(
		"sibling-inlined-dev",
		"./with-sibling.js",
		(source) => {
			expect(source).not.toMatch(define);
			expect(source).not.toMatch(defineGetters);
			expect(source).toMatch(markNamespace);
			expect(source).toMatch(defineMarkNamespace);
		},
		"development",
		true
	),
	// The sibling script reads globals spelled like the entry's own declarations,
	// so those are renamed in the inlined body — and the export statement follows.
	variant("renamed", "./renamed.js", (source) => {
		expect(exportNames(source)).toContain("fetch");
		// a minimizer renames the declarations
		if (MINIMIZE) return;
		expect(source).toContain("const renamed_fetch =");
		expect(source).toMatch(/export \{[^}]*\brenamed_fetch as fetch\b/);
	}),
	// Concatenated, the CommonJS store is reached through a variable of the body,
	// so the re-export reads a property of a renamed declaration.
	variant(
		"renamed-concat",
		"./renamed.js",
		(source) => {
			expect(exportNames(source)).toEqual(
				expect.arrayContaining(["x", "fetch"])
			);
			// a minimizer renames the declarations
			if (MINIMIZE) return;
			expect(source).toContain("var renamed_store =");
			expect(source).toContain("const __webpack_exports__x = renamed_store.x;");
			expect(source).toMatch(/export \{[^}]*\b__webpack_exports__x as x\b/);
			expect(source).toMatch(/export \{[^}]*\brenamed_fetch as fetch\b/);
		},
		"production",
		undefined,
		true
	)
];
