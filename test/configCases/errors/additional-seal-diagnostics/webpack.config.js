"use strict";

/** @import { Compiler, Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	entry: {
		main: "./index.js",
		other: { import: "./other.js", runtime: "main" }
	},
	output: {
		filename: "[name].js"
	},
	plugins: [
		/**
		 * Reports a warning while chunks are optimized and asks for one more seal.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const { WebpackError } = compiler.webpack;
			compiler.hooks.compilation.tap("test", (compilation) => {
				let resealed = false;
				compilation.hooks.optimizeChunks.tap("test", () => {
					compilation.warnings.push(new WebpackError("reported by a seal"));
				});
				compilation.hooks.needAdditionalSeal.tap("test", () => {
					if (resealed) return false;
					resealed = true;
					return true;
				});
			});
		}
	]
};
