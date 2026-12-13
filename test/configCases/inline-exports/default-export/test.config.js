"use strict";

module.exports = {
	// The case reads the inlined export comments webpack generates.
	unminified: true,
	findBundle(i) {
		return `bundle.${i}.js`;
	}
};
