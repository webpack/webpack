"use strict";

module.exports = [
	[
		/Unsupported mode "bogus" in context/,
		{ code: /^ERR_WEBPACK_UNSUPPORTED_CONTEXT_MODE$/ }
	]
];
