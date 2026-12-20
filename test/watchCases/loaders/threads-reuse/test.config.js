"use strict";

module.exports = {
	skipFreshCompilation:
		"A fresh compiler in the same process shares the worker pool and its threads, so it would see the loader already loaded."
};
