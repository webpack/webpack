"use strict";

// What a generic method's copies break, or no copy can be made for.

class Keeper {
	constructor() {
		/** @type {number[]} */
		this.items = [1];
	}

	/**
	 * @template T
	 * @param {T} value a value, taken
	 * @returns {T} it
	 */
	pass(value) {
		return value;
	}

	/**
	 * @template T
	 * @param {T} value a value, taken
	 * @returns {T[]} it, twice: fine for a number
	 */
	twice(value) {
		return [value, value]; // refused: E0382
	}

	/**
	 * @template T
	 * @returns {T[]} no items
	 */
	none() {
		return [];
	}

	/**
	 * @template {{ length: number }} T
	 * @param {Borrowed<T>} value something with a length
	 * @returns {number} its length
	 */
	lengthOf(value) {
		return value.length;
	}

	/**
	 * @template T
	 * @param {T} value a value
	 * @param {number} depth how deep
	 * @returns {number} that, by a copy for each depth
	 */
	nested(value, depth) {
		return depth === 0 ? 0 : 1 + this.nested([value], depth - 1); // refused: recursion limit while instantiating
	}

	/**
	 * @template R
	 * @param {(items: number[]) => R} fn what takes its items
	 * @returns {R} what that gives
	 */
	use(fn) {
		return fn(this.items);
	}
}

class Base {
	/**
	 * @template T
	 * @param {T} value a value
	 * @returns {number} one
	 */
	count(value) {
		return 1;
	}

	/**
	 * @param {number} value a number
	 * @returns {number} it
	 */
	plain(value) {
		return value;
	}
}

class Derived extends Base {
	/**
	 * @param {number} value a number
	 * @returns {number} two
	 */
	count(value) {
		return 2;
	}
}

/** @returns {number} a list used after a method's copy took it */
const moved = () => {
	const keeper = new Keeper();
	const list = [1, 2];
	const other = keeper.pass(list);
	return list.length + other.length; // refused: E0382
};

/** @returns {number} a method nothing gives its type */
const untyped = () => {
	const keeper = new Keeper();
	const list = keeper.none(); // refused: E0282
	return list.length;
};

/** @returns {number} a type its bound does not allow */
const unbound = () => {
	const keeper = new Keeper();
	return keeper.lengthOf(5); // refused: E0277
};

/**
 * @param {Borrowed<Base>} base any of the two
 * @returns {number} what one that is no generic would give
 */
const dispatched = (base) => base.count("a"); // refused: E0195

/** @returns {number} each called */
const main = () => {
	const keeper = new Keeper();
	return (
		keeper.twice(4).length +
		keeper.twice([4]).length +
		keeper.nested(1, 3) +
		dispatched(new Derived())
	);
};

module.exports = { main, moved, unbound, untyped };
