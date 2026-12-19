"use strict";

module.exports = [
	[
		/Missing external configuration for type "var"/,
		/external0/,
		/output\.externalsType/,
		{ code: /^ERR_WEBPACK_MISSING_EXTERNAL_CONFIGURATION$/ }
	]
];
