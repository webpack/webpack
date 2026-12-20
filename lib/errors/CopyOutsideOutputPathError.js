/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a copied file would be written outside `output.path`.
 */
class CopyOutsideOutputPathError extends WebpackError {
	/**
	 * Builds the message from the copied file and its target name.
	 * @param {string} absoluteFilename the absolute path of the copied file
	 * @param {string} filename the asset name it would be written to
	 */
	constructor(absoluteFilename, filename) {
		super(
			`Copying '${absoluteFilename}' to '${filename}' would write outside 'output.path', name it something else with the 'filename' or 'to' option of the pattern, or allow the directory with 'output.allowOutside'`
		);

		/** @type {string} */
		this.name = "CopyOutsideOutputPathError";
		this.code = "ERR_WEBPACK_COPY_OUTSIDE_OUTPUT_PATH";
	}
}

module.exports = CopyOutsideOutputPathError;
