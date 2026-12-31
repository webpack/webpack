"use strict";

/** @typedef {{ width: number, height: number, label?: string }} Size */

class Shape {
	/**
	 * @param {number} width its width
	 * @param {number} height its height
	 */
	constructor(width, height) {
		/** @type {number} */
		this.width = width;
		/** @type {number} */
		this.height = height;
	}

	/**
	 * @returns {number} its area
	 */
	area() {
		return this.width * this.height;
	}
}

/**
 * @param {number} side a side
 * @returns {Shape} a square
 */
module.exports.square = (side) => new Shape(side, side);

/**
 * @param {Borrowed<Size>} size a size
 * @returns {string} what it reads as
 */
module.exports.spell = (size) => `${size.width}x${size.height}`;

module.exports.Shape = Shape;
