/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a symbolic link a copy pattern matches can't be read.
 */
class UnreadableCopySymlinkError extends WebpackError {
	/**
	 * Builds the message from the link and the pattern matching it.
	 * @param {string} absoluteFilename the absolute path of the link
	 * @param {string | string[]} from the `from` value of the pattern
	 */
	constructor(absoluteFilename, from) {
		super(
			`Unable to read the symbolic link '${absoluteFilename}' of the '${from}' pattern of 'output.copy'`
		);

		/** @type {string} */
		this.name = "UnreadableCopySymlinkError";
		this.code = "ERR_WEBPACK_UNREADABLE_COPY_SYMLINK";
	}
}

module.exports = UnreadableCopySymlinkError;
