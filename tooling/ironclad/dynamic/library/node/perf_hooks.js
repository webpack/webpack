/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/**
 * `perf_hooks`, only its clock: `performance.now` and where that starts.
 */

const timeOrigin = runtime.now();

const performance = {
	timeOrigin,
	now: () => runtime.now() - timeOrigin,
	toJSON: () => ({ timeOrigin })
};
Object.defineProperty(performance, Symbol.toStringTag, {
	value: "Performance",
	configurable: true
});

module.exports = { performance };
