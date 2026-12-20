"use strict";

module.exports = [
	[
		/entry "a" html\.inline is ignored — inline is resolved once per generated page/,
		{ code: /^WARN_WEBPACK_IGNORED_HTML_OPTION$/ }
	]
];
