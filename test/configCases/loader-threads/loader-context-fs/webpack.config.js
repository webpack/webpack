"use strict";

const { NormalModule } = require("../../../../");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("loader-context-fs", (compilation) => {
					NormalModule.getCompilationHooks(compilation).loader.tap(
						"loader-context-fs",
						(loaderContext, module) => {
							if (module.resource.endsWith("value.txt")) {
								loaderContext.fs =
									/** @type {import("../../../../").InputFileSystem} */ (
										new Proxy(
											/** @type {import("../../../../").InputFileSystem} */ (
												compiler.inputFileSystem
											),
											{
												get(target, property) {
													if (property === "readFile") {
														/**
														 * @param {string} _resourcePath path
														 * @param {(error: Error | null, data?: Buffer) => void} callback callback
														 * @returns {void}
														 */
														const readFile = (_resourcePath, callback) => {
															callback(null, Buffer.from("custom-fs-content"));
														};
														return readFile;
													}
													const value = Reflect.get(target, property, target);
													return typeof value === "function"
														? value.bind(target)
														: value;
												}
											}
										)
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
