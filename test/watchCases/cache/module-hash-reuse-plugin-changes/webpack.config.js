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
					if (!/dependency-hashed\.js$/.test(resourceOf(module))) return;
					const [dependency] = module.dependencies;
					const { updateHash } = dependency;
					dependency.updateHash = (hash, context) => {
						hash.update(String(currentWatchStep.step));
						updateHash.call(dependency, hash, context);
					};
				});
				// replaced once step 1 found the kept module's hash reusable
				compilation.hooks.shouldRecord.tap("PluginChanges", () => {
					if (currentWatchStep.step !== "2") return;
					for (const module of compilation.modules) {
						if (!/[\\/]hashed\.js$/.test(resourceOf(module))) continue;
						const { updateHash } = module;
						module.updateHash = (hash, context) => {
							hash.update(String(currentWatchStep.step));
							updateHash.call(module, hash, context);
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
						const changes =
							name[1] === "hashed" ? currentWatchStep.step === "2" : true;
						if (changes && previousHashes.get(name[1]) === hash) {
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
