"use strict";

module.exports = {
	moduleGraphReuse: { 1: true, 2: true, 3: true, 4: true, 5: true, 6: true },
	// 2 changes a size split chunks read, 4 stops using an import of `h` and 6
	// makes an inlined string too long to inline, so `lazy.js` needs `value.js`
	chunkGraphReuse: {
		0: false,
		1: true,
		2: false,
		3: true,
		4: false,
		5: true,
		6: false
	}
};
