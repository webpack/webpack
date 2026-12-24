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
