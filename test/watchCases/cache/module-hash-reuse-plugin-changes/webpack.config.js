"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Module } from "webpack" */

/**
 * @param {Module} module module
 * @returns {string} its resource, or an empty string
 */
const resourceOf = (module) =>
	/** @type {{ resource?: string }} */ (module).resource || "";

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "memory" },
	plugins: [
		(compiler) => {
			const { webpack } = compiler;
			/** @type {Map<string, string>} */
			const previousHashes = new Map();
			compiler.hooks.compilation.tap("PluginChanges", (compilation) => {
				// the overrides read the watch step, which no module input holds
				compilation.hooks.succeedModule.tap("PluginChanges", (module) => {
					const resource = resourceOf(module);
					if (/[\\/]hashed\.js$/.test(resource)) {
						const { updateHash } = module;
						module.updateHash = (hash, context) => {
							hash.update(String(currentWatchStep.step));
							updateHash.call(module, hash, context);
						};
					}
					if (/dependency-hashed\.js$/.test(resource)) {
						const [dependency] = module.dependencies;
						const { updateHash } = dependency;
						dependency.updateHash = (hash, context) => {
							hash.update(String(currentWatchStep.step));
							updateHash.call(dependency, hash, context);
						};
					}
				});
				compilation.hooks.afterHash.tap("PluginChanges", () => {
					for (const module of compilation.modules) {
						const name = /[\\/](dependency-hashed|hashed)\.js$/.exec(
							resourceOf(module)
						);
						if (name === null) continue;
						const hash = /** @type {string} */ (
							compilation.chunkGraph.getModuleHash(module, "main")
						);
						if (previousHashes.get(name[1]) === hash) {
							compilation.errors.push(
								new webpack.WebpackError(
									`${name[1]}.js kept its hash at step ${currentWatchStep.step}`
								)
							);
						}
						previousHashes.set(name[1], hash);
					}
				});
			});
		}
	]
};
