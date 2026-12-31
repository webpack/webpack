"use strict";

const path = require("path");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	resolve: { extensions: [".js", ".json", ".txt"] },
	module: {
		rules: [
			{
				test: /\.txt$/,
				type: "javascript/auto",
				use: path.resolve(__dirname, "loader.js")
			}
		]
	},
	plugins: [
		(compiler) => {
			compiler.hooks.normalModuleFactory.tap("Test", (factory) => {
				// the loader asks for `run.js` while its import still resolves
				factory.hooks.afterResolve.tapAsync(
					"Test",
					({ createData }, callback) => {
						const { resource } = createData;
						if (resource && path.basename(resource) === "value.json") {
							setTimeout(callback, 500);
						} else {
							callback();
						}
					}
				);
			});
		}
	]
};
