"use strict";

module.exports = {
	moduleGraphReuse: {
		// a file only the child compilation reads is no module of the parent's
		1: '"./child.js" is not a module resource',
		// the child's error is its own, so the parent graph is kept
		2: true,
		3: '"./child.js" is not a module resource'
	},
	findBundle() {
		return ["./main.js"];
	}
};
