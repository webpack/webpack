"use strict";

module.exports = {
	env: "jsdom",
	moduleScope(scope) {
		// Counts reloads, so the test can tell the page asked for one.
		scope.window.location.reload = () => {
			scope.window.location.__reloadCount__ =
				(scope.window.location.__reloadCount__ || 0) + 1;
		};
	}
};
