"use strict";

/** @import { Compilation, Configuration } from "webpack" */

// per watch step: whether the rebuild reused the previous chunk graph
const EXPECTED = [false, true, true, false];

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

/**
 * The files of a build's chunks.
 * @param {Compilation} compilation a build
 * @returns {string[]} the files, chunk by chunk
 */
const getFiles = (compilation) => {
	/** @type {string[]} */
	const files = [];
	for (const chunk of compilation.chunks) files.push(...chunk.files);
	return files;
};

/** @type {Configuration} */
module.exports = {
	mode: "development",
	plugins: [
		(compiler) => {
			let step = 0;
			/** @type {Compilation | undefined} */
			let previous;
			/** @type {string[]} */
			let previousFiles = [];
			compiler.hooks.done.tap("IncrementalRebuild", ({ compilation }) => {
				expect(reusedChunkGraph(compilation)).toBe(EXPECTED[step++]);
				if (previous !== undefined) {
					// the previous build's stats still read its own chunks
					expect(getFiles(previous)).toEqual(previousFiles);
					for (const chunk of compilation.chunks) {
						expect(previous.chunks.has(chunk)).toBe(false);
					}
				}
				previous = compilation;
				previousFiles = getFiles(compilation);
			});
		}
	]
};
