"use strict";

module.exports = [
	[{ moduleName: /rejected\.js$/ }, /^async generate boom$/],
	[
		{ moduleName: /concatenation-root\.js \+ 1 modules$/ },
		/answered the "javascript" source type with a promise/
	]
];
