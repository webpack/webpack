"use strict";

// call: counted()

// `Tally.has` writes its count, so it takes `&mut self`; `Names.has` only asks a
// `Set`, whose own `has` is no `Tally.has`, so a `&Names` runs it.

class Tally {
	constructor() {
		/** @type {number} */
		this.asked = 0;
	}

	/**
	 * @param {string} name a name
	 * @returns {boolean} whether it is long
	 */
	has(name) {
		this.asked++;
		return name.length > 3;
	}
}

class Names {
	constructor() {
		/** @type {Set<string>} */
		this.known = new Set(["left", "up"]);
	}

	/**
	 * @param {string} name a name
	 * @returns {boolean} whether it is known
	 */
	has(name) {
		return this.known.has(name);
	}
}

/**
 * @param {Borrowed<Names>} names the names, only read
 * @returns {number} how many of the two it knows
 */
const known = (names) => (names.has("up") ? 1 : 0) + (names.has("down") ? 1 : 0);

/**
 * @returns {number} what both count
 */
const counted = () => {
	/** @type {Mutable<Tally>} */
	const tally = new Tally();
	const names = new Names();
	const long = (tally.has("left") ? 10 : 0) + (tally.has("up") ? 10 : 0);
	return long + known(names) + tally.asked * 100;
};

module.exports = { counted };
