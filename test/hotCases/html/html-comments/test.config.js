"use strict";

module.exports = {
	// The case reads the comments webpack keeps in the page.
	unminified: true,
	env: "jsdom",
	moduleScope(scope) {
		scope.window.location.reload = () => {
			scope.window.location.__reloadCount__ =
				(scope.window.location.__reloadCount__ || 0) + 1;
		};
	}
};
