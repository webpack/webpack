"use strict";

module.exports = [
	[
		/Conflict: Multiple chunks emit assets to the same filename bundle\.js \(chunks \d+ and \d+\)/,
		{ stack: /^ConflictingChunkAssetsError: / }
	]
];
