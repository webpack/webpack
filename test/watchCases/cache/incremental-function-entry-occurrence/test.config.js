"use strict";

module.exports = {
	// the same request twice in one entry keeps a dependency per occurrence
	moduleGraphReuse: { 1: true, 2: true },
	findBundle() {
		return ["./main.js"];
	}
};
