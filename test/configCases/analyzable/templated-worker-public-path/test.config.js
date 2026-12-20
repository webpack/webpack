"use strict";

module.exports = {
	// The case reads the runtime and specifiers webpack generates.
	unminified: true,
	moduleScope(scope) {
		scope.URL = URL;
	}
};
