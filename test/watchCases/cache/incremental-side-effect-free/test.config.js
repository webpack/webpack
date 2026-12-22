"use strict";

module.exports = {
	moduleGraphReuse: {
		1: true,
		2: "the changed module requests other exports of side-effect-free modules",
		3: "a dropped module requested exports of side-effect-free modules",
		4: true,
		5: true,
		6: "a newly built module requests exports of kept side-effect-free modules",
		7: true,
		8: true,
		9: true
	}
};
