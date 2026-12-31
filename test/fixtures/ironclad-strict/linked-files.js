"use strict";

// Types, a class named only in types, a facade's half and a file required as it is
// first needed, all from other files.

// call: area(3)
// call: spelled(2, 5)
// call: late(4)
// call: wide(9)

/** @import { Shape, Size } from "./files/shapes" */

const { square } = require("./files/facade").shapes;

/** @type {typeof import("./files/shapes") | undefined} */
let shapes;
const getShapes = () => shapes || (shapes = require("./files/shapes"));

/**
 * @param {Borrowed<Shape>} shape a shape
 * @returns {number} twice its area
 */
const twice = (shape) => shape.area() * 2;

/**
 * @param {number} side a side
 * @returns {number} twice a square's area
 */
const area = (side) => twice(square(side));

/**
 * @param {number} width a width
 * @param {number} height a height
 * @returns {string} the size, spelled
 */
const spelled = (width, height) => {
	/** @type {Size} */
	const size = { width, height };
	return getShapes().spell(size);
};

/**
 * @param {number} side a side
 * @returns {number} its square's width
 */
const late = (side) => getShapes().square(side).width;

/**
 * @param {Borrowed<import("./files/shapes").Size>} size a size
 * @returns {boolean} whether it is wide
 */
const isWide = (size) => size.width > size.height;

/**
 * @param {number} width a width
 * @returns {boolean} whether it is wide at five high
 */
const wide = (width) => isWide({ width, height: 5 });

module.exports = { area, late, spelled, wide };
