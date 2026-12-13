"use strict";

module.exports = {
	// The case counts the threads the build uses, which a minimizer would share.
	unminified: true,
	skipFreshCompilation:
		"A fresh compiler in the same process shares the worker pool, so its own warmup and calls would change the thread counts this case asserts."
};
