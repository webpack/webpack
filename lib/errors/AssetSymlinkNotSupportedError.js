/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when an asset is a symbolic link but the output file system cannot create one.
 */
class AssetSymlinkNotSupportedError extends WebpackError {
	/**
	 * Builds the message from the asset name.
	 * @param {string} file the asset name
	 */
	constructor(file) {
		super(
			`Unable to emit '${file}' as a symbolic link: the output file system cannot create one`
		);

		/** @type {string} */
		this.name = "AssetSymlinkNotSupportedError";
		this.code = "ERR_WEBPACK_ASSET_SYMLINK_NOT_SUPPORTED";
	}
}

module.exports = AssetSymlinkNotSupportedError;
