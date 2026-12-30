/** @ironclad strict */

"use strict";

/** @import { f64, i32 } from "../../../../tooling/ironclad/ironclad" */
/** @import { Borrowed, Mutable, MutablyBorrowed, Shared } from "../../../../tooling/ironclad/markers" */

class Point {
	/**
	 * @param {i32} x a number
	 * @param {i32} y another
	 * @param {string} name what it is called
	 */
	constructor(x, y = 2, name = "point") {
		/** @type {i32} */
		this.x = x;
		/** @type {i32} */
		this.y = y;
		/** @type {string} */
		this.name = name;
	}

	/**
	 * @returns {f64} how far it is
	 */
	get length() {
		return Math.sqrt(this.x * this.x + this.y * this.y);
	}

	/**
	 * @param {f64} value how far it is to be
	 */
	set length(value) {
		this.x = value | 0;
		this.y = 0;
	}

	/**
	 * @param {i32} x how far
	 * @param {i32} y how far
	 * @returns {string} its name
	 */
	move(x, y = 1) {
		this.x += x;
		this.y += y;
		return this.name + " moved";
	}

	/**
	 * @param {Borrowed<Point>} other another one
	 * @returns {boolean} whether both are at one place
	 */
	equals(other) {
		return this.x === other.x && this.y === other.y;
	}

	/**
	 * @returns {string} it as a text
	 */
	toString() {
		return this.name + "(" + String(this.x) + ", " + String(this.y) + ")";
	}
}

class Path {
	/**
	 * @param {string} name what it is called
	 */
	constructor(name) {
		/** @type {string} */
		this.name = name;
		/** @type {Point} */
		this.origin = new Point(0, 0, name + " origin");
		/** @type {Point | undefined} */
		this.end = undefined;
		/** @type {Point[]} */
		this.points = [];
		/** @type {i32 | undefined} */
		this.size = undefined;
	}

	/**
	 * @param {Point} point its next point
	 * @returns {i32} how many it has
	 */
	add(point) {
		this.points.push(point);
		return this.points.length;
	}

	/**
	 * @returns {Point} its first point
	 */
	first() {
		return this.points[0];
	}

	/**
	 * @returns {Point | undefined} its last point, taken off
	 */
	pop() {
		return this.points.length === 0 ? undefined : this.points.pop();
	}

	/**
	 * @returns {void}
	 */
	clear() {
		this.points.length = 0;
	}

	/**
	 * @param {(point: Borrowed<Point>, at: i32) => void} run called with each point
	 * @returns {void}
	 */
	each(run) {
		run(this.origin, -1);
		for (let i = 0; i < this.points.length; i++) run(this.points[i], i);
	}

	/**
	 * @param {(at: i32) => Point} make makes a point
	 * @param {i32} count how many to add
	 * @returns {void}
	 */
	fill(make, count) {
		for (let i = 0; i < count; i++) this.points.push(make(i));
	}
}

/**
 * @param {i32} x a number
 * @returns {Point} a point there
 */
function makePoint(x) {
	return new Point(x, 0, "made");
}

/**
 * @param {Borrowed<Point>} first a point
 * @param {MutablyBorrowed<Point>} second another
 * @returns {void}
 */
function copyTo(first, second) {
	second.x = first.x;
	second.y = first.y;
}

/**
 * @param {Point | null} point a point, or none
 * @returns {Point | null} it
 */
function through(point) {
	return point;
}

/** @type {Mutable<Path>} */
const KEPT = new Path("kept");

/**
 * @returns {Point} a point the file keeps
 */
function keptOrigin() {
	return KEPT.origin;
}

/**
 * @param {i32} x where to
 * @returns {void}
 */
function moveKept(x) {
	KEPT.origin.x = x;
}

/**
 * @implements {Shared}
 */
class Counter {
	/**
	 * @param {i32} count where it starts
	 */
	constructor(count) {
		/** @type {i32} */
		this.count = count;
	}

	/**
	 * @returns {i32} its count, one more
	 */
	next() {
		this.count++;
		return this.count;
	}
}

class Holder {
	/**
	 * @param {Counter} counter a counter, held by others too
	 */
	constructor(counter) {
		/** @type {Counter} */
		this.counter = counter;
	}

	/**
	 * @returns {Counter} it
	 */
	get() {
		return this.counter;
	}
}

class Shape {
	/**
	 * @param {i32} size how large it is
	 */
	constructor(size) {
		/** @type {i32} */
		this.size = size;
	}

	/**
	 * @returns {i32} how much it covers
	 */
	area() {
		return 0;
	}

	/**
	 * @returns {string} what it is
	 */
	describe() {
		return "covers " + String(this.area());
	}
}

class Square extends Shape {
	/**
	 * @returns {i32} how much it covers
	 */
	area() {
		return this.size * this.size;
	}
}

class Box extends Shape {
	/**
	 * @param {i32} size how large it is
	 * @param {i32} height how high
	 */
	constructor(size, height) {
		super(size);
		/** @type {i32} */
		this.height = height;
	}

	/**
	 * @returns {i32} how much it covers
	 */
	area() {
		return this.size * this.height;
	}
}

/**
 * @param {string} kind which one
 * @returns {Shape} a new one
 */
function makeShape(kind) {
	if (kind === "square") return new Square(3);
	if (kind === "box") return new Box(3, 5);
	return new Shape(1);
}

/**
 * @param {Borrowed<Shape>} shape a shape
 * @returns {i32} how much it covers
 */
function areaOf(shape) {
	return shape.area();
}

module.exports = {
	Box,
	Counter,
	Holder,
	Path,
	Point,
	Shape,
	Square,
	areaOf,
	copyTo,
	keptOrigin,
	makePoint,
	makeShape,
	moveKept,
	through
};
