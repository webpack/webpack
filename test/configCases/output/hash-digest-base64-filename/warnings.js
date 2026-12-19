"use strict";

module.exports = [
	[
		/output\.hashDigest "base64" can put "\/" in a hash, and the asset "[^"]+\.js" has a hash in its name.*output\.hashDigest "base64url"/,
		{ code: /^WARN_WEBPACK_HASH_DIGEST_IN_FILENAME$/ }
	]
];
