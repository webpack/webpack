"use strict";

// A closure kept past its function, in a field: what it captured is its own, a
// string by a reference, an array moved in as Rust's `move ||`; kept for good.
// leaks

// call: counted(1)
// call: counted(5)
// call: spelled("ab")
// call: listed(4)
// call: named(3)

class Holder {
	constructor() {
		/** @type {((n: number) => number) | null} */
		this.kept = null;
	}

	/**
	 * @param {number} value what it is asked
	 * @returns {number} what it answers after other work
	 */
	ask(value) {
		const text = `${value}, a text taking the place of a freed one, ${value}`;
		/** @type {number[]} */
		const other = [value, value, value, value];
		return this.kept === null
			? -1
			: this.kept(value) + (text.length - text.length) + other.length;
	}
}

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} count a number
 * @returns {void}
 */
const keepNumber = (holder, count) => {
	holder.kept = (n) => n + count;
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {string} text a text
 * @returns {void}
 */
const keepText = (holder, text) => {
	const twice = `${text}${text}`;
	holder.kept = (n) => n + twice.length + text.length;
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} first the first of a list
 * @returns {void}
 */
const keepList = (holder, first) => {
	/** @type {number[]} */
	const list = [first, 2, 7];
	holder.kept = /** @type {Move<(n: number) => number>} */ (
		(n) => n + list.length + list[0]
	);
};

/**
 * @param {MutablyBorrowed<Holder>} holder where it is kept
 * @param {number} count a number
 * @returns {void}
 */
const keepNamed = (holder, count) => {
	/**
	 * @param {number} n a number
	 * @returns {number} it, and the count
	 */
	const add = (n) => n + count;
	holder.kept = add;
};

/**
 * @param {number} count a number
 * @returns {number} what the closure gives
 */
const counted = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	keepNumber(holder, count);
	return holder.ask(1) + holder.ask(2);
};

/**
 * @param {string} text a text
 * @returns {number} what the closure gives
 */
const spelled = (text) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	keepText(holder, `${text}!`);
	return holder.ask(1) + holder.ask(2);
};

/**
 * @param {number} count a number
 * @returns {number} what the closure gives
 */
const listed = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	keepList(holder, count);
	return holder.ask(1) + holder.ask(2);
};

/**
 * @param {number} count a number
 * @returns {number} what the closure gives
 */
const named = (count) => {
	/** @type {Mutable<Holder>} */
	const holder = new Holder();
	keepNamed(holder, count);
	return holder.ask(1) + holder.ask(2);
};

module.exports = { counted, listed, named, spelled };
