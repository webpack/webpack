"use strict";

/** @import { Configuration, Module } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.done.tap("BackCompatCheck", (stats) => {
					// the set still answers the deprecated array `length`
					const modules = /** @type {Set<Module> & { length: number }} */ (
						stats.compilation.modules
					);
					if (modules.length !== modules.size) {
						throw new Error(
							`deprecated array access broken: length=${modules.length} size=${modules.size}`
						);
					}
				});
			}
		}
	]
};
