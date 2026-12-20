"use strict";

// CommonJS exports keep the wrapper: dropping it grew gzip in sample apps.
exports.forwarded = function (value) {
	return value + 9;
};
