"use strict";

module.exports = {
	// The case reads the chunk order webpack generates.
	unminified: true,
	findBundle() {
		return [
			"runtime~nested-shared.mjs",
			"nested-shared.mjs",
			"shared.mjs",
			"commons-dependency_js.mjs",
			"foo.mjs"
		];
	}
};
