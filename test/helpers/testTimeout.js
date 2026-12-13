"use strict";

// Coverage instrumentation slows every build, and a case that first loads a
// large file of `lib` also pays for instrumenting it, so a coverage run gets
// more time. jest.config.js sets the global for a coverage run.
// `global`, not `globalThis`, which Node.js 10 does not have
const FACTOR =
	/** @type {typeof global & { __WEBPACK_TEST_COVERAGE__?: boolean }} */ (
		global
	).__WEBPACK_TEST_COVERAGE__
		? 3
		: 1;

// A run minimizing every case's output with webpack's printer builds slower.
const MINIMIZE_FACTOR = process.env.WEBPACK_TEST_MINIMIZE ? 3 : 1;

/**
 * @param {number} ms timeout of a regular run
 * @returns {number} timeout of this run
 */
module.exports = (ms) => ms * FACTOR * MINIMIZE_FACTOR;
