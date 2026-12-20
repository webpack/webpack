"use strict";

module.exports = [
	[
		/Unknown custom media query '--undefined-mq'/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--defined' must be used in a boolean context/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--loop' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--tvish' resolves to a media type and can only be used at the start/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--parenthesised-type' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--compound' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--bad-inner' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--bad-segment' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	],
	[
		/Custom media query '--type-segment' has a value that cannot be resolved/,
		{ code: /^WARN_WEBPACK_CSS_CUSTOM_MEDIA$/ }
	]
];
