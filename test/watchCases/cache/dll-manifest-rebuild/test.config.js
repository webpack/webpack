"use strict";

module.exports = {
	// a manifest only the reference plugin reads gives new delegated modules
	moduleGraphReuse: {
		1: 'a plugin read "./manifest.json" before make',
		2: 'a plugin read "./manifest.json" before make',
		3: 'a plugin read "./manifest.json" before make',
		4: 'a plugin read "./manifest.json" before make'
	},
	skipFreshAssetContent:
		"The emitted cache probe counts built and reused modules, which differ in a cold build."
};
