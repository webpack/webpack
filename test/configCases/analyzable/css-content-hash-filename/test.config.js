"use strict";

module.exports = {
	// The case reads the import map and escapes webpack generates.
	unminified: true,
	findBundle() {
		return ["main.mjs"];
	}
};
