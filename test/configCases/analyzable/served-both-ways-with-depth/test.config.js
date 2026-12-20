"use strict";

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	// The other entry only exists to hold the loader-fetched copy.
	findBundle() {
		return "./bundle0.mjs";
	}
};
