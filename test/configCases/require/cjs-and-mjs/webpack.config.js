"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		js: "./js.mjs",
		ts: "./ts.mts",
		dynamic: "./dynamic.js"
	},
	output: {
		filename: "[name].js"
	},
	target: "node",
	module: {
		parser: {
			javascript: {
				createRequire: true
			}
		},
		rules: [
			{
				test: /\.[mc]?tsx?$/,
				loader: "ts-loader",
				options: {
					// TODO when `ts-loader` supports TypeScript 7: drop `compiler`.
					compiler: "typescript6"
				}
			}
		]
	},
	resolve: {
		extensionAlias: {
			".mjs": [".mts", ".mjs"],
			".cjs": [".cts", ".cjs"]
		}
	}
};
