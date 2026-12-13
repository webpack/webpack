"use strict";

/**
 * Gives a module scope without `process` (a web target's) the one
 * `process.env` flag its tests read to skip exact-text assertions when minimized.
 * @param {{ process?: { env: NodeJS.ProcessEnv } }} scope module scope of the test runner
 * @returns {void}
 */
const exposeMinimizeFlag = (scope) => {
	if (scope.process === undefined) {
		scope.process = {
			env: { WEBPACK_TEST_MINIMIZE: process.env.WEBPACK_TEST_MINIMIZE }
		};
	}
};

module.exports = exposeMinimizeFlag;
