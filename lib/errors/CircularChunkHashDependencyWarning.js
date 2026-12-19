/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Warning raised when chunks in one hashing round read each other's hashes in a cycle.
 */
class CircularChunkHashDependencyWarning extends WebpackError {
	/**
	 * Builds the message from the chunks in the cycle.
	 * @param {Chunk[]} cycle the chunks in the cycle, sorted by id
	 */
	constructor(cycle) {
		super(`Circular hash dependency between chunks (${cycle
			.map((c) => c.name || c.id)
			.join(", ")})
This prevents using hashes of each other and should be avoided.`);

		/** @type {string} */
		this.name = "CircularChunkHashDependencyWarning";
		this.code = "WARN_WEBPACK_CIRCULAR_CHUNK_HASH_DEPENDENCY";
		/** @type {Chunk} */
		this.chunk = cycle[0];
	}
}

module.exports = CircularChunkHashDependencyWarning;
