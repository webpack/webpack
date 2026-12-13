"use strict";

module.exports = {
	// The case reads the worker URLs webpack generates.
	unminified: true,
	findBundle() {
		return ["main.mjs"];
	}
};
