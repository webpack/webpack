"use strict";

// A method lending `this` back, as Rust's `&Self`, and a field read into a
// binding, lent as `&self.field`: each lent while its binding is used.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

class Cursor {
	constructor() {
		/** @type {i32} */
		this.line = 0;
		/** @type {i32} */
		this.column = 0;
		/** @type {i32[]} */
		this.marks = [];
	}

	/**
	 * @param {i32} pos a position
	 * @returns {Cursor} itself, moved there
	 * @mut this
	 */
	moveTo(pos) {
		if (pos < 0) return this;
		this.line = pos >> 4;
		this.column = pos & 15;
		return this;
	}

	/**
	 * @param {i32} mark a mark
	 * @returns {void}
	 * @mut this
	 */
	add(mark) {
		this.marks.push(mark);
	}

	/**
	 * @returns {i32} the marks' sum, read through a binding lent the field
	 */
	sum() {
		const marks = this.marks;
		let total = 0;
		for (const mark of marks) total += mark;
		return total;
	}
}

/**
 * @param {i32} pos a position
 * @returns {i32} its line, column and marks, read through lent bindings
 */
function located(pos) {
	/** @mut */
	const cursor = new Cursor();
	const at = cursor.moveTo(pos);
	const line = at.line;
	cursor.add(line);
	cursor.add(2);
	return line * 100 + cursor.moveTo(pos + 1).column + cursor.sum();
}

module.exports = { located };
