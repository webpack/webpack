"use strict";

module.exports = {
	// resolving `./b` found `b` missing, so its new file may change the target
	moduleGraphReuse: { 1: 'resolving a request probed "./b"' }
};
