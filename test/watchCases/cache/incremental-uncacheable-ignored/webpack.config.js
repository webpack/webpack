"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	plugins: [
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap(
				"Ignore",
				(normalModuleFactory) => {
					normalModuleFactory.hooks.beforeResolve.tap(
						"Ignore",
						(resolveData) => {
							if (resolveData.request !== "./optional") return;
							resolveData.cacheable = false;
							return false;
						}
					);
				}
			);
		}
	]
};
