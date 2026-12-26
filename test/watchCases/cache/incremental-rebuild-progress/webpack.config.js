"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			// its interceptors only report, so a rebuild still reuses the chunk graph
			new compiler.webpack.ProgressPlugin(() => {}).apply(compiler);
		}
	]
};
