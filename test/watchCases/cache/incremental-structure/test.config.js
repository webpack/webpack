"use strict";

module.exports = {
	moduleGraphReuse: {
		1: true,
		2: true,
		3: true,
		4: true,
		5: true,
		6: '"./c.js" is not a module resource',
		7: true
	},
	// reused only when the rebuild left every module, import and async block in place
	chunkGraphReuse: {
		0: false,
		1: true,
		2: false,
		3: true,
		4: false,
		5: false,
		6: false,
		7: false
	}
};
