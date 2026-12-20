"use strict";

module.exports = {
	/**
	 * @returns {string[]} the bundles to run: the copied test, not the page
	 */
	findBundle() {
		return ["./test.js"];
	}
};
