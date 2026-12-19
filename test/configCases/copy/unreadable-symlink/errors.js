"use strict";

module.exports = [
	[
		/^Unable to read the symbolic link '.*a\.txt' of the 'files\/a\.txt' pattern of 'output\.copy'$/,
		{ code: /^ERR_WEBPACK_UNREADABLE_COPY_SYMLINK$/ }
	]
];
