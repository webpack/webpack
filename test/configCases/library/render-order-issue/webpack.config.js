"use strict";

/** @import { Configuration, Compilation } from "../../../../types.d.ts" */
/** @import { Source } from "webpack-sources" */

/** @type {Configuration} */
module.exports = {
	mode: "production",
	devtool: false,
	optimization: {
		minimize: false,
		moduleIds: "named",
		concatenateModules: true,
		usedExports: true
	},
	entry: {
		main: "./index.js",
		entry: "./entry.js"
	},
	output: {
		module: true,
		clean: true,
		filename: "[name].mjs",
		library: {
			type: "module"
		}
	},
	externalsType: "module",
	externals: ["externals0", "externals1"],
	module: {
		rules: [
			{
				test: /\.js$/,
				loader: "./loader",
				sideEffects: true
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(
				"testcase",
				(/** @type {Compilation} */ compilation) => {
					compilation.hooks.afterProcessAssets.tap(
						"testcase",
						(/** @type {Record<string, Source>} */ assets) => {
							const source = String(assets["entry.mjs"].source());
							const first = source.search(/from\s*["'`]externals0["'`]/);
							const second = source.search(/from\s*["'`]externals1["'`]/);
							expect(first).toBeGreaterThan(-1);
							expect(second).toBeGreaterThan(first);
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
