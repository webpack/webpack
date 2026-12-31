"use strict";

// A generic method is copied into its class for each set of types, and into
// each class overriding it: a call runs the one of its instance's class.

// call: passed()
// call: mapped()
// call: dispatched(true)
// call: dispatched(false)
// call: inherited()
// call: nested()
// call: older()
// call: borrowed()
// call: sets()
// call: failing(true)
// call: failing(false)

const { List, wrapped } = require("./files/generic-methods");

class Counter {
	constructor() {
		/** @type {number} */
		this.count = 0;
	}

	/**
	 * @template T
	 * @param {T} value a value
	 * @returns {T} it, counted
	 */
	pass(value) {
		this.count++;
		return value;
	}

	/**
	 * @template T
	 * @param {T} value a value
	 * @returns {T} it, counted twice
	 */
	twice(value) {
		return this.pass(this.pass(value));
	}

	/**
	 * @template T
	 * @param {Iterable<T>} items some items
	 * @param {(item: T) => boolean} test a test
	 * @returns {number} how many pass
	 */
	matching(items, test) {
		let total = 0;
		for (const item of items) if (this.pass(test(item))) total++;
		return total;
	}
}

/** @returns {string} what one counter passes of four types */
const passed = () => {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	const number = counter.pass(2.5);
	const text = counter.twice(`a${number}`);
	const list = counter.twice([1, 2, 3]);
	return `${number}${text}${list.length}${counter.pass(true)}${counter.count}`;
};

/** @returns {string} lists of each type mapped, filtered and folded */
const mapped = () => {
	/** @type {Mutable<List<number>>} */
	const list = new List();
	list.add(1);
	list.add(2.5);
	const texts = list.map((item) => `<${item}>`);
	const lists = texts.map((text) => [text.length]);
	const sum = lists.fold(0, (total, item) => total + item[0]);
	const word = texts.fold("", (all, text) => all + text);
	return `${texts.items[1]}${lists.items.length}${sum}${word}${wrapped(4).map((item) => item > 3).items[0]}`;
};

class Shape {
	/**
	 * @param {number} size its size
	 */
	constructor(size) {
		/** @type {number} */
		this.size = size;
	}

	/**
	 * @template R
	 * @param {(size: number) => R} fn what reads its size
	 * @returns {R} what that gives
	 */
	read(fn) {
		return fn(this.size);
	}
}

class Square extends Shape {
	/**
	 * @template T
	 * @param {(size: number) => T} fn what reads its area
	 * @returns {T} what that gives
	 */
	read(fn) {
		return fn(this.size * this.size);
	}
}

class Tile extends Square {
	/** @returns {number} one more than its size, read as a shape's */
	outer() {
		return super.read((size) => size + 1);
	}
}

/**
 * @param {Borrowed<Shape>} shape any shape
 * @returns {string} what its class's method reads
 */
const describe = (shape) =>
	`${shape.read((size) => `s${size}`)}${shape.read((size) => size + 1)}`;

/**
 * @param {boolean} isSquare which
 * @returns {string} what a call by the base class runs
 */
const dispatched = (isSquare) =>
	isSquare ? describe(new Square(3)) : describe(new Shape(3));

/** @returns {number} a copy only a class in between has, and `super` */
const inherited = () => {
	const tile = new Tile(4);
	return tile.outer() * 100 + tile.read((size) => size) + describe(tile).length;
};

/** @template T */
class Tree {
	/**
	 * @param {T} value what it holds
	 */
	constructor(value) {
		/** @type {T} */
		this.value = value;
		/** @type {Tree<T>[]} */
		this.children = [];
	}

	/**
	 * @param {Tree<T>} child a child
	 * @returns {void}
	 */
	add(child) {
		this.children.push(child);
	}

	/**
	 * @template R
	 * @param {(value: T) => R} fn what gives another value
	 * @returns {Tree<R>} a tree of those
	 */
	map(fn) {
		/** @type {Mutable<Tree<R>>} */
		const tree = new Tree(fn(this.value));
		for (const child of this.children) tree.add(child.map(fn));
		return tree;
	}
}

/** @returns {number} a tree of texts, mapped to one of their lengths */
const nested = () => {
	/** @type {Mutable<Tree<string>>} */
	const tree = new Tree("a");
	tree.add(new Tree("bcd"));
	const lengths = tree.map((text) => text.length);
	const lists = lengths.map((length) => [length, length]);
	return lengths.children[0].value * 10 + lists.children[0].value.length;
};

class Pair {
	/**
	 * @template {Shape} T
	 * @param {T} one a shape
	 * @param {T} other another
	 * @returns {T} the larger one, still what it was given as
	 */
	larger(one, other) {
		return one.size > other.size ? one : other;
	}
}

/** @returns {number} a method of a class kept through a bound */
const older = () => {
	const pair = new Pair();
	return (
		pair.larger(new Tile(2), new Tile(3)).outer() * 10 +
		pair.larger(new Shape(5), new Shape(3)).size
	);
};

class Holder {
	constructor() {
		/** @type {string[]} */
		this.names = ["a", "bc"];
	}

	/**
	 * @template R
	 * @param {(names: Borrowed<string[]>) => R} fn what reads its names
	 * @returns {R} what that gives
	 */
	use(fn) {
		return fn(this.names);
	}
}

/** @returns {number} what a method lends to what it is given */
const borrowed = () => {
	const holder = new Holder();
	return (
		holder.use((names) => names.length) + holder.use((names) => names[1]).length
	);
};

/** @returns {number} what passes a test, of a list and of a set */
const sets = () => {
	/** @type {Mutable<Counter>} */
	const counter = new Counter();
	return (
		counter.matching([1, 2, 3], (item) => item > 1) * 100 +
		counter.matching(new Set(["a", "bc"]), (text) => text.length > 1) * 10 +
		counter.count
	);
};

class Checker {
	/**
	 * @template T
	 * @param {T} value a value, taken
	 * @param {boolean} fails whether it throws
	 * @returns {T} it
	 */
	check(value, fails) {
		if (fails) throw new Error("failed");
		return value;
	}
}

/**
 * @param {boolean} fails whether it throws
 * @returns {number} what it took, let go of either way
 */
const failing = (fails) => {
	const checker = new Checker();
	try {
		return (
			checker.check([1, 2], fails).length + checker.check("abc", fails).length
		);
	} catch (_err) {
		return -1;
	}
};

module.exports = {
	borrowed,
	dispatched,
	failing,
	inherited,
	mapped,
	nested,
	older,
	passed,
	sets
};
