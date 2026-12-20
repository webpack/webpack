"use strict";

module.exports = {
	// The case reads the comments its loaders write into the page's styles.
	unminified: true,
	findBundle() {
		return ["./test.js"];
	}
};
