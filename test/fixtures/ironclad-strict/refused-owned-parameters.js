"use strict";

// What a function takes over is its own to write; what it is lent is not, nor
// is what was moved into it still its caller's.

class Point {
	constructor() {
		/** @type {number} */
		this.x = 0;
	}
}

/**
 * @param {number[]} list taken over
 * @returns {number} how many items
 */
const grown = (list) => {
	list.push(1);
	return list.length;
};

/**
 * @returns {number} how many items
 */
const usedAfterMove = () => {
	const list = [1.5];
	const count = grown(list);
	return count + list.length; // refused: E0382
};

/**
 * @returns {number} what the first holds
 */
const itemWritten = () => {
	const points = [new Point()];
	points.forEach((point) => {
		point.x = 1; // refused: E0594
	});
	return points[0].x;
};

/**
 * @param {Borrowed<{ list: number[] }>} state lent
 * @returns {number} how many items
 */
const lentWritten = ({ list }) => {
	list.push(1); // refused: E0596
	return list.length;
};

module.exports = { itemWritten, lentWritten, usedAfterMove };
