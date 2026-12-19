/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when `output.html.integrity` names a hash algorithm Node.js lacks.
 */
class UnsupportedIntegrityAlgorithmError extends WebpackError {
	/**
	 * Builds the message from the algorithm name.
	 * @param {string} algorithm the unsupported hash algorithm
	 */
	constructor(algorithm) {
		super(
			`output.html.integrity: unsupported hash algorithm ${JSON.stringify(
				algorithm
			)}`
		);

		/** @type {string} */
		this.name = "UnsupportedIntegrityAlgorithmError";
		this.code = "ERR_WEBPACK_UNSUPPORTED_INTEGRITY_ALGORITHM";
	}
}

module.exports = UnsupportedIntegrityAlgorithmError;
