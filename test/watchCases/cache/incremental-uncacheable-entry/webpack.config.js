"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("Entry", (normalModuleFactory) => {
				normalModuleFactory.hooks.module.tap(
					"Entry",
					(module, createData, resolveData) => {
						// an entry has no issuer
						if (!resolveData.contextInfo.issuer) resolveData.cacheable = false;
						return module;
					}
				);
			});
		}
	]
};
