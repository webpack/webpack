"use strict";

const { NormalModule } = require("../../../../");
const state = require("./state");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [
			// a thread reads files itself and would skip the interceptor
			{ test: /hooked\.js$/, use: ["./loader"], threads: true }
		]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("InterceptedRead", (compilation) => {
					NormalModule.getCompilationHooks(compilation)
						.readResource.for(undefined)
						.intercept({
							call: (loaderContext) => {
								if (/hooked\.js$/.test(loaderContext.resourcePath)) {
									state.intercepted = true;
								}
							}
						});
				});
			}
		}
	]
};
