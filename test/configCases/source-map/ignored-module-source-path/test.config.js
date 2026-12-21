"use strict";

const path = require("path");

module.exports = {
	// Minification strips the comment-only body of ignored modules.
	unminified: true,
	findBundle(i, options) {
		return path.join(options.output.path, "bundle.js");
	}
};
