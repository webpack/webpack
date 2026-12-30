"use strict";

/** @typedef {{ x: number, y: number, scale?: number }} Place */

/**
 * A place that knows how far it is.
 */
class Point {
	/**
	 * @param {number} x how far to the right
	 * @param {number} y how far down
	 */
	constructor(x, y) {
		/** @type {number} */
		this.x = x;
		/** @type {number} */
		this.y = y;
	}

	/** @returns {number} its distance from the start */
	get length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}
}

/**
 * @param {Place} place a place, whose scale may be left out
 * @returns {number} its distance from the start
 */
const distance = (place) =>
	place.scale === undefined
		? Math.sqrt(place.x * place.x + place.y * place.y)
		: place.scale;

/**
 * @param {string} text a text
 * @returns {number} where its first space is, `-1` for none
 */
const firstSpace = (text) => {
	for (let i = 0; i < text.length; i++) {
		if (text.charCodeAt(i) === 32) return i;
	}
	return -1;
};

module.exports = { Point, distance, firstSpace };
