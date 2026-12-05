"use strict";

const { NormalModule } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			// a thread reads files itself and would skip the tap
			{ test: /hooked\.js$/, use: ["./loader"], threads: true },
			// a thread cannot run the main thread's sourceTest function
			{
				test: /tested\.js$/,
				use: [{ loader: "./loader", sourceTest: () => true }],
				threads: true
			}
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("HookedRead", (compilation) => {
					NormalModule.getCompilationHooks(compilation)
						.readResource.for(undefined)
						.tapAsync(
							{ name: "HookedRead", stage: -10 },
							(loaderContext, callback) => {
								if (/hooked\.js$/.test(loaderContext.resourcePath)) {
									callback(null, "module.exports = 'hooked';");
								} else {
									// the next tap reads it from disk
									callback();
								}
							}
						);
				});
			}
		}
	]
};
