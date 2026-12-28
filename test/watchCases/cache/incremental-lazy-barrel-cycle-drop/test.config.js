"use strict";

module.exports = {
	moduleGraphReuse: {
		// the barrel still imports the module that requested all of it
		1: "a module that lost an import may only be reachable through a side-effect-free module",
		2: true
	}
};
