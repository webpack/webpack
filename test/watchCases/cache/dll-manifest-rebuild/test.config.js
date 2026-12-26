"use strict";

module.exports = {
	// a manifest only the reference plugin reads gives new delegated modules
	moduleGraphReuse: {
		1: '"./manifest.json" is not a module resource',
		2: '"./manifest.json" is not a module resource',
		3: '"./manifest.json" is not a module resource',
		4: '"./manifest.json" is not a module resource'
	},
	skipFreshAssetContent:
		"The emitted cache probe counts built and reused modules, which differ in a cold build."
};
