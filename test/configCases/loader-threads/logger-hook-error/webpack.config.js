"use strict";

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	module: {
		rules: [{ test: /target\.txt$/, loader: "./loader", threads: true }]
	},
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("ThrowingLogHook", (compilation) => {
					compilation.hooks.log.tap("ThrowingLogHook", (origin) => {
						if (origin.includes("logger-hook-error")) {
							throw new Error("log hook refused the entry");
						}
					});
				});
			}
		}
	]
};
