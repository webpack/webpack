"use strict";

// call: whole(3)
// call: whole(-3)
// call: field(4)
// call: made(5)
// call: made(0)

/** @typedef {{ low: number, high: number, name: string }} Range */

/**
 * @param {number} from a number
 * @returns {Range | null} the range from it, none below zero
 */
const rangeFrom = (from) =>
	from < 0 ? null : { low: from, high: from + 10, name: `from ${from}` };

/**
 * @param {number} from a number
 * @returns {string} what the range from it reads as
 */
const whole = (from) => {
	const range = rangeFrom(from);
	if (range === null) return "none";
	const { low, high, name } = range;
	return `${name}: ${low}-${high}`;
};

class Holder {
	/**
	 * @param {number} from a number
	 */
	constructor(from) {
		/** @type {Range | null} */
		this.range = rangeFrom(from);
	}

	/**
	 * @returns {number} how many it spans, and its name's length
	 */
	size() {
		if (this.range === null) return 0;
		const { low, high, name } = this.range;
		return high - low + name.length;
	}
}

/**
 * @param {number} from a number
 * @returns {number} the size of a holder of its range
 */
const field = (from) => new Holder(from).size() + new Holder(-from).size();

/**
 * @param {number} from a number
 * @returns {string} the name of the range from it, taken apart as it is made
 */
const made = (from) => {
	const { name, high } = /** @type {Range} */ (rangeFrom(from));
	return `${name} to ${high}`;
};

module.exports = { field, made, whole };
