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
			/** @type {string[] | undefined} */
			let previousRequests;
			compiler.hooks.done.tap("IncrementalRebuild", ({ compilation }) => {
				if (previous !== undefined) {
					// the previous build's stats still read its own chunks
					const previousGroup = previous.namedChunkGroups.get("lazy");
					if (previousGroup === undefined) {
						throw new Error("Missing previous lazy chunk group");
					}
					expect(previousGroup.origins.map((origin) => origin.request)).toEqual(
						previousRequests
					);
					expect(getFiles(previous)).toEqual(previousFiles);
					for (const chunk of compilation.chunks) {
						expect(previous.chunks.has(chunk)).toBe(false);
					}
				}
				const group = compilation.namedChunkGroups.get("lazy");
				if (group === undefined) {
					throw new Error("Missing lazy chunk group");
				}
				const { origins } = group;
				expect(origins).toHaveLength(1);
				for (const origin of origins) {
					const block = origin.module && origin.module.blocks[0];
					if (!block) {
						throw new Error("Missing lazy origin block");
					}
					expect(origin.request).toBe(block.request);
				}
				previousRequests = origins.map((origin) => origin.request);
				previous = compilation;
				previousFiles = getFiles(compilation);
			});
		}
	]
};
