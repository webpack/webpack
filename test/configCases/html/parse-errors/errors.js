"use strict";

module.exports = [
	{
		moduleName: /cut-short\.html/,
		message: /^HTML parse error: eof-in-comment$/,
		loc: /^4:0/,
		code: /^ERR_WEBPACK_HTML_PARSE$/
	}
];
