"use strict";

module.exports = {
	// `x.js` resolves `./t` again before `index.js` stops importing it
	moduleGraphReuse: {
		1: "a module whose imports this build resolved again is no longer imported"
	}
};
