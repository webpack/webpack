"use strict";

// only a missing path says it is no link, so anything else is reported
module.exports = [
	[/EIO: i\/o error, lstat/, { code: /^ERR_WEBPACK_COPY_FAILED$/ }]
];
