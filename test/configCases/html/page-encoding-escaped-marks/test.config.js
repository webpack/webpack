"use strict";

module.exports = {
	// The case reads the marks webpack writes into its pages.
	unminified: true,
	findBundle(i) {
		return [i ? "min/test.js" : "test.js"];
	}
};
