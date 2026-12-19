/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a cache group names a chunk that is not a parent of the modules it selects.
 */
class CacheGroupChunkConflictError extends WebpackError {
	/**
	 * Builds the message from the cache group and the chunk name.
	 * @param {string} cacheGroupKey the cache group
	 * @param {string} name the chunk name both use
	 */
	constructor(cacheGroupKey, name) {
		super(
			"SplitChunksPlugin\n" +
				`Cache group "${cacheGroupKey}" conflicts with existing chunk.\n` +
				`Both have the same name "${name}" and existing chunk is not a parent of the selected modules.\n` +
				"Use a different name for the cache group or make sure that the existing chunk is a parent (e. g. via dependOn).\n" +
				'HINT: You can omit "name" to automatically create a name.\n' +
				"BREAKING CHANGE: webpack < 5 used to allow to use an entrypoint as splitChunk. " +
				"This is no longer allowed when the entrypoint is not a parent of the selected modules.\n" +
				"Remove this entrypoint and add modules to cache group's 'test' instead. " +
				"If you need modules to be evaluated on startup, add them to the existing entrypoints (make them arrays). " +
				"See migration guide of more info."
		);

		/** @type {string} */
		this.name = "CacheGroupChunkConflictError";
		this.code = "ERR_WEBPACK_CACHE_GROUP_CHUNK_CONFLICT";
	}
}

module.exports = CacheGroupChunkConflictError;
