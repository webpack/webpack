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
					let adds = false;
					// step 2 adds a requirement to an unchanged module's cached one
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
							adds = true;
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
					compilation.hooks.additionalModuleRuntimeRequirements.tap(
						"CheckChunkRequirements",
						(module) => {
							const source = module.originalSource();
							if (
								!source ||
								!String(source.source()).includes("adds a requirement to plain")
							) {
								return;
							}
							adds = true;
							const { chunkGraph } = compilation;
							for (const other of compilation.modules) {
								if (!/plain\.js$/.test(other.identifier())) continue;
								for (const runtime of chunkGraph.getModuleRuntimes(other)) {
									chunkGraph.addModuleRuntimeRequirements(
										other,
										runtime,
										new Set([compiler.webpack.RuntimeGlobals.getFullHash])
									);
								}
							}
						}
					);
					compilation.hooks.additionalChunkRuntimeRequirements.tap(
						"CheckChunkRequirements",
						(chunk) => {
							const { chunkGraph } = compilation;
							const triggers = chunkGraph
								.getChunkModules(chunk)
								.some((module) => {
									const source = module.originalSource();
									return (
										source &&
										String(source.source()).includes(
											"chunk's hook gives plain.js a requirement"
										)
									);
								});
							if (!triggers) return;
							adds = true;
							for (const other of compilation.modules) {
								if (!/plain\.js$/.test(other.identifier())) continue;
								for (const runtime of chunkGraph.getModuleRuntimes(other)) {
									chunkGraph.addModuleRuntimeRequirements(
										other,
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
								const { getFullHash } = compiler.webpack.RuntimeGlobals;
								if (!adds && chunkRequirements.has(getFullHash)) {
									compilation.errors.push(
										new compiler.webpack.WebpackError(
											`chunk ${chunk.id} keeps ${getFullHash}`
										)
									);
								}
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
