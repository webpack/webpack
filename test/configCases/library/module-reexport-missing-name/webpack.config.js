"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {(name: string, optimization: Configuration["optimization"]) => Configuration} */
const config = (name, optimization) => ({
	mode: "production",
	entry: { [name]: "./index.js" },
	output: {
		module: true,
		filename: "[name].mjs",
		chunkFilename: `${name}-[id].mjs`,
		library: {
			type: "module"
		},
		chunkFormat: "module"
	},
	module: {
		parser: {
			javascript: {
				// a type erased from TypeScript leaves no export behind
				reexportExportsPresence: false
			}
		}
	},
	optimization
});

/** @type {Configuration[]} */
module.exports = [
	config("default", {}),
	config("no-concat", { concatenateModules: false })
];
