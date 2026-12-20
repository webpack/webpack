/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a tag asks for a chunk name an entry or another page's tag already uses.
 */
class TagChunkNameConflictError extends WebpackError {
	/**
	 * Builds the message from the name, the page and what holds the name.
	 * @param {string} name the chunk name
	 * @param {string} page the page holding the tag, readable
	 * @param {string} owner what already uses the name
	 */
	constructor(name, page, owner) {
		super(
			`The chunk name "${name}" asked for by a tag in ${page} is already used by ${owner}. A tag's chunk is not added to another entry, so give it another name.`
		);

		/** @type {string} */
		this.name = "TagChunkNameConflictError";
		this.code = "ERR_WEBPACK_TAG_CHUNK_NAME_CONFLICT";
	}
}

module.exports = TagChunkNameConflictError;
