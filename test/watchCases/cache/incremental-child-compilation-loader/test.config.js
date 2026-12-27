"use strict";

module.exports = {
	// a cached module keeps what its loader's child compilation emitted and read
	moduleGraphReuse: {
		1: true,
		2: true,
		3: true
	},
	findBundle() {
		return ["./main.js"];
	}
};
