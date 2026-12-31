"use strict";

// What no copy of a generic can be made for, and what a copy breaks, by rustc's codes.

/** @template T */
class Stack {
	constructor() {
		/** @type {T[]} */
		this.items = [];
	}

	/**
	 * @param {T} item an item, taken
	 * @returns {void}
	 */
	push(item) {
		this.items.push(item);
	}
}

/**
 * @template T
 * @param {T} value a value, taken
 * @returns {T} it
 */
const identity = (value) => value;

/**
 * @template T
 * @param {T} value a value, taken
 * @returns {T[]} it, twice: fine for a number
 */
const twice = (value) => [value, value]; // refused: E0382

/**
 * @template T
 * @param {Borrowed<T>} value a value, lent
 * @returns {T} it: fine for a number
 */
const taken = (value) => value; // refused: E0507

/**
 * @template T
 * @returns {T[]} no items
 */
const none = () => [];

/**
 * @template T
 * @param {T} value a value
 * @param {number} depth how deep
 * @returns {number} that, by a copy for each depth
 */
const nested = (value, depth) =>
	depth === 0 ? 0 : 1 + nested([value], depth - 1); // refused: recursion limit while instantiating `nested`

/**
 * @template {{ length: number }} T
 * @param {Borrowed<T>} value something with a length
 * @returns {number} its length
 */
const lengthOf = (value) => value.length;

/**
 * @template {object} T
 * @param {Borrowed<T>} value an object
 * @returns {number} one
 */
const objects = (value) => 1;

class Animal {
	/**
	 * @param {number} age its age
	 */
	constructor(age) {
		/** @type {number} */
		this.age = age;
	}
}

class Rock {
	constructor() {
		/** @type {number} */
		this.weight = 1;
	}
}

/**
 * @template {Animal} T
 * @param {Borrowed<T>} animal an animal
 * @returns {number} its age
 */
const ageOf = (animal) => animal.age;

/**
 * @template T
 * @param {T} one a value
 * @param {T} other another
 * @returns {boolean} whether they are the same
 */
const same = (one, other) => one === other;

class Counter {
	constructor() {
		/** @type {number} */
		this.count = 0;
	}

	/**
	 * @template T
	 * @param {T} value a value
	 * @returns {T} it
	 */
	pass(value) {
		return value;
	}
}

/** @returns {number} a list used after it moved into a copy */
const moved = () => {
	const list = [1, 2];
	const other = identity(list);
	return list.length + other.length; // refused: E0382
};

/** @returns {number} a list used after a class's copy took it */
const pushed = () => {
	/** @type {Mutable<Stack<number[]>>} */
	const stack = new Stack();
	const list = [1.5];
	stack.push(list);
	return list.length + stack.items.length; // refused: E0382
};

/** @returns {number} one copy given what another takes */
const mixed = () => {
	/** @type {Mutable<Stack<number>>} */
	const stack = new Stack();
	stack.push("a"); // refused: expected `f64`, found `string`
	/** @type {Stack<string>} */
	const words = stack; // refused: expected `Stack<string>`, found `Stack<f64>`
	return words.items.length;
};

/** @returns {number} generics nothing gives types */
const untyped = () => {
	const stack = new Stack(); // refused: E0282
	const list = none(); // refused: E0282
	return stack.items.length + list.length;
};

/** @returns {number} types that do not extend a bound */
const unbound = () =>
	lengthOf(5) + // refused: E0277
	objects("a") + // refused: E0277
	ageOf(new Rock()); // refused: E0277

/** @returns {boolean} two types for one template */
const unlike = () => same(1, "a"); // refused: `1` does not fit in `string`

/** @returns {number} a method with a template of its own */
const called = () => {
	const counter = new Counter();
	return counter.pass(2); // refused: is a generic method
};

/** @returns {number} a generic function inside another */
const inner = () => {
	/**
	 * @template T
	 * @param {T} value a value
	 * @returns {T} it
	 */
	const own = (value) => value; // refused: is generic inside another function
	return own(2);
};

/** @returns {number} the copies that are refused, called */
const main = () =>
	twice(4).length +
	twice([4]).length +
	taken(4) +
	taken([4]).length +
	nested(1, 3);

module.exports = {
	called,
	inner,
	main,
	mixed,
	moved,
	pushed,
	unbound,
	unlike,
	untyped
};
