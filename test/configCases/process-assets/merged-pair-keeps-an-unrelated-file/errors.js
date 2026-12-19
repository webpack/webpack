"use strict";

module.exports = [
	[
		/Conflict: Called Compilation\.renameAsset for already existing filename cccccccc\.js\.map with different content/,
		{ code: /^ERR_WEBPACK_RENAME_ASSET_CONFLICT$/ }
	]
];
