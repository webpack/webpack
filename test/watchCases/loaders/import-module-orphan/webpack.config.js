"use strict";

/** @import { Compiler, Configuration } from "../../../../" */
/** @typedef {Compiler & { releaseOrphan: (() => void)[] }} OrphanCompiler */

const PLUGIN_NAME = "ImportModuleOrphan";

/** @type {Configuration} */
module.exports = {
	module: {
		rules: [
			{ test: /value\.js$/, use: "./loader.js" },
			{ test: /nested\.js$/, use: "./nested-loader.js" }
		]
	},
	plugins: [
		/**
		 * Resolves the orphaned import only once its build sealed, and finishes
		 * its module only once the next build cleaned that build up.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const orphanCompiler = /** @type {OrphanCompiler} */ (compiler);
			orphanCompiler.releaseOrphan = [];
			/** @type {(() => void)[]} */
			let afterSeal = [];
			compiler.hooks.thisCompilation.tap(
				PLUGIN_NAME,
				(compilation, { normalModuleFactory }) => {
					for (const release of orphanCompiler.releaseOrphan.splice(0)) {
						release();
					}
					normalModuleFactory.hooks.beforeResolve.tapAsync(
						PLUGIN_NAME,
						(data, callback) => {
							if (data.request !== "./nested.js") return callback();
							afterSeal.push(() => callback());
						}
					);
				}
			);
			compiler.hooks.afterCompile.tap(PLUGIN_NAME, () => {
				const resume = afterSeal;
				afterSeal = [];
				for (const release of resume) release();
			});
		}
	]
};
