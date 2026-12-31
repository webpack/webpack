"use strict";

// What a pattern names stays borrowed until the name's last use, so what it is
// a part of is not read, written or replaced meanwhile. Refused with rustc's codes.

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
	 * @returns {void}
	 */
	next() {
		this.depth++;
	}

	/**
	 * @returns {void}
	 */
	called() {
		const { stack } = this;
		stack.push(1);
		this.next(); // refused: E0499
		stack.pop();
	}

	/**
	 * @returns {i32} how many
	 */
	read() {
		const { stack } = this;
		stack.push(1);
		const count = this.stack.length; // refused: E0502
		stack.push(2);
		return count;
	}

	/**
	 * @returns {void}
	 */
	pushed() {
		const { stack } = this;
		stack.push(1);
		this.stack.push(3); // refused: E0499
		stack.push(2);
	}

	/**
	 * @returns {void}
	 */
	replaced() {
		const { stack } = this;
		stack.push(1);
		this.stack = []; // refused: E0506
		stack.push(2);
	}

	/**
	 * @returns {void}
	 */
	cellReplaced() {
		const { log } = this;
		log.push(1);
		this.log = []; // refused: E0506
		log.push(2);
	}

	/**
	 * @returns {void}
	 */
	cellCalled() {
		const { log } = this;
		log.push(1);
		this.next(); // refused: E0502
		log.push(2);
	}
}

/**
 * @param {Borrowed<Walk>} walk a walk, only read
 * @returns {void}
 */
const shared = (walk) => {
	const { stack } = walk;
	stack.push(1); // refused: E0596
};

/**
 * @returns {i32} how many it holds
 */
const run = () => {
	/** @type {Mutable<Walk>} */
	const walk = new Walk();
	walk.called();
	walk.pushed();
	walk.replaced();
	walk.cellReplaced();
	walk.cellCalled();
	shared(walk);
	return walk.read();
};

module.exports = { run };
