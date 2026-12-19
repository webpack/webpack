/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when a copied file would replace an asset the compilation emits.
 */
class CopyReplacesAssetError extends WebpackError {
	/**
	 * Builds the message from the copied file and the asset it would replace.
	 * @param {string} absoluteFilename the absolute path of the copied file
	 * @param {string} filename the name of the asset it would replace
	 */
	constructor(absoluteFilename, filename) {
		super(
			`Copying '${absoluteFilename}' to '${filename}' would replace an asset the compilation emits, name it something else with the 'filename' or 'to' option of the pattern`
		);

		/** @type {string} */
		this.name = "CopyReplacesAssetError";
		this.code = "ERR_WEBPACK_COPY_REPLACES_ASSET";
	}
}

module.exports = CopyReplacesAssetError;
