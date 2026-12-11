"use strict";

// Function values the compiler refuses yet, each with why.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Chunk {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}

	/**
	 * @returns {i32} its size, through a closure passed as a value
	 */
	measured() {
		return apply(() => this.size);
	}
}

/**
 * @param {() => i32} make what gives a number
 * @returns {i32} what it gives
 */
function apply(make) {
	return make();
}

/**
 * @param {() => i32} make what gives a number
 * @returns {i32} it kept in a variable
 */
function kept(make) {
	const again = make;
	return again();
}

/**
 * @param {Chunk} chunk a chunk, taken by move
 * @returns {i32} its size
 */
function consume(chunk) {
	return chunk.size;
}

/**
 * @param {(chunk: Chunk) => i32} read what reads a chunk
 * @returns {i32} what it read
 */
function readNew(read) {
	const chunk = new Chunk(3);
	return read(chunk);
}

/**
 * @returns {i32} a function taking a chunk by move, passed as a value
 */
function moves() {
	return readNew(consume);
}

/**
 * @param {boolean} flag which one
 * @returns {i32} a function value chosen by a condition
 */
function chosen(flag) {
	return apply(flag ? moves : moves);
}

/**
 * @param {() => i32} make what gives a number
 * @returns {i32} what it gives, exported
 */
function exported(make) {
	return make();
}

/**
 * @returns {i32} the size of a chunk measured by a method
 */
function measure() {
	return new Chunk(4).measured();
}

/**
 * @param {() => i32} make what gives a number
 * @returns {i32} it called with an argument too many
 */
function overCalled(make) {
	return make(1);
}

/**
 * @param {(value: Unknown) => i32} read a function of a type not known
 * @returns {i32} nothing
 */
function unknownType(read) {
	return 0;
}

module.exports = { chosen, exported, kept, measure, moves, overCalled, unknownType };
