"use strict";

module.exports = {
	// The tests read the runtime and startup code webpack writes.
	unminified: true,
	findBundle() {
		return ["./test.js"];
	}
};
