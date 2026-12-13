"use strict";

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	// The other entry only exists to disagree about the base; this one runs the assertions.
	findBundle() {
		return "./bundle0.mjs";
	}
};
