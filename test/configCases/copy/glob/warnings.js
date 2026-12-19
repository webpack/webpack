"use strict";

module.exports = [
	// its braces expand past the limit
	[/'assets\/sub\/\*\*\/\.\.\/\{a,b\}.*' pattern .* copied no file/],
	// `sub` holds no directory for `**` to enter, as `fs.globSync` finds
	[/'assets\/sub\/\*\*\/\.\.\/\*\.txt' pattern .* copied no file/]
];
