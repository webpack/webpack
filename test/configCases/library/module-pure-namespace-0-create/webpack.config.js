"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * Asserts each namespace object is one pure expression, so a bundler that
 * consumes the library drops it with its members when nothing reads it.
 * @returns {(this: Compiler) => void} plugin
 */
const assertPureNamespaces = () =>
	function apply() {
		this.hooks.compilation.tap("testcase", (compilation) => {
			compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
				/**
				 * @param {string} name asset name
				 * @returns {string} the asset's source
				 */
				const read = (name) => /** @type {string} */ (assets[name].source());
				const pure = /[=] \/\*#__PURE__\*\/ Object\.defineProperties\(\{\}/g;
				const lib = read("lib.mjs");
				expect(lib.match(pure)).toHaveLength(3);
				expect(lib).toContain("NAMESPACE OBJECT (decoupled): ./enums.js");
				expect(lib).not.toMatch(
					/webpack\/runtime\/(define property getters|make namespace object)/
				);
				// The runtime `export *` copies into the pure object afterwards
				expect(read("dynamic.mjs").match(pure)).toHaveLength(1);
			});
		});
	};

/**
 * Asserts a namespace object keeps `.r` and `.d`, as the environment lacks
 * what the pure form needs.
 * @param {string} name asset name
 * @returns {(this: Compiler) => void} plugin
 */
const assertRuntimeNamespaces = (name) =>
	function apply() {
		this.hooks.compilation.tap("testcase", (compilation) => {
			compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
				const source = /** @type {string} */ (assets[name].source());
				expect(source).not.toContain("/*#__PURE__*/ Object.defineProperties");
				expect(source).toContain("__webpack_require__.r(foo_namespaceObject)");
			});
		});
	};

/** @type {Configuration} */
const common = {
	mode: "production",
	devtool: false,
	target: "node14",
	optimization: { concatenateModules: true, minimize: false }
};

/** @type {Configuration[]} */
module.exports = [
	{
		...common,
		entry: { lib: "./lib.js", dynamic: "./dynamic-lib.js" },
		output: {
			filename: "[name].mjs",
			module: true,
			library: { type: "module" }
		},
		plugins: [assertPureNamespaces()]
	},
	...[
		// `.r` defines the tag only where `Symbol` exists at runtime
		["no-symbol", { symbol: false }],
		// the pure form keys `__proto__` and the tag with computed keys
		["no-computed-keys", { methodShorthand: false }]
	].map(([name, environment]) => ({
		...common,
		name: /** @type {string} */ (name),
		entry: { lib: "./lib.js" },
		output: {
			filename: `${name}/[name].mjs`,
			module: true,
			library: { type: /** @type {const} */ ("module") },
			environment: /** @type {Record<string, boolean>} */ (environment)
		},
		plugins: [assertRuntimeNamespaces(`${name}/lib.mjs`)]
	}))
];
