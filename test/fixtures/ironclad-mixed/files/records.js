/*
	MIT License https://www.opensource.org/licenses/mit-license.php
	Author Alexander Akait @alexander-akait
*/

"use strict";

/** @import { i32, Mutable, MutablyBorrowed, Owned } from "../../../../tooling/ironclad/ironclad" */

/** @typedef {{ name: string, line?: i32, column?: i32, kind?: string }} Mark */

/**
 * @param {boolean} isTurned whether the line comes first
 * @returns {Mark} one written in one of two orders
 */
const markOf = (isTurned) =>
	isTurned ? { line: 1, name: "turned" } : { name: "plain", line: 2 };

/**
 * @param {string} name its name
 * @param {boolean} hasLine whether it has a line
 * @param {boolean} hasColumn whether it has a column, written first
 * @returns {Mark} one whose fields are written one by one
 */
const markWith = (name, hasLine, hasColumn) => {
	/** @type {Mutable<Mark>} */
	const mark = { name };
	if (hasColumn) mark.column = 5;
	if (hasLine) mark.line = 4;
	return mark;
};

/**
 * @param {Mark} mark one
 * @param {i32} column a column
 * @returns {Mark} a copy of it with that one
 */
const movedTo = (mark, column) => ({ ...mark, column });

/**
 * @param {MutablyBorrowed<Mark>} mark one to change
 * @param {boolean} hasLine whether it gets a line, and else none
 * @returns {void}
 */
const fill = (mark, hasLine) => {
	mark.column = 7;
	mark.line = hasLine ? 8 : undefined;
};

/**
 * @param {i32} count how many
 * @returns {Mark[]} that many, each with its own fields
 */
const marksOf = (count) => {
	/** @type {Mutable<Mark[]>} */
	const marks = [];
	for (let i = 0; i < count; i++) {
		marks.push(markWith("item", i % 2 === 0, i % 3 === 0));
	}
	return marks;
};

/**
 * @param {(mark: Mark) => void} take what gets each
 * @returns {void}
 */
const eachMark = (take) => {
	take({ line: 3, name: "given" });
	take({ name: "given", kind: "b" });
	take(movedTo({ column: 1, name: "moved" }, 2));
};

module.exports = { eachMark, fill, markOf, markWith, marksOf, movedTo };
