/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Tobias Koppers @sokra
*/

"use strict";

const { STAGE_ADVANCED } = require("./OptimizationStages");

/** @import Chunk from "../graph/Chunk.js" */
/** @import Compiler from "../Compiler.js" */

/**
 * Defines the aggressive merging plugin options type used by this module.
 * @typedef {object} AggressiveMergingPluginOptions
 * @property {number=} minSizeReduce minimal size reduction to trigger merging
 */

const PLUGIN_NAME = "AggressiveMergingPlugin";

class AggressiveMergingPlugin {
	/**
	 * Creates an instance of AggressiveMergingPlugin.
	 * @param {AggressiveMergingPluginOptions=} options options object
	 */
	constructor(options) {
		if (
			(options !== undefined && typeof options !== "object") ||
			Array.isArray(options)
		) {
			throw new Error(
				"Argument should be an options object. To use defaults, pass in nothing.\nFor more info on options, see https://webpack.js.org/plugins/"
			);
		}
		/** @type {AggressiveMergingPluginOptions} */
		this.options = options || {};
	}

	/**
	 * Applies the plugin by registering its hooks on the compiler.
	 * @param {Compiler} compiler the compiler instance
	 * @returns {void}
	 */
	apply(compiler) {
		const options = this.options;
		const minSizeReduce = options.minSizeReduce || 1.5;

		compiler.hooks.thisCompilation.tap(PLUGIN_NAME, (compilation) => {
			compilation.hooks.optimizeChunks.tap(
				{
					name: PLUGIN_NAME,
					stage: STAGE_ADVANCED
				},
				(chunks) => {
					// it reads every chunk's size, so any size change makes a rebuild optimize again
					if (compilation._sizeReadModules !== undefined) {
						compilation._sizeReadModules = true;
					}
					const chunkGraph = compilation.chunkGraph;
					// One pair is merged per pass and the hook re-runs, so the maximum is
					// tracked directly rather than sorting every pair each time. A strict
					// `>` keeps the first best found, as a stable descending sort would.
					/** @type {Chunk | undefined} */
					let bestA;
					/** @type {Chunk | undefined} */
					let bestB;
					let bestImprovement = -Infinity;
					for (const a of chunks) {
						if (a.canBeInitial()) continue;
						for (const b of chunks) {
							if (b.canBeInitial()) continue;
							if (b === a) break;
							if (!chunkGraph.canChunksBeIntegrated(a, b)) {
								continue;
							}
							const aSize = chunkGraph.getChunkSize(b, {
								chunkOverhead: 0
							});
							const bSize = chunkGraph.getChunkSize(a, {
								chunkOverhead: 0
							});
							const abSize = chunkGraph.getIntegratedChunksSize(b, a, {
								chunkOverhead: 0
							});
							const improvement = (aSize + bSize) / abSize;
							if (improvement > bestImprovement) {
								bestImprovement = improvement;
								bestA = a;
								bestB = b;
							}
						}
					}

					if (bestA === undefined) return;
					if (bestImprovement < minSizeReduce) return;

					chunkGraph.integrateChunks(
						/** @type {Chunk} */ (bestB),
						bestA,
						compilation.namedChunks
					);
					compilation.chunks.delete(bestA);
					return true;
				}
			);
		});
	}
}

module.exports = AggressiveMergingPlugin;
