"use strict";

module.exports = {
	moduleGraphReuse: {
		1: true,
		2: "a kept side-effect-free module was built again",
		3: "a module requests exports a kept side-effect-free module still defers",
		4: "a dropped module requested exports of side-effect-free modules",
		5: "a module requests exports a kept side-effect-free module still defers",
		6: "a module requests exports a kept side-effect-free module still defers",
		7: true,
		8: true,
		9: "a module requests exports a kept side-effect-free module still defers"
	}
};
