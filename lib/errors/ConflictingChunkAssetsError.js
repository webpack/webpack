/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { ChunkId } from "../graph/Chunk.js" */

/**
 * Error raised when two chunks render different assets under one filename.
 */
class ConflictingChunkAssetsError extends WebpackError {
	/**
	 * Builds the message from what conflicts.
	 * @param {string} file the filename
	 * @param {ChunkId | null} firstChunkId the chunk that wrote it first
	 * @param {ChunkId | null} secondChunkId the chunk that wrote it again
	 */
	constructor(file, firstChunkId, secondChunkId) {
		super(
			`Conflict: Multiple chunks emit assets to the same filename ${file}` +
				` (chunks ${firstChunkId} and ${secondChunkId})`
		);

		/** @type {string} */
		this.name = "ConflictingChunkAssetsError";
		this.code = "ERR_WEBPACK_CONFLICTING_CHUNK_ASSETS";
	}
}

module.exports = ConflictingChunkAssetsError;
