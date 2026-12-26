"use strict";

/** @import { Compilation, Configuration } from "webpack" */

// per watch step: whether the rebuild reused the previous chunk graph; 2 changes
// a size split chunks read, 4 stops using an import of `h` and 6 makes an
// inlined string too long to inline, so `lazy.js` needs `value.js` unchanged
const EXPECTED = [false, true, false, true, false, true, false];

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
	mode: "production",
	optimization: {
		concatenateModules: false,
		minimize: false,
		splitChunks: {
			cacheGroups: {
				shared: {
					test: /shared\.js$/,
					name: "shared",
					chunks: "all",
					minSize: 10
				}
			}
		}
	},
	plugins: [
		(compiler) => {
			let step = 0;
			compiler.hooks.done.tap("IncrementalRebuild", ({ compilation }) => {
				expect(reusedChunkGraph(compilation)).toBe(EXPECTED[step++]);
			});
		}
	]
};
