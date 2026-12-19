/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when two assets with different content are emitted under one filename.
 */
class ConflictingAssetsError extends WebpackError {
	/**
	 * Builds the message from what conflicts.
	 * @param {string} file the filename
	 * @param {string=} sourceFilename the source file of the later asset
	 */
	constructor(file, sourceFilename) {
		super(
			`Conflict: Multiple assets emit different content to the same filename ${file}${
				sourceFilename ? `. Original source ${sourceFilename}` : ""
			}`
		);

		/** @type {string} */
		this.name = "ConflictingAssetsError";
		this.code = "ERR_WEBPACK_CONFLICTING_ASSETS";
	}
}

module.exports = ConflictingAssetsError;
