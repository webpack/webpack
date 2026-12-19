"use strict";

module.exports = [
	[
		/The name "docs" is asked for by \.\/y\.html and is already taken by \.\/x\.html\./,
		{ code: /^ERR_WEBPACK_PAGE_NAME_CONFLICT$/ }
	]
];
