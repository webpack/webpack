"use strict";

module.exports = {
	// steps 3 and 4 change the module that requests `b`, not what it requests
	moduleGraphReuse: { 1: true, 2: true, 3: true, 4: true }
};
