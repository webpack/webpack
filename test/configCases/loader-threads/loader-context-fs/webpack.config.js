"use strict";

const { NormalModule } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	plugins: [
		{
			/**
			 * @param {import("../../../../").Compiler} compiler compiler
			 * @returns {void}
			 */
			apply(compiler) {
				compiler.hooks.compilation.tap("loader-context-fs", (compilation) => {
					NormalModule.getCompilationHooks(compilation).loader.tap(
						"loader-context-fs",
						(loaderContext, module) => {
							if (module.resource.endsWith("value.txt")) {
								loaderContext.fs =
									/** @type {import("../../../../").InputFileSystem} */ (
										Object.assign(Object.create(compiler.inputFileSystem), {
											/**
											 * @param {string} _resourcePath path
											 * @param {(error: Error | null, data?: Buffer) => void} callback callback
											 * @returns {void}
											 */
											readFile(_resourcePath, callback) {
												callback(null, Buffer.from("custom-fs-content"));
											}
										})
									);
							}
						}
					);
				});
			}
		}
	],
	module: {
		rules: [
			{
				test: /value\.txt$/,
				threads: true,
				use: ["./loader"]
			}
		]
	}
};
