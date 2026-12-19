"use strict";

module.exports = [
	[
		/The name "docs" is asked for by \.\/x\.html and is already taken by entry "docs"\./,
		{ code: /^ERR_WEBPACK_PAGE_NAME_CONFLICT$/ }
	]
];
