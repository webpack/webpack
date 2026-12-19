"use strict";

module.exports = [
	[
		/a "base64" digest in a filename template can put "\/" in a hash, and the asset "[^"]+\.js" has a hash in its name.*Use "base64url" in the template instead/,
		{ code: /^WARN_WEBPACK_HASH_DIGEST_IN_FILENAME$/ }
	],
	[
		/a "base64" digest in a filename template.*asset "rehash\.[^"]+\.js"/,
		{ code: /^WARN_WEBPACK_HASH_DIGEST_IN_FILENAME$/ }
	]
];
