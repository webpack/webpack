"use strict";

/** @import { i32 } from "../../../tooling/ironclad/ironclad" */

// `ParserPosition` and `DestructuringErrors` as `lib/javascript/syntax-parser.js`
// declares them, unchanged.

/**
 * Mirror of acorn's `Position` (line/column pair with its `offset` helper),
 * served by the owned `raise`/`curPosition`.
 * acorn source: https://github.com/acornjs/acorn/blob/8.18.0/acorn/src/locutil.js
 */
class ParserPosition {
	/**
	 * @param {number} line 1-based line
	 * @param {number} col 0-based column
	 */
	constructor(line, col) {
		this.line = line;
		this.column = col;
	}

	/**
	 * @param {number} n column offset to add
	 * @returns {ParserPosition} shifted position
	 */
	offset(n) {
		return new ParserPosition(this.line, this.column + n);
	}

	// Left out, as no compiled call names them: a static method and one of a
	// computed name, as the JavaScript tokenizer's `[Symbol.iterator]()`.
	/**
	 * @returns {ParserPosition} the first position
	 */
	static first() {
		return new ParserPosition(1, 0);
	}

	/**
	 * @returns {Iterator<number>} its line and column
	 */
	*[Symbol.iterator]() {
		yield this.line;
		yield this.column;
	}
}

/**
 * Where a shorthand assignment, trailing comma or parenthesized pattern was
 * seen, so the expression parser can raise once it knows whether it is
 * parsing an expression or a binding pattern.
 */
class DestructuringErrors {
	constructor() {
		this.shorthandAssign = -1;
		this.trailingComma = -1;
		this.parenthesizedAssign = -1;
		this.parenthesizedBind = -1;
		this.doubleProto = -1;
	}
}

/**
 * @param {number} line a line
 * @param {number} column a column
 * @param {number} by how far to move
 * @returns {number} the moved position's line and column, as one number
 */
function moved(line, column, by) {
	const position = new ParserPosition(line, column);
	/** @type {Mutable<ParserPosition>} */
	const next = position.offset(by);
	const after = next.offset(by);
	next.column += 0.5;
	return after.line * 1000 + after.column + next.column;
}

/**
 * @param {i32} comma where a trailing comma is
 * @param {i32} shorthand where a shorthand assignment is
 * @returns {i32} a summary of what was recorded
 */
function recorded(comma, shorthand) {
	/** @type {Mutable<DestructuringErrors>} */
	const errors = new DestructuringErrors();
	if (comma >= 0) errors.trailingComma = comma;
	if (shorthand >= 0) errors.shorthandAssign = shorthand;
	errors.doubleProto++;
	return (
		errors.trailingComma * 100 +
		errors.shorthandAssign +
		errors.doubleProto +
		errors.parenthesizedAssign +
		errors.parenthesizedBind
	);
}

/**
 * @param {i32} count how many positions
 * @returns {number} the sum of their columns, each made and released in the loop
 */
function walk(count) {
	let total = 0.0;
	for (let i = 0; i < count; i++) {
		const position = new ParserPosition(i, i * 2);
		if (i === 3) continue;
		const shifted = position.offset(1);
		total += shifted.column;
	}
	return total;
}

module.exports = { moved, recorded, walk };
