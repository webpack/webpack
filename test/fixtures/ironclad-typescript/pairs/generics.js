"use strict";

/** @import { Borrowed, Mutable, MutablyBorrowed } from "../../../../tooling/ironclad/ironclad" */

const { Chain, mapped } = require("./files/chain.js");

/**
 * @template T
 * @typedef {(a: T, b: T) => boolean} Compare
 */

/**
 * @template T
 * @param {Borrowed<T[]>} list a list
 * @returns {T | undefined} its first item
 */
const first = (list) => (list.length > 0 ? list[0] : undefined);

/**
 * @template T
 * @param {Borrowed<T[]>} list a list
 * @param {Compare<T>} isBetter whether one is better than another
 * @returns {number} where the best is
 */
function best(list, isBetter) {
	let at = 0;
	for (let i = 1; i < list.length; i++) {
		if (isBetter(list[i], list[at])) at = i;
	}
	return at;
}

/**
 * @template {{ length: number }} T
 * @param {Borrowed<T>} value something with a length
 * @returns {number} its length
 */
const lengthOf = (value) => value.length;

/**
 * @template T
 */
class Stack {
	constructor() {
		/** @type {T[]} */
		this.items = [];
	}

	/**
	 * @param {T} item an item
	 * @returns {void}
	 */
	push(item) {
		this.items.push(item);
	}

	/**
	 * @returns {T | undefined} the last item
	 */
	pop() {
		return this.items.pop();
	}

	/**
	 * @returns {number} how many there are
	 */
	get size() {
		return this.items.length;
	}
}

/**
 * @param {MutablyBorrowed<Stack<number>>} stack a stack
 * @returns {void}
 */
const fill = (stack) => {
	stack.push(1.5);
	stack.push(2);
};

/**
 * @returns {number} a number each generic adds to
 */
const main = () => {
	/** @type {Mutable<Stack<number>>} */
	const one = new Stack();
	fill(one);
	/** @type {Mutable<Stack<string>>} */
	const words = new Stack();
	words.push("word");
	const word = words.pop();
	const top = one.pop();
	const found = first(["ab", "c"]);
	const chain = new Chain("a", new Chain("b"));
	return (
		(word === undefined ? 0 : word.length) * 1000 +
		(top === undefined ? 0 : top) * 100 +
		one.size * 10 +
		best([1, 5, 3], (a, b) => a > b) +
		lengthOf("abc") +
		lengthOf([1]) +
		(found === undefined ? 0 : found.length) +
		mapped([1, 2], (n) => `${n}`).length +
		chain.depth()
	);
};

module.exports = { main };
