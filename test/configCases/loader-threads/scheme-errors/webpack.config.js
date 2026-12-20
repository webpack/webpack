"use strict";

const { NormalModule } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			{
				test: /unhandled\.js$/,
				use: [{ loader: "./loader", options: { path: "unhandled:value" } }],
				threads: true
			},
			{
				test: /failing\.js$/,
				use: [{ loader: "./loader", options: { path: "failing:value" } }],
				threads: true
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("FailingScheme", (compilation) => {
					NormalModule.getCompilationHooks(compilation)
						.readResource.for("failing")
						.tapAsync("FailingScheme", (loaderContext, callback) => {
							callback(new Error("read failed"));
						});
				});
			}
		}
	]
};
