"use strict";

/**
 * @param {number=} size how many uninitialized variables to declare
 * @returns {string} a function with unused declarations
 */
module.exports.source = (size) => {
	const count = size === undefined ? 4 : size;
	/** @type {string[]} */
	const names = [];
	for (let i = 0; i < count; i++) names.push(`value${i}`);
	return `function run() {
		var ${names.join(",")};
		if (false) value0.x;
		console.log({}.toString());
	} run();`;
};
