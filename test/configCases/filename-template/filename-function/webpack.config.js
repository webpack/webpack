"use strict";

/** @import { Configuration, PathDataChunk } from "../../../../" */

/**
 * Every chunk of this build has a name.
 * @param {PathDataChunk} data data
 * @returns {string} the chunk's name
 */
const nameOf = (data) => /** @type {string} */ (data.chunk.name);

/** @type {Configuration} */
module.exports = {
	mode: "development",
	entry: {
		a: "./a",
		b: {
			import: "./b",
			/**
			 * @param {PathDataChunk} data data
			 * @returns {string} filename
			 */
			filename: (data) => `${nameOf(data) + nameOf(data) + nameOf(data)}.js`
		}
	},
	output: {
		/**
		 * @param {PathDataChunk} data data
		 * @returns {string} filename
		 */
		filename: (data) => `${nameOf(data) + nameOf(data)}.js`,
		/**
		 * @param {PathDataChunk} data data
		 * @returns {string} filename
		 */
		chunkFilename: (data) => `${nameOf(data) + nameOf(data)}.js`
	}
};
