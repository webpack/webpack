"use strict";

module.exports = {
	// The case reads the worker URLs webpack generates.
	unminified: true,
	moduleScope(scope) {
		scope.URL = URL;
	}
};
