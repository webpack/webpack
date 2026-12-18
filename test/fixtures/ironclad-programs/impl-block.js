"use strict";

const { Doubler, Walker } = require("./impl-base");

/**
 * @param {i32} step a step
 * @returns {i32} twice it
 */
const twice = (step) => step * 2;

/**
 * Give `Doubler` its hook, as Rust's `impl Doubler` in another module.
 * @returns {void}
 */
const installHooks = () => {
	const proto = Doubler.prototype;
	/**
	 * @param {i32} step a step
	 * @returns {i32} what it adds
	 */
	proto.hook = function hook(step) {
		return twice(step);
	};
};

installHooks();

/**
 * @param {i32} times how many steps
 * @returns {i32} the sum through the override
 */
function doubled(times) {
	return new Doubler().run(times);
}

/**
 * @param {i32} times how many steps
 * @returns {i32} the sum through the base hook
 */
function plain(times) {
	return new Walker().run(times);
}

module.exports = { doubled, plain };
