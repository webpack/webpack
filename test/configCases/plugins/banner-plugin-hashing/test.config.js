"use strict";

module.exports = {
	// The case reads the banners where webpack writes them.
	unminified: true,
	findBundle() {
		return "./dist/banner.js";
	}
};
