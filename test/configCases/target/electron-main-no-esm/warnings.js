"use strict";

module.exports = [
	[
		/does not support ECMAScript modules \(added in electron 28\)/,
		{ code: /^WARN_WEBPACK_ELECTRON_MODULE_OUTPUT$/ }
	]
];
