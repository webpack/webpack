"use strict";

/**
 * @param {boolean} flag which branch to take
 * @returns {number[]} what it collected
 */
const collect = (flag) => {
	/** @type {Mutable<number[]>} */
	const list = [];
	if (flag) {
		list.push(1);
	} else {
		const other = [2];
		list.push(...other);
	}
	for (const each of [3, 4]) list.push(each);
	const offset = 1;
	return list.map((item) => item + offset);
};

/**
 * @returns {object} never called
 */
const never = () => {
	const value = {};
	return value;
};

module.exports = { never, run: () => collect(true) };
