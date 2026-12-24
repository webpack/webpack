"use strict";

module.exports = {
	// The case lists the assets webpack emits, minimizer license files aside.
	unminified: true,
	findBundle() {
		return "./dist/bundle0.mjs";
	}
};
