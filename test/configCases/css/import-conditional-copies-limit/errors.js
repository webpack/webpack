"use strict";

module.exports = [
	[
		/Conditional CSS @import rules reach stylesheets under more than 1000 extra chains of conditions/,
		{ code: /^ERR_WEBPACK_CSS_IMPORT_COPIES_LIMIT$/ }
	]
];
