"use strict";

module.exports = {
	moduleGraphReuse: {
		1: "the previous build had child compilations and no cache",
		2: "the previous build had child compilations and no cache"
	},
	findBundle() {
		return ["./main.js"];
	}
};
