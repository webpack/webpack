"use strict";

module.exports = {
	// a function entry returns new dependencies on every build
	moduleGraphReuse: { 1: true, 2: true, 3: true },
	findBundle() {
		return ["./main.js"];
	}
};
