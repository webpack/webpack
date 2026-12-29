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
			const { RuntimeGlobals, WebpackError } = compiler.webpack;
			compiler.hooks.compilation.tap(
				"CheckChunkRequirements",
				(compilation) => {
					compilation.hooks.afterRuntimeRequirements.tap(
						"CheckChunkRequirements",
						() => {
							const { chunkGraph } = compilation;
							for (const chunk of compilation.chunks) {
								if (chunk.name !== "x") continue;
								/** @type {Set<string>} */
								const union = new Set();
								for (const module of chunkGraph.getChunkModulesIterable(
									chunk
								)) {
									for (const requirement of chunkGraph.getModuleRuntimeRequirements(
										module,
										chunk.runtime
									)) {
										union.add(requirement);
									}
								}
								const actual = chunkGraph.getChunkRuntimeRequirements(chunk);
								for (const requirement of [
									RuntimeGlobals.publicPath,
									RuntimeGlobals.getFullHash
								]) {
									if (union.has(requirement) !== actual.has(requirement)) {
										compilation.errors.push(
											new WebpackError(
												`chunk x ${actual.has(requirement) ? "has" : "lacks"} ${requirement}, unlike its modules`
											)
										);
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
