"use strict";

module.exports = [
	[
		/Custom media query '--list' expands to more than 1048576 characters/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--list' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	]
];
