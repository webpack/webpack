"use strict";

module.exports = {
	findBundle(i) {
		return [`./bundle.${i}.js`];
	},
	// The case reads the inlined export comments webpack generates.
	unminified: true
};
