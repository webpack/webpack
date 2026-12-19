/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when an asset name contains a null character, which no file system accepts.
 */
class AssetNameNullCharacterError extends WebpackError {
	/**
	 * Builds the message from the asset name.
	 * @param {string} file the asset name
	 */
	constructor(file) {
		super(
			`Asset ${JSON.stringify(
				file
			)} is not emitted because its name contains a null character`
		);

		/** @type {string} */
		this.name = "AssetNameNullCharacterError";
		this.code = "ERR_WEBPACK_ASSET_NAME_NULL_CHARACTER";
		/** @type {string} */
		this.file = file;
	}
}

module.exports = AssetNameNullCharacterError;
