"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			compiler.hooks.finishMake.tapAsync("Execute", (compilation, callback) => {
				const module = /** @type {import("webpack").Module} */ (
					[...compilation.modules].find((module) =>
						module.identifier().endsWith("value.js")
					)
				);
				compilation.executeModule(module, {}, (error) => callback(error));
			});
		}
	]
};
