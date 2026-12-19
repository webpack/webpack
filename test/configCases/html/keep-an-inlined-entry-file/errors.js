"use strict";

module.exports = [
	// The tag is refused a place in the entry, and the page still inlines it.
	[
		/The chunk name "main" asked for by a tag in \.\/page\.html is already used by entry "main"/,
		{ code: /^ERR_WEBPACK_TAG_CHUNK_NAME_CONFLICT$/ }
	]
];
