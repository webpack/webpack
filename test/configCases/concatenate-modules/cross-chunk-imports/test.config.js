"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(i) {
		return [`bundle${i}.mjs`];
	}
};
