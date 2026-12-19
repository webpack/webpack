"use strict";

// the build is abandoned: the error reaches the caller instead of the stats
module.exports = [
	[
		/^Conflicting entry option filename = b\.js vs a\.js$/,
		{ stack: /^ConflictingEntryOptionError: / }
	]
];
