"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.afterCompile.tap("LatePluginError", (compilation) => {
				if (currentWatchStep.step === "0") {
					compilation.errors.push(
						new compiler.webpack.WebpackError("Late plugin error")
					);
				}
			});
		}
	]
};
