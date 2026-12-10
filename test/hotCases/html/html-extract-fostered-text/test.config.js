"use strict";

module.exports = {
	env: "jsdom",
	moduleScope(scope) {
		// a jsdom scope has no `process`; the case reads whether the build is minimized
		scope.process = {
			env: { WEBPACK_TEST_MINIMIZE: process.env.WEBPACK_TEST_MINIMIZE }
		};
		// Reload tracker so the test can assert that body/title-only
		// changes never fall back to `window.location.reload()` — that
		// fallback is reserved for non-title head changes.
		scope.window.location.reload = () => {
			scope.window.location.__reloadCount__ =
				(scope.window.location.__reloadCount__ || 0) + 1;
		};
	}
};
