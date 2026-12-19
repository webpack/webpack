/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Warning raised when chunks with a runtime depend on each other in a cycle.
 */
class CircularRuntimeChunksWarning extends WebpackError {
	/**
	 * Builds the message from the chunks in the cycle.
	 * @param {Chunk[]} chunks the runtime chunks in the cycle, sorted by id
	 */
	constructor(chunks) {
		super(`Circular dependency between chunks with runtime (${Array.from(
			chunks,
			(c) => c.name || c.id
		).join(", ")})
This prevents using hashes of each other and should be avoided.`);

		/** @type {string} */
		this.name = "CircularRuntimeChunksWarning";
		this.code = "WARN_WEBPACK_CIRCULAR_RUNTIME_CHUNKS";
		/** @type {Chunk} */
		this.chunk = chunks[0];
	}
}

module.exports = CircularRuntimeChunksWarning;
