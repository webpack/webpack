"use strict";

module.exports = [
	/Referenced name "missing" in "\.\/breakpoints\.module\.css" not found/,
	[
		/'@value' expands to more than 65536 characters, the values it names are left as written: @value a12: a11 a11/,
		{ code: /^WARN_WEBPACK_CSS_VALUE$/ }
	]
];
