"use strict";

module.exports = {
	moduleGraphReuse: {
		// the barrel still connects the import the removed module requested
		1: "a dropped module requested exports of side-effect-free modules",
		2: true
	}
};
