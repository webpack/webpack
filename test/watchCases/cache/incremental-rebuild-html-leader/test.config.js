"use strict";

module.exports = {
	skipFreshCompilation:
		"Only a watch build emits HMR updates; the chunk graph reuse checks cover this case.",
	moduleGraphReuse: { 1: true },
	chunkGraphReuse: { 0: false, 1: false },
	findBundle() {
		return "./test.js";
	}
};
