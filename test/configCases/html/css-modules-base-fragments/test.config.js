"use strict";

module.exports = {
	// The case reads the page webpack generates.
	unminified: true,
	/** @returns {string[]} the emitted test bundle */
	findBundle() {
		return ["./test.js"];
	}
};
