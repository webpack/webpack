"use strict";

/** @import { Configuration } from "../../../../" */

// `experiments.typescript` stays at its "auto" default: a registered ts-loader
// must auto-disable the built-in support so the user's loader owns `.ts`.

/** @type {Configuration} */
module.exports = {
	entry: "./index.ts",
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
