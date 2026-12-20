"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(_i, options) {
		return `./${Object.keys(options.entry)[0]}.mjs`;
	}
};
