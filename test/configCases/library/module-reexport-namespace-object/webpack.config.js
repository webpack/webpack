"use strict";

const exportNames = require("../_helpers/exportNames");

/** @import { Compilation, Compiler } from "../../../../" */
/** @import { Configuration } from "../../../../types.d.ts" */

/**
 * @param {string} name emitted library bundle
 * @returns {(this: Compiler) => void} plugin asserting the namespace reexport
 */
const expectNamespaceReexport = (name) =>
	function apply() {
		/**
		 * @param {Compilation} compilation compilation
		 */
		const handler = (compilation) => {
			compilation.hooks.afterProcessAssets.tap("testcase", (assets) => {
				const source = String(assets[name].source());
				expect(exportNames(source)).toContain("ns");
				// a minimizer drops `as` where the local name is the exported one
				if (!process.env.WEBPACK_TEST_MINIMIZE) {
					expect(source).toMatch(/ as ns[,\s}]/);
				}
			});
		};
		this.hooks.compilation.tap("testcase", handler);
	};

/** @type {Configuration} */
const common = {
	mode: "production",
	output: {
		module: true,
		filename: "[name].js",
		library: {
			type: "module"
		},
		chunkFormat: "module"
	}
};

/** @type {Configuration[]} */
module.exports = [
	{
		...common,
		name: "concat",
		entry: { main: "./index.js", lib: "./lib.js" },
		optimization: { minimize: false, concatenateModules: true },
		plugins: [expectNamespaceReexport("lib.js")]
	},
	{
		...common,
		name: "no-concat",
		entry: {
			"main-no-concat": "./index.js",
			"lib-no-concat": "./lib.js"
		},
		optimization: { minimize: false, concatenateModules: false },
		plugins: [expectNamespaceReexport("lib-no-concat.js")]
	}
];
