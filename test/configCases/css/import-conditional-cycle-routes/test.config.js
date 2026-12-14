"use strict";

module.exports = {
	// The case reads the rule order webpack generates.
	unminified: true,
	findBundle(i) {
		return [`bundle${i}-main.js`];
	}
};
