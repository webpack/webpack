/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when an asset has a mode but the output file system cannot set permissions.
 */
class AssetModeNotSupportedError extends WebpackError {
	/**
	 * Builds the message from the target path.
	 * @param {string} targetPath the path the asset is written to
	 */
	constructor(targetPath) {
		super(
			`Unable to set the permissions of '${targetPath}': the output file system cannot set them`
		);

		/** @type {string} */
		this.name = "AssetModeNotSupportedError";
		this.code = "ERR_WEBPACK_ASSET_MODE_NOT_SUPPORTED";
	}
}

module.exports = AssetModeNotSupportedError;
