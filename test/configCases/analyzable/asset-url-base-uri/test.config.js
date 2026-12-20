"use strict";

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	findBundle(index) {
		return `./${["a", "b", "c"][index]}-main.mjs`;
	}
};
