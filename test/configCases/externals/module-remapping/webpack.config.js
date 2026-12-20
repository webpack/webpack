"use strict";

/** @import { CodeGenerationResults, Configuration } from "../../../../" */

/** @type {Configuration[]} */
module.exports = /** @type {const} */ ([false, "size"]).map(
	(mangleExports, index) => ({
		output: { module: true, filename: `bundle${index}.mjs` },
		externals: {
			external: "module external",
			fs: "commonjs fs",
			path: "commonjs path"
		},
		optimization: { concatenateModules: false, mangleExports },
		plugins: [
			(compiler) => {
				compiler.hooks.compilation.tap("Test", (compilation) => {
					compilation.hooks.succeedModule.tap("Test", (module) => {
						if (
							module.is("external") &&
							module.libIdent({ context: compiler.context }) === "external"
						) {
							module.addDependency(
								new compiler.webpack.dependencies.StaticExportsDependency(
									["a", "longName", "unused"],
									true
								)
							);
						}
					});
					compilation.hooks.processAssets.tap("Test", () => {
						for (const module of compilation.modules) {
							if (
								module.is("external") &&
								module.libIdent({ context: compiler.context }) === "external"
							) {
								const { sources } = /** @type {CodeGenerationResults} */ (
									compilation.codeGenerationResults
								).get(module, "main");
								const source = sources.get("javascript");
								if (source) {
									compilation.emitAsset(`external${index}.js`, source);
								}
							}
						}
					});
				});
			}
		]
	})
);
