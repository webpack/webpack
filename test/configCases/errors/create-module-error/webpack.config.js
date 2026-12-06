"use strict";

/** @import Compiler from "../../../../lib/Compiler.js" */
/** @import { Configuration } from "../../../../" */

// A `createModule` tap that fails must fail the module, not be dropped while a
// default module is built in its place.
class FailCreateModule {
	/**
	 * @param {Compiler} compiler compiler
	 */
	apply(compiler) {
		compiler.hooks.normalModuleFactory.tap(
			"FailCreateModule",
			(normalModuleFactory) => {
				normalModuleFactory.hooks.createModule.tapAsync(
					"FailCreateModule",
					(createData, resolveData, callback) => {
						if (!/rejected/.test(resolveData.request)) return callback();
						callback(new Error("the createModule tap failed"));
					}
				);
			}
		);
	}
}

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [new FailCreateModule()]
};
