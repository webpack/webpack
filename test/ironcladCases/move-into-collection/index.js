"use strict";

// A collection owns what it keeps, as Rust's `Vec::push`, `HashSet::insert`
// and `HashMap::insert` take their argument: using it after is E0382. A key
// that is an object stays its caller's, and a class's own `add` decides itself.

/**
 * @returns {{ parent: number | null }[]} a block pushed, then written: E0382
 */
const pushed = () => {
	/** @mut */
	const blocks = [];
	/** @mut */
	/** @type {{ parent: number | null }} */
	const block = { parent: null };
	blocks.push(block);
	block.parent = blocks.length;
	return blocks;
};

/**
 * @returns {number} a value stored in a map, then read: E0382
 */
const mapped = () => {
	/** @mut */
	const byName = new Map();
	const entry = { size: 1 };
	byName.set("a", entry);
	return entry.size;
};

/**
 * @returns {boolean} a value added to a set, then looked up by: E0382
 */
const added = () => {
	/** @mut */
	const seen = new Set();
	const item = { size: 1 };
	seen.add(item);
	return seen.has(item);
};

/**
 * @returns {number} an object used as a key stays its caller's
 */
const keyed = () => {
	/** @mut */
	const sizes = new Map();
	const key = { size: 1 };
	sizes.set(key, 1);
	return key.size;
};

class Bag {
	constructor() {
		/** @type {unknown[]} */
		this.items = [];
	}

	/**
	 * @param {unknown} item what to look at, borrowed
	 * @borrow item
	 * @mut this
	 */
	add(item) {
		this.items.push(String(item));
	}
}

/**
 * @returns {number} a class's own `add` borrows what its JSDoc borrows
 */
const bagged = () => {
	/** @mut */
	const bag = new Bag();
	const item = { size: 1 };
	bag.add(item);
	return item.size;
};

module.exports.run = () => {
	pushed();
	mapped();
	added();
	keyed();
	bagged();
};
