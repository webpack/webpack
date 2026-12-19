"use strict";

module.exports = [
	[
		{
			message: /Accessing "arguments\.callee" is not allowed/,
			moduleName: /mod\.js/,
			code: /^WARN_WEBPACK_STRICT_MODE_VIOLATION$/
		}
	]
];
