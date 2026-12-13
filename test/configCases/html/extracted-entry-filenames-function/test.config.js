"use strict";

// The filename function puts the test bundle under `assets/`.
module.exports = {
	// The case snapshots the page webpack generates.
	unminified: true,
	findBundle() {
		return ["./assets/main.mjs"];
	}
};
