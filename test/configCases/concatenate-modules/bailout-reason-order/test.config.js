"use strict";

module.exports = {
	// The case reads the pathinfo comments webpack generates.
	unminified: true,
	findBundle() {
		return [
			"./vendors.js",
			"./tst_examples_uiform.js",
			"./tst_examples_uitable.js"
		];
	}
};
