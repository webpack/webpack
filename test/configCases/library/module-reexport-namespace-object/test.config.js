"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(i) {
		return [i === 0 ? "main.js" : "main-no-concat.js"];
	}
};
