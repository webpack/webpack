"use strict";

module.exports = {
	moduleGraphReuse: {
		// a new request of a kept barrel builds the graph again
		1: "the changed module requests other exports of side-effect-free modules",
		2: true
	}
};
