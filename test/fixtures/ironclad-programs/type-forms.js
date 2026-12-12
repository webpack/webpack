"use strict";

// Type forms the HTML parser writes: `ReturnType`, a `@typedef` naming another
// type, `NonNullable` of a property, sized arrays and `Error.stackTraceLimit`.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * @typedef {object} Options
 * @property {string=} label a label
 * @property {i32=} size a size
 * @property {string} kind a kind, always there
 */

/** @typedef {NonNullable<Options["kind"]>} Kind */

/** @typedef {NonNullable<Options["size"]>} Size */
/** @typedef {Size} Measure */

/**
 * @param {Measure} count how many slots
 * @returns {{ mask: i32, values: (string | undefined)[], memo: string[] }} a table
 */
const build = (count) => {
	/** @type {(string | undefined)[]} */
	const values = Array.from({ length: count });
	return {
		mask: count - 1,
		values,
		memo: /** @type {string[]} */ (Array.from({ length: count }, () => "-"))
	};
};

/** @typedef {ReturnType<typeof build>} Table */

/**
 * @param {Table} table a table
 * @returns {string} what it holds
 * @borrow table
 */
const shown = (table) => {
	let text = `${table.mask}:`;
	for (const value of table.values) text += value === undefined ? "u" : value;
	for (const memo of table.memo) text += memo;
	return text;
};

class Holder {
	constructor() {
		// A field no code reads: its writes are dropped.
		this.loose = LOOSE;
		/** @type {i32} */
		this.kept = 1;
	}
}

const LOOSE = { anything: true };

/**
 * @param {Kind} kind a kind
 * @returns {i32} its length
 */
const kindLength = (kind) => kind.length;

/**
 * @param {Size} count how many slots
 * @returns {string} the table's text, with the stack trace limit set and put back
 */
function tables(count) {
	const limit = Error.stackTraceLimit;
	Error.stackTraceLimit = 0;
	const table = build(count);
	const text = shown(table);
	const holder = new Holder();
	const zero = Error.stackTraceLimit;
	Error.stackTraceLimit = limit;
	return `${text}|${holder.kept}|${zero}|${kindLength("ab")}`;
}

module.exports = { tables };
