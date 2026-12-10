"use strict";

module.exports = {
	env: "jsdom",
	moduleScope(scope) {
		// a jsdom scope has no `process`; the case reads whether the build is minimized
		scope.process = {
			env: { WEBPACK_TEST_MINIMIZE: process.env.WEBPACK_TEST_MINIMIZE }
		};
		scope.window.location.reload = () => {
			scope.window.location.__reloadCount__ =
				(scope.window.location.__reloadCount__ || 0) + 1;
		};
	}
};
