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
		 * Reports a warning before the seal and one while chunks are optimized, then asks for one more seal.
		 * @param {Compiler} compiler compiler
		 */
		(compiler) => {
			const { WebpackError } = compiler.webpack;
			compiler.hooks.compilation.tap("test", (compilation) => {
				let resealed = false;
				// sorted after the seal's own warning, so the seal moves it
				compilation.hooks.finishModules.tap("test", () => {
					compilation.warnings.push(
						new WebpackError("z reported before the seal")
					);
				});
				let reportedOnce = false;
				compilation.hooks.optimizeChunks.tap("test", () => {
					compilation.warnings.push(new WebpackError("a reported by a seal"));
					const sameMessage = new WebpackError("c reported in two files");
					sameMessage.file = "every-seal.js";
					compilation.warnings.push(sameMessage);
					// a guard like this one keeps the next seal from reporting it again
					if (reportedOnce) return;
					reportedOnce = true;
					compilation.warnings.push(new WebpackError("b reported once"));
					const sameMessageOnce = new WebpackError("c reported in two files");
					sameMessageOnce.file = "first-seal.js";
					compilation.warnings.push(sameMessageOnce);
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
