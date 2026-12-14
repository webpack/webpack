"use strict";

module.exports = {
	// The case reads the error comment webpack writes into the page.
	unminified: true,
	findBundle() {
		return ["./test.js"];
	}
};
