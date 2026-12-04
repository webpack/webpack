"use strict";

// A shared borrow is deep: writing to something reached through it counts.

/**
 * @borrow config
 * @param {{ output: { path: string } }} config lent for the call
 */
const normalize = (config) => {
	config.output.path = config.output.path.replace(/\/$/, "");
};

module.exports.run = () => {
	for (let i = 0; i < 3; i++) {
		normalize({ output: { path: `/dist-${i}/` } });
	}
};
