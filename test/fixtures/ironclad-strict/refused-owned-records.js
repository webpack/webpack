"use strict";

// What the borrow checker refuses of the records, unions and patterns the
// other files here compile, each with rustc's code.

/**
 * @typedef {object} Chain
 * @property {number} value its value
 * @property {Chain | null} next the one after it
 */

/** @typedef {{ name: string, items: number[] }} Named */

class Leaf {
	/**
	 * @param {number} size its size
	 */
	constructor(size) {
		/** @type {number} */
		this.size = size;
	}
}

class Branch {
	/**
	 * @param {Leaf} leaf what it holds
	 */
	constructor(leaf) {
		/** @type {Leaf} */
		this.leaf = leaf;
	}
}

/**
 * @param {Owned<Chain>} chain a chain, taken
 * @returns {number} its first value
 */
const take = (chain) => chain.value;

/**
 * @returns {number} a chain taken twice
 */
const takenTwice = () => {
	/** @type {Chain} */
	const chain = { value: 1, next: null };
	return take(chain) + take(chain); // refused: E0382
};

/**
 * @param {Borrowed<Chain>} chain a chain, lent
 * @returns {number} its value
 */
const takenFromLent = (chain) => take(chain); // refused: E0507

/**
 * @param {Borrowed<Chain>} chain a chain, lent
 * @returns {void}
 */
const writtenThroughLent = (chain) => {
	chain.value = 2; // refused: E0594
};

/**
 * @param {Owned<Leaf | Branch>} node either, taken
 * @returns {number} a number
 */
const takeEither = (node) => (node instanceof Leaf ? node.size : 0);

/**
 * @param {Borrowed<Leaf | Branch>} node either, lent
 * @returns {number} a number
 */
const eitherFromLent = (node) => takeEither(node); // refused: E0507

/**
 * @param {Borrowed<Named>} named a record, lent
 * @returns {void}
 */
const pushedThroughPattern = (named) => {
	const { items } = named;
	items.push(1); // refused: E0596
};

module.exports = {
	eitherFromLent,
	pushedThroughPattern,
	takenFromLent,
	takenTwice,
	writtenThroughLent
};
