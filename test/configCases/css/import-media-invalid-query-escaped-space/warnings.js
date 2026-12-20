"use strict";

// One per configuration.
module.exports = [
	[
		/The media query "url\(bad"token\)" of '@import' is invalid and never matches/,
		{ code: /^WARN_WEBPACK_CSS_IMPORT_RULE$/ }
	],
	[
		/The media query "url\(bad"token\)" of '@import' is invalid and never matches/,
		{ code: /^WARN_WEBPACK_CSS_IMPORT_RULE$/ }
	]
];
