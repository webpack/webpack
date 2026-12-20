"use strict";

const misplaced =
	/Custom media query '--t' resolves to a media type and can only be used at the start of a media query/;

module.exports = [
	[misplaced, { code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }],
	[misplaced, { code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }],
	[misplaced, { code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }],
	[misplaced, { code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }],
	[misplaced, { code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }],
	[misplaced, { code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }]
];
