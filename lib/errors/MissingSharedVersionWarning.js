/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Warning raised when a provided shared module has no version and none can be read.
 */
class MissingSharedVersionWarning extends WebpackError {
	/**
	 * Builds the message from why no version was found.
	 * @param {string} file the shared module, as `shared module <key> -> <resource>`
	 * @param {string | undefined} details why no version was found
	 */
	constructor(file, details) {
		super(
			`No version specified and unable to automatically determine one. ${details}`
		);

		/** @type {string} */
		this.name = "MissingSharedVersionWarning";
		this.code = "WARN_WEBPACK_MISSING_SHARED_VERSION";
		/** @type {string} */
		this.file = file;
	}
}

module.exports = MissingSharedVersionWarning;
