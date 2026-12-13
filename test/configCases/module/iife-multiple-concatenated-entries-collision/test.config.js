"use strict";

module.exports = {
	// The case reads the code webpack generates.
	unminified: true,
	findBundle(index, options) {
		return options.output.filename;
	}
};
