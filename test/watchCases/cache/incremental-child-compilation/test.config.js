"use strict";

module.exports = {
	// a file only the child compilation reads is no module of the parent's
	moduleGraphReuse: {
		1: true,
		2: true,
		3: '"./child.js" is not a module resource'
	},
	findBundle() {
		return ["./main.js"];
	}
};
