"use strict";

module.exports = {
	// a file added again isn't a module resource of the previous build
	moduleGraphReuse: {
		1: true,
		2: true,
		3: true,
		4: '"./c.js" is not a module resource'
	}
};
