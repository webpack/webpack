"use strict";

module.exports = {
	// The case reads the page webpack generates.
	unminified: true,
	findBundle() {
		return ["./main.js"];
	}
};
