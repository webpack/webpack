"use strict";

module.exports = {
	moduleGraphReuse: { 1: true },
	chunkGraphReuse: { 0: false, 1: false },
	findBundle() {
		return "./test.js";
	}
};
