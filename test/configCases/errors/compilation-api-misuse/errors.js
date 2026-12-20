"use strict";

module.exports = [
	[
		/^compiler\.runAsChild callback error: Error: child callback failed$/,
		{ code: /^ERR_WEBPACK_CHILD_COMPILER_CALLBACK$/ }
	]
];
