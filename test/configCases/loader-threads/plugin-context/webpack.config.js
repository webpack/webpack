"use strict";

const { NormalModule } = require("../../../../");
const pluginSymbol = require("./plugin-symbol");

/** @type {import("../../../../").Configuration} */
module.exports = {
	mode: "development",
	experiments: { threads: { max: 1 } },
	plugins: [
		{
			apply(compiler) {
				compiler.hooks.compilation.tap("PluginContext", (compilation) => {
					NormalModule.getCompilationHooks(compilation).loader.tap(
						"PluginContext",
						(loaderContext) => {
							const context =
								/** @type {typeof loaderContext & { pluginData?: { value: number }, pluginFn?: () => string } & Record<symbol, () => string>} */ (
									loaderContext
								);
							context.pluginData = { value: 42 };
							context.pluginFn = () => "from-plugin";
							context[pluginSymbol] = () => "from-plugin";
						}
					);
				});
			}
		}
	],
	module: {
		rules: [
			{ test: /\.txt$/, threads: true },
			{ test: /data\.txt$/, use: ["./data-loader"] },
			{ test: /symbol\.txt$/, use: ["./symbol-loader"] },
			{ test: /function\.txt$/, use: ["./function-loader"] },
			{ test: /emit\.txt$/, use: ["./emit-loader"] }
		]
	}
};
