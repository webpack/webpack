"use strict";

// A class's getters and setters, read and written as its properties are,
// overridden as methods are, and a function taking `this` called by `call`.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

class Range {
	/**
	 * @param {i32} start where it starts
	 * @param {i32} end where it ends
	 */
	constructor(start, end) {
		/** @type {i32} */
		this.start = start;
		/** @type {i32} */
		this.end = end;
	}

	/**
	 * @returns {i32} how long it is
	 */
	get length() {
		return this.end - this.start;
	}

	/**
	 * @param {i32} value how long it is to be
	 */
	set length(value) {
		this.end = this.start + value;
	}

	/**
	 * @returns {i32} its middle
	 */
	get middle() {
		return (this.start + this.end) >> 1;
	}
}

class Doubled extends Range {
	/**
	 * @returns {i32} twice how long it is
	 */
	get length() {
		return (this.end - this.start) * 2;
	}
}

/**
 * @param {i32} start where it starts
 * @param {i32} end where it ends
 * @returns {i32} what its accessors read and wrote
 */
function measured(start, end) {
	/** @type {Mutable<Range>} */
	const range = new Range(start, end);
	const before = range.length;
	range.length = 10;
	range.length += 5;
	const old = range.length++;
	--range.length;
	return before * 10000 + range.length * 100 + range.middle + old * 1000000;
}

/**
 * @param {Range} range a range, lent
 * @returns {i32} how long it says it is
 */
function lengthOf(range) {
	return range.length;
}

/**
 * @param {i32} start where it starts
 * @param {i32} end where it ends
 * @returns {i32} what an overridden getter gives through its base
 */
function overridden(start, end) {
	const plain = new Range(start, end);
	const doubled = new Doubled(start, end);
	return lengthOf(plain) * 1000 + lengthOf(doubled);
}

/**
 * @this {Range}
 * @param {i32} by how far to move
 * @returns {i32} where it starts after
 */
function shift(by) {
	return this.start + by;
}

/**
 * @this {Range}
 * @param {i32} by how far to move
 * @returns {void}
 */
function move(by) {
	/**
	 * @returns {i32} where it ends
	 */
	const end = () => this.end;
	this.start += by;
	this.end = end() + by;
}

/**
 * @param {i32} start where it starts
 * @returns {i32} functions given `this` by `call`, one writing it
 */
function called(start) {
	/** @type {Mutable<Range>} */
	const range = new Range(start, start + 4);
	move.call(range, 2);
	return shift.call(range, 3) * 100 + range.end;
}

module.exports = { called, measured, overridden };
