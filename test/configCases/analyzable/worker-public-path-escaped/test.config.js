"use strict";

module.exports = {
	// The case reads the specifiers webpack generates.
	unminified: true,
	moduleScope(scope) {
		scope.URL = URL;
	}
};
