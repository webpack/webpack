"use strict";

module.exports = [
	[
		/Copying '.*copied\.txt' to '\.\.\/denied\/copied\.txt' would write outside 'output\.path'.*'output\.allowOutside'/,
		{ code: /^ERR_WEBPACK_COPY_OUTSIDE_OUTPUT_PATH$/ }
	]
];
