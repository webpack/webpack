"use strict";

module.exports = {
	// a manifest only the reference plugin reads gives new delegated modules
	moduleGraphReuse: {
		1: true,
		2: 'a plugin read "./manifest.json" before make'
	}
};
