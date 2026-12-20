"use strict";

module.exports = [
	[
		/^Circular dependency between chunks with runtime \(.+\)\nThis prevents using hashes of each other and should be avoided\.$/,
		{ code: /^WARN_WEBPACK_CIRCULAR_RUNTIME_CHUNKS$/ }
	]
];
