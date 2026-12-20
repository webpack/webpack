"use strict";

module.exports = {
	// The case reads the rule order webpack generates.
	unminified: true,
	findBundle() {
		return ["css.bundle0.js", "lazy4_js.bundle0.js", "bundle0.js"];
	}
};
