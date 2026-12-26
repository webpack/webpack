"use strict";

module.exports = {
	moduleGraphReuse: {
		// a changed module a barrel skipped builds the graph again
		1: 'module "./lib/b.js" is side-effect-free',
		2: 'module "./lib/b/index.js" is side-effect-free'
	}
};
