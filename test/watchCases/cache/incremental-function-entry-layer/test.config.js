"use strict";

module.exports = {
	// a changed layer resolves the entry again, in a reused module graph
	moduleGraphReuse: { 1: true, 2: true },
	findBundle() {
		return ["./main.js"];
	}
};
