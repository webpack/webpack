/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

const WebpackError = require("./WebpackError");

/**
 * Error raised when an asset is renamed to the name of another asset with different content.
 */
class RenameAssetConflictError extends WebpackError {
	/**
	 * Builds the message from the new name.
	 * @param {string} newFile the name the asset was renamed to
	 */
	constructor(newFile) {
		super(
			`Conflict: Called Compilation.renameAsset for already existing filename ${newFile} with different content`
		);

		/** @type {string} */
		this.name = "RenameAssetConflictError";
		this.code = "ERR_WEBPACK_RENAME_ASSET_CONFLICT";
	}
}

module.exports = RenameAssetConflictError;
