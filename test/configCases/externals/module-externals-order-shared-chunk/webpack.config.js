"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * @param {boolean} concatenateModules whether modules are concatenated
 * @returns {Configuration} config
 */
const config = (concatenateModules) => ({
	mode: "production",
	devtool: false,
	entry: { main: "./index.js", e0: "./e0.js", e1: "./e1.js" },
	output: {
		module: true,
		library: { type: "module" },
		filename: "[name].mjs",
		chunkFilename: "[name].mjs"
	},
	externalsType: "module",
	externals: ["ext0", "ext1"],
	optimization: {
		concatenateModules,
		minimize: false,
		splitChunks: {
			cacheGroups: {
				// `m2.js` is shared by both entries and moves to a chunk of its own.
				m2: { test: /m2\.js$/, name: "m2", chunks: "all", enforce: true }
			}
		}
	},
	plugins: [
		/**
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			compiler.hooks.compilation.tap("test", (compilation) => {
				compilation.hooks.afterProcessAssets.tap("test", (assets) => {
					// `ext1` runs first, then `m2.js`, which evaluates `ext0`.
					const source = assets["e0.mjs"].source().toString();
					const ext1 = source.indexOf('from "ext1"');
					expect(ext1).toBeGreaterThan(-1);
					expect(source.indexOf('from "ext0"')).toBeGreaterThan(ext1);
				});
			});
		}
	]
});

module.exports = [config(true), config(false)];
