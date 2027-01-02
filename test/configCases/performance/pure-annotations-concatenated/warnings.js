"use strict";

module.exports = [
	[
		/pure annotations: 2 '\/\*#__PURE__\*\/' annotations do nothing/,
		// Concatenation takes the root, here the entry, out of the module list.
		/\n {2}\.\/index\.js \(1\)\n {2}\.\/inner\.js \(1\)/
	]
];
