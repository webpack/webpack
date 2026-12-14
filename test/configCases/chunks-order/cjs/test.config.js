"use strict";

module.exports = {
	// The case reads the chunk order webpack generates.
	unminified: true,
	findBundle() {
		return [
			"runtime~nested-shared.js",
			"nested-shared.js",
			"shared.js",
			"commons-dependency_js.js",
			"foo.js"
		];
	}
};
