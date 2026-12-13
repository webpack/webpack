"use strict";

// The HTML entry has no top-level `it(...)` body — assertions live in the
// emitted `test.js` asset, which the harness loads directly.
module.exports = {
	// The case snapshots the page webpack generates.
	unminified: true,
	findBundle() {
		return ["./test.js"];
	}
};
