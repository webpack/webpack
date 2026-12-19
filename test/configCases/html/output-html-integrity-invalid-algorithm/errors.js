"use strict";

module.exports = [
	[
		/output\.html\.integrity: unsupported hash algorithm "not-a-real-algorithm"/,
		{ code: /^ERR_WEBPACK_UNSUPPORTED_INTEGRITY_ALGORITHM$/ }
	]
];
