"use strict";

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("UnknownInterceptor", (compilation) => {
				// sees the chunks each optimization pass gets, as a tap would
				compilation.hooks.optimizeChunks.intercept({ call() {} });
			});
		}
	]
};
