"use strict";

// A function that is called before the constant it reads has a value.

const { early } = require("./files/early");

const found = early(steps);

const STEP = 4;

/**
 * @param {number} value a number
 * @returns {number} how many steps it is
 */
function steps(value) {
	let result = 0;
	for (let i = 0; i < value; i++) result += STEP;
	return result;
}

exports.readsItEarly = () => [found, steps(3)];
