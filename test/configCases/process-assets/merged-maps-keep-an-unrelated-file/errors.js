"use strict";

const conflict =
	/Conflict: Called Compilation\.renameAsset for already existing filename cccccccc\.js\.map with different content/;

module.exports = [
	[conflict, { code: /^ERR_WEBPACK_RENAME_ASSET_CONFLICT$/ }],
	[conflict, { code: /^ERR_WEBPACK_RENAME_ASSET_CONFLICT$/ }]
];
