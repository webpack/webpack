"use strict";

module.exports = {
	// step 1 keeps the read of `picker.js`, which step 2 checks
	moduleGraphReuse: {
		1: true,
		2: 'resolving a request read "./selector.js"'
	}
};
