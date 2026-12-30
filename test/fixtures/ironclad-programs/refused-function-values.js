"use strict";

// Function values the compiler refuses yet, each with why.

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

/**
 * @param {string} text a text
 * @returns {string} a function replacing that reads past the groups
 */
function offsets(text) {
	return text.replace(/a/g, (match, offset) => match + offset);
}

/**
 * @param {i32} value a number
 * @returns {i32} it
 */
function same(value) {
	return value;
}

/**
 * @returns {i32} `Array.from` given a function's name, not a callback written in place
 */
function fromNamed() {
	/** @type {i32[]} */
	const items = [1];
	Array.from(items, same);
	return items.length;
}

/**
 * @returns {i32} `Array.from` over a string
 */
function fromText() {
	Array.from("ab", (code) => code);
	return 0;
}

/**
 * @param {string} text a text
 * @param {(match: string) => string} rename what replaces each word
 * @returns {string} the text, replaced through a function-typed parameter
 */
function renamed(text, rename) {
	return text.replace(/\w+/g, rename);
}

module.exports = {
	chosen,
	fromNamed,
	fromText,
	exported,
	kept,
	moves,
	offsets,
	overCalled,
	renamed,
	unknownType
};
