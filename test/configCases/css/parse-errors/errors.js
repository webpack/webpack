"use strict";

module.exports = [
	{
		moduleName: /cut-short\.css/,
		message: /^CSS parse error: eof-in-comment$/,
		loc: /^5:/,
		code: /^ERR_WEBPACK_CSS_PARSE$/
	}
];
