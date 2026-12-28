"use strict";

module.exports = {
	findBundle(i) {
		if (i === 0) {
			return ["bundle0.js"];
		}

		if (i === 2) return "./first.js";

		return [
			"runtime~nested-shared.js",
			"nested-shared.js",
			"shared.js",
			"commons-dependency_js.js",
			"foo.js"
		];
	}
};
