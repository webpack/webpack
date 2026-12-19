/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/** @import { ChunkId } from "../graph/Chunk.js" */

/**
 * Warning raised when two stylesheets in one chunk are imported in opposite orders.
 */
class ConflictingCssOrderWarning extends WebpackError {
	/**
	 * Builds the message from the chunk and the two stylesheets.
	 * @param {string | ChunkId | null} chunkName the chunk's name, or its id
	 * @param {string} first the first stylesheet
	 * @param {string} second the second stylesheet
	 * @param {string[]} issuers the modules importing either
	 */
	constructor(chunkName, first, second, issuers) {
		super(
			`chunk ${chunkName}\nConflicting order between ${first} and ${second}\nCSS modules are imported in:\n  - ${issuers.join("\n  - ")}`
		);

		/** @type {string} */
		this.name = "ConflictingCssOrderWarning";
		this.code = "WARN_WEBPACK_CONFLICTING_CSS_ORDER";
	}
}

module.exports = ConflictingCssOrderWarning;
