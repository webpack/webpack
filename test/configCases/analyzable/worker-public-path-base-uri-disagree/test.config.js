"use strict";

module.exports = {
	// The case reads the worker url webpack generates.
	unminified: true,
	findBundle() {
		return ["./bundle0.mjs"];
	}
};
