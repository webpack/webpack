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

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	entry: { lib: "./lib.js", dynamic: "./dynamic-lib.js" },
	target: "node14",
	output: {
		filename: "[name].mjs",
		module: true,
		library: { type: "module" }
	},
	optimization: { concatenateModules: true, minimize: false },
	plugins: [assertPureNamespaces()]
};
