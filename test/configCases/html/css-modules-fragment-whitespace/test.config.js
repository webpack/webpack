"use strict";

module.exports = {
	unminified: true,
	/** @returns {string[]} the emitted test bundle */
	findBundle() {
		return ["./test.js"];
	}
};
