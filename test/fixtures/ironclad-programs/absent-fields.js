"use strict";

// Fields left out of an instance JavaScript reads: a number or a boolean that
// is absent keeps a value its type never holds, which reads as `undefined`.

/** @import { i32, u8 } from "../../../tooling/ironclad/ironclad" */

class Holder {
	constructor() {
		/** @type {Mutable<(string | number | undefined)[]>} */
		this.values = ["a", 1, 2];
		/** @type {string | number | undefined} */
		this.boxed = "b";
		/** @type {number | undefined} */
		this.count = undefined;
		/** @type {number | null} */
		this.half = null;
		/** @type {i32 | undefined} */
		this.whole = undefined;
		/** @type {u8 | null} */
		this.small = null;
		/** @type {boolean | undefined} */
		this.flag = undefined;
		/** @type {boolean | null} */
		this.answer = null;
		/** @type {string | undefined} */
		this.name = undefined;
	}
}

/**
 * @returns {Holder} every value left out
 */
function absent() {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.values[0] = undefined;
	holder.values.push(undefined);
	holder.boxed = undefined;
	return holder;
}

/**
 * @returns {Holder} every value given, the ones nearest to absent
 */
function given() {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.count = Number.NaN;
	holder.half = 0;
	holder.whole = -7;
	holder.small = 0;
	holder.flag = false;
	holder.answer = true;
	holder.name = "";
	return holder;
}

/**
 * @param {number} pick which value
 * @returns {string} it, read back from the array and written
 */
function written(pick) {
	/** @type {Mutable<(string | number | undefined)[]>} */
	const values = ["a", 1, 2];
	values[0] = undefined;
	return String(values[pick]);
}

/**
 * @param {number=} from where counting starts, `10` where left out
 * @returns {number} the next number
 */
function next(from = 10) {
	return from + 1;
}

/**
 * @param {boolean} known whether a count is known
 * @returns {number} the number after it, or after the default
 */
function defaulted(known) {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	if (known) holder.count = 3;
	return next(holder.count) + next(undefined) * 100 + next() * 10000;
}

/**
 * @param {number} start a count
 * @returns {number} it, one less then one more twice
 */
function stepped(start) {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	holder.count = start;
	holder.count--;
	holder.count++;
	holder.count++;
	holder.whole = 4;
	holder.whole++;
	--holder.whole;
	/** @type {Mutable<i32 | undefined>} */
	let local = 2;
	local++;
	++local;
	return holder.count + holder.whole * 100 + local * 1000;
}

module.exports = { absent, defaulted, given, stepped, written };
