"use strict";

// `const { stack } = this` gives each name the mode Rust's patterns do: `&mut`
// where it is written through, `&` where it is only read, and `&RefCell<T>` for
// a cell, whose every use borrows what it holds anew.

// call: walked(4)
// call: noted(3)
// call: split(3)
// call: closed()
// call: put(7)
// call: apart()

/** @import { Borrowed, i32, Mutable, MutablyBorrowed, RefCell } from "../../../tooling/ironclad/ironclad" */

class Walk {
	constructor() {
		/** @type {i32[]} */
		this.stack = [];
		/** @type {Set<i32>} */
		this.seen = new Set();
		/** @type {RefCell<i32[]>} */
		this.log = [];
		/** @type {i32} */
		this.depth = 0;
	}

	/**
	 * @param {i32} n a number
	 * @returns {void}
	 */
	visit(n) {
		const { stack, seen, depth } = this;
		stack.push(n + depth);
		seen.add(n);
		stack[0] += 1;
	}

	/**
	 * @param {i32} n a number
	 * @returns {void}
	 */
	note(n) {
		const { log } = this;
		log.push(n);
		if (n > 0) this.note(n - 1);
		log.push(-n);
	}

	/**
	 * @param {i32} n a number
	 * @returns {void}
	 */
	split(n) {
		const { stack, log } = this;
		for (let i = 0; i < n; i++) {
			stack.push(i);
			log.push(stack.length);
		}
		// The borrow of `stack` is over: `this` writes it again.
		this.stack.push(this.depth);
		this.log = [stackSum(this.stack)];
	}

	/**
	 * @returns {i32} how many it noted
	 */
	close() {
		const { log } = this;
		const add = () => {
			log.push(9);
		};
		add();
		this.log.push(1);
		add();
		return log.length;
	}

	/**
	 * @returns {i32} a number for what it holds
	 */
	sum() {
		const { stack, seen, log } = this;
		/** @type {i32} */
		let sum = seen.size;
		for (const at of stack) sum = sum * 3 + at;
		for (const at of log) sum = sum * 2 + at;
		return sum;
	}
}

/**
 * @param {Borrowed<i32[]>} stack numbers
 * @returns {i32} their sum
 */
const stackSum = (stack) => {
	/** @type {i32} */
	let sum = 0;
	for (const at of stack) sum += at;
	return sum;
};

/**
 * @param {MutablyBorrowed<Walk>} walk a walk
 * @param {i32} value what is put first and last
 * @returns {void}
 */
const putInto = (walk, value) => {
	const { stack: items } = walk;
	items[0] = value;
	items.push(value);
};

/**
 * @param {i32} count a number
 * @returns {i32} what the walk holds after
 */
const walked = (count) => {
	/** @type {Mutable<Walk>} */
	const walk = new Walk();
	for (let i = 0; i < count; i++) walk.visit(i);
	return walk.sum();
};

/**
 * @param {i32} count a number
 * @returns {i32} what the walk holds after
 */
const noted = (count) => {
	/** @type {Mutable<Walk>} */
	const walk = new Walk();
	walk.note(count);
	return walk.sum();
};

/**
 * @param {i32} count a number
 * @returns {i32} what the walk holds after
 */
const split = (count) => {
	/** @type {Mutable<Walk>} */
	const walk = new Walk();
	walk.split(count);
	return walk.sum();
};

/**
 * @returns {i32} what the walk holds after
 */
const closed = () => {
	/** @type {Mutable<Walk>} */
	const walk = new Walk();
	return walk.close() * 100 + walk.sum();
};

/**
 * @param {i32} value a number
 * @returns {i32} what the walk holds after
 */
const put = (value) => {
	/** @type {Mutable<Walk>} */
	const walk = new Walk();
	walk.visit(1);
	putInto(walk, value);
	return walk.sum();
};

class Pair {
	constructor() {
		/** @type {Walk} */
		this.left = new Walk();
		/** @type {i32[]} */
		this.spare = [4, 5];
	}

	/**
	 * @returns {i32} what both hold
	 */
	mix() {
		const { spare } = this;
		// Another field of `this`, and one of a field of it: each borrowed alone.
		const { stack, depth } = this.left;
		const { seen } = this.left;
		stack.push(depth + spare.length);
		seen.add(stack.length);
		spare.push(seen.size);
		return stackSum(stack) * 10 + spare.length;
	}
}

/**
 * @returns {i32} what a pair holds, mixed twice
 */
const apart = () => {
	/** @type {Mutable<Pair>} */
	const pair = new Pair();
	return pair.mix() * 100 + pair.mix();
};

module.exports = { apart, closed, noted, put, split, walked };
