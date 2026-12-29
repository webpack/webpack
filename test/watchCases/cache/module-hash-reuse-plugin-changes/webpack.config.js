"use strict";

const currentWatchStep = require("../../../helpers/currentWatchStep");

/** @import { Configuration, Dependency, Module, sources } from "webpack" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: { type: "memory" },
	plugins: [
		(compiler) => {
			const { webpack } = compiler;
			const { DependencyTemplate } = webpack.template;
			// its hash and code read the watch step, which no module input holds
			class StepDependency extends webpack.Dependency {
				/**
				 * @param {Parameters<Dependency["updateHash"]>[0]} hash hash
				 * @returns {void}
				 */
				updateHash(hash) {
					hash.update(String(currentWatchStep.step));
				}
			}
			class StepDependencyTemplate extends DependencyTemplate {
				/**
				 * @param {Dependency} dependency dependency
				 * @param {sources.ReplaceSource} source source
				 * @returns {void}
				 */
				apply(dependency, source) {
					source.insert(
						0,
						`var __step = ${JSON.stringify(currentWatchStep.step)};\n`
					);
				}
			}
			/** @type {string | undefined} */
			let previousHash;
			compiler.hooks.compilation.tap("PluginChanges", (compilation) => {
				compilation.dependencyTemplates.set(
					StepDependency,
					new StepDependencyTemplate()
				);
				/**
				 * @param {Module} module module
				 * @returns {void}
				 */
				const changeModule = (module) => {
					const resource = /** @type {{ resource?: string }} */ (module)
						.resource;
					if (resource === undefined) return;
					// added from the rebuild after one found the kept module's hash reusable
					if (
						/kept\.js$/.test(resource) &&
						Number(currentWatchStep.step) >= 2 &&
						(module.presentationalDependencies || []).every(
							(dependency) => !(dependency instanceof StepDependency)
						)
					) {
						module.addPresentationalDependency(new StepDependency());
					}
					if (/hashed\.js$/.test(resource)) {
						const { updateHash } = module;
						module.updateHash = (hash, context) => {
							hash.update(String(currentWatchStep.step));
							updateHash.call(module, hash, context);
						};
					}
				};
				compilation.hooks.stillValidModule.tap("PluginChanges", changeModule);
				compilation.hooks.succeedModule.tap("PluginChanges", changeModule);
				compilation.hooks.afterHash.tap("PluginChanges", () => {
					for (const module of compilation.modules) {
						const resource = /** @type {{ resource?: string }} */ (module)
							.resource;
						if (resource === undefined || !/hashed\.js$/.test(resource)) {
							continue;
						}
						const hash = compilation.chunkGraph.getModuleHash(module, "main");
						if (hash === previousHash) {
							compilation.errors.push(
								new webpack.WebpackError(
									`hashed.js kept its hash at step ${currentWatchStep.step}`
								)
							);
						}
						previousHash = hash;
					}
				});
			});
		}
	]
};
