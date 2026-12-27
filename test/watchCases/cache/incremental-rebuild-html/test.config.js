"use strict";

module.exports = {
	moduleGraphReuse: { 1: true },
	chunkGraphReuse: { 0: false, 1: true },
	findBundle() {
		return "./test.js";
	}
};
