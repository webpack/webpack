"use strict";

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	// The other entry exists only to hold the second copy; this one runs the assertions.
	findBundle() {
		return "./bundle0.mjs";
	}
};
