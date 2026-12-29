"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(index) {
		return [`first-${index}.mjs`, `second-${index}.mjs`];
	}
};
