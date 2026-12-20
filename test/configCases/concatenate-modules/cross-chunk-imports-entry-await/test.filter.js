"use strict";

// The entry chunk awaits at its top level, which Node.js 14.8 first parses in a
// module; reading the chunks also needs `createRequire`, added in Node 12.
module.exports = function filter() {
	const [major, minor] = process.versions.node.split(".").map(Number);
	return major > 14 || (major === 14 && minor >= 8);
};
