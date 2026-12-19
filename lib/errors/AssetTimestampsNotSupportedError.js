/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when an asset has timestamps but the output file system cannot set them.
 */
class AssetTimestampsNotSupportedError extends WebpackError {
	/**
	 * Builds the message from the target path.
	 * @param {string} targetPath the path the asset is written to
	 */
	constructor(targetPath) {
		super(
			`Unable to set the times of '${targetPath}': the output file system cannot set them`
		);

		/** @type {string} */
		this.name = "AssetTimestampsNotSupportedError";
		this.code = "ERR_WEBPACK_ASSET_TIMESTAMPS_NOT_SUPPORTED";
	}
}

module.exports = AssetTimestampsNotSupportedError;
