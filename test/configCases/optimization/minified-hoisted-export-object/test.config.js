"use strict";

module.exports = {
	// The case reads what its own configured minimizer folds.
	unminified: true,
	findBundle() {
		return "main.js";
	}
};
