"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * @param {boolean} concatenateModules whether modules are concatenated
 * @returns {Configuration} config
 */
const config = (concatenateModules) => ({
	mode: "production",
	devtool: false,
	// The two entries import the same externals in opposite orders.
	entry: { main: "./index.js", first: "./first.js", second: "./second.js" },
	output: { module: true, filename: "[name].mjs" },
	externalsType: "module",
	externals: ["ext0", "ext1"],
	optimization: { concatenateModules, minimize: false },
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("test", (compilation) => {
				compilation.hooks.afterProcessAssets.tap("test", (assets) => {
					for (const [name, first, second] of [
						["first.mjs", "ext1", "ext0"],
						["second.mjs", "ext0", "ext1"]
					]) {
						const source = assets[name].source().toString();
						const at = source.indexOf(`"${first}";`);
						expect(at).toBeGreaterThan(-1);
						expect(source.indexOf(`"${second}";`)).toBeGreaterThan(at);
					}
				});
			});
		}
	]
});

module.exports = [config(true), config(false)];
