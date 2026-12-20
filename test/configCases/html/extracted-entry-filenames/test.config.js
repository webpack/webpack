"use strict";

// `output.filename` puts the test bundle at `js/bundle.js`, not `bundle0.js`.
module.exports = {
	// The case snapshots the page webpack generates.
	unminified: true,
	findBundle() {
		return ["./js/bundle.js"];
	}
};
