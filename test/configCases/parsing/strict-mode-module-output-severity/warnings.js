"use strict";

module.exports = [
	[
		{
			message: /Accessing "arguments\.caller" is not allowed/,
			moduleName: /reported\.js/,
			code: /^WARN_WEBPACK_STRICT_MODE_VIOLATION$/
		}
	]
];
