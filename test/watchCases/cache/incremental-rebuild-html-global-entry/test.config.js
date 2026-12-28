"use strict";

module.exports = {
	moduleGraphReuse: { 1: true, 2: true },
	chunkGraphReuse: { 0: false, 1: true, 2: true },
	findBundle() {
		return "./test.js";
	}
};
