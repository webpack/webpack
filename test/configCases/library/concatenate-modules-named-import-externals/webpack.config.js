"use strict";

/** @import { Configuration, Compilation } from "../../../../types.d.ts" */
/** @import { Source } from "webpack-sources" */

/** @type {Configuration} */
module.exports = {
	cache: {
		type: "memory" // Enable memory cache to test serialization
	},
	mode: "none",
	entry: { main: "./index.js", test: "./test.js" },
	output: {
		module: true,
		library: {
			type: "modern-module"
		},
		filename: "[name].js",
		chunkFormat: "module"
	},
	resolve: {
		extensions: [".js"]
	},
	externalsType: "module",
	externals: [
		"externals0",
		"externals1",
		"externals2",
		"externals3",
		"externals4"
	],
	optimization: {
		concatenateModules: true,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(
				"testcase",
				(/** @type {Compilation} */ compilation) => {
					compilation.hooks.afterProcessAssets.tap(
						"testcase",
						(/** @type {Record<string, Source>} */ assets) => {
							const source = assets["test.js"].source();
							for (const name of ["externals0", "externals1", "externals2"]) {
								expect(source).toMatch(
									new RegExp(`from\\s*["'\`]${name}["'\`]`)
								);
							}
							expect(source).toMatch(
								/import\s*\*\s*as\s*[\w$]+\s*from\s*["'`]externals3["'`]/
							);
							expect(source).toMatch(/import\s*["'`]externals4["'`]/);
							// the snapshot holds the unminified code
							if (!process.env.WEBPACK_TEST_MINIMIZE) {
								expect(source).toMatchSnapshot();
							}
						}
					);
				}
			);
		}
	]
};
