"use strict";

/** @import { Compilation, Configuration } from "webpack" */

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
			/** @type {Compilation | undefined} */
			let previous;
			/** @type {string[]} */
			let previousFiles = [];
			compiler.hooks.done.tap("IncrementalRebuild", ({ compilation }) => {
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
