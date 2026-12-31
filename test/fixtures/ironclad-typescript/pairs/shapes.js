"use strict";

/** @import { i32, f64, Borrowed, Mutable, MutablyBorrowed, Shared } from "../../../../tooling/ironclad/ironclad" */

/**
 * @typedef {object} Point
 * @property {i32} x across
 * @property {i32} y down
 * @property {string=} label a name
 */
/** @typedef {Point & { depth: i32 }} Placed */
/**
 * @typedef {object} Scale
 * @property {f64} by how much
 * @property {string=} note why
 */
/** @typedef {i32} Id */

class Shape {
	/**
	 * @param {string} name its name
	 */
	constructor(name) {
		/** @type {i32} */
		this.sides = 0;
		/** @type {string} */
		this.name = name;
	}

	/**
	 * @returns {f64} its area
	 */
	area() {
		throw new Error("Shape.area is abstract");
	}

	/**
	 * @returns {i32} a number
	 */
	describe() {
		return this.name.length + this.sides;
	}
}

class Square extends Shape {
	/**
	 * @param {f64} side its side
	 */
	constructor(side) {
		super("square");
		/** @type {f64} */
		this.side = side;
		this.sides = 4;
	}

	/**
	 * @returns {f64} its area
	 */
	area() {
		return this.side * this.side;
	}
}

/**
 * @implements {Shared}
 */
class Counter {
	constructor() {
		/** @type {i32} */
		this.count = 0;
		/** @type {i32 | undefined} */
		this.step = undefined;
	}

	/**
	 * @param {i32} by how much
	 * @returns {Counter} itself
	 */
	add(by) {
		this.count += by;
		return this;
	}

	/**
	 * @returns {i32} the count
	 */
	get value() {
		return this.count;
	}
}

/**
 * @param {Borrowed<Point>} point a point
 * @returns {i32} a sum
 */
const sum = (point) =>
	point.x + point.y + (point.label === undefined ? 0 : point.label.length);
/**
 * @param {Borrowed<Placed>} placed a point
 * @returns {i32} a sum
 */
const deep = (placed) => placed.depth + sum(placed);
/**
 * @param {MutablyBorrowed<Point>} point a point
 * @param {Id} by how much
 * @returns {void}
 */
const move = (point, by) => {
	point.y += by;
};
/**
 * @param {Borrowed<Shape>} shape a shape
 * @returns {f64} its area and more
 */
const areaOf = (shape) => shape.area() + shape.describe();
/**
 * @returns {f64} a sum
 */
const main = () => {
	/** @type {Mutable<Point>} */
	const point = { x: 1, y: 2, label: "abc" };
	move(point, 5);
	/** @type {Placed} */
	const placed = { x: 1, y: 1, depth: 7 };
	const square = new Square(1.5);
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	counter.add(2).add(3);
	/** @type {Scale} */
	const scale = { by: 2 };
	return (
		(sum(point) + deep(placed) + areaOf(square) + counter.value) * scale.by
	);
};

module.exports = { main };
