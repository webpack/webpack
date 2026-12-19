"use strict";

module.exports = [
	[
		/Circular hash dependency between chunks \(a, b\)/,
		{ code: /^WARN_WEBPACK_CIRCULAR_CHUNK_HASH_DEPENDENCY$/ }
	],
	[
		/Chunk shared cannot read the hash of chunk a, which is hashed after it/,
		{ code: /^WARN_WEBPACK_UNREADABLE_CHUNK_HASH$/ }
	]
];
