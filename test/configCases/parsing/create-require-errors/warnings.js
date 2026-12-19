"use strict";

module.exports = [
	// reported from both the pre-walk declarator and the call walk
	[
		{
			message: /module\.createRequire supports only one argument/,
			code: /^WARN_WEBPACK_CREATE_REQUIRE_ARGUMENT_COUNT$/
		}
	],
	[
		{
			message: /module\.createRequire supports only one argument/,
			code: /^WARN_WEBPACK_CREATE_REQUIRE_ARGUMENT_COUNT$/
		}
	],
	[
		{
			message: /module\.createRequire failed parsing argument/,
			code: /^WARN_WEBPACK_CREATE_REQUIRE_ARGUMENT_PARSE$/
		}
	],
	[
		{
			message: /module\.createRequire failed parsing argument/,
			code: /^WARN_WEBPACK_CREATE_REQUIRE_ARGUMENT_PARSE$/
		}
	]
];
