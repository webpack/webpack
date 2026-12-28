"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

const PLUGIN_NAME = "UncacheableRequestPlugin";

/**
 * Asks to resolve `./picked` on every build and reports a build that
 * resolved it more often than its importers import it.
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
				compilation.hooks.finishModules.tap(PLUGIN_NAME, (modules) => {
					let importers = 0;
					for (const module of modules) {
						for (const dependency of module.dependencies) {
							if (
								"request" in dependency &&
								dependency.request === "./picked"
							) {
								importers++;
								break;
							}
						}
					}
					if (resolved !== importers) {
						compilation.errors.push(
							new Error(
								`"./picked" resolved ${resolved} times for ${importers} importers`
							)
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
