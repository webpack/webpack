"use strict";

module.exports = {
	// The case snapshots the code webpack generates.
	unminified: true,
	findBundle() {
		return ["./light.js", "./dark.js"];
	}
};
