/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import Chunk from "../graph/Chunk.js" */

/**
 * Warning raised when a chunk depends on the hash of a chunk hashed after it.
 */
class UnreadableChunkHashWarning extends WebpackError {
	/**
	 * Builds the message from both chunks.
	 * @param {Chunk} chunk the chunk reading the hash
	 * @param {Chunk} dependency the chunk hashed after it
	 */
	constructor(chunk, dependency) {
		super(
			`Chunk ${chunk.name || chunk.id} cannot read the hash of chunk ${
				dependency.name || dependency.id
			}, which is hashed after it.\nIts hash will not change with that chunk's.`
		);

		/** @type {string} */
		this.name = "UnreadableChunkHashWarning";
		this.code = "WARN_WEBPACK_UNREADABLE_CHUNK_HASH";
		/** @type {Chunk} */
		this.chunk = chunk;
	}
}

module.exports = UnreadableChunkHashWarning;
