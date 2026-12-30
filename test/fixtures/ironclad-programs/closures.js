"use strict";

// Closures a function defines and calls by name: reading, writing and
// nesting what they capture, recursing, as Rust's closures borrow.

/** @import { f32, f64, i32, i64 } from "../../../tooling/ironclad/ironclad" */

/**
 * @param {i32} limit how far to count
 * @returns {i32} a sum a closure keeps, and how often it ran
 */
function counted(limit) {
	let total = 0;
	let calls = 0;
	// The closure's parameter hides this one, which it does not capture.
	const value = 1000;
	/**
	 * @param {i32} value what to add
	 * @returns {void}
	 */
	const add = (value) => {
		total += value;
		calls++;
	};
	for (let i = 1; i <= limit; i++) add(i);
	return total * 100 + calls + value;
}

/**
 * @param {string} text a text
 * @returns {i32} how many of its characters are vowels, by nested closures
 */
function vowels(text) {
	let found = 0;
	/**
	 * @param {i32} code a code unit
	 * @returns {boolean} whether it is a vowel
	 */
	const isVowel = (code) =>
		code === 97 || code === 101 || code === 105 || code === 111 || code === 117;
	/**
	 * @param {i32} from where to start
	 * @returns {void}
	 */
	const scan = (from) => {
		/**
		 * @param {i32} at a position
		 * @returns {void}
		 */
		const visit = (at) => {
			if (isVowel(text.charCodeAt(at))) found++;
		};
		for (let i = from; i < text.length; i++) visit(i);
	};
	scan(0);
	return found;
}

/**
 * @param {i32} n a number
 * @returns {i32} its factorial, by a closure that calls itself
 */
function factorial(n) {
	let steps = 0;
	/**
	 * @param {i32} k a number
	 * @returns {i32} its factorial
	 */
	const go = (k) => {
		steps++;
		return k <= 1 ? 1 : k * go(k - 1);
	};
	return go(n) * 10 + steps;
}

/**
 * @param {f64} scale a factor
 * @returns {f64} what three kinds of captured numbers reach
 */
function scaled(scale) {
	let sum = 0.5;
	/** @type {f32} */
	const one = 1;
	/** @type {f32} */
	let small = 0;
	/** @type {i64} */
	let big = 1n;
	/**
	 * @returns {f64} the sum so far
	 */
	function step() {
		sum *= scale;
		small = one;
		big *= 3n;
		return sum;
	}
	step();
	const last = step();
	return last + Number(small) + Number(big);
}

/**
 * @param {string} word a word
 * @param {i32} times how often to count it
 * @returns {i32} its length counted into an array a closure borrows
 */
function measured(word, times) {
	/**
	 * @type {Mutable<Int32Array>}
	 */
	const counts = new Int32Array(1);
	/**
	 * @returns {void}
	 */
	const count = () => {
		counts[0] += word.length;
	};
	for (let i = 0; i < times; i++) count();
	return counts[0];
}

/**
 * @param {string} word a word
 * @returns {string} it twice, made by a closure
 */
function doubled(word) {
	/**
	 * @returns {string} the word twice
	 */
	const twice = () => word + word;
	return twice();
}

class Chunk {
	/**
	 * @param {i32} size its size
	 */
	constructor(size) {
		this.size = size;
	}
}

/**
 * @param {Chunk} chunk a chunk, taken by move
 * @returns {i32} its size
 */
function consume(chunk) {
	return chunk.size;
}

/**
 * @param {i32} size a size
 * @returns {i32} a chunk's size read by a closure, then the chunk moved
 * away after the closure's last call, as Rust's borrows end at their last use
 */
function movedAfter(size) {
	const chunk = new Chunk(size);
	/**
	 * @returns {i32} the chunk's size
	 */
	const read = () => chunk.size;
	const first = read();
	return first + consume(chunk);
}

/**
 * @param {i32} n how deep to recurse
 * @returns {i32} a sum built by a recursive closure whose own variables
 * a closure inside it captures, each call with a frame of its own
 */
function nested(n) {
	let total = 0;
	/**
	 * @param {i32} k a depth
	 * @returns {i32} what this depth adds
	 */
	const outer = (k) => {
		let local = k * 10;
		/**
		 * @returns {void}
		 */
		const inner = () => {
			local += k;
			total += 1;
		};
		inner();
		if (k > 0) local += outer(k - 1);
		inner();
		return local;
	};
	return outer(n) * 1000 + total;
}

class Tally {
	constructor() {
		/** @type {i32} */
		this.count = 0;
	}

	/**
	 * @param {i32} times how often to bump
	 * @returns {i32} the count, which a closure bumps through `this`
	 */
	run(times) {
		/**
		 * @returns {void}
		 */
		const bump = () => {
			this.count++;
		};
		for (let i = 0; i < times; i++) bump();
		return this.count;
	}
}

/**
 * @param {i32} times how often to bump
 * @returns {i32} what a method's closure counted
 */
function tallied(times) {
	/** @type {Mutable<Tally>} */
	const tally = new Tally();
	return tally.run(times);
}

module.exports = {
	counted,
	doubled,
	factorial,
	measured,
	movedAfter,
	nested,
	scaled,
	tallied,
	vowels
};
