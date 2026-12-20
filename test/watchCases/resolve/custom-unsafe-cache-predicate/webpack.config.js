"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	module: {
		// a custom predicate rejects modules to factorize them on every build
		unsafeCache: (module) =>
			/[\\/]node_modules[\\/]/.test(module.nameForCondition() || "")
	},
	plugins: [
		{
			/**
			 * @param {Compiler} compiler compiler
			 */
			apply(compiler) {
				let resolves = 0;
				compiler.hooks.normalModuleFactory.tap(
					"Test",
					(normalModuleFactory) => {
						resolves = 0;
						normalModuleFactory.hooks.beforeResolve.tap("Test", (data) => {
							if (data.request === "./dep") resolves++;
						});
					}
				);
				compiler.hooks.afterCompile.tap("Test", (compilation) => {
					if (resolves !== 1) {
						compilation.errors.push(
							new compiler.webpack.WebpackError(
								`resolved ./dep ${resolves} times, expected 1`
							)
						);
					}
				});
			}
		}
	]
};
