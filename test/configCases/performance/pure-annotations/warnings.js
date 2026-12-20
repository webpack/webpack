"use strict";

module.exports = [
	[
		/pure annotations: 4 '\/\*#__PURE__\*\/' annotations do nothing/,
		// Most first, so the three-annotation module outranks the one-annotation one.
		/\n {2}\.\/index\.js \(3\)\n {2}\.\/second\.js \(1\)/
	]
];
