/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { ChunkId } from "../graph/Chunk.js" */

/**
 * Warning raised when CSS modules in one chunk declare different charsets.
 */
class ConflictingCharsetsWarning extends WebpackError {
	/**
	 * Builds the message from the module, its chunk and both charsets.
	 * @param {string} moduleName the module's readable identifier
	 * @param {string | ChunkId | null} chunkName the chunk's name, or its id
	 * @param {string} charset the charset the module declares
	 * @param {string} expected the charset declared first
	 */
	constructor(moduleName, chunkName, charset, expected) {
		super(
			`Conflicting charsets detected: the module ${moduleName} (in chunk ${chunkName}) declares "${charset}", but "${expected}" was expected, all modules must use the same charset`
		);

		/** @type {string} */
		this.name = "ConflictingCharsetsWarning";
		this.code = "WARN_WEBPACK_CONFLICTING_CHARSETS";
	}
}

module.exports = ConflictingCharsetsWarning;
