"use strict";

module.exports = {
	// The case snapshots the page webpack generates.
	unminified: true,
	findBundle() {
		return ["./main.mjs"];
	}
};
