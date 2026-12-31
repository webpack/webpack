"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	optimization: {
		concatenateModules: false,
		innerGraph: true,
		sideEffects: true,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			let failed = false;
			compiler.hooks.finishMake.tapAsync("FailMake", (_, callback) => {
				if (!compiler.watchMode || currentWatchStep.step !== "1" || failed) {
					return callback();
				}
				failed = true;
				callback(new Error("Injected finishMake failure"));
			});
		}
	]
};
