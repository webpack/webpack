"use strict";

const path = require("path");
const fs = require("graceful-fs");

/**
 * Whether this run minimizes a case's output: `WEBPACK_TEST_MINIMIZE` asks for it, and a case
 * whose tests read the code webpack generates opts out with `unminified: true` in its `test.config.js`.
 * @param {string} testDirectory the case's directory
 * @returns {boolean} true when the case's output is minimized
 */
module.exports = (testDirectory) => {
	if (!process.env.WEBPACK_TEST_MINIMIZE) return false;
	const testConfigPath = path.join(testDirectory, "test.config.js");
	return !(
		fs.existsSync(testConfigPath) && require(testConfigPath).unminified === true
	);
};
