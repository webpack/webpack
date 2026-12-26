"use strict";

/** @import { Compilation, Configuration } from "webpack" */

/**
 * Whether a build logged that it reused the chunk graph.
 * @param {Compilation} compilation a build
 * @returns {boolean} true, when it reused it
 */
const reusedChunkGraph = (compilation) => {
	const entries = compilation.logging.get("webpack.Compilation") || [];
	return entries.some(
		(entry) =>
			entry.args !== undefined && entry.args[0] === "Reusing the chunk graph"
	);
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let optimized = 0;
			compiler.hooks.compilation.tap("UnknownTap", (compilation) => {
				// a reused seal would skip this tap
				compilation.hooks.optimizeChunks.tap("UnknownTap", () => {
					optimized++;
				});
			});
			let builds = 0;
			compiler.hooks.done.tap("UnknownTap", ({ compilation }) => {
				builds++;
				expect(reusedChunkGraph(compilation)).toBe(false);
				expect(optimized).toBe(builds);
			});
		}
	]
};
