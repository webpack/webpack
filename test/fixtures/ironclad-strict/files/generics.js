"use strict";

/**
 * A chain of maps, each reading on in its parent.
 * @template K, V
 */
class Scope {
	/**
	 * @param {Scope<K, V>=} parent the one around it
	 */
	constructor(parent) {
		/** @type {Map<K, V>} */
		this.own = new Map();
		/** @type {Scope<K, V> | undefined} */
		this.parent = parent;
	}

	/**
	 * @param {K} key a key
	 * @param {V} value its value
	 * @returns {void}
	 */
	set(key, value) {
		this.own.set(key, value);
	}

	/**
	 * @param {K} key a key
	 * @returns {boolean} whether it or one around it has that
	 */
	has(key) {
		return (
			this.own.has(key) || (this.parent !== undefined && this.parent.has(key))
		);
	}
}

/**
 * @template T
 */
class Holder {
	/**
	 * @param {T} value what it holds
	 */
	constructor(value) {
		/** @type {T} */
		this.value = value;
	}

	/**
	 * @returns {T} that, copied or lent
	 */
	peek() {
		return this.value;
	}

	/**
	 * @param {T} value another
	 * @returns {void}
	 */
	replace(value) {
		this.value = value;
	}
}

/**
 * @template T
 * @param {T[]} items some items, taken
 * @param {(item: Borrowed<T>) => boolean} test whether to keep one
 * @returns {T[]} those kept, last first
 */
const kept = (items, test) => {
	/** @type {Mutable<T[]>} */
	const from = items;
	/** @type {Mutable<T[]>} */
	const out = [];
	while (from.length > 0) {
		const item = from.pop();
		if (item !== undefined && test(item)) out.push(item);
	}
	return out;
};

/**
 * @template {{ marked: () => number[] }} T
 * @param {Borrowed<T>} item one whose method lends a list
 * @returns {number} how long that is
 */
const marksOf = (item) => {
	const list = item.marked();
	return list.length;
};

module.exports = { Holder, Scope, kept, marksOf };
