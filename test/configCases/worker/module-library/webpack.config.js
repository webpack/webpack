"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(name: string, optimization: Configuration["optimization"]) => Configuration} */
const config = (name, optimization) => ({
	name,
	mode: "production",
	target: "node14",
	entry: { [name]: "./index.js" },
	output: {
		module: true,
		filename: `${name}/[name].mjs`,
		chunkFilename: `${name}/[id].mjs`,
		library: {
			type: "module"
		}
	},
	optimization
});

/** @type {Configuration[]} */
module.exports = [
	config("default", {}),
	config("no-concat", { concatenateModules: false }),
	// moves the worker entry both workers load into a chunk they share
	config("shared-chunk", { splitChunks: { chunks: "all", minSize: 0 } })
];
