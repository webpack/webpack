"use strict";

module.exports = {
	moduleGraphReuse: {
		1: true,
		2: "a module requests exports a kept side-effect-free module still defers",
		3: true,
		4: "a kept side-effect-free module was built again",
		5: "a kept side-effect-free module was built again"
	}
};
