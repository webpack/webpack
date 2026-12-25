"use strict";

/** @import { Configuration } from "../../../../" */

/** @type {Configuration} */
module.exports = {
	mode: "development",
	cache: {
		type: "memory"
	},
	experiments: {
		cacheUnaffected: true
	},
	plugins: [
		(compiler) => {
			compiler.hooks.compilation.tap(
				"CheckChunkRequirements",
				(compilation) => {
					// the last step adds a requirement to an unchanged module's cached one
					compilation.hooks.beforeRuntimeRequirements.tap(
						"CheckChunkRequirements",
						() => {
							const { chunkGraph } = compilation;
							const modules = [...compilation.modules];
							const entry = modules.find((module) =>
								/index\.js$/.test(module.identifier())
							);
							const source = entry && entry.originalSource();
							if (
								!source ||
								!String(source.source()).includes("a plugin adds")
							) {
								return;
							}
							for (const module of modules) {
								if (!/plain\.js$/.test(module.identifier())) continue;
								for (const runtime of chunkGraph.getModuleRuntimes(module)) {
									chunkGraph.addModuleRuntimeRequirements(
										module,
										runtime,
										new Set([compiler.webpack.RuntimeGlobals.getFullHash])
									);
								}
							}
						}
					);
					compilation.hooks.afterRuntimeRequirements.tap(
						"CheckChunkRequirements",
						() => {
							const { chunkGraph } = compilation;
							for (const chunk of compilation.chunks) {
								const chunkRequirements =
									chunkGraph.getChunkRuntimeRequirements(chunk);
								for (const module of chunkGraph.getChunkModulesIterable(
									chunk
								)) {
									for (const requirement of chunkGraph.getModuleRuntimeRequirements(
										module,
										chunk.runtime
									)) {
										if (!chunkRequirements.has(requirement)) {
											compilation.errors.push(
												new compiler.webpack.WebpackError(
													`chunk ${
														chunk.id
													} misses ${requirement} of ${module.identifier()}`
												)
											);
										}
									}
								}
							}
						}
					);
				}
			);
		}
	]
};
