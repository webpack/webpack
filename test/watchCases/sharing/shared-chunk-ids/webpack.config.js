"use strict";

const { ConsumeSharedPlugin, ProvideSharedPlugin } =
	require("../../../../").sharing;

/** @import { Compiler, Configuration } from "../../../../" */

/**
 * Reports a chunk whose id a rebuild changed, keyed by the modules it holds.
 * @param {Compiler} compiler the compiler
 * @returns {void}
 */
const checkChunkIds = (compiler) => {
	/** @type {Map<string, string | number | null>} */
	const seen = new Map();
	compiler.hooks.afterCompile.tap("Test", (compilation) => {
		if (compilation.compiler !== compiler) return;
		for (const chunk of compilation.chunks) {
			const key = Array.from(
				compilation.chunkGraph.getChunkModulesIterable(chunk),
				(module) => module.identifier()
			)
				.filter((identifier) => !identifier.startsWith("webpack/runtime/"))
				.sort()
				.join(" ");
			const before = seen.get(key);
			if (before !== undefined && before !== chunk.id) {
				compilation.errors.push(
					new compiler.webpack.WebpackError(
						`the chunk of ${key} changed its id from ${before} to ${chunk.id}`
					)
				);
			}
			seen.set(key, chunk.id);
		}
	});
};

/** @type {Configuration} */
module.exports = {
	mode: "none",
	// Numeric ids are the ones a rebuild reads back from the last build's records.
	optimization: { chunkIds: "natural", moduleIds: "natural" },
	plugins: [
		new ProvideSharedPlugin({
			provides: { "./provided": { shareKey: "provided", version: "1.0.0" } }
		}),
		new ConsumeSharedPlugin({
			consumes: { consumed: { import: "./fallback", requiredVersion: false } }
		}),
		{ apply: checkChunkIds }
	]
};
