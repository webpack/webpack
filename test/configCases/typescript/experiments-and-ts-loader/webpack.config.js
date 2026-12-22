"use strict";

/** @import { Configuration } from "../../../../" */

// Verifies that experiments.typescript and ts-loader can coexist. ts-loader
// transpiles TS → JS; the JavaScript parser then reads that JS with its
// `typescript` option on, which skips nothing there. The combined pipeline
// must still produce a working bundle.

/** @type {Configuration} */
module.exports = {
	entry: "./index.ts",
	experiments: {
		typescript: true
	},
	module: {
		rules: [
			{
				test: /\.ts$/,
				loader: "ts-loader",
				options: {
					// TODO when `ts-loader` supports TypeScript 7: drop `compiler`.
					compiler: "typescript6",
					transpileOnly: true
				}
			}
		]
	}
};
