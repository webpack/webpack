"use strict";

// The forms acorn's options and errors are written in: fields added to a
// `SyntaxError` through an intersection, a cast down to it, `typeof` of a
// field that may be absent, a class passed as a value, `Partial` of a
// record, and an `@overload` whose `return undefined` is never reached.

/** @import { i32 } from "../../../tooling/ironclad/numbers" */

/**
 * @param {i32} at where it went wrong
 * @returns {never} nothing: it throws
 */
const raise = (at) => {
	/** @mut */
	const err =
		/** @type {SyntaxError & { pos: number, raisedAt: number }} */ (
			new SyntaxError("bad")
		);
	err.pos = at;
	err.raisedAt = at + 1;
	throw err;
};

/**
 * @param {i32} at where it went wrong, or `-1` for an error with no place
 * @returns {i32} where the error raised says, `-2` when it says nothing
 */
function raisedAt(at) {
	try {
		if (at < 0) throw new SyntaxError("nowhere");
		raise(at);
		return -3;
	} catch (error) {
		if (
			!(error instanceof SyntaxError) ||
			typeof (
				/** @type {SyntaxError & { raisedAt?: number }} */ (error).raisedAt
			) !== "number"
		) {
			return -2;
		}
		return /** @type {SyntaxError & { raisedAt: number }} */ (error).raisedAt;
	}
}

class Counter {
	/**
	 * @param {i32} start where it starts
	 */
	constructor(start) {
		/** @type {i32} */
		this.count = start;
	}
}

/**
 * @param {typeof Counter} Made the class to make, perhaps extended
 * @param {i32} start where it starts
 * @returns {i32} its count once made
 */
const makeWith = (Made, start) => {
	const made = new Made(start);
	return made.count;
};

/**
 * @typedef {object} Shape
 * @property {i32} width how wide
 * @property {string=} name what it is called
 * @property {((n: i32) => void)=} report told its width
 */

/** @typedef {Omit<Shape, "report"> & { depth?: i32 }} Box */

/**
 * @param {Partial<Box>} box a box, perhaps partly given
 * @returns {i32} its width and depth
 * @borrow box
 */
const sizeOf = (box) =>
	(box.width === undefined ? 0 : box.width) * 100 +
	(box.depth === undefined ? 0 : box.depth);

/** @mut @type {Box} */
const BOX = { width: 2, name: undefined, depth: undefined };

let lenient = false;

/**
 * @overload
 * @param {i32} n a number
 * @param {false=} soft whether an odd one gives `undefined`
 * @returns {i32} its half
 */
/**
 * @overload
 * @param {i32} n a number
 * @param {boolean=} soft whether an odd one gives `undefined`
 * @returns {i32 | undefined} its half, `undefined` for an odd one when soft
 */
/**
 * @param {i32} n a number
 * @param {boolean=} soft whether an odd one gives `undefined`
 * @returns {i32 | undefined} its half, `undefined` for an odd one when soft
 */
const halved = (n, soft = false) => {
	lenient = soft;
	if (n % 2 !== 0) {
		if (lenient) return undefined;
		throw new RangeError("odd");
	}
	return n / 2;
};

/**
 * @param {i32} n a number
 * @returns {string} what each form gives for it
 */
function forms(n) {
	BOX.depth = n;
	const half = halved(n, true);
	return `${raisedAt(n)}:${makeWith(Counter, n)}:${sizeOf(BOX)}:${
		half === undefined ? -1 : half
	}:${n % 2 === 0 ? halved(n, false) : 0}`;
}

module.exports = { forms };
