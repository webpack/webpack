"use strict";

const exportNames = require("../_helpers/exportNames");

/** @import { Compilation } from "../../../../" */
/** @import { Configuration } from "../../../../types.d.ts" */

/** @type {Configuration} */
module.exports = {
	mode: "none",
	entry: { main: "./index.js", test: "./test" },
	output: {
		module: true,
		library: {
			type: "module"
		},
		filename: "[name].js",
		chunkFormat: "module"
	},
	resolve: {
		extensions: [".js"]
	},
	externalsType: "module",
	externals: ["external0"],
	optimization: {
		concatenateModules: true
	},
	plugins: [
		function apply() {
			/**
			 * @param {Compilation} compilation compilation
			 */
			const handler = (compilation) => {
				compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
					const source = assets["test.js"].source();
					expect(exportNames(String(source))).toContain("value");
					// a minimizer renames the local binding
					if (process.env.WEBPACK_TEST_MINIMIZE) return;
					expect(source).toMatch(
						/export \{[^}]*\b__webpack_exports__value as value\b/
					);
				});
			};
			this.hooks.compilation.tap("testcase", handler);
		}
	]
};
