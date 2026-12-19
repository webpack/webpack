/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when `optimization.splitChunks.dedupDepth` is no integer in range.
 */
class InvalidDedupDepthError extends WebpackError {
	/**
	 * Builds the fixed message stating the accepted range.
	 */
	constructor() {
		super(
			'"optimization.splitChunks.dedupDepth" must be an integer between 0 and 4294967295.'
		);

		/** @type {string} */
		this.name = "InvalidDedupDepthError";
		this.code = "ERR_WEBPACK_INVALID_DEDUP_DEPTH";
	}
}

module.exports = InvalidDedupDepthError;
