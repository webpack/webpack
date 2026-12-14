"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle() {
		return [
			"module-avoidEntryIife-false.mjs",
			"module-avoidEntryIife-true.mjs",
			"module-avoidEntryIife-wrapped.mjs",
			"test.js"
		];
	}
};
