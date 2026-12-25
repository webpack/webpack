"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

// A `beforeStart` tap of the build queue that throws leaves its module unbuilt;
// the build must report the error, not crash on that module while sealing.
class FailBeforeStart {
	/**
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap("FailBeforeStart", (compilation) => {
			compilation.buildQueue.hooks.beforeStart.tap(
				"FailBeforeStart",
				(module) => {
					if (/rejected\.js$/.test(module.identifier())) {
						throw new Error("the beforeStart tap failed");
					}
				}
			);
		});
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [new FailBeforeStart()]
};
