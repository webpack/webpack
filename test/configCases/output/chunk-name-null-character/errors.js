"use strict";

module.exports = [
	[
		/Asset "a\\u0000b\.js" is not emitted because its name contains a null character/,
		{ code: /^ERR_WEBPACK_ASSET_NAME_NULL_CHARACTER$/ }
	]
];
