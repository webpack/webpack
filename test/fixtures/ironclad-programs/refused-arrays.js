"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} count a length
 * @returns {Int32Array} a new array, moved out
 */
function made(count) {
	return new Int32Array(count);
}

/**
 * @param {Int32Array} column a column
 * @returns {i32} its first element
 */
function first(column) {
	return column[0];
}

/**
 * @returns {i32} an array given a new one, the old one dropped as Rust's assignment does
 */
function moves() {
	let column = new Int32Array(2);
	column = new Int32Array(3);
	return column.length;
}

/**
 * @returns {i32} what copying an array would give
 */
function copies() {
	const column = new Int32Array(2);
	const alias = column;
	return alias.length;
}

/**
 * @returns {i32} a temporary array's first element
 */
function temporary() {
	return first(new Int32Array(1));
}

/**
 * @returns {i32} a property typed arrays do not have here
 */
function property() {
	const column = new Int32Array(1);
	column.reverse();
	return 0;
}

class Base {
	constructor() {
		this.value = 1;
	}
}

class Derived extends Map {}

class Holder {
	constructor() {
		this.column = new Int32Array(1);
	}
}

class Counter {
	constructor() {
		this.count = 0;
	}

	/**
	 * @returns {i32} a count shared by every counter
	 */
	static shared() {
		return 1;
	}

	label = "counter";
}

/**
 * @param {Int32Array} column a borrowed column
 * @returns {Int32Array} it, which it does not own
 */
function giveBack(column) {
	return column;
}

/**
 * @returns {i32} the length of a temporary column
 */
function temporaryLength() {
	return made(2).length;
}

class Untyped {
	constructor() {
		this.label = null;
	}
}

class Closer {
	constructor() {
		this.open = 1;
	}

	/** Rust's `impl Drop`, run by `x[Symbol.dispose]()`. */
	[Symbol.dispose]() {}
}

class HoldsCloser {
	constructor() {
		this.closer = new Closer();
	}
}

class Shape {
	constructor() {
		this.size = 1;
	}

	/**
	 * @returns {i32} its area
	 */
	area() {
		return this.size;
	}
}

class Square extends Shape {
	/**
	 * @param {i32} grown how much it grows first
	 * @returns {i32} its area, after it grows
	 */
	area(grown) {
		this.size += grown;
		return this.size;
	}
}

/**
 * @param {Shape} shape a shape
 * @returns {i32} its area
 */
function measure(shape) {
	return shape.area();
}

/**
 * @param {Shape} shape a shape
 * @returns {i32} its area, asked again: the refused override is refused here too
 */
function measureAgain(shape) {
	return shape.area();
}

/**
 * @param {Shape} shape a shape
 * @returns {i32} what a method no class has gives
 */
function missingMethod(shape) {
	return shape.perimeter();
}

module.exports = {
	copies,
	first,
	giveBack,
	made,
	moves,
	property,
	temporary,
	temporaryLength
};
