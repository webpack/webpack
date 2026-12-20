"use strict";

module.exports = [
	[
		/Custom selector ':--s\d+' expands to more than 1048576 characters/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_SELECTOR$/ }
	],
	[
		/Custom media query '--m\d+' expands to more than 1048576 characters/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--m18' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	]
];
