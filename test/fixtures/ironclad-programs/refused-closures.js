"use strict";

// Closures the compiler refuses yet, each with why.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Chunk {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}
}

/**
 * @param {Chunk} chunk a chunk, taken by move
 * @returns {i32} its size
 */
function consume(chunk) {
	return chunk.size;
}

/**
 * @returns {i32} a captured chunk moved away while a closure borrows it
 */
function movesCaptured() {
	const chunk = new Chunk(3);
	/**
	 * @returns {i32} the chunk's size
	 */
	const size = () => chunk.size;
	return size() + consume(chunk);
}

/**
 * @returns {i32} a closure read as a value
 */
function readsClosure() {
	/**
	 * @returns {i32} one
	 */
	const one = () => 1;
	const other = one;
	return other();
}

/**
 * @param {i32} n a number
 * @returns {i32} a closure capturing another's parameter
 */
function capturesInner(n) {
	/**
	 * @param {i32} k a number
	 * @returns {i32} k and n
	 */
	const outer = (k) => {
		/**
		 * @returns {i32} k and n
		 */
		const inner = () => k + n;
		return inner();
	};
	return outer(n);
}

/**
 * @returns {i32} a closure called with too many arguments
 */
function overCalls() {
	/**
	 * @param {i32} k a number
	 * @param {i32} j another
	 * @returns {i32} their sum
	 */
	const sum = (k, j) => k + j;
	return sum(1, 2, 3);
}

module.exports = { capturesInner, movesCaptured, overCalls, readsClosure };
