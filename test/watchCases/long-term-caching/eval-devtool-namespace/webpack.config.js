"use strict";

/** @import { Configuration, WebpackPluginInstance } from "../../../../" */
/** @import { Source } from "webpack-sources" */

/** @type {WebpackPluginInstance} */
const checkUnchangedSourceCache = {
	apply(compiler) {
		/** @type {Source | undefined} */
		let previousSource;
		const { JavascriptModulesPlugin } = compiler.webpack.javascript;
		compiler.hooks.compilation.tap(
			"CheckUnchangedSourceCache",
			(compilation) => {
				JavascriptModulesPlugin.getCompilationHooks(
					compilation
				).renderModuleContent.tap(
					{ name: "CheckUnchangedSourceCache", stage: 10000 },
					(source, module) => {
						const name = module.nameForCondition();
						if (
							compilation.options.output.devtoolNamespace === "library-fixed" &&
							name &&
							name.endsWith("shared.js")
						) {
							if (previousSource !== undefined) {
								expect(source).toBe(previousSource);
							}
							previousSource = source;
						}
						return source;
					}
				);
			}
		);
	}
};

/** @type {Configuration[]} */
const configurations = [];
for (const devtool of ["eval", "eval-source-map"]) {
	for (const namespace of ["library-fixed", "library-[fullhash]"]) {
		const index = configurations.length;
		configurations.push({
			mode: "development",
			target: "node",
			devtool,
			output: {
				filename: `bundle${index}.js`,
				clean: false,
				devtoolNamespace: namespace
			},
			plugins: [
				{
					apply(compiler) {
						new compiler.webpack.DefinePlugin({ CONFIG_INDEX: index }).apply(
							compiler
						);
					}
				},
				checkUnchangedSourceCache
			]
		});
	}
}

module.exports = configurations;
