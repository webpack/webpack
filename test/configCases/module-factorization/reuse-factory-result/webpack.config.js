"use strict";

/** @import { Compiler, Module } from "../../../../" */

/** @type {import("../../../../").Configuration} */
module.exports = {
	// Node targets apply an externals function that reads the issuer, which turns reuse off.
	target: "web",
	plugins: [
		{
			/**
			 * @param {Compiler} compiler compiler
			 */
			apply(compiler) {
				/** @type {Set<Module>} */
				const sharedModules = new Set();
				compiler.hooks.normalModuleFactory.tap("ReuseCheck", (factory) => {
					const create = factory.create.bind(factory);
					// wrapping create adds no factory hook tap, which would turn the cache off
					factory.create = (data, callback) => {
						const { request } =
							/** @type {import("../../../../").dependencies.ModuleDependency} */ (
								data.dependencies[0]
							);
						create(data, (err, result) => {
							if (request === "./shared" && result && result.module) {
								sharedModules.add(result.module);
							}
							callback(err, result);
						});
					};
				});
				compiler.hooks.thisCompilation.tap("ReuseCheck", (compilation) => {
					sharedModules.clear();
					compilation.hooks.finishModules.tap("ReuseCheck", () => {
						if (sharedModules.size !== 1) {
							compilation.errors.push(
								new compiler.webpack.WebpackError(
									`expected one factorization of ./shared, got ${sharedModules.size}`
								)
							);
						}
					});
				});
			}
		}
	]
};
