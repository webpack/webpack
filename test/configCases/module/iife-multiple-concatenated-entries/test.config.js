"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle() {
		return ["concat-true.mjs", "test.js"];
	}
};
