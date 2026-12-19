"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	devtool: false,
	plugins: [
		// The unchanged module fails to hash on every build, so the error must
		// come back on the rebuild instead of its fallback digest being reused.
		(compiler) => {
			compiler.hooks.compilation.tap("BrokenHash", (compilation) => {
				compilation.hooks.beforeModuleHash.tap("BrokenHash", () => {
					for (const module of compilation.modules) {
						if (/broken\.js$/.test(module.identifier())) {
							module.updateHash = () => {
								throw new Error("broken hash");
							};
						}
					}
				});
			});
		}
	]
};
