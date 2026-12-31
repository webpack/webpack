"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration } from "webpack" */

let failed = false;

/** @type {Configuration} */
module.exports = {
	mode: "development",
	module: {
		noParse: (request) => failed && /script\.js$/.test(request)
	},
	optimization: {
		concatenateModules: false,
		innerGraph: true,
		sideEffects: true,
		usedExports: true
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap("FailMake", (compilation) => {
				// builds the parsed module again, now without parsing it
				compiler.webpack.NormalModule.getCompilationHooks(
					compilation
				).needBuild.tapPromise("FailMake", async (module) =>
					Boolean(failed && /script\.js$/.test(module.resource))
				);
			});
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
