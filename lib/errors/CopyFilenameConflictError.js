/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when several files of one copy pattern get the same asset name.
 */
class CopyFilenameConflictError extends WebpackError {
	/**
	 * Builds the message from the pattern's sources and the shared name.
	 * @param {string[]} sources the `from` values of the pattern
	 * @param {string} filename the asset name the files collide on
	 */
	constructor(sources, filename) {
		super(
			`Multiple files of the '${sources.join(
				"', '"
			)}' pattern of 'output.copy' are copied to '${filename}', keep a '[path]' or '[name]' placeholder in the 'filename' option to tell them apart`
		);

		/** @type {string} */
		this.name = "CopyFilenameConflictError";
		this.code = "ERR_WEBPACK_COPY_FILENAME_CONFLICT";
	}
}

module.exports = CopyFilenameConflictError;
