/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when an asset path only differs in casing or query string from one already written.
 */
class SimilarAssetPathError extends WebpackError {
	/**
	 * Builds the message from both target paths.
	 * @param {string} file the asset name
	 * @param {string} targetPath the target path about to be written
	 * @param {string} other the target path already written
	 */
	constructor(file, targetPath, other) {
		super(`Prevent writing to file that only differs in casing or query string from already written file.
This will lead to a race-condition and corrupted files on case-insensitive file systems.
${targetPath}
${other}`);

		/** @type {string} */
		this.name = "SimilarAssetPathError";
		this.code = "ERR_WEBPACK_SIMILAR_ASSET_PATH";
		/** @type {string} */
		this.file = file;
	}
}

module.exports = SimilarAssetPathError;
