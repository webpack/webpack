"use strict";

module.exports = {
	moduleScope(scope) {
		// a web scope has no `process`; the case reads whether the build is minimized
		scope.process = {
			env: { WEBPACK_TEST_MINIMIZE: process.env.WEBPACK_TEST_MINIMIZE }
		};
	}
};
