"use strict";

module.exports = [
	[
		// Only the "conflict" build: its two entries import the roots in different orders
		/Conflicting order between css \.\/roots-a\.css \(exportType: link\) and css \.\/roots-d\.css \(exportType: link\)/,
		{ code: /^WARN_WEBPACK_CONFLICTING_CSS_ORDER$/ }
	],
	[
		// The "agree" build: the chunk graph's order agrees, the roots' requests do not
		/Conflicting order between css \.\/roots-c\.css \(exportType: link\) and css \.\/roots-d\.css \(exportType: link\)/,
		{ code: /^WARN_WEBPACK_CONFLICTING_CSS_ORDER$/ }
	]
];
