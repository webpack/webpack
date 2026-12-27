"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(name: string, optimization: Configuration["optimization"]) => Configuration} */
const config = (name, optimization) => ({
	mode: "production",
	entry: { [name]: "./index.js" },
	output: {
		module: true,
		filename: "[name].mjs",
		library: {
			type: "module"
		},
		chunkFormat: "module"
	},
	optimization
});

/** @type {Configuration[]} */
module.exports = [
	config("default", {}),
	config("no-concat", { concatenateModules: false }),
	config("runtime-chunk", { runtimeChunk: "single" })
];
