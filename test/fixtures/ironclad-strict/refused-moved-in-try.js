"use strict";

// What a `try` moved may be gone where its error is caught, or in its `finally`:
// a use there is E0382, whichever call threw.

/**
 * @param {Owned<i32[]>} list a list, taken
 * @returns {i32} how many it has
 */
const take = (list) => {
	if (list.length > 1) throw new Error("too many");
	return list.length;
};

/**
 * @returns {i32} a number
 */
const caught = () => {
	const list = [1, 2];
	let sum = 0;
	try {
		sum = take(list);
	} catch (_err) {
		sum = list.length; // refused: E0382
	}
	return sum;
};

/**
 * @returns {i32} a number
 */
const atEnd = () => {
	const list = [1, 2];
	let sum = 0;
	try {
		sum = take(list);
	} finally {
		sum += list.length; // refused: E0382
	}
	return sum;
};

/**
 * @returns {i32} a number
 */
const thrownOn = () => {
	const list = [1, 2];
	let sum = 0;
	try {
		try {
			sum = take(list);
		} catch (_err) {
			throw new Error("again");
		}
	} catch (_err) {
		sum = list[0]; // refused: E0382
	}
	return sum;
};

/**
 * @param {boolean} failed whether it throws first
 * @returns {i32} a number, its list used before the move alone
 */
const usedBefore = (failed) => {
	const list = [1, 2];
	let sum = 0;
	try {
		sum = list.length;
		if (failed) throw new Error("failed");
	} finally {
		sum += take(list);
	}
	return sum;
};

module.exports = { atEnd, caught, thrownOn, usedBefore };
