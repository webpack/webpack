"use strict";

// Closures the compiler refuses yet, each with why.

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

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
 * @returns {i32} a closure called after the chunk it reads moved away
 */
function movesCaptured() {
	const chunk = new Chunk(3);
	/**
	 * @returns {i32} the chunk's size
	 */
	const size = () => chunk.size;
	const taken = consume(chunk);
	return taken + size();
}

/**
 * @returns {i32} a closure called after the chunk moved, reading it through another
 */
function movesThrough() {
	const chunk = new Chunk(3);
	/**
	 * @returns {i32} the chunk's size
	 */
	const size = () => chunk.size;
	/**
	 * @returns {i32} twice that
	 */
	const twice = () => size() * 2;
	const taken = consume(chunk);
	return taken + twice();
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

module.exports = { movesCaptured, movesThrough, overCalls, readsClosure };
