"use strict";

// A base class with a hook, and a subclass the file declares without methods:
// another file's impl block gives the subclass its override.

class Walker {
	/**
	 * @param {i32} step a step
	 * @returns {i32} what it adds
	 */
	hook(step) {
		return step;
	}

	/**
	 * @param {i32} times how many steps
	 * @returns {i32} the sum of what the hook gives for each
	 */
	run(times) {
		let sum = 0;
		for (let i = 0; i < times; i++) sum += this.hook(i);
		return sum;
	}
}

class Doubler extends Walker {}

module.exports = { Doubler, Walker };
