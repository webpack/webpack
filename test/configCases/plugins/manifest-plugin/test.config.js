"use strict";

module.exports = {
	findBundle(i) {
		if (i === 0) {
			return ["bundle0.js"];
		}

		if (i === 2) return "./first.js";

		if (i === 3) return "./main.js";

		return [
			"runtime~nested-shared.js",
			"nested-shared.js",
			"shared.js",
			"commons-dependency_js.js",
			"foo.js"
		];
	}
};
