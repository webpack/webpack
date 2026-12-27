"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "UncacheableRequestPlugin";

/**
 * Asks to resolve `./picked` on every build, as a plugin that records what
 * each build resolved does, and reports a build that skipped it.
 */
class UncacheableRequestPlugin {
	/**
	 * @param {Compiler} compiler the compiler
	 */
	apply(compiler) {
		compiler.hooks.compilation.tap(
			PLUGIN_NAME,
			(compilation, { normalModuleFactory }) => {
				let resolved = 0;
				normalModuleFactory.hooks.module.tap(
					PLUGIN_NAME,
					(module, createData, resolveData) => {
						if (resolveData.request === "./picked") {
							resolved++;
							resolveData.cacheable = false;
						}
						return module;
					}
				);
				compilation.hooks.finishModules.tap(PLUGIN_NAME, () => {
					if (resolved !== 1) {
						compilation.errors.push(
							new Error(`"./picked" resolved ${resolved} times`)
						);
					}
				});
			}
		);
	}
}

/** @type {Configuration} */
module.exports = {
	plugins: [new UncacheableRequestPlugin()]
};
